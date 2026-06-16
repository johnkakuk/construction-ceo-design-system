import React from 'react';

/**
 * Input — single-line text field. Hairline border, ochre focus ring, optional
 * leading icon and label/hint.
 */
export function Input({
  label,
  hint,
  error,
  leadingIcon,
  trailingSlot,
  size = 'md',     // 'sm' | 'md' | 'lg'
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const reactId = React.useId();
  const inputId = id || reactId;
  const dims = { sm: { h: 36, fs: 13 }, md: { h: 42, fs: 14 }, lg: { h: 50, fs: 16 } }[size];

  const borderColor = error ? 'var(--danger)' : focus ? 'var(--ochre-500)' : 'var(--border-default)';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontFamily: 'var(--font-sans)', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{label}</label>
      )}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        height: dims.h, padding: '0 12px',
        background: 'var(--surface-card)',
        border: `1px solid ${borderColor}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: focus ? 'var(--shadow-focus)' : 'none',
        transition: 'border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)',
      }}>
        {leadingIcon && <span style={{ display: 'inline-flex', color: 'var(--text-muted)' }}>{leadingIcon}</span>}
        <input
          id={inputId}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          {...rest}
          style={{
            flex: 1, minWidth: 0, height: '100%',
            border: 'none', outline: 'none', background: 'transparent',
            fontFamily: 'var(--font-sans)', fontSize: dims.fs, color: 'var(--text-primary)',
          }}
        />
        {trailingSlot && <span style={{ display: 'inline-flex' }}>{trailingSlot}</span>}
      </div>
      {(hint || error) && (
        <span style={{ fontSize: 12, color: error ? 'var(--danger)' : 'var(--text-muted)' }}>{error || hint}</span>
      )}
    </div>
  );
}
