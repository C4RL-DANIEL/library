"""Scripted agent: drives the pointer through a fixed plan. No API key needed."""
import asyncio
import json
import uuid

import websockets

URL = "ws://localhost:8765/agent"

PLAN = [
    {"type": "move", "target": "email"},
    {"type": "type", "target": "email", "text": "ada@example.com"},
    {"type": "move", "target": "card-revenue"},
    {"type": "highlight", "target": "card-revenue"},
    {"type": "move", "target": "submit"},
    {"type": "click", "target": "submit"},
    {"type": "say", "text": "Submitted. Revenue is up 12 percent."},
]


async def run_command(ws, command):
    cid = str(uuid.uuid4())
    await ws.send(json.dumps({"type": "command", "command": {"id": cid, **command}}))
    while True:
        msg = json.loads(await ws.recv())
        if msg.get("type") == "done" and msg.get("id") == cid:
            if not msg.get("ok"):
                print("failed:", command, msg.get("error"))
            else:
                print("done:", command)
            return msg


async def main():
    async with websockets.connect(URL) as ws:
        for command in PLAN:
            await run_command(ws, command)


if __name__ == "__main__":
    asyncio.run(main())
