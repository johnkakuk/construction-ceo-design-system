import React from 'react';

/** Switch — binary toggle. Ochre when on. Controlled via `checked`/`onChange`. */
export function Switch({
  checked = false,
  onChange,
  disabled = false,
  label,
  id,
  style,
  ...rest
}) {
  const reactId = React.useId();
  const swId = id || reactId;
  const W = 40, H = 22, knob = 16;

  const toggle = () => { if (!disabled && onChange) onChange(!checked); };

  return (
    <label htmlFor={swId} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, ...style }}>
      <button
        id={swId} type="button" role="switch" aria-checked={checked} disabled={disabled}
        onClick={toggle}
        style={{
          width: W, height: H, padding: 0, flex: '0 0 auto',
          borderRadius: 'var(--radius-pill)',
          border: `1px solid ${checked ? 'var(--ochre-600)' : 'var(--border-strong)'}`,
          background: checked ? 'var(--ochre-500)' : 'var(--surface-sunken)',
          position: 'relative', cursor: 'inherit',
          transition: 'background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)',
        }}
        {...rest}
      >
        <span style={{
          position: 'absolute', top: '50%', left: checked ? W - knob - 4 : 3,
          width: knob, height: knob, borderRadius: '50%',
          background: checked ? 'var(--ink-900)' : 'var(--white)',
          boxShadow: 'var(--shadow-sm)',
          transform: 'translateY(-50%)',
          transition: 'left var(--duration-base) var(--ease-out)',
        }} />
      </button>
      {label && <span style={{ fontFamily: 'var(--font-sans)', fontSize: 14, color: 'var(--text-primary)' }}>{label}</span>}
    </label>
  );
}
