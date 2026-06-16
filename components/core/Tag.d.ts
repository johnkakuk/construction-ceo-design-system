import * as React from 'react';

/**
 * Topic/category chip. Static for labelling, or pass `onClick` for filter
 * rows; `active` fills ochre; `removable` adds a × calling `onRemove`.
 */
export interface TagProps {
  children?: React.ReactNode;
  /** Selected/filled state */
  active?: boolean;
  /** Alias of active */
  selected?: boolean;
  /** Shows a × remove affordance */
  removable?: boolean;
  onRemove?: () => void;
  onClick?: (e: React.MouseEvent<HTMLSpanElement>) => void;
  style?: React.CSSProperties;
}

export function Tag(props: TagProps): JSX.Element;
