const palette = ['#5b5bff', '#e5484d', '#16a36a', '#d98a06', '#0ea5e9', '#a855f7'];

export default function Avatar({ name = '?', status, size = 36 }) {
  const initials = name.split(' ').filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  const seed = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);

  return (
    <span
      className="ui-avatar"
      title={name}
      style={{ width: size, height: size, fontSize: size * 0.36, background: palette[seed % palette.length] }}
    >
      {initials}
      {status && <span className="ui-avatar__dot" style={{ background: `var(--${status})` }} />}
    </span>
  );
}
