"""A real Claude agent that moves the pointer by calling a tool.

Requires:  pip install anthropic websockets
Env:       ANTHROPIC_API_KEY  (required)
           GOAL               (optional, what to ask the agent to do)
           CLAUDE_MODEL       (optional, default claude-sonnet-5-6)
"""
import asyncio
import json
import os
import uuid

import anthropic
import websockets

URL = "ws://localhost:8765/agent"
MODEL = os.environ.get("CLAUDE_MODEL", "claude-sonnet-5-6")
GOAL = os.environ.get(
    "GOAL",
    "Enter ada@example.com in the email field, submit the form, then use say to report the result.",
)

TOOL = {
    "name": "ui_command",
    "description": "Control the on-screen pointer. Targets are data-agent-id values from the page manifest.",
    "input_schema": {
        "type": "object",
        "properties": {
            "type": {"type": "string", "enum": ["move", "click", "type", "highlight", "say"]},
            "target": {"type": "string", "description": "data-agent-id of the element"},
            "text": {"type": "string", "description": "Text to type, or the message for say"},
        },
        "required": ["type"],
    },
}

SYSTEM = (
    "You control a pointer on a web page with the ui_command tool. "
    "Issue one command per step and read each result before deciding the next. "
    "When the goal is complete, use say to report what happened, then stop calling tools."
)


async def send_command(ws, command, state):
    cid = str(uuid.uuid4())
    await ws.send(json.dumps({"type": "command", "command": {"id": cid, **command}}))
    while True:
        msg = json.loads(await ws.recv())
        if msg.get("type") == "manifest":
            state["manifest"] = msg["elements"]
        if msg.get("type") == "done" and msg.get("id") == cid:
            return msg


async def main():
    client = anthropic.AsyncAnthropic()
    state = {"manifest": []}

    async with websockets.connect(URL) as ws:
        while not state["manifest"]:
            msg = json.loads(await ws.recv())
            if msg.get("type") == "manifest":
                state["manifest"] = msg["elements"]

        messages = [{
            "role": "user",
            "content": f"Goal: {GOAL}\n\nPage elements:\n{json.dumps(state['manifest'], indent=2)}",
        }]

        for _ in range(20):
            response = await client.messages.create(
                model=MODEL, max_tokens=1024, system=SYSTEM, tools=[TOOL], messages=messages,
            )
            messages.append({"role": "assistant", "content": response.content})
            if response.stop_reason != "tool_use":
                break

            results = []
            for block in response.content:
                if block.type == "tool_use":
                    print("agent ->", block.input)
                    done = await send_command(ws, block.input, state)
                    results.append({
                        "type": "tool_result",
                        "tool_use_id": block.id,
                        "content": "ok" if done.get("ok") else f"error: {done.get('error')}",
                    })
            messages.append({"role": "user", "content": results})


if __name__ == "__main__":
    asyncio.run(main())
