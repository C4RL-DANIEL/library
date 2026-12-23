import { useId } from 'react';

export default function TextField({ label, hint, error, id, ...rest }) {
  const generated = useId();
  const fid = id || `tf-${generated}`;

  return (
    <div className={`ui-field${error ? ' ui-field--error' : ''}`}>
      <div className="ui-field__wrap">
        <input
          id={fid}
          className="ui-input"
          placeholder=" "
          aria-invalid={!!error}
          aria-describedby={`${fid}-msg`}
          {...rest}
        />
        <label htmlFor={fid} className="ui-field__label">{label}</label>
      </div>
      <div id={`${fid}-msg`} className="ui-field__msg">{error || hint}</div>
    </div>
  );
}
