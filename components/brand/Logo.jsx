import React from 'react';

/**
 * Construction CEO — Logo
 * The brand mark, rendered live so it stays crisp wherever the display
 * font loads. Variants: `monogram` (the 2×2 CCEO grid tile), `wordmark`
 * ("CONSTRUCTION CEO." with ochre period), or `lockup` (both).
 * `tone="dark"` flips the wordmark to paper for ink surfaces.
 */
export function Logo({
  variant = 'lockup',     // 'lockup' | 'monogram' | 'wordmark'
  size = 40,              // monogram tile size in px (wordmark scales from it)
  tone = 'auto',          // 'auto' | 'light' | 'dark'
  style,
  ...rest
}) {
  const onDark = tone === 'dark';
  const word = onDark ? 'var(--paper-50)' : 'var(--ink-900)';

  const Mono = (
    <span style={{
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: size,
      height: size,
      background: 'var(--ink-900)',
      borderRadius: 'var(--radius-sm)',
      flex: `0 0 ${size}px`,
      overflow: 'hidden',
    }}>
      <span style={{
        fontFamily: 'var(--font-display)', fontWeight: 900,
        fontSize: size * 0.52, letterSpacing: '-0.07em', lineHeight: 1,
        display: 'inline-flex', marginBottom: size * 0.08,
      }}>
        <span style={{ color: 'var(--paper-50)' }}>C</span>
        <span style={{ color: 'var(--accent)' }}>C</span>
      </span>
      <span style={{ position: 'absolute', left: size * 0.2, right: size * 0.2, bottom: size * 0.16, height: Math.max(2, size * 0.05), background: 'var(--accent)' }} />
    </span>
  );

  if (variant === 'monogram') {
    return <span role="img" aria-label="Construction CEO" style={{ display: 'inline-flex', ...style }} {...rest}>{Mono}</span>;
  }

  const Word = (
    <span style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 900,
      fontSize: size * 0.6,
      lineHeight: 1,
      letterSpacing: '-0.025em',
      color: word,
      whiteSpace: 'nowrap',
    }}>
      CONSTRUCTION&nbsp;CEO<span style={{ color: 'var(--accent)' }}>.</span>
    </span>
  );

  if (variant === 'wordmark') {
    return <span role="img" aria-label="Construction CEO" style={{ display: 'inline-flex', ...style }} {...rest}>{Word}</span>;
  }

  // lockup — monogram + stacked tagline/wordmark
  return (
    <span role="img" aria-label="Construction CEO"
          style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.34, ...style }} {...rest}>
      {Mono}
      <span style={{ display: 'flex', flexDirection: 'column', gap: Math.max(2, size * 0.05) }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontWeight: 500,
          fontSize: Math.max(9, size * 0.2), letterSpacing: '0.14em',
          textTransform: 'uppercase', color: onDark ? 'var(--concrete-300)' : 'var(--steel-500)',
        }}>The podcast for industry leaders</span>
        <span style={{
          fontFamily: 'var(--font-display)', fontWeight: 900,
          fontSize: size * 0.42, lineHeight: 1, letterSpacing: '-0.025em',
          color: word, whiteSpace: 'nowrap',
        }}>CONSTRUCTION&nbsp;CEO<span style={{ color: 'var(--accent)' }}>.</span></span>
      </span>
    </span>
  );
}
