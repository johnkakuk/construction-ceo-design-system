import React from 'react';

/**
 * Divider — hairline rule. Optional centered label (mono eyebrow) for section
 * breaks. Vertical orientation available for inline separators.
 */
export function Divider({
  orientation = 'horizontal',  // 'horizontal' | 'vertical'
  label,
  inset = false,
  style,
  ...rest
}) {
  if (orientation === 'vertical') {
    return (
      <span
        role="separator" aria-orientation="vertical"
        style={{
          display: 'inline-block', width: 1, alignSelf: 'stretch',
          background: 'var(--border-default)', margin: '0 12px', ...style,
        }}
        {...rest}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        style={{ display: 'flex', alignItems: 'center', gap: 14, ...style }}
        {...rest}
      >
        <span style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
          letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-muted)',
        }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: 'var(--border-default)' }} />
      </div>
    );
  }

  return (
    <hr
      style={{
        border: 'none', height: 1, margin: 0,
        background: 'var(--border-default)',
        marginLeft: inset ? 16 : 0, marginRight: inset ? 16 : 0,
        ...style,
      }}
      {...rest}
    />
  );
}
