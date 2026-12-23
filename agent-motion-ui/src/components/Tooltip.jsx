import { useEffect, useRef, useState, useId } from 'react';

export default function Tooltip({ content, children }) {
  const [open, setOpen] = useState(false);
  const timer = useRef();
  const id = useId();

  const show = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), 350);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <span
      className="ui-tip-wrap"
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={() => setOpen(true)}
      onBlur={hide}
      onKeyDown={(e) => e.key === 'Escape' && hide()}
      aria-describedby={open ? id : undefined}
    >
      {children}
      <span id={id} role="tooltip" className="ui-tip" data-open={open}>
        {content}
      </span>
    </span>
  );
}
