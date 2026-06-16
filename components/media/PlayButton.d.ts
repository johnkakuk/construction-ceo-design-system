import * as React from 'react';

/**
 * Circular play/pause transport control with built-in glyph.
 */
export interface PlayButtonProps {
  /** Toggles glyph between play and pause */
  playing?: boolean;
  /** Diameter in px. @default 56 */
  size?: number;
  /** @default "solid" */
  variant?: 'solid' | 'outline' | 'inverse';
  label?: string;
  /** Fired on click (alias of onClick) */
  onToggle?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function PlayButton(props: PlayButtonProps): JSX.Element;
