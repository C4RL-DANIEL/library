export default function Badge({ tone = 'neutral', live = false, children }) {
  return (
    <span className={`ui-badge ui-badge--${tone}`}>
      <span className={`ui-badge__dot${live ? ' ui-badge__dot--live' : ''}`} />
      {children}
    </span>
  );
}
