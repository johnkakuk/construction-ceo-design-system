import * as React from 'react';

/**
 * Structural surface card — tight radius, hairline border, quiet shadow.
 *
 * @startingPoint section="Core" subtitle="Surface card + tones" viewport="700x220"
 */
export interface CardProps {
  children?: React.ReactNode;
  /** @default "paper" */
  tone?: 'paper' | 'sunken' | 'ink';
  /** Inner padding. @default "md" */
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Alias of padding */
  pad?: 'none' | 'sm' | 'md' | 'lg';
  /** Resting shadow depth. @default "flat" */
  elevation?: 'flat' | 'raised' | 'floating';
  /** Adds hover lift for clickable cards */
  interactive?: boolean;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): JSX.Element;
