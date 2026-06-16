Audio scrubber drawn as vertical bars — the played portion fills ochre.

```jsx
<Waveform progress={0.42} onSeek={setProgress} />
<Waveform progress={0.1} bars={48} height={40}
  playedColor="var(--ochre-500)" trackColor="rgba(246,244,238,0.28)" />
```

Deterministic bar heights (stable across renders). Pass `onSeek` to make it clickable. Override `playedColor`/`trackColor` on dark hero panels.
