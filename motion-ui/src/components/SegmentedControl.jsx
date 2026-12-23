export default function SegmentedControl({ options, value, onChange }) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  return (
    <div className="ui-seg" role="group" style={{ '--n': options.length, '--i': index }}>
      <span className="ui-seg__ind" />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          className="ui-seg__btn"
          aria-pressed={o.value === value}
          onClick={() => onChange?.(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
