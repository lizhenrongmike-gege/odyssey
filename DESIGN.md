# Design

## Theme
A Bay Area brand and marketing studio whose site is built from fields of muted
colour, full-bleed photography and light serif statements. The reference for the
design language is coastalcollectivemarketing.com (language only: none of its
copy or images). Square corners everywhere. Tokens live in
`src/styles/theme.css`; shared patterns in `src/styles/site.css`.

## Color
Strategy: **full palette, one colour block per section**, all muted. Type is
simply ink on the light blocks and paper on the dark ones.
- Page: paper `#faf8f3` · Ink `#1f1c1a`
- Light blocks: cream `#f0e6cf`, butter `#efdc8c`, sage `#bfc5a6`, clay `#cba387`, periwinkle `#8e9bd0`
- Dark blocks: oxblood `#7a352f`, olive `#636a3c`, night `#1e1b19`
- Primary button / accent: oxblood. No cobalt.
- Use `class="tone tone-<name>"` on a section; children read `--tone-bg`,
  `--tone-fg`, `--tone-accent`. All text pairings pass WCAG AA.

## Typography
- Statements: **Boska** Light 300 (Fontshare), italic for a single emphasised
  word; Regular 400 below ~2rem so the hairlines hold. Class `.statement`
  (`--xl`, `--sm`). Set modestly (about 3.5rem), high in the block, with air
  below. Never above 5rem.
- Everything else: `'Neue Haas Grotesk Text', 'Helvetica Neue', Arial`. Body
  about 16–17px, line-height 1.45–1.5; small caps labels `.caps`.
- Wordmark: the heavy grotesque, drawn as SVG text stretched edge to edge
  (`Wordmark.astro`), in the header and again in the footer.

## Layout patterns
- **Photo | colour panel** (`.split-hero`): page tops and the home team block.
  Statement at the top of the panel, a quiet arrow link or details at the bottom.
- **Heading left | body right** (`.duo`): About and Team intros, process, principles.
- **Ruled rows** (`.rows`): serif term + small description, hairline between rows.
- **Link bar** (`.linkbar`): uppercase link on a colour strip under a photo.
- **Project bar** (`.pbar`): colour block with title and link, a slice of the cover photo on the right.
- **Colour tiles** (About): square blocks, title top-left, link bottom-right.
- Lists that alternate the grotesque and the serif row by row (home services, About sectors).

## Motion
All motion is added by the script in `SiteLayout.astro` and is off under
`prefers-reduced-motion`; every page is complete without it.
- Photos that cross-fade through a few frames with a slow zoom (`MediaCycle.astro`).
- Home: panels that slide sideways while the page scrolls (`.glide`); stacked on phones.
- Services: text scrolls past a pinned photo.
- About: a drifting strip of photos (`Reel.astro`), paused on hover.
- Scroll reveals: text rises in, photos wipe open from the top (`data-reveal`).

## Imagery
Only the studio's own photographs (see `IMAGE-MAP.md`). Real `<img>` elements
with descriptive alt text, lazy-loaded below the fold.
