import React, { useState } from 'react';

/**
 * Construction CEO — Card
 * Structural surface: tight radius, hairline border, quiet warm shadow.
 * `elevation` sets the resting shadow; `interactive` adds a hover lift.
 * `tone="ink"` flips to a dark panel.
 */
export function Card({
  children,
  tone = 'paper',
  padding = 'md',
  pad,            // alias of padding
  elevation = 'flat',
  interactive = false,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const padKey = pad ?? padding;

  const pads = { none: 0, sm: 'var(--space-4)', md: 'var(--space-6)', lg: 'var(--space-8)' };

  const tones = {
    paper: { background: 'var(--surface-card)', border: '1px solid var(--border)', color: 'var(--text-body)' },
    sunken: { background: 'var(--surface-sunken)', border: '1px solid var(--border-soft)', color: 'var(--text-body)' },
    ink: { background: 'var(--surface-inverse)', border: '1px solid var(--border-on-dark)', color: 'var(--text-on-dark)' },
  };
  const t = tones[tone] || tones.paper;

  const shadows = { flat: 'var(--shadow-xs)', raised: 'var(--shadow-sm)', floating: 'var(--shadow-md)' };
  const restShadow = shadows[elevation] ?? shadows.flat;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: 'var(--radius-md)',
        padding: pads[padKey] ?? pads.md,
        boxShadow: interactive && hover ? 'var(--shadow-md)' : restShadow,
        transform: interactive && hover ? 'translateY(-2px)' : 'none',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'box-shadow var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
        ...t,
        ...(interactive && hover ? { borderColor: 'var(--border-strong)' } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
