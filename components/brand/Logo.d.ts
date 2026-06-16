import * as React from 'react';

/**
 * Construction CEO logo — geometric monogram + typographic wordmark.
 *
 * @startingPoint section="Brand" subtitle="Monogram, wordmark & full lockup" viewport="700x200"
 */
export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Which form of the mark to render. Default 'lockup'. */
  variant?: 'lockup' | 'monogram' | 'wordmark';
  /** Monogram tile size in px; the wordmark scales from it. Default 28. */
  size?: number;
  /** 'dark' tunes the mark for dark surfaces. Default 'auto' (light). */
  tone?: 'auto' | 'light' | 'dark';
}

export function Logo(props: LogoProps): JSX.Element;
