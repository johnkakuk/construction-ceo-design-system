import React, { useState } from 'react';

/**
 * Construction CEO — PlayButton
 * Circular transport control with built-in play / pause glyph.
 * `variant="solid"` is the ochre hero button; `outline` for inline use;
 * `inverse` on dark. Controlled via `playing`; fires `onToggle`/`onClick`.
 */
export function PlayButton({
  playing = false,
  size = 56,
  variant = 'solid',
  label,
  onToggle,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const handle = (e) => { if (onToggle) onToggle(e); if (onClick) onClick(e); };

  const variants = {
    solid: { background: hover ? 'var(--accent-hover)' : 'var(--accent)', color: 'var(--ink-950)', border: 'none' },
    outline: { background: hover ? 'var(--surface-sunken)' : 'var(--surface-raised)', color: 'var(--ink-900)', border: '1.5px solid var(--border-strong)' },
    inverse: { background: hover ? 'var(--paper-0)' : 'var(--paper-50)', color: 'var(--ink-950)', border: 'none' },
  };

  const glyph = size * 0.4;

  return (
    <button
      type="button"
      aria-label={label || (playing ? 'Pause' : 'Play')}
      onClick={handle}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        borderRadius: '50%',
        cursor: 'pointer',
        boxShadow: variant === 'solid' ? 'var(--shadow-sm)' : 'none',
        transition: 'background var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
        transform: hover ? 'scale(1.03)' : 'scale(1)',
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {playing ? (
        <svg width={glyph} height={glyph} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="5" y="3" width="5" height="18" rx="1" />
          <rect x="14" y="3" width="5" height="18" rx="1" />
        </svg>
      ) : (
        <svg width={glyph} height={glyph} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: size * 0.04 }}>
          <path d="M6 4.5v15a1 1 0 0 0 1.5.87l12.5-7.5a1 1 0 0 0 0-1.74L7.5 3.63A1 1 0 0 0 6 4.5Z" />
        </svg>
      )}
    </button>
  );
}
