import React from 'react';

/**
 * Construction CEO — Badge
 * Small status/label pill. Mono micro-type by default (uppercase,
 * tracked); set `mono={false}` for a sentence-case sans chip. Variants:
 * `soft` (default wash), `solid` (filled), `outline`.
 */
export function Badge({
  children,
  tone = 'neutral',
  variant = 'soft',
  mono = true,
  style = {},
  ...rest
}) {
  const palette = {
    accent: { fg: 'var(--ochre-700)', bg: 'var(--accent-soft)', bd: 'var(--accent-border)', solidBg: 'var(--accent)', solidFg: 'var(--text-on-accent)' },
    neutral: { fg: 'var(--text-muted)', bg: 'var(--surface-sunken)', bd: 'var(--border)', solidBg: 'var(--ink-800)', solidFg: 'var(--paper-50)' },
    success: { fg: 'var(--green-600)', bg: 'var(--success-bg)', bd: 'rgba(66,122,92,0.25)', solidBg: 'var(--green-500)', solidFg: 'var(--white)' },
    warning: { fg: 'var(--orange-600)', bg: 'var(--warning-bg)', bd: 'rgba(184,116,58,0.35)', solidBg: 'var(--orange-500)', solidFg: 'var(--white)' },
    info: { fg: 'var(--steelblue-600)', bg: 'var(--info-bg)', bd: 'rgba(78,103,124,0.25)', solidBg: 'var(--steelblue-500)', solidFg: 'var(--white)' },
    danger: { fg: 'var(--red-600)', bg: 'var(--danger-bg)', bd: 'rgba(168,54,46,0.22)', solidBg: 'var(--danger)', solidFg: 'var(--white)' },
    inverse: { fg: 'var(--paper-50)', bg: 'var(--ink-800)', bd: 'var(--border-on-dark)', solidBg: 'var(--ink-900)', solidFg: 'var(--paper-50)' },
    live: { fg: 'var(--white)', bg: 'var(--red-500)', bd: 'transparent', solidBg: 'var(--red-500)', solidFg: 'var(--white)' },
  };
  const p = palette[tone] || palette.neutral;

  let look;
  if (variant === 'solid' || tone === 'live') {
    look = { color: p.solidFg, background: p.solidBg, borderColor: 'transparent' };
  } else if (variant === 'outline') {
    look = { color: p.fg, background: 'transparent', borderColor: p.bd };
  } else {
    look = { color: p.fg, background: p.bg, borderColor: p.bd };
  }

  const typeStyle = mono
    ? { fontFamily: 'var(--font-mono)', fontSize: 'var(--text-3xs)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase' }
    : { fontFamily: 'var(--font-sans)', fontSize: 'var(--text-2xs)', letterSpacing: '0.01em', textTransform: 'none' };

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 22,
        padding: '0 9px',
        fontWeight: 'var(--weight-medium)',
        lineHeight: 1,
        borderRadius: 'var(--radius-xs)',
        border: '1px solid',
        whiteSpace: 'nowrap',
        ...typeStyle,
        ...look,
        ...style,
      }}
      {...rest}
    >
      {tone === 'live' ? (
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor' }} />
      ) : null}
      {children}
    </span>
  );
}
