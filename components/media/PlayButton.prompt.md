Circular transport control with a built-in play/pause glyph.

```jsx
const [playing, setPlaying] = useState(false);
<PlayButton playing={playing} onToggle={() => setPlaying(p => !p)} size={64} />
<PlayButton variant="outline" size={40} />
```

Variants: `solid` (ochre hero), `outline` (inline on cards), `inverse` (on dark). Controlled via `playing`; handle `onToggle` (or `onClick`).
