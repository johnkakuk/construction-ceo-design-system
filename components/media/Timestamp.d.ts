import * as React from 'react';

/**
 * Mono time value. Pass `seconds` to auto-format, or `children` for a
 * literal label. With `onClick` it renders as a clickable ochre cue.
 */
export interface TimestampProps {
  /** Seconds to auto-format as m:ss or h:mm:ss */
  seconds?: number;
  children?: React.ReactNode;
  /** @default "plain" */
  variant?: 'plain' | 'chip' | 'link';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function Timestamp(props: TimestampProps): JSX.Element;
