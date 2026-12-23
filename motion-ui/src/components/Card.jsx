export default function Card({ title, subtitle, action, footer, children, onClick }) {
  const trackPointer = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      className="ui-card"
      onPointerMove={trackPointer}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && onClick(e) : undefined}
    >
      {(title || action) && (
        <div className="ui-card__head">
          <div>
            {title && <div className="ui-card__title">{title}</div>}
            {subtitle && <div className="ui-card__sub">{subtitle}</div>}
          </div>
          {action}
        </div>
      )}
      <div>{children}</div>
      {footer && <div className="ui-card__foot">{footer}</div>}
    </div>
  );
}
