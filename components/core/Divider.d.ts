import * as React from 'react';

/** Hairline rule. Optional mono label for section breaks; vertical variant for inline separators. */
export interface DividerProps extends React.HTMLAttributes<HTMLElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Centered mono-uppercase label between two rules. */
  label?: string;
  /** Inset the horizontal rule by 16px on each side. */
  inset?: boolean;
}

export function Divider(props: DividerProps): JSX.Element;
