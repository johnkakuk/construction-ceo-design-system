# Marketing website — UI kit

The episode hub / landing page for Construction CEO. A recreation that composes the
design-system primitives — not new design.

## Files
- `index.html` — mounts the site. Loads `styles.css`, the compiled `_ds_bundle.js`, `data.js`, then `Site.jsx`.
- `Site.jsx` — `SiteHeader`, `Hero` (featured episode on ink), `EpisodeList` (topic-filtered, uses `EpisodeCard`), `Newsletter`, `SiteFooter`, and the sticky `AudioPlayerBar`.
- `data.js` — shared fictional sample content (`window.CCDATA`), also used by the episode kit.

## Interactions
- Play any episode (hero button, card play control) → the sticky player bar appears.
- Click topic tags to filter (visual).
- Scrub the hero waveform / player waveform to move playback position.

## Components used
Logo · Button · IconButton · Input · Tag · Badge · Avatar · Divider · EpisodeCard · PlayButton · Waveform · Timestamp · AudioPlayerBar
