import React from 'react';

/**
 * Construction CEO — Avatar
 * Guest/host portrait. `shape="square"` (editorial, default), `rounded`,
 * or `circle`. `duotone` applies the brand ink/ochre treatment. Falls
 * back to initials on an ink tile.
 */
export function Avatar({
  src,
  name = '',
  size = 48,
  shape = 'square',
  round = false,   // legacy alias → circle
  duotone = false,
  style = {},
  ...rest
}) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const effShape = round ? 'circle' : shape;
  const radius = effShape === 'circle' ? '50%' : effShape === 'rounded' ? 'var(--radius-md)' : 'var(--radius-sm)';

  return (
    <div
      title={name || undefined}
      style={{
        position: 'relative',
        width: size,
        height: size,
        flex: `0 0 ${size}px`,
        borderRadius: radius,
        overflow: 'hidden',
        background: 'var(--ink-700)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
      {...rest}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: duotone ? 'grayscale(1) contrast(1.05) brightness(0.95)' : 'none',
          }}
        />
      ) : (
        <span style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 'var(--weight-bold)',
          fontSize: Math.max(11, size * 0.36),
          letterSpacing: '-0.02em',
          color: 'var(--paper-50)',
        }}>{initials}</span>
      )}
      {duotone && src ? (
        <span style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(160deg, rgba(225,175,34,0.28), rgba(22,20,15,0.42))',
          mixBlendMode: 'multiply',
        }} />
      ) : null}
    </div>
  );
}
