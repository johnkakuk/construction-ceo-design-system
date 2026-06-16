import * as React from 'react';

/** Native select styled to match Input. Provide `options` or `<option>` children. */
export interface SelectOption { value: string; label: string; }
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  options?: SelectOption[];
  size?: 'sm' | 'md' | 'lg';
}

export function Select(props: SelectProps): JSX.Element;
