import React, { useState } from 'react';

/**
 * Construction CEO — Timestamp
 * Mono time value for durations, chapter marks, and transcript cues.
 * Pass `seconds` to auto-format (m:ss or h:mm:ss), or `children` for a
 * literal label. With `onClick` it becomes a clickable ochre cue.
 */
export function Timestamp({ seconds, children, variant = 'plain', onClick, style = {}, ...rest }) {
  const [hover, setHover] = useState(false);

  const fmt = (s) => {
    s = Math.max(0, Math.round(s));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
  };

  const label = seconds !== undefined && seconds !== null ? fmt(seconds) : children;

  const base = {
    fontFamily: 'var(--font-mono)',
    fontSize: 'var(--text-2xs)',
    fontWeight: 'var(--weight-medium)',
    letterSpacing: '0.02em',
    fontVariantNumeric: 'tabular-nums',
    lineHeight: 1,
  };

  if (variant === 'chip') {
    return (
      <span style={{
        ...base, display: 'inline-flex', alignItems: 'center', height: 20, padding: '0 7px',
        borderRadius: 'var(--radius-xs)', background: 'var(--surface-sunken)',
        border: '1px solid var(--border)', color: 'var(--text-muted)', ...style,
      }} {...rest}>{label}</span>
    );
  }

  if (onClick || variant === 'link') {
    return (
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          ...base, appearance: 'none', border: 'none', background: 'none',
          cursor: 'pointer', padding: 0,
          color: hover ? 'var(--ochre-600)' : 'var(--ochre-700)',
          ...style,
        }}
        {...rest}
      >{label}</button>
    );
  }

  return <span style={{ ...base, color: 'var(--text-muted)', ...style }} {...rest}>{label}</span>;
}
