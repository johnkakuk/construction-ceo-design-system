import * as React from 'react';

/**
 * Small status/label pill. Mono micro-type by default; set `mono={false}`
 * for a sentence-case sans chip. Use for episode state, counts, status.
 */
export interface BadgeProps {
  children?: React.ReactNode;
  /** Color tone. @default "neutral" */
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'info' | 'danger' | 'inverse' | 'live';
  /** Fill treatment. @default "soft" */
  variant?: 'soft' | 'solid' | 'outline';
  /** Mono uppercase (true) or sentence-case sans (false). @default true */
  mono?: boolean;
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
