# Construction CEO — Design System

> Candid, long-form conversations with the leaders shaping commercial and industrial construction.

This is the brand and product design system for **Construction CEO**, an executive-focused
podcast and knowledge resource for commercial & industrial construction leadership. It holds the
visual foundations (color, type, spacing), reusable React components, and full-screen UI kit
recreations of the product surfaces.

The brand voice: **executive-level, professional, modern, intelligent, trustworthy, high-signal —
substance over hype.** It deliberately avoids influencer aesthetics, startup-hype language, flashy
animation, generic stock-photo corporate gloss, and conference-company energy.

---

## Sources & provenance

This system was authored **from a written brand brief — no codebase, Figma, or existing brand
assets were provided.** Everything here is original work derived from the brief. If you have
source material to fold in, share it:

- **Brand fonts** — currently substituted (see Visual Foundations → Type). Provide licensed font
  files to self-host.
- **Photography** — all imagery in the kits is placeholder. Provide real guest portraits / jobsite
  photography.
- **Logo** — the monogram + wordmark here are original proposals, not a supplied logo.

No external links or repositories are referenced.

---

## Content fundamentals — how Construction CEO writes

The copy sounds like a smart operator talking to peers, not a brand talking to a market.

**Voice & person.** Third person for the show ("Construction CEO"), direct second person to the
listener in CTAs ("Listen now", "Browse all"). Guests are named and titled precisely
("Dana Whitfield · CEO, Whitfield Industrial"). No "we're so excited", no hype.

**Tone.** Declarative, confident, specific. Sentences lead with the idea, not the throat-clearing.
Favor concrete nouns and numbers over adjectives. The interesting claim *is* the headline.

**Casing.**
- Headlines & body: **sentence case** ("The margin is in the schedule"). Never title case.
- Mono eyebrows, labels, metadata, and the wordmark suffix: **UPPERCASE** with wide tracking
  ("EPISODE 112 · RISK & MARGIN").

**Examples that are on-brand:**
- Episode title: *"What private equity actually wants from a contractor"*
- Tagline: *"Built, not hyped."*
- Newsletter pitch: *"One signal-dense email per episode. The argument, the numbers, and the one
  decision worth stealing — for operators who don't have an hour."*
- Eyebrow: *"THE ARCHIVE · 112 EPISODES"*

**Off-brand (avoid):** "🚀 We're thrilled to drop our most EPIC episode yet!!", "game-changing",
"unlock your potential", "join thousands of...", exclamation points, hashtags in body copy.

**Numbers & units.** Mono, tabular. Durations as `1h 13m` or `12:04`. Episode refs as `S4 · E12`.
Dates as `Apr 18, 2026`.

**Emoji.** Not used. The only recurring glyphs are the mono middot `·`, the em dash `—`, and a small
ochre rule as a section device.

---

## Visual foundations

### Color — industrial warmth
A **monochrome-forward** system: ink → steel → concrete/paper neutrals carry ~95% of every surface,
with a **single warm ochre/ochre accent (`--ochre-500` #C0843E)** used *surgically* — the one key
action per view, active states, the monogram column, a section rule. Ochre everywhere dilutes the
signal; restraint is the brand.

- **Ink** (`--ink-900..600`) — primary text and dark surfaces (#16181C base).
- **Steel** (`--steel-600..200`) — secondary text, borders, structure.
- **Concrete / paper** (`--concrete-200`, `--paper` #F6F4EE) — warm light page & card surfaces.
- **Ochre** (`--ochre-700..100`) — the accent ramp; 500 primary, 600 hover/pressed, 100 tint.
- **Semantic** — muted, industrial: green (success), gold (warning), brick (danger), blueprint
  (info). Each has a `-bg` tint.
- **Dark theme** — apply `[data-theme="dark"]` / `.theme-dark` to a container for heroes, players,
  cover art, footers. Surfaces flip to ink; ochre holds.

The default document theme is **light** (warm paper). Dark is a scoped, intentional surface.

### Type — Swiss / technical
- **Archivo** (grotesk) for display and all UI. Headlines run **800 weight, tight (-0.02em)
  tracking**, sentence case, large (up to 76px). Body is 400/500 at 16px, 1.5 line-height.
- **IBM Plex Mono** for the engineered details — eyebrows, metadata, timestamps, episode numbers,
  the wordmark "CEO" suffix. Uppercase with `0.12em` tracking for labels; tabular numerals.
- The recurring **editorial stack** is: ochre rule → mono eyebrow → big Archivo headline → steel
  body. (See the "Type in use" foundation card.)

> ⚠️ **Font substitution flag:** No brand fonts were provided. Archivo and IBM Plex Mono are
> CDN-linked from Google Fonts (`tokens/fonts.css`) as the nearest fit for the requested
> Swiss/technical, precise, engineered direction. Provide licensed font files to self-host — drop
> `.woff2` files in `assets/fonts/` and swap the `@import` for `@font-face` rules.

### Spacing, radius, form
- **4px base grid** (`--space-*`). Generous outer padding, tight internal rhythm.
- **Small radii** — 2–5px on most surfaces, 8px on cards. Pill is reserved for tags & avatars.
  Nothing is bubbly; the language is *engineered*, not soft.
- **Hairline borders do the structural work.** Shadows are low and restrained (`--shadow-xs..lg`);
  cards are border-first, shadow-on-hover.

### Backgrounds & texture
No gradients-as-decoration. Dark surfaces carry a barely-there **diagonal hatch** (repeating linear
gradient at ~2% white) reading as blueprint/steel texture, plus an occasional soft **ochre radial
glow** in one corner. Light surfaces are flat warm paper. Never busy.

### Motion
Fast and decisive: **120–180ms**, `cubic-bezier(0.2,0,0.2,1)`. **No bounce, no spring, no
infinite loops.** Buttons depress 1px on press; cards lift 2px on hover; the play button scales
1.03 on hover. Everything respects `prefers-reduced-motion`.

### States
- **Hover:** subtle surface fill (neutral → sunken), or one step darker ochre (`500→600`). Cards
  gain shadow + a 2px lift.
- **Press:** 1px downward translate; ochre goes to 600.
- **Focus:** 2px ochre outline, 2px offset; inputs get a soft ochre focus ring (`--shadow-focus`).
- **Selected:** ink fill (tags), ochre fill (timestamps, toggles).

### Imagery
Desaturated, cinematic, **cool-neutral**. Architecture & jobsite photography graded to near-mono
(grayscale, contrast ~1.05). Guest portraits get an **ink-shadow → ochre-light duotone**. Heroes
use an ink **protection scrim** (bottom gradient) so type stays legible. Photography is sparing —
type and color lead. *All imagery in this system is placeholder; treat real photos to match.*

### Cards
White (`--surface-card`) on warm paper, `--radius-lg` (8px), **1px hairline border**
(`--border-subtle`), no shadow at rest. Interactive cards add `--shadow-md/lg` and a 2px lift on
hover. Dark-surface cards use ink-800.

---

## Iconography

- **System:** [Lucide](https://lucide.dev) — consistent 2px-stroke, rounded line icons that match
  the precise, engineered tone. Link from CDN (`https://unpkg.com/lucide@latest`) or paste inline
  SVG with `stroke="currentColor"`, `stroke-width="2"`, round caps/joins. The components and kits
  use inline Lucide-style SVGs at the call site (search, arrow, share, bookmark, download, skip).
- **Substitution flag:** Lucide is a CDN substitution for the "precise stroke" direction — there
  was no supplied icon set. Swap for a licensed/branded set if one exists.
- **Brand glyphs:** the geometric monogram (`assets/logo-monogram.svg`) is the only bespoke mark.
- **No emoji.** Status/visual punctuation uses the ochre rule, mono middot `·`, and small
  geometric SVGs only. Platform logos (Apple, Spotify) appear only as subscribe affordances.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import` list only.
- `readme.md` — this guide.
- `SKILL.md` — portable skill manifest for use as an Agent Skill.

**`tokens/`** — `fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `aliases.css` · `base.css`

**`assets/`** — `logo-monogram.svg` · `logo-lockup.svg` · `wordmark.svg` · `wordmark-light.svg` · `favicon.svg` · `image-slot.js` (user-fillable image placeholder)

**`guidelines/`** — foundation specimen cards (Design System tab): color (ink, steel, concrete,
ochre, semantic, dark) · type (display, body, mono, in-use) · spacing (scale, radii, shadows) ·
brand (accent discipline, imagery).

**`components/`** — reusable primitives, exposed on `window.ConstructionCEODesignSystem_6d73cf`:
- `brand/` — **Logo**
- `core/` — **Button · IconButton · Badge · Tag · Card · Avatar · Divider**
- `forms/` — **Input · Select · Switch · Checkbox**
- `navigation/` — **Tabs**
- `media/` — **PlayButton · Waveform · Timestamp · EpisodeCard · AudioPlayerBar**

**`ui_kits/`** — full-screen product recreations:
- `website/` — marketing site / episode hub (landing, archive, sticky player)
- `episode/` — episode page (player, show notes, chapters, transcript)
- `cover-art/` — cover art & social title cards (show, episode, quote, audiogram)

Each component directory also contains `<Name>.d.ts` (props), `<Name>.prompt.md` (usage), and a
`@dsCard` HTML specimen.
