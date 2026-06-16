import React, { useState } from 'react';

/**
 * Construction CEO — Button
 * Squared-off, structural button. Primary uses the copper-ochre accent
 * on ink text; secondary is outlined; ghost is text-only; inverse is the
 * light button for dark surfaces. Restrained motion (no scale bounce).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon = null,
  rightIcon = null,
  iconLeft = null,   // alias
  iconRight = null,  // alias
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const [active, setActive] = useState(false);
  const lIcon = leftIcon ?? iconLeft;
  const rIcon = rightIcon ?? iconRight;

  const sizes = {
    sm: { fontSize: 13, padding: '0 12px', height: 32, gap: 6, radius: 'var(--radius-sm)' },
    md: { fontSize: 14, padding: '0 18px', height: 40, gap: 8, radius: 'var(--radius-sm)' },
    lg: { fontSize: 16, padding: '0 24px', height: 50, gap: 9, radius: 'var(--radius-md)' },
  };
  const s = sizes[size] || sizes.md;

  const variants = {
    primary: {
      background: hover ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--text-on-accent)',
      borderColor: 'transparent',
    },
    secondary: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)',
    },
    ghost: {
      background: hover ? 'var(--surface-sunken)' : 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'transparent',
    },
    inverse: {
      background: hover ? 'var(--paper-0)' : 'var(--paper-50)',
      color: 'var(--ink-900)',
      borderColor: 'transparent',
    },
    danger: {
      background: hover ? 'var(--red-600)' : 'var(--danger)',
      color: 'var(--white)',
      borderColor: 'transparent',
    },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        height: s.height,
        padding: s.padding,
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-sans)',
        fontSize: s.fontSize,
        fontWeight: 'var(--weight-semibold)',
        letterSpacing: '0.01em',
        lineHeight: 1,
        borderRadius: s.radius,
        border: '1px solid transparent',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)',
        transform: active && !disabled ? 'translateY(1px)' : 'none',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        ...(variants[variant] || variants.primary),
        ...style,
      }}
      {...rest}
    >
      {lIcon ? <span style={{ display: 'inline-flex', marginLeft: -2 }}>{lIcon}</span> : null}
      {children}
      {rIcon ? <span style={{ display: 'inline-flex', marginRight: -2 }}>{rIcon}</span> : null}
    </button>
  );
}
