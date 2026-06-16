# Episode page — UI kit

The full episode view: player, show notes, chapters, and transcript. A recreation that
composes design-system primitives.

## Files
- `index.html` — loads `styles.css`, `_ds_bundle.js`, the shared `../website/data.js`, then `Episode.jsx`.
- `Episode.jsx` — `Header`, `EpisodeHero` (ink band with cover + scrubber), `Tabs` switching `ShowNotes` / `Transcript` / Discussion, `Sidebar` (guest bio + related), sticky `AudioPlayerBar`.

## Interactions
- Tabs switch between show notes (with clickable chapter list), transcript (clickable timestamps), and discussion.
- Clicking any timestamp / chapter seeks the player.
- Play toggles the transport.

## Components used
Logo · Button · IconButton · Badge · Avatar · Divider · Card · Tabs · PlayButton · Waveform · Timestamp · AudioPlayerBar
