import { useCallback, useEffect, useRef, useState } from 'react';
import { animate, useMotionValue } from 'framer-motion';

const WS_URL = 'ws://localhost:8765/browser';
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function bezier(t, p0, p1, p2) {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

function findEl(id) {
  return document.querySelector(`[data-agent-id="${CSS.escape(id)}"]`);
}

// Native setter so React's onChange fires for controlled inputs.
function setNativeValue(el, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set;
  setter.call(el, value);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}

function manifest() {
  return [...document.querySelectorAll('[data-agent-id]')].map((el) => ({
    id: el.dataset.agentId,
    label: el.dataset.agentLabel || el.textContent.trim().slice(0, 60),
    kind: el.tagName.toLowerCase(),
  }));
}

function describe(cmd) {
  return `${cmd.type}${cmd.target ? ` ${cmd.target}` : ''}${cmd.text ? ` "${cmd.text}"` : ''}`;
}

export function useAgentController() {
  const startX = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  const startY = typeof window !== 'undefined' ? window.innerHeight / 2 : 0;
  const x = useMotionValue(startX);
  const y = useMotionValue(startY);
  const pos = useRef({ x: startX, y: startY });

  const [pressed, setPressed] = useState(false);
  const [ripple, setRipple] = useState(null);
  const [speech, setSpeech] = useState('Ready when you are.');
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('offline');

  const wsRef = useRef(null);
  const chain = useRef(Promise.resolve());
  const pending = useRef(0);

  const send = (msg) => {
    const ws = wsRef.current;
    if (ws && ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
  };

  // Move the pointer along a curved path to the center of an element.
  const moveTo = (el) => new Promise((resolve) => {
    const r = el.getBoundingClientRect();
    const end = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    const start = { ...pos.current };
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const dist = Math.hypot(dx, dy);
    const ctrl = { x: (start.x + end.x) / 2 - dy * 0.2, y: (start.y + end.y) / 2 + dx * 0.2 };
    const duration = Math.min(1.2, Math.max(0.35, dist / 900));
    animate(0, 1, {
      duration,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (t) => {
        const p = bezier(t, start, ctrl, end);
        pos.current = p;
        x.set(p.x);
        y.set(p.y);
      },
      onComplete: resolve,
    });
  });

  const execute = async (cmd) => {
    const el = cmd.target ? findEl(cmd.target) : null;
    if (cmd.target && !el) throw new Error(`No element with id "${cmd.target}"`);

    switch (cmd.type) {
      case 'move':
        await moveTo(el);
        break;
      case 'click':
        await moveTo(el);
        setPressed(true);
        setRipple({ x: pos.current.x, y: pos.current.y, key: Date.now() });
        await wait(120);
        setPressed(false);
        el.click();
        setTimeout(() => setRipple(null), 600);
        break;
      case 'type':
        await moveTo(el);
        el.focus();
        for (const ch of cmd.text ?? '') {
          setNativeValue(el, el.value + ch);
          await wait(55);
        }
        break;
      case 'highlight':
        el.animate(
          [
            { boxShadow: '0 0 0 0 rgba(91,91,255,0.6)' },
            { boxShadow: '0 0 0 14px rgba(91,91,255,0)' },
          ],
          { duration: 900, easing: 'ease-out' }
        );
        await wait(900);
        break;
      case 'say':
        setSpeech(cmd.text ?? '');
        await wait(400);
        break;
      default:
        throw new Error(`Unknown command "${cmd.type}"`);
    }
  };

  const enqueue = useCallback((cmd) => {
    pending.current += 1;
    setBusy(true);
    const id = cmd.id ?? crypto.randomUUID();
    chain.current = chain.current
      .then(async () => {
        setLog((list) => [...list, { id, label: describe(cmd), status: 'running' }]);
        let ok = true;
        let error;
        try {
          await execute(cmd);
        } catch (e) {
          ok = false;
          error = e.message;
        }
        setLog((list) => list.map((s) => (s.id === id ? { ...s, status: ok ? 'done' : 'failed' } : s)));
        send({ type: 'done', id, ok, error });
      })
      .finally(() => {
        pending.current -= 1;
        if (pending.current === 0) setBusy(false);
      });
    return chain.current;
  }, []);

  const say = useCallback((text) => setSpeech(text), []);

  // WebSocket connection to the Python relay, with automatic reconnect.
  useEffect(() => {
    let closed = false;
    let retry;
    const connect = () => {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;
      ws.onopen = () => {
        setStatus('connected');
        ws.send(JSON.stringify({ type: 'manifest', elements: manifest() }));
      };
      ws.onmessage = (e) => {
        const msg = JSON.parse(e.data);
        if (msg.type === 'command') enqueue(msg.command);
      };
      ws.onclose = () => {
        setStatus('offline');
        if (!closed) retry = setTimeout(connect, 2000);
      };
      ws.onerror = () => ws.close();
    };
    connect();
    return () => {
      closed = true;
      clearTimeout(retry);
      wsRef.current?.close();
    };
  }, [enqueue]);

  useEffect(() => {
    window.agent = { enqueue, say };
  }, [enqueue, say]);

  return { x, y, pressed, ripple, speech, log, busy, status, enqueue, say };
}
