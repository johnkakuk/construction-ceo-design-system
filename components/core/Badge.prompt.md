Small status/label pill in mono micro-type (uppercase, tracked) by default.

```jsx
<Badge tone="accent">New</Badge>
<Badge tone="neutral" variant="outline">S4 · E12</Badge>
<Badge tone="live">Live</Badge>
<Badge tone="inverse" mono={false}>Premium</Badge>
```

Tones: `neutral`, `accent` (ochre), `success`, `warning`, `info`, `danger`, `inverse`, `live` (red w/ dot). Variants: `soft` (wash, default), `solid` (filled), `outline`. Set `mono={false}` for a sentence-case chip.
