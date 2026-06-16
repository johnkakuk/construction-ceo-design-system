import React, { useState } from 'react';
import { Avatar } from '../core/Avatar.jsx';
import { Badge } from '../core/Badge.jsx';
import { Tag } from '../core/Tag.jsx';
import { PlayButton } from './PlayButton.jsx';
import { Timestamp } from './Timestamp.jsx';

/**
 * Construction CEO — EpisodeCard
 * The core content unit: one episode as a horizontal list row (default)
 * or a `layout="feature"` portrait card. Composes Avatar, Badge, Tag,
 * PlayButton and Timestamp.
 */
export function EpisodeCard({
  number,
  title,
  guestName,
  guestRole,
  guest,          // alias of guestName
  role,           // alias of guestRole
  company,
  photo,
  durationSeconds,
  duration,       // literal label fallback
  date,
  topics = [],
  isNew = false,
  playing = false,
  layout = 'row',
  onPlay,
  onClick,
  style = {},
  ...rest
}) {
  const gName = guestName ?? guest ?? '';
  const gRole = guestRole ?? [role, company].filter(Boolean).join(', ');
  const dur = durationSeconds != null
    ? <Timestamp seconds={durationSeconds} />
    : (duration ? <Timestamp>{duration}</Timestamp> : null);

  if (layout === 'feature') {
    return (
      <div
        onClick={onClick}
        style={{
          display: 'flex', flexDirection: 'column',
          background: 'var(--surface-card)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)', overflow: 'hidden',
          cursor: onClick ? 'pointer' : 'default', ...style,
        }}
        {...rest}
      >
        <div style={{ position: 'relative', aspectRatio: '16 / 10', background: 'var(--ink-800)' }}>
          {photo ? <img src={photo} alt={gName} style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.05) brightness(0.9)' }} /> : null}
          <span style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(225,175,34,0.22), rgba(22,20,15,0.55))', mixBlendMode: 'multiply' }} />
          <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', gap: 8 }}>
            <Badge tone="inverse">{number}</Badge>
            {isNew ? <Badge tone="accent">New</Badge> : null}
          </div>
          <div style={{ position: 'absolute', bottom: 14, right: 14 }}>
            <PlayButton playing={playing} size={52} onToggle={(e) => { e.stopPropagation(); onPlay && onPlay(); }} />
          </div>
        </div>
        <div style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <h3 style={{ fontSize: 'var(--text-xl)', lineHeight: 'var(--leading-snug)', letterSpacing: '-0.015em', color: 'var(--text-strong)' }}>{title}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <Avatar src={photo} name={gName} size={40} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-strong)' }}>{gName}</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{gRole}</div>
            </div>
          </div>
          {topics.length ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {topics.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          ) : null}
          {dur ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', paddingTop: 'var(--space-2)', borderTop: '1px solid var(--border-soft)' }}>
              {dur}{date ? (<><span style={{ color: 'var(--border-strong)' }}>·</span><Timestamp>{date}</Timestamp></>) : null}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  // row layout (default) — self-contained bordered card
  const [hover, setHover] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 'var(--space-4)',
        padding: 'var(--space-4) var(--space-5)',
        background: 'var(--surface-card)',
        border: `1px solid ${hover && onClick ? 'var(--border-strong)' : 'var(--border)'}`,
        borderRadius: 'var(--radius-md)',
        boxShadow: hover && onClick ? 'var(--shadow-sm)' : 'var(--shadow-xs)',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)',
        ...style,
      }}
      {...rest}
    >
      <PlayButton playing={playing} variant="outline" size={44} onToggle={(e) => { e.stopPropagation(); onPlay && onPlay(); }} />
      <Avatar src={photo} name={gName} size={48} duotone />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-3xs)', letterSpacing: 'var(--tracking-label)', textTransform: 'uppercase', color: 'var(--text-faint)' }}>{number}</span>
          {isNew ? <Badge tone="accent">New</Badge> : null}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontWeight: 'var(--weight-bold)',
          fontSize: 'var(--text-lg)', lineHeight: 'var(--leading-snug)', letterSpacing: '-0.012em',
          color: 'var(--text-strong)', marginBottom: 4,
          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
        }}>{title}</div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {gName}{gRole ? ` — ${gRole}` : ''}
        </div>
        {topics.length ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {topics.slice(0, 3).map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        ) : null}
      </div>
      <div style={{ flex: '0 0 auto', alignSelf: 'flex-start', paddingTop: 4 }}>{dur}</div>
    </div>
  );
}
