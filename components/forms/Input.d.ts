import * as React from 'react';

/** Single-line text field with optional label, hint, error and leading icon. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  /** Error message — turns the field red and replaces the hint. */
  error?: string;
  leadingIcon?: React.ReactNode;
  /** Node rendered at the trailing edge (e.g. a unit, a button). */
  trailingSlot?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export function Input(props: InputProps): JSX.Element;
