export default function BlurText({ text, stagger = 70, as: Tag = 'span' }) {
  return (
    <Tag aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i} className="ui-blur-word" aria-hidden="true" style={{ animationDelay: `${i * stagger}ms` }}>
          {word}
          {' '}
        </span>
      ))}
    </Tag>
  );
}
