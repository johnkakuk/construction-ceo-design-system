import React, { useState } from 'react';

/**
 * Construction CEO — Tag
 * Topic/category chip (e.g. "Preconstruction", "Risk", "Labor").
 * Pill, sentence-case sans, subtle border. Pass `onClick` for filter
 * behaviour; `active` fills ochre; `removable` adds a × that calls
 * `onRemove`.
 */
export function Tag({
  children,
  active = false,
  selected = false,   // alias of active
  removable = false,
  onRemove,
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = useState(false);
  const isActive = active || selected;
  const interactive = !!onClick || removable;

  const resting = {
    color: 'var(--text-body)',
    background: 'transparent',
    borderColor: 'var(--border-strong)',
  };
  const activeStyle = {
    color: 'var(--text-on-accent)',
    background: 'var(--accent)',
    borderColor: 'var(--accent)',
  };
  const hoverStyle = !!onClick && !isActive
    ? { background: 'var(--surface-sunken)', borderColor: 'var(--steel-400)' }
    : {};

  return (
    <span
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        height: 28,
        padding: removable ? '0 8px 0 12px' : '0 12px',
        fontFamily: 'var(--font-sans)',
        fontSize: 'var(--text-2xs)',
        fontWeight: 'var(--weight-medium)',
        letterSpacing: '0.01em',
        lineHeight: 1,
        borderRadius: 'var(--radius-pill)',
        border: '1px solid',
        cursor: interactive ? 'pointer' : 'default',
        transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out)',
        ...(isActive ? activeStyle : resting),
        ...(hover ? hoverStyle : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
      {removable ? (
        <button
          type="button"
          aria-label="Remove"
          onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }}
          style={{
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            width: 16, height: 16, padding: 0, marginLeft: 1,
            border: 'none', borderRadius: '50%', cursor: 'pointer',
            background: 'transparent', color: 'currentColor', opacity: 0.6,
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = 1; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = 0.6; }}
        >
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <line x1="5" y1="5" x2="19" y2="19" /><line x1="19" y1="5" x2="5" y2="19" />
          </svg>
        </button>
      ) : null}
    </span>
  );
}
