# Agent-controlled motion UI

React + Framer Motion front end, canvas and SVG motion graphics, and a Python relay
that lets AI agents move the on-screen pointer, click, type, and speak through the page.

## 1. Run the UI

    npm install
    npm run dev

Open the URL it prints (usually http://localhost:5173).

## 2. Run the relay

    pip install -r agent/requirements.txt
    python agent/server.py

The header badge turns green when the browser connects to the relay.

## 3. Drive it

Scripted agent (no API key):

    python agent/agent_demo.py

Claude agent (uses the Messages API with a tool):

    export ANTHROPIC_API_KEY=your-key
    python agent/agent_llm.py

Or set your own goal:

    GOAL="Submit the form with ada@example.com" python agent/agent_llm.py

## Command protocol

| type      | fields            | effect                                         |
|-----------|-------------------|------------------------------------------------|
| move      | target            | glides the pointer along a curve to the element |
| click     | target            | moves, presses with a ripple, then clicks       |
| type      | target, text      | moves, focuses, and types one character at a time |
| highlight | target            | pulses a glow around the element                |
| say       | text              | changes the kinetic typography line             |

Any element with `data-agent-id` is controllable. `data-agent-label` sets the name the agent sees.

## Files

- src/agent/useAgentController.js: command queue, pointer path, WebSocket client
- src/agent/AgentCursor.jsx: the visible pointer and click ripple
- src/components/KineticText.jsx: per-letter spring typography with blur-in and hover weight shift
- src/components/ParticleField.jsx: canvas particles driven by agent activity
- src/components/Orb.jsx: SVG shape morphing and spin
- src/components/AgentTimeline.jsx: animated action log
- agent/server.py, agent/agent_demo.py, agent/agent_llm.py: Python relay and agents
