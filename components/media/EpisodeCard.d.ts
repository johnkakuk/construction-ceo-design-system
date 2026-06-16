import * as React from 'react';

/**
 * Core content unit for Construction CEO — an episode as a horizontal
 * list row (default) or a `feature` portrait card. Composes Avatar,
 * Badge, Tag, PlayButton and Timestamp.
 *
 * @startingPoint section="Media" subtitle="Episode card (row + feature)" viewport="700x180"
 */
export interface EpisodeCardProps {
  /** Episode label, e.g. "S4 · E12" or "112" */
  number: number | string;
  title: string;
  /** Guest name */
  guestName?: string;
  /** Guest role/title */
  guestRole?: string;
  /** Alias of guestName */
  guest?: string;
  /** Alias of guestRole */
  role?: string;
  company?: string;
  /** Guest/episode photo URL (rendered duotone) */
  photo?: string;
  /** Duration in seconds (auto-formatted) */
  durationSeconds?: number;
  /** Literal duration label (fallback if no durationSeconds) */
  duration?: string;
  date?: string;
  topics?: string[];
  isNew?: boolean;
  playing?: boolean;
  /** @default "row" */
  layout?: 'row' | 'feature';
  onPlay?: () => void;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  style?: React.CSSProperties;
}

export function EpisodeCard(props: EpisodeCardProps): JSX.Element;
