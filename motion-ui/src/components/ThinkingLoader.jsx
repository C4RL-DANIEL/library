import { useEffect, useState } from 'react';

const phases = ['Thinking', 'Searching sources', 'Drafting answer', 'Checking facts'];

export default function ThinkingLoader({ done = false }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (done) return;
    const t = setInterval(() => setI((v) => (v + 1) % phases.length), 1800);
    return () => clearInterval(t);
  }, [done]);

  return (
    <span className="ui-think" role="status">
      {done ? <span className="ui-think__check">✓</span> : <span className="ui-think__ring" />}
      {done ? <span>Done</span> : <span key={i} className="ui-think__label">{phases[i]}</span>}
    </span>
  );
}
