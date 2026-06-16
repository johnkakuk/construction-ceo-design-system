import * as React from 'react';

/**
 * Icon-only square control. Pass an SVG (Lucide) as children and a
 * descriptive `label` for accessibility.
 */
export interface IconButtonProps {
  children?: React.ReactNode;
  /** @default "ghost" */
  variant?: 'ghost' | 'secondary' | 'accent' | 'inverse';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label (also used as tooltip) */
  label?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function IconButton(props: IconButtonProps): JSX.Element;
