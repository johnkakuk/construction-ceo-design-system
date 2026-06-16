import React from 'react';

/** Select — native dropdown styled to match Input. Pass options or children. */
export function Select({
  label,
  hint,
  options,           // [{value,label}] OR use children <option>
  size = 'md',
  id,
  children,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const selId = id || reactId;
  const dims = { sm: 36, md: 42, lg: 50 }[size];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && <label htmlFor={selId} style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600 }}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        <select
          id={selId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          {...rest}
          style={{
            appearance: 'none', WebkitAppearance: 'none',
            width: '100%', height: dims, padding: '0 36px 0 12px',
            background: 'var(--surface-card)',
            border: `1px solid ${focus ? 'var(--ochre-500)' : 'var(--border-default)'}`,
            borderRadius: 'var(--radius-md)',
            boxShadow: focus ? 'var(--shadow-focus)' : 'none',
            fontFamily: 'var(--font-sans)', fontSize: size === 'sm' ? 13 : 14, color: 'var(--text-primary)',
            cursor: 'pointer', outline: 'none',
            transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)',
          }}
        >
          {options ? options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>) : children}
        </select>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
             style={{ position: 'absolute', right: 12, pointerEvents: 'none' }}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>
      {hint && <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{hint}</span>}
    </div>
  );
}
