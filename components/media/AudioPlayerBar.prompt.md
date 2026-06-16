Persistent audio transport — pin to the bottom of the episode page.

```jsx
<AudioPlayerBar
  title="The margin is in the schedule" guest="Dana Whitfield"
  playing={p} currentSeconds={724} durationSeconds={4380}
  onToggle={toggle} onSeek={seek} speed="1.25×" onSpeed={cycle}
/>
```

Composes PlayButton, Waveform, Timestamp, IconButton. Sits on `--surface-card` with a top border + lift; works on light or dark (`theme-dark`) containers.
