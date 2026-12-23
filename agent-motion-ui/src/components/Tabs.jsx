import { useLayoutEffect, useRef, useState } from 'react';

export default function Tabs({ tabs, defaultValue, onChange }) {
  const [active, setActive] = useState(defaultValue ?? tabs[0].value);
  const refs = useRef({});
  const [line, setLine] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const el = refs.current[active];
    if (el) setLine({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  const pick = (value) => {
    setActive(value);
    onChange?.(value);
  };

  return (
    <div className="ui-tabs" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.value}
          ref={(el) => { refs.current[t.value] = el; }}
          role="tab"
          aria-selected={t.value === active}
          className="ui-tab"
          onClick={() => pick(t.value)}
        >
          {t.label}
        </button>
      ))}
      <span className="ui-tabs__line" style={{ left: line.left, width: line.width }} />
    </div>
  );
}
