# ConVusion Page Revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `/pages/convusion-coffee-party` body from `ConVusion_website_preview.html` as editable `vusion-convusion-*` sections on V360's shared styles.

**Architecture:** 9 sections + 1 template JSON. Every section root is `<div class="vusion-v360 vusion-convusion vusion-convusion-<name>">`, loads `vusion-v360.css` + `vusion-convusion.css` and (if it reveals) `vusion-v360.js`. ConVusion-only components live in `vusion-convusion.css`/`.js`.

**Tech Stack:** Shopify OS 2.0 Liquid (Dawn), vanilla JS, Theme Check (`@shopify/theme-check-node`), liquidjs + headless Chrome render harness (outside repo, `/tmp/tc`).

**Spec:** `docs/superpowers/specs/2026-12-16-convusion-page-design.md`

## Global Constraints

- Store header/footer untouched; no Google Fonts; fonts/weights/sizes only via V360 vars (`--font-heading-family`, `--font-body-family`, `--vh-fs-*`, `--vh-*` colours).
- No edits to `vusion-v360-*` files or other templates.
- File/class prefix `vusion-convusion`; CSS vars local to ConVusion prefixed `--vc-`.
- Images: `image_picker` setting first, theme asset `vusion-convusion-*.webp` fallback; every `<img>` has width/height/alt.
- Copy is exactly the design's text.
- Section anchors: `about`, `aftermovies`, `story`, `partners`, `season`, `partner-with-us`.
- Theme Check: 0 errors on `vusion-convusion` files.

## Review Focus

- Theme editor with a block deleted/blank setting → section still renders, no empty wrappers (render harness with blanked settings).
- Aftermovie with no video → "Video coming soon" notice, no JS error (harness click test).
- Signup submitted → customer saved with tags; return URL `?customer_posted=true` reopens modal with success text; errors shown when invalid (form markup check + harness URL test).
- Mobile ≤560px / ≤960px → grids collapse as in design (harness screenshot at 390px).
- Hero under the store header → heading not hidden behind header (harness screenshot with real header is not possible; check padding mirrors V360 hero `160px` top).

---

### Task 0: Render harness (outside repo)

**Files:** Create `/tmp/tc/render.cjs`, `/tmp/tc/check.cjs` (exists).

**Interfaces:** Produces `node render.cjs <theme> <template.json> <out.html>`: renders each template section with liquidjs, shims `asset_url` (→ `file://<theme>/assets/x`), `image_url`/`image_tag`/`video_tag`, `escape`, `newline_to_br`, `stylesheet_tag`, `json`; tags `schema`, `stylesheet` (inlined), `form` (renders `<form>`); merges schema defaults under template settings; wraps output in a page with theme font vars. `node shot.cjs <out.html> <png> <width>` screenshots with Chrome.

- [ ] Step 1: Render `templates/page.v360.json` → screenshot 1440px; Expected: V360 page visible, no Liquid errors.

### Task 1: Images, shared CSS/JS

**Files:** Create `assets/vusion-convusion-{hero,logo,about,film-about,film-ade,gallery-01..07}.webp` (12, from data URIs #1,#2,#3,#4,#6,#8–14; quality 82, max 1600px), `assets/vusion-convusion.css`, `assets/vusion-convusion.js`.

**Interfaces:** CSS classes: `.vusion-convusion-band` (padding like `.vusion-v360-band`), `--panel` modifier (bg `--vh-bg-panel`), `.vusion-convusion-lead`, `.vusion-convusion-muted`, `.vusion-convusion-btn--light`. JS: `[data-convusion-play]` in `.vusion-convusion-film__frame` (reads `data-video-src`), `[data-open-signup]`, `[data-close-signup]`, `#ConvusionSignup` modal `.is-open`; on `?customer_posted=true` opens modal. Guard with `window.vusionConvusion`.

- [ ] Step 1: Extract + convert; `ls assets/vusion-convusion-*.webp | wc -l` → 12; total < 1.5 MB.
- [ ] Step 2: Write CSS/JS; `node --check assets/vusion-convusion.js` passes.
- [ ] Step 3: Commit.

### Task 2: Hero + marquee sections

**Files:** `sections/vusion-convusion-hero.liquid`, `sections/vusion-convusion-marquee.liquid`.

Settings hero: `image`, `logo`, `eyebrow`, `heading` (textarea), `lede`, `button_1_label/link` (`#aftermovies`), `signup_label` ("Get ticket updates", opens modal), `button_3_label/link` (`#partner-with-us`); blocks `meta` {`text`, `bold` checkbox}. Marquee blocks `word` {`text`}; track renders words twice ×2 for `translateX(-50%)` loop.

- [ ] Step 1: Write sections; Theme Check 0 errors.
- [ ] Step 2: Commit.

### Task 3: About + morning sections

`vusion-convusion-about` (`#about`): eyebrow, heading, lead, body, image, image_alt; blocks `pillar` {number, title, text}. `vusion-convusion-morning` (`#story`): eyebrow, heading, lead; blocks `slot` {time, title, text}.

- [ ] Step 1: Write; Theme Check 0 errors. Step 2: Commit.

### Task 4: Aftermovies section

`vusion-convusion-aftermovies` (`#aftermovies`, panel): eyebrow, heading, lede; blocks `film` {video (video), poster (image_picker), poster_alt, tag, eyebrow, title, text}. Video src = first mp4 in `block.settings.video.sources` (`| where: 'format', 'mp4' | first`). Fallback posters by index: film-about, film-ade.

- [ ] Step 1: Write; Theme Check 0 errors; harness click on empty film shows notice. Step 2: Commit.

### Task 5: Gallery + partners sections

`vusion-convusion-gallery` (panel, no anchor): eyebrow, heading; blocks `photo` {image, image_alt}; class `g{{ forloop.index }}` up to 7, fallback gallery-0N. `vusion-convusion-partners` (`#partners`): eyebrow, heading, lead; blocks `partner` {name, type}.

- [ ] Step 1: Write; Theme Check 0 errors. Step 2: Commit.

### Task 6: Season + signup modal, CTA

`vusion-convusion-season` (`#season`, panel): eyebrow, heading, lead; blocks `month` {month, title, text}; foot_text, signup_label, instagram_label/link; modal settings: modal_eyebrow, modal_heading, modal_text, tags (`newsletter, convusion, convusion-2027`), consent_text, success_text. Form: `{% form 'customer', id: 'ConvusionSignupForm' %}` with `contact[tags]`, `contact[email]` required, `contact[accepts_marketing]` checkbox required; `form.posted_successfully?` → success text; `form.errors | default_errors`.
`vusion-convusion-cta` (`#partner-with-us`, bg `--vc-red-deep: #c81e24`): eyebrow, heading, lead, items (textarea, newline list), button_label/link (mailto), contact.

- [ ] Step 1: Write; Theme Check 0 errors. Step 2: Commit.

### Task 7: Template + verification

**Files:** Modify `templates/page.vusion.convusion.coffee.party.json` (replace contents; keep header comment; `main` = `main-page` disabled, padding 0; 9 sections in design order with all design copy).

- [ ] Step 1: Write template; `python3 -m json.tool` (after stripping comment) passes; every `type` has a `sections/<type>.liquid`; every block type/setting id exists in that section's schema (script).
- [ ] Step 2: Render with harness at 1440 and 390 px; compare side-by-side with design screenshot; fix gaps.
- [ ] Step 3: Theme Check `vusion-convusion` → 0 errors.
- [ ] Step 4: Commit.
