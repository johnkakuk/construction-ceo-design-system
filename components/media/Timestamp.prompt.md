Mono time value for durations, chapter marks and clickable transcript cues.

```jsx
<Timestamp seconds={2880} />           {/* → 48:00 */}
<Timestamp seconds={724} onClick={() => seek(724)} />  {/* clickable cue */}
<Timestamp variant="chip">LIVE</Timestamp>
```

Pass `seconds` to auto-format (m:ss or h:mm:ss) or `children` for a literal. `onClick` makes it a clickable ochre cue. Tabular numerals keep times aligned.
