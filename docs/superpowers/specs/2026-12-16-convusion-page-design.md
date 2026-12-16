# ConVusion page revamp — design

Date: 2026-12-16 · Branch: `convusion-revamp`

## Intent

Replace the stock-Dawn ConVusion page (`/pages/convusion-coffee-party`) with the
approved design in `ConVusion_website_preview.html`, built the same way as the
V360 landing page (`/pages/v360`), so the team can edit it in the theme editor.

## Goals

- Body of the page matches the design's layout, content, order and behaviour.
- Built as editable Shopify sections + blocks, like `sections/vusion-v360-*`.
- Reuses V360's shared look: fonts (theme `--font-*` vars: Monument Extended /
  PP Neue Machina), weights, golden-ratio type scale, colours, buttons,
  eyebrow, reveal animation — by loading `assets/vusion-v360.css` and `.js`.
- Live page switches over by rewriting its existing template; no admin change.

## Non-goals

- The design's own header, footer, mobile menu and nav (store header/footer stay).
- The design's Google Fonts (Anton, Poppins) and its 17px/Anton sizing.
- Changing V360 files or any other page.

## Anti-goals

- A copy of V360's tokens that drifts from it.
- One giant non-editable section.
- Signup form that doesn't actually save customers.

## Constraints

- Shopify Online Store 2.0 (Dawn base). Assets dir is flat.
- `vusion-v360.css` scopes everything under `.vusion-v360`; every ConVusion
  section root carries `vusion-v360 vusion-convusion`.
- Repo `main` was seeded for Shopify GitHub sync; a merge to `main` may publish
  live. Work stays on `convusion-revamp` until approved.

## Approaches

1. **New `vusion-convusion-*` sections on V360's shared CSS/JS + small
   `vusion-convusion.css` for new components.** — *Chosen*: one source of truth
   for type/colour, editable, matches the V360 pattern.
2. Separate ConVusion copy of the V360 styles. Rejected: duplicated tokens drift.
3. Reuse V360 sections. Rejected: most of the design's bands don't exist in V360.

## Design

### Files

| File | Purpose |
|---|---|
| `assets/vusion-convusion.css` | Marquee, hero bg/meta, pillars, films/player, slots, gallery mosaic, partners grid, months, CTA band, modal |
| `assets/vusion-convusion.js` | Aftermovie play/"coming soon"; signup modal open/close/Escape/focus return; reopen with success message after `?customer_posted=true` |
| `assets/vusion-convusion-*.webp` | 12 images extracted from the design HTML (header/footer brand mark not needed) |
| `sections/vusion-convusion-hero.liquid` | bg image, logo, eyebrow, heading (textarea → `<br>`), lede, 3 buttons, meta blocks |
| `sections/vusion-convusion-marquee.liquid` | word blocks, repeated for seamless loop |
| `sections/vusion-convusion-about.liquid` | eyebrow, heading, lead, body, image; pillar blocks (`#about`) |
| `sections/vusion-convusion-aftermovies.liquid` | heading + lede; film blocks: video, poster, tag, eyebrow, title, text (`#aftermovies`) |
| `sections/vusion-convusion-morning.liquid` | heading, lead; slot blocks: time, title, text (`#story`) |
| `sections/vusion-convusion-gallery.liquid` | image blocks; mosaic classes by position (g1–g7) |
| `sections/vusion-convusion-partners.liquid` | heading, lead; partner blocks: name, type (`#partners`) |
| `sections/vusion-convusion-season.liquid` | heading, lead; month blocks; foot text, signup button, Instagram button; signup modal (`#season`) |
| `sections/vusion-convusion-cta.liquid` | eyebrow, heading, lead, list (textarea, one per line), button, contact line (`#partner-with-us`) |
| `templates/page.vusion.convusion.coffee.party.json` | rewritten: `main-page` disabled + the 9 sections with all design copy |

### Behaviour

- "Get ticket updates" buttons anywhere on the page use `data-open-signup`; the
  hero button opens the modal that lives in the Season section.
- Signup: `{% form 'customer' %}` with `contact[tags]` =
  `newsletter, convusion, convusion-2027` (setting), email, required consent
  checkbox (`contact[accepts_marketing]`). Success/errors rendered from `form`.
- Aftermovie with no video: play shows "Video coming soon" for ~2s. With a
  video setting: plays the Shopify video's mp4 source, pauses the other.
- Images: `image_picker` override, else theme asset fallback (V360 pattern).
- Reveal uses V360's `.vusion-v360-reveal` / `.is-in`.
- Hero sits under the store header (no 100vh fixed-header padding hack beyond
  V360's hero approach).

### Type mapping (design → V360 scale)

- Hero h1 → `--vh-fs-hero` clamp like V360 hero.
- Section h2 → V360 `.vusion-v360-head h2` scale.
- Card h3 / big numbers / times / months → `--vh-fs-h3`, accent colour `--vh-gold`.
- Lead → `--vh-fs-lede`; body → `--vh-fs-body`; eyebrow/meta → `--vh-fs-small`.
- Colours: design `--ink` panels → `--vh-bg-panel`; `--red-deep` CTA/marquee band → `--vh-gold-dim`-ish deep red defined locally as `--vc-red-deep: #c81e24`.

## Release

1. Build + commit on `convusion-revamp`; verify with Shopify Theme Check and a
   rendered preview against the design.
2. Push branch (needs repo write access) → optionally connect it to an
   unpublished theme in Shopify for preview.
3. Merge to `main` → live via GitHub sync (pull first to pick up any admin
   commits).

## Left to the builder

Exact CSS values within the V360 scale; block limits; schema labels.
