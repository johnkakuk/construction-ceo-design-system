import * as React from 'react';

/**
 * Audio scrubber drawn as vertical bars. Played portion uses playedColor.
 */
export interface WaveformProps {
  /** Playback fraction 0–1. @default 0.32 */
  progress?: number;
  /** Number of bars. @default 64 */
  bars?: number;
  /** Pixel height. @default 48 */
  height?: number;
  /** Color of played bars. @default "var(--accent)" */
  playedColor?: string;
  /** Color of remaining bars. @default "var(--concrete-200)" */
  trackColor?: string;
  /** Called with a 0–1 fraction when the track is clicked */
  onSeek?: (fraction: number) => void;
  style?: React.CSSProperties;
}

export function Waveform(props: WaveformProps): JSX.Element;
