import * as React from 'react';

/**
 * Guest/host portrait. Square (editorial) by default, `rounded`, or
 * `circle`. `duotone` applies the brand ink/ochre treatment. Initials
 * fallback when no `src`.
 */
export interface AvatarProps {
  src?: string;
  /** Full name — drives alt text and initials fallback */
  name?: string;
  /** Pixel size (width = height). @default 48 */
  size?: number;
  /** @default "square" */
  shape?: 'square' | 'rounded' | 'circle';
  /** Legacy alias → circle */
  round?: boolean;
  duotone?: boolean;
  style?: React.CSSProperties;
}

export function Avatar(props: AvatarProps): JSX.Element;
