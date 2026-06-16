import React from 'react';

/** Checkbox — squared, ink/ochre check. Controlled via `checked`/`onChange`. */
export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const reactId = React.useId();
  const cbId = id || reactId;
  const on = checked || indeterminate;

  return (
    <label htmlFor={cbId} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <button
        id={cbId} type="button" role="checkbox" aria-checked={indeterminate ? 'mixed' : checked} disabled={disabled}
        onClick={() => { if (!disabled && onChange) onChange(!checked); }}
        style={{
          width: 20, height: 20, flex: '0 0 auto', padding: 0,
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: 'var(--radius-xs)',
          border: `1.5px solid ${on ? 'var(--ochre-600)' : 'var(--border-strong)'}`,
          background: on ? 'var(--ochre-500)' : 'var(--surface-card)',
          cursor: 'inherit',
          transition: 'background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)',
        }}
        {...rest}
      >
        {indeterminate ? (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--ink-900)" strokeWidth="3.5" strokeLinecap="round"><path d="M5 12h14" /></svg>
        ) : checked ? (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--ink-900)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
        ) : null}
      </button>
      {label && <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-primary)' }}>{label}</span>}
    </label>
  );
}
