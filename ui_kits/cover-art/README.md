# Cover art & title cards — UI kit

The brand's typographic art system for podcast directories and social. Type- and
monogram-led so it reads at any size; photography is optional and always treated
(desaturated, ink→ochre duotone).

## Files
- `index.html` — loads `styles.css`, `_ds_bundle.js`, shared `../website/data.js`, then `Covers.jsx`.
- `Covers.jsx` — four artboards: **Show cover** (1:1), **Episode cover** (1:1), **Quote card** (16:9 social), **Audiogram / now-playing** (1:1).

## Notes
- All artboards are rendered with real tokens + the `Logo`, `Avatar`, `Waveform`, `Timestamp`, `Badge` components.
- Portraits are shown as treated placeholders. Drop real guest photos in and keep the
  grayscale + ink/ochre duotone treatment (see the "Imagery" foundation card).
- Sizes shown are scaled previews; export show/episode covers at 3000×3000.

## Components used
Logo · Avatar · Badge · Waveform · Timestamp
