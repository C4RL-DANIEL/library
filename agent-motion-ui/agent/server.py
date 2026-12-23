"""Relay between AI agents and the browser UI.

Browser UI connects to  ws://localhost:8765/browser
Agents connect to       ws://localhost:8765/agent

Agent -> browser:  {"type": "command", "command": {"id", "type", "target"?, "text"?}}
Browser -> agent:  {"type": "done", "id", "ok", "error"?}  and  {"type": "manifest", "elements": [...]}
"""
import asyncio
import json

import websockets

state = {"manifest": []}
browsers = set()
agents = set()


async def broadcast(group, msg):
    data = json.dumps(msg)
    if group:
        await asyncio.gather(*(c.send(data) for c in list(group)), return_exceptions=True)


async def handler(ws):
    path = ws.request.path
    if path.startswith("/browser"):
        browsers.add(ws)
        try:
            async for raw in ws:
                msg = json.loads(raw)
                if msg.get("type") == "manifest":
                    state["manifest"] = msg["elements"]
                await broadcast(agents, msg)
        finally:
            browsers.discard(ws)

    elif path.startswith("/agent"):
        agents.add(ws)
        await ws.send(json.dumps({"type": "manifest", "elements": state["manifest"]}))
        try:
            async for raw in ws:
                msg = json.loads(raw)
                if msg.get("type") == "command":
                    if not browsers:
                        await ws.send(json.dumps({
                            "type": "done", "id": msg["command"].get("id"),
                            "ok": False, "error": "no browser connected",
                        }))
                    else:
                        await broadcast(browsers, msg)
        finally:
            agents.discard(ws)

    else:
        await ws.close(1008, "unknown path")


async def main():
    async with websockets.serve(handler, "localhost", 8765):
        print("Agent relay on ws://localhost:8765  (/browser and /agent)")
        await asyncio.Future()


if __name__ == "__main__":
    asyncio.run(main())
