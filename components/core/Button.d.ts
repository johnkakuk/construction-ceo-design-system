import * as React from 'react';

/**
 * Primary action button for Construction CEO. Squared, structural,
 * copper-ochre primary. Use `secondary` for outlined, `ghost` for
 * low-emphasis, `inverse` on dark surfaces.
 *
 * @startingPoint section="Core" subtitle="Button variants & sizes" viewport="700x160"
 */
export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual emphasis. @default "primary" */
  variant?: 'primary' | 'secondary' | 'ghost' | 'inverse' | 'danger';
  /** @default "md" */
  size?: 'sm' | 'md' | 'lg';
  /** Icon element rendered before the label */
  leftIcon?: React.ReactNode;
  /** Icon element rendered after the label */
  rightIcon?: React.ReactNode;
  /** @deprecated alias of leftIcon */
  iconLeft?: React.ReactNode;
  /** @deprecated alias of rightIcon */
  iconRight?: React.ReactNode;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

export function Button(props: ButtonProps): JSX.Element;
