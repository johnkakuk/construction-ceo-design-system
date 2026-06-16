---
name: construction-ceo-design
description: Use this skill to generate well-branded interfaces and assets for Construction CEO (an executive-focused podcast for commercial & industrial construction leadership), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and
create static HTML files for the user to view. If working on production code, you can copy assets
and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_
production code, depending on the need.

## The brand in one breath
Executive, professional, modern, intelligent, high-signal — **substance over hype**. Monochrome-
forward (ink → steel → warm paper) with a **single surgical ochre accent** (`#C0843E`). Swiss/
technical type: **Archivo** (grotesk, tight 800 headlines) + **IBM Plex Mono** (eyebrows,
timestamps, metadata). Small radii, hairline borders, fast restrained motion, no bounce, no emoji.
Sentence-case headlines; UPPERCASE mono labels. Avoid influencer/startup-hype/stock-photo gloss.

## Where things are
- `styles.css` — link this one file to get all tokens + fonts.
- `tokens/` — color, type, spacing, motion custom properties (light default + `.theme-dark` scope).
- `components/` — React primitives (Logo, Button, Card, EpisodeCard, PlayButton, Waveform, Tabs…),
  exported on `window.ConstructionCEODesignSystem_6d73cf` from the compiled `_ds_bundle.js`.
- `guidelines/` — foundation specimen cards.
- `ui_kits/` — full-screen recreations: `website/`, `episode/`, `cover-art/`. Copy a kit's
  `index.html` + its `.jsx` as a starting point.
- `assets/` — `logo-monogram.svg`, `logo-lockup.svg`, `wordmark.svg`, `favicon.svg`, `image-slot.js`.

## Using components in an HTML artifact
Link `styles.css`, load React 18 + Babel (pinned), load `_ds_bundle.js`, then
`const { Button, EpisodeCard, ... } = window.ConstructionCEODesignSystem_6d73cf;` inside a
`<script type="text/babel">` block. See any file in `ui_kits/` for the exact pattern.

## Flags to surface to the user
- Fonts (Archivo, IBM Plex Mono) are **CDN-linked** stand-ins — ask for licensed files to self-host.
- All photography is **placeholder** — ask for real guest portraits / jobsite imagery, then apply
  the desaturated + ink/ochre duotone treatment.
- Icons use **Lucide** as a stroke-matched substitute.
