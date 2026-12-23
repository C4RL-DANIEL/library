export default function Button({ variant = 'primary', size = 'md', loading = false, icon, children, disabled, ...rest }) {
  return (
    <button
      className={`ui-btn ui-btn--${variant} ui-btn--${size}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="ui-spinner" aria-hidden="true" /> : icon}
      <span>{children}</span>
    </button>
  );
}
