import React from 'react';

/**
 * Tabs — underline-style section switcher. Controlled or uncontrolled.
 * items: [{ id, label, badge? }].
 */
export function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style,
  ...rest
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.id);
  const active = value !== undefined ? value : internal;

  const select = (id) => { if (value === undefined) setInternal(id); onChange && onChange(id); };

  return (
    <div role="tablist" style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border-default)', ...style }} {...rest}>
      {items.map((it) => {
        const isActive = it.id === active;
        return (
          <button
            key={it.id} role="tab" aria-selected={isActive} type="button"
            onClick={() => select(it.id)}
            style={{
              position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 14px', marginBottom: -1,
              border: 'none', background: 'transparent', cursor: 'pointer',
              fontFamily: 'var(--font-sans)', fontSize: 14,
              fontWeight: isActive ? 700 : 500,
              color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
              borderBottom: `2px solid ${isActive ? 'var(--ink-900)' : 'transparent'}`,
              transition: 'color var(--duration-fast) var(--ease-standard)',
            }}
          >
            {it.label}
            {it.badge != null && (
              <span style={{
                fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500,
                padding: '1px 6px', borderRadius: 'var(--radius-sm)',
                background: isActive ? 'var(--ink-900)' : 'var(--surface-sunken)',
                color: isActive ? 'var(--paper)' : 'var(--text-muted)',
              }}>{it.badge}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
