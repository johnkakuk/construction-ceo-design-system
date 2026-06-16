import * as React from 'react';

/**
 * Persistent audio transport for the bottom of the episode page.
 *
 * @startingPoint section="Media" subtitle="Sticky audio player bar" viewport="1000x90"
 */
export interface AudioPlayerBarProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  guest?: string;
  cover?: string;
  playing?: boolean;
  currentSeconds?: number;
  durationSeconds?: number;
  onToggle?: (e: React.MouseEvent) => void;
  onSeek?: (fraction: number) => void;
  /** Playback-speed label, e.g. "1.0×". */
  speed?: string;
  onSpeed?: (e: React.MouseEvent) => void;
}

export function AudioPlayerBar(props: AudioPlayerBarProps): JSX.Element;
