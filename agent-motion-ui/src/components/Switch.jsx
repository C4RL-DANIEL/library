import { useState } from 'react';

export default function Switch({ checked, defaultChecked = false, onChange, label }) {
  const [inner, setInner] = useState(defaultChecked);
  const isOn = checked ?? inner;

  const toggle = () => {
    const next = !isOn;
    setInner(next);
    onChange?.(next);
  };

  return (
    <button type="button" role="switch" aria-checked={isOn} aria-label={label} className="ui-switch" onClick={toggle}>
      <span className="ui-switch__thumb" />
    </button>
  );
}
