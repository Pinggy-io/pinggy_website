# Pinggy - Design Language

The visual system for every Pinggy surface outside the blog. The site reads like a typeset engineering spec on warm paper: one ruled frame, a monospace voice for structure, sans for prose, one blue accent, and almost no decoration. Use this document when designing or styling any UI in the product. Tokens live in `assets/css/customization.css` under `:root`.

The blog post and list templates keep their own system (see CLAUDE.md, "Blog post exception"). A legacy token block on `.bp, .bp-nav` restores the older neutrals, radii and mono font inside them, so nothing here reaches blog cards or posts. The shared footer is the one blog surface that follows this document.

---

## 1. Principles

1. **Ruled, not floating.** Content sits in cells of one bordered frame, split by 1px rules. Structure comes from lines and alignment, not from cards, shadows or gaps.
2. **Artifacts float, chrome doesn't.** Page chrome (buttons, inputs, cards, tags, tabs) is square and flat. Only product artifacts (terminal mocks, screenshots, video) get rounded corners, and only the stage windows get a shadow. The exception is a frameless screenshot (`.shot`, §7.10), which sits on the page square, cut like the rules around it. That contrast tells the reader "this is the product".
3. **Mono for structure, sans for reading.** IBM Plex Mono carries headings, labels, navigation, buttons and numbers. Uncut Sans carries paragraphs.
4. **Calm hierarchy.** One element looks most important per region. Establish hierarchy with weight and size, not color. Reserve color for action.
5. **One accent, used sparingly.** Blue (`--brand-600`) is for the primary action, links and focus. Not decoration.
6. **Motion is invisible until needed.** Transitions soften state changes. Product mocks may rise in once. The only loops are the hero grid's pulses, the live tunnel connector, and the remote terminal demo's connector and shell-tab cycle (on screen only), all quiet.

---

## 2. Color

### 2.1 Brand & accent

| Token         | Hex       | Usage                                                     |
| ------------- | --------- | --------------------------------------------------------- |
| `--brand-600` | `#3B6FE0` | Primary buttons, links, active rules, pixel field         |
| `--brand-700` | `#2F58B8` | Primary button hover, link hover, chip text               |
| `--brand-500` | `#5B86E5` | Focus rings, highlight outline                            |
| `--brand-50`  | `#EEF3FE` | Tints: `mark`, chips, selection, winning compare cells    |
| `--brand-100` | `#DCE6FC` | Borders on tinted surfaces                                |

White on `--brand-600` is about 4.6:1 (AA).

### 2.2 Neutrals (one warm "paper and ink" ramp)

| Token       | Hex       | Usage                                                     |
| ----------- | --------- | --------------------------------------------------------- |
| `--ink-950` | `#151515` | Display text, secondary (ink) buttons, command panel      |
| `--ink-900` | `#1F1F1D` | Headings, strong text                                     |
| `--ink-800` | `#2B2B29` | Ink button hover                                          |
| `--ink-700` | `#3E3D3A` | Prose                                                     |
| `--ink-500` | `#6D6C67` | Muted text, eyebrows, meta (about 4.8:1 on `--ink-50`)     |
| `--ink-400` | `#9A9893` | Placeholders, disabled labels                             |
| `--ink-300` | `#C8C7C1` | Strong rules, diagram connectors                          |
| `--ink-200` | `#DCDCD7` | Frame rules, default borders                              |
| `--ink-100` | `#EDEDEA` | Stage band, hover fills, inline code background           |
| `--ink-50`  | `#F5F5F3` | Page background                                           |
| `--paper`   | `#FAFAF8` | Ghost buttons, cell hover, table label column             |
| `--white`   | `#FFFFFF` | Spec cards, inputs, tags                                  |

Bootstrap's `.text-muted` / `.text-secondary` are remapped to `--ink-500` outside the blog.

### 2.3 Semantic

| Token       | Hex       | Usage                                          |
| ----------- | --------- | ---------------------------------------------- |
| `--success` | `#10B981` | Success states, "Yes" chips                    |
| `--warning` | `#F59E0B` | Warnings, "Limited" chips                      |
| `--danger`  | `#EF4444` | Form validation, "No" chips                    |

Status chips derive their tint, border and text from these with `color-mix()` (see §7.15). Don't add new status hexes.

### 2.4 Surfaces

- **Page:** flat `--ink-50`. No page-wide grid, wash or halo (the full-viewport grid and wash are blog-only, in `blog.css`). The homepage hero has its own grid, scoped to that cell (§7.5).
- **Cells:** transparent on the page; hover may fill with `--paper`.
- **Spec cards, inputs, tags:** `--white`.
- **Product mocks** (terminal windows, dark panels): the `--mock-*` tokens.

| Token          | Hex       | Usage                         |
| -------------- | --------- | ----------------------------- |
| `--mock-bg`    | `#161616` | Terminal body                 |
| `--mock-bar`   | `#121212` | Terminal titlebar             |
| `--mock-panel` | `#1D1D1C` | Inner panels                  |
| `--mock-line`  | `#2C2C2A` | Rules inside mocks            |
| `--mock-fg`    | `#E9E7E2` | Mock text                     |
| `--mock-dim`   | `#8A8883` | Mock secondary text           |
| `--mock-claude` | `#D97757` | Claude's mark and mascot in the remote terminal demo and the device map (third-party brand art, never UI color) |
| `--mock-app-violet` | `#7C5CFA` | The to-do app in the homepage demo's tunnel scene: its brand, active nav, checks, progress (the visitor's own app, never UI color) |
| `--mock-app-pink` | `#E5488F` | A tag and avatar hue in that app, beside the status colors |

Hue inside a mock (prompt green, URL blue, status colors) is fine; it is product, not chrome.

### 2.5 Product hues

Each Pinggy product has one identifying color. It marks which product is which, the way a logo would, so it is not UI color: buttons, links, focus and the "current" marker stay `--brand-600`. Use a product hue only on that product's icon in the product strip (§7.26), never on text, fills, borders or rules.

| Token                | Hex       | Product                  |
| -------------------- | --------- | ------------------------ |
| `--product-tunnels`  | `#3B6FE0` | Tunnels                  |
| `--product-terminal` | `#10B981` | Remote Terminals         |
| `--product-ai`       | `#D97757` | Computer Control for AI  |
| `--product-iot`      | `#F59E0B` | IoT Remote Access        |
| `--product-files`    | `#7C5CFA` | Remote File Management   |

The values match colors already on the page (brand blue, the status green and amber, the demo's Claude orange and app violet), so the strip adds no new hues to the palette. They are separate tokens so retuning a status color or a mock doesn't recolor a product. The icons are decorative and always sit beside their product's name, so the lighter hues (amber) don't need text contrast.

---

## 3. Typography

### 3.1 Font stack

```
--font-sans:    "Uncut Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
--font-display: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, Consolas, monospace;
--font-mono:    var(--font-display);
```

IBM Plex Mono is self-hosted (400, 500, 600; latin + latin-ext) from `static/fonts/`, with the 400 and 600 latin files preloaded in `layouts/partials/header.html`. See `static/fonts/README.md`.

**Plex Mono:** h1 to h6, `.display-*`, `.btn`, `.nav-link`, `.dropdown-item`, `.badge`, `.form-label`, `th`, `.accordion-button`, `.eyebrow`, `.modal-title`, prices, code. **Uncut Sans:** paragraphs, list items, table cells, footer links, the docs sidebar.

### 3.2 Type scale

Mono runs wide, so sizes sit a step below a sans scale.

| Role                     | Token / size                          | Weight | Line-height | Tracking                 |
| ------------------------ | ------------------------------------- | ------ | ----------- | ------------------------ |
| Display (h1)             | `--text-display` `clamp(2.25rem, 4.3vw, 3.5rem)` | 600 | 1.1 | `--track-display` `-0.035em` |
| H2 (section)             | `--text-h2` `clamp(1.625rem, 2.6vw, 2.125rem)`   | 600 | 1.15 | `--track-h2` `-0.03em` |
| H3 (pillar, sub-block)   | `--text-h3` `1.3125rem`               | 600    | 1.25        | `--track-h3` `-0.02em`   |
| CTA headline             | `clamp(1.75rem, 3.4vw, 2.75rem)`      | 600    | 1.15        | `--track-display`        |
| Lead / prose             | `1.0625rem` sans                      | 400    | 1.6         | `0`                      |
| Body                     | `1rem` sans                           | 400    | 1.6         | `0`                      |
| UI (buttons, nav, labels)| `--text-ui` `0.8125rem` to `0.875rem` | 500    | 1.4         | `0`                      |
| Eyebrow                  | `--text-eyebrow` `0.75rem`, uppercase | 400    | 1.6         | `--track-eyebrow` `0.08em` |

### 3.3 Heading rules

- Headings are left-aligned. Centered text is for the closing CTA and for a section head that carries a control governing everything below it (the pricing head, `.cell__head--center`).
- A second line can be muted (`--ink-500`) to pair a statement with its qualifier ("Share localhost in one command. / No signup. No download.").
- Hero subhead: H3-ish mono line in `--ink-500`.
- Uppercase only on eyebrows, spec-card heads and table heads, always with `--track-eyebrow`. Never on prose.

---

## 4. Spacing & layout

### 4.1 4px grid

```
--space-1:  4px     --space-6:  32px
--space-2:  8px     --space-8:  48px
--space-3:  12px    --space-10: 64px
--space-4:  16px    --space-12: 96px
--space-5:  24px    --space-16: 128px
```

### 4.2 The frame

- `--frame-max: 1296px` (a 1200px measure plus 2 x 48px cell padding).
- `--nav-h: 73px`: the fixed navbar's height; the frame starts below it.
- Homepage: `main.frame` has a 1px `--ink-200` border on left, right and top. Every section is a `.cell` with a 1px bottom rule; the footer's top edge closes it.
- Product landing pages (`layout: landing`, `layouts/_default/landing.html`, e.g. `/remote-terminal/`) use the same `main.frame` of cells, written in the content file like the homepage. `baseof.html` puts `has-frame` on `<body>` for the homepage, every landing page and the 404 page (§7.30); the navbar's hidden top rule and the footer's dropped top rule key on `body.has-frame`, not `body.home`.
- Single pages (`layouts/_default/single.html`): `main.page-frame`, side rules only, running into the footer's top rule.
- Navbar and footer inner widths align with the frame.

### 4.3 Cells

- `--cell-pad-y`: `96px`, `64px` below 1024px.
- `--cell-pad-x`: `48px`, `24px` below 640px.
- `.cell--flush` drops the padding for cells whose children carry their own rules (pillars, pricing grid).
- `.cell__head` (max `44rem`) holds eyebrow + h2 (+ prose). `.cell__head--split` puts the h2 left and the prose right, bottom-aligned. `.cell__head--center` centers the whole head (pricing only, see §3.3).

### 4.4 Grids inside cells

- **Hero:** `1.05fr / 1fr`, gap `32px 48px` (rows, columns), `align-items: center` (the copy centers on the configurator), padding `48px`, with the sides widened to `96px` (two grid cells) from 1280px up so the two columns sit as one compact block, about 1100px wide, instead of spreading to the frame rules. When an announcement tag is in the hero, its first row (min `48px`) holds the tag right under the navbar and the top padding drops to 0; the columns start one row gap below it. The hero is kept compact (configurator rows on 16/10px padding, 32px above the trial block) so the Remote Terminal heading under it shows above the fold on a 1440 x 900 laptop.
- **Split:** `1fr / 1.15fr`, gap `64px`, vertically centered; `.split--flip` mirrors it.
- **FAQ:** `1fr / 2fr`, gap `48px`.
- **Pillars and pricing:** equal columns with no gap, separated by rules.
- Below 1024px every grid stacks to one column (pillars go to two, then one below 640px).

---

## 5. Border radius

| Token               | Value   | Usage                                                     |
| ------------------- | ------- | --------------------------------------------------------- |
| `--radius-sm` to `--radius-xl` | `0` | All chrome. Kept defined so older consumers square with them |
| `--radius-artifact` | `10px`  | Terminal mocks, screenshots, video                         |
| `--radius-pill`     | `999px` | Toggle switch track only                                   |

Bootstrap components are squared outside the blog (`.btn`, `.card`, `.form-control`, `.form-select`, `.input-group > *`, `.alert`, `.badge`, `.dropdown-menu`, `.modal-content`, `.nav-tabs .nav-link`, `.accordion-*`, `.list-group*`, `.page-link`, `.toast`, `.popover`, `.tooltip-inner`).

---

## 6. Shadows & elevation

```
--shadow-xs:       0 1px 2px 0 rgba(21, 21, 21, 0.04);
--shadow-sm:       0 1px 3px 0 rgba(21, 21, 21, 0.06), 0 1px 2px -1px rgba(21, 21, 21, 0.04);
--shadow-md:       0 4px 12px -2px rgba(21, 21, 21, 0.08), 0 2px 4px -2px rgba(21, 21, 21, 0.04);
--shadow-lg:       0 12px 32px -8px rgba(21, 21, 21, 0.14), 0 4px 8px -4px rgba(21, 21, 21, 0.06);
--shadow-artifact: 0 30px 80px -24px rgba(21, 21, 21, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.06);
--shadow-focus:    0 0 0 3px rgba(91, 134, 229, 0.3);
```

### Elevation rules

- **Chrome:** no shadow. Edges come from 1px rules. Bootstrap's `.shadow*` utilities and `.bg-gradient` are neutralized outside the blog.
- **Navbar:** no shadow; a bottom rule appears on scroll.
- **Overlays** (dropdowns, modals): `--shadow-lg`.
- **The stage windows:** `--shadow-artifact`. They are the only floating things on the page. The demo stage on the homepage and `/remote-terminal/`, and the hero demo on `/remote-terminal/`, hold two windows (the machine's terminal and the browser); both are stage artifacts and both float. Nothing outside a stage band or a landing hero's demo does.
- **Focus:** `--shadow-focus` on `:focus-visible`.
- No glows, no colored shadows, no hover lift.

---

## 7. Components

### 7.1 Navbar

- Fixed, height `--nav-h`. Background `rgba(245, 245, 243, 0.9)` with `backdrop-filter: blur`. A 1px `--ink-200` bottom rule (transparent at the top of the homepage, shown once `body.is-scrolled`).
- Inner width aligns with the frame. Links sit left, next to the logo.
- Links: Plex 14px, `--ink-950`, hover underline with a 4px offset. No pill background.
- Dropdowns: square, 1px `--ink-200`, `--shadow-lg`. Items Plex 14px `--ink-700`; hover, focus and press `--ink-100` (never Bootstrap's blue).
- **Products** (first link): a dropdown of every product from `data/products.yaml`, the product strip's list (§7.26), built in `navbar.html`. Each row (`.navprod__item`, 12px gap) is the product's 14px icon in its hue, its name, and for products flagged `new` the strip's "New" chip pushed to the right edge so the chips line up (menu at least 18rem wide). While any product is flagged `new`, the "Products" toggle carries the same chip between its label and caret (8px gap), keeping its own size and color, with no underline or bold when the link is hovered or current. The page's own product is `--ink-950`/500 with a 2px `--brand-600` rule on its left; on a product landing page the "Products" toggle is bold like a current link (not on the homepage, though Tunnels is marked in the menu there).
- "Dashboard" (`#LoginBtn`): square ink button with a `↗` glyph.

### 7.2 Eyebrow

`.eyebrow`: Plex 12px uppercase, `--track-eyebrow`, `--ink-500`. Sits above a section h2 ("SHARE", "PRICING"). A `mark` inside it gets a `--brand-50` tint.

### 7.3 Announcement tag

`.tag`: square, `--white`, 1px `--ink-200`, Plex `--text-ui`, padding `10px 18px`; border turns `--ink-950` on hover. A `.tag__new` label inside: `--brand-600` fill, white, 11px uppercase. Not on any page right now; when there is an announcement it goes in its own row at the top of the homepage hero, centered across both columns. In the hero it is slimmer (padding `7px 16px`, about 36px tall) and sits inside the first 48px hero-grid row, a few px under the navbar, the way the old full-width notice did.

### 7.4 Hero

- Top: 48px of padding, so the columns start on the hero grid's first line. With an announcement tag (§7.3) the tag takes that first 48px row instead and the columns start one row gap below it (`.hero:has(> .tag)` drops the padding).
- Left: h1 (max about 14ch), muted mono subhead, `#lead2` prose (sans 17px, `--ink-700`), trial block, `#trynow` ruled link.
- Right: the configurator spec card (§7.8).
- Bottom row: the product strip (§7.26) across both columns.
- Background: the hero grid (§7.5).
- Entrance: `heroFadeUp` (fade + 8px rise) on tag, h1, sub, lead, trial and configurator, staggered. Off under reduced motion.

### 7.5 Hero grid

Graph paper behind the hero, the one place outside the blog with a grid.

- `<canvas id="grid-canvas" class="hero__grid" data-scope="parent">` inside the hero cell, drawn by `assets/js/cursorglow.js` in its parent-scoped mode (the blog uses the same script full-viewport). Settings come from the canvas's `data-*` attributes.
- 48px cells, matching `--cell-pad-x` and the hero's first row, so the copy's left edge sits on a grid line and the tag sits inside the first row of cells. The first row and column are skipped so no line doubles the frame border.
- Lines: ink at 7% alpha (lighter than the frame rules). Pulses: `--brand-500` comets with a 3px square head, at most 4 at a time. Cursor: a soft `--brand-500` tint on nearby lines (peak 0.5 alpha, 260px radius).
- A radial CSS mask keeps it strongest around the tag and dissolves it before the stage band. Content sits above it (`z-index: 1`); the configurator's white card hides it.
- Pulses are off under reduced motion; the canvas is hidden below 768px and the loop pauses while the hero is off screen.

### 7.6 Email / single-field form

- `.trial-group`: one square shell, `--white`, 1px `--ink-200`; focus moves to the shell (`--brand-500` border + `--shadow-focus`).
- Input borderless, padding `13px 16px`, `15px`.
- Button: primary blue, flush with the shell edge.
- Invalid email: a red strip in flow along the bottom of the shell (not a floating tooltip).
- Below 640px the button stacks under the input at full width.

### 7.7 Buttons

| Variant                           | Fill          | Text          | Border               | Hover                 |
| --------------------------------- | ------------- | ------------- | -------------------- | --------------------- |
| Primary `.btn-pinggy-blue`        | `--brand-600` | `#fff`        | 1px `--brand-600`    | `--brand-700`         |
| Secondary `.btn-pinggy`           | `--ink-950`   | `#fff`        | none                 | `--ink-800`           |
| Ghost `.btn-outline-pinggy`       | `--paper`     | `--ink-950`   | 1px `--ink-200`      | border `--ink-950`    |
| Ruled link `.link-rule`           | none          | `--ink-950`   | 1px bottom rule      | `--brand-700` text    |

- Square, Plex `--text-ui` weight 500, padding `11px 22px`; `.btn-lg` `15px 24px`.
- Active: `translateY(1px)`. Disabled: 50% opacity.
- `.link-rule` ("Learn more →") is the quiet secondary action next to a button or under a list. `.pinggy-link` shares its style.
- No glows, no gradient sweeps, no hover lift.

### 7.8 Spec card

The frame for a form, screenshot, video or diagram.

- `.spec-card`: `--white`, 1px `--ink-200`, square.
- `.spec-card__head`: Plex 12px uppercase title on the left, `.spec-card__meta` (lowercase, `--ink-500`, ellipsis) on the right, padding `12px 16px`, bottom rule.
- `.spec-card__body`: padding `16px`. Media inside gets `--radius-artifact` minus 4px.
- The hero configurator (`#bigcodecolumn`) is a spec card with a title-only head (no meta): form rows on rules, pill toggles with mono labels, the command panel (§7.9), then Docs / Advanced Settings as two ghost buttons. The `#trynow` flash is a 2px `--brand-500` outline, not a glow.

### 7.9 Command panel

`.cmd`: `--ink-950` fill, the command in Plex 14px/500 `--paper`, a 48px copy button joined on the right behind a faint rule. Focus ring on the whole panel. Used in the hero configurator (a growing textarea) and the closing CTA (a readonly input sized for the full command).

### 7.10 Split

- `.split`: text column (eyebrow, h2, prose or `.featurelist`, actions) beside a spec card. `.split__sub` blocks stack inside the text column with a rule between them.
- Homepage feature splits zig-zag: text then media, `.split--flip` for media then text, alternating down the page.
- Spec-card heads name the content in words ("Video: How to share a local app", "Pinggy terminal UI"), never a file name.
- **Shot** (`.shot`, a `<figure>`): a screenshot that already draws its own window (browser chrome, an app frame) is shown as itself, with no spec card, so it doesn't get a second frame. It is square like the rest of the chrome, with no radius and no shadow, so the image file is squared first: the window's 1px edge line is trimmed off every side, and the pixels outside each rounded window corner are filled with the window's own background (`webdebugger-square.webp`, made from `webdebugger.webp`). Don't crop the corners away instead: macOS puts the traffic lights about 13px from the corner, so a crop deep enough to clear the curve cuts them. Keep the colors as shown: macOS screenshots carry a Display P3 profile, so convert to sRGB (or keep the profile with `cwebp -metadata icc`) when re-encoding. An optional caption (`.shot__caption`) sits 16px under its left edge: the name in Plex `--text-ui`/500 `--ink-950` (`<b>`), then a short note in `--ink-500` (a URL or where it lives), 12px apart. Beside text (a split from 1024px up) the caption hangs under the image outside the grid row, so the text centers on the image itself, not on image and caption; it lands in the cell's bottom padding. Stacked, it stays in the flow. If the window's title bar is as light as the page (the macOS terminal's is), crop the title bar off too, or the image has no top edge; the terminal shots (`tui1-square.webp`, `tui2-square.webp`) start at the terminal. A crop of a page rather than a whole window (the `/remote-file-management/` dashboard shots in `static/assets/files/`) has no corners to fill; trim only what would read as a stray line at the edge, such as a panel border that stops a pixel or two short of it, so the panel runs off the edge instead. Re-encode at a quality that keeps the file near its old size (q82 there).
- **Shot slides** (homepage terminal UI; `/remote-file-management/` uploads and file actions): the `.shot` figure is itself the Bootstrap carousel (`#carouselTUI`, `#carouselFmTransfer`, `#carouselFmOrganize`, 4s interval), so its slides are frameless shots too. The caption bar (`.shot__caption--slides`) holds the current slide's caption on the left, the step number as `1.`, `2.` in `<b>` (not a zero-padded `01`), then the text (each caption is a carousel indicator, `.shot__steps`, so Bootstrap marks the current one `.active` and only that one shows), and the carousel's 28px square prev/next buttons (`.tui-card__btn`) on the right. The text wraps beside the buttons on phones.
- **Video shot** (homepage "How to share a local app", `/remote-terminal/` "Remote terminals"): the video card's player (`.videocontainer`, its click-to-play or YouTube facade and "Watch the demo" button unchanged) as a frameless `.shot`, square, captioned with the title alone in `<b>`: "Video: How to share a local app". The recording is full-screen Windows, so its light taskbar would fade into the page like a light title bar: `.shot__video` cuts the box to 1600:856 and pins the video and its poster to the top, so the taskbar falls outside (in CSS, since blog posts embed the same file).
- **Ruled shot** (`.shot--ruled`): when the media's own edges are close to the page color and there is nothing dark to crop to (the `/remote-terminal/` video poster is a light grey vignette), the image or player gets a 1px `--ink-200` rule, the same rule that splits the cells, drawn over its edge as an inset outline so the box doesn't grow. It replaces the card; it is not a card. Used by the homepage Web Debugger split.
- **Video card** (blog posts; the homepage and `/remote-terminal/` videos are video shots): the poster carries a "Watch the demo" play button: primary blue fill (`--brand-600`, hover `--brand-700`), a white triangle, Plex `--text-ui`/500. It must read on a dark poster, so never an ink or ghost button there. Hidden once the video plays. A YouTube video uses the same card with a click-to-load facade (`.videoplay`, a `<button>` holding a self-hosted poster) that swaps itself for a `youtube-nocookie.com` iframe on click, so no YouTube code loads before play; focus puts `--shadow-focus` on the card.
- **Video placeholder** (`.videoph` in a spec card): until a video is recorded, the card holds a 16:9 `--mock-bg` poster with a 48px `--mock-line` ruled play mark and a Plex 13px `--mock-dim` note ("Video coming soon"); the head's meta says "coming soon". It is not a button and takes no pointer cursor. Swap it for the video card markup when the video exists.
- **Screenshot carousel controls:** the spec card that once held a carousel (`.tui-card`) is retired; shot slides replaced it everywhere. Its parts stay: prev/next are 28px square ghost buttons (`.tui-card__btn` in `.tui-card__nav`), and `.tui-card__caption` is a Plex 12px step caption with a `01`/`02` number in `--ink-950`, which the `/iot-remote-access/` steps use.

### 7.11 Pillars

`.pillars`: a 3-column ruled grid (2 below 1024px, 1 below 640px), no gaps. Each `.pillar` has a number line (`01` with a 16px `--ink-500` icon, Plex 12px), an h3, an optional muted sub, and a list. Hover fills the cell with `--paper`.

### 7.12 Stage + pixel field

- `.stage`: an `--ink-100` band, padding `16px 16px 0`.
- `.stage__art`: the pixel field, a 64 x 26 PNG generated by `scripts/pixel-field/generate.py`, upscaled with `image-rendering: pixelated` to 560px tall. It is a backdrop, so keep it light and quiet: four broad sky bands in tints between `--brand-100` and `--brand-50` (one step deeper at the top) joined by a sparse ordered dither, a few white clouds where the terminal doesn't cover them, and two soft hill layers. No per-pixel noise, no small details. Regenerate it with the script; don't hand-edit the PNG.
- What floats over the field is the demo stage's pair of windows (§7.24), `--radius-artifact`, `--shadow-artifact`, rising in once (`mockRise`). The homepage and `/remote-terminal/` both use it; `/remote-terminal/` also draws the same windows in its split hero (§7.27), without the field.

### 7.13 Terminal mock

- Dark titlebar (`--mock-bar`, 40px) with traffic-light dots (`#FF5F57`, `#FEBC2E`, `#28C840`), a mono title (ellipsis) and a small outlined pill (hidden below 480px).
- Body `--mock-bg`, text `--mock-fg`, Plex 14px, line-height 1.75, padding `22px 24px`. Status colors in `.t-*` classes.

### 7.14 Network diagram

`{{< network-diagram >}}` (the card) and `{{< network-diagram part="tabs" >}}` (the tab list) on the homepage "How it works" split. They share the `netTabs` Alpine component (`assets/js/index.js`) on the section. Every tunnel type and every string in the drawing lives in `data/network_diagram.yaml`; `tab: true` puts a type in the homepage tabs.

- **Single type (docs):** `{{< network-diagram proto="tcp" port="8000" >}}` draws one tunnel type as a static figure in the prose column (`.netdiagram-card--single`, max 40rem, `--space-6` above and below), with the same motion and no tabs. `port` swaps the example local port so the figure matches the page's commands. The tunnel docs pages (HTTP, TCP, TLS, UDP, TLSTCP) carry one each, after the first command and its explanation. A Markdown twin (`network-diagram.md`) writes the same entry out as text for the docs' Markdown output.

- **Tabs:** a vertical ARIA tablist (HTTPS, TCP, TLS, UDP) in the text column. Ruled rows, 48px tall: a `01` number, the protocol name (Plex 600) and a short use case (sans, `--ink-500`, ellipsis). Selected: `--white` fill, a 2px `--brand-600` inset rule on the side facing the diagram, number in `--brand-600`. Arrow keys, Home and End move selection and focus.
- **Rotation:** by default the tabs advance every 4s, but only while the diagram is on screen. A 2px `--brand-600` rule grows along the bottom of the selected row as the next change approaches. Any click or key on a tab stops the rotation for good; keyboard focus inside the list pauses it; it never starts under reduced motion.
- **Card:** a spec card whose head meta is the command for the selected protocol and whose footer is one sentence on what happens to the traffic. Commands and captions share one grid cell, so the card keeps a fixed height and nothing shifts between tabs.
- **Drawing:** ruled boxes (`--paper` fill, `--ink-300` stroke), the Pinggy edge box in `--ink-950`, Plex labels, 20px line icons (laptop, server stack, globe) as `<symbol>`s. Two drawings: wide (left to right) and tall (stacked, below 640px) so labels never shrink below about 12px. Colors come from `.nd-*` classes, not the SVG.
- **Encryption is drawn, never implied by color alone:** an encrypted leg is a 12px tube (`--brand-50` fill between two `--brand-600` rules) with a lock glyph on its label line. A raw public leg (TCP, UDP: the client's bytes passed through as is) is a 1px `--ink-950` line, never a faint grey one that reads as broken or insecure. For TLS passthrough the tube's rules continue across the dark edge box (`--brand-500`), because Pinggy never opens it.
- **Motion, one signature per protocol** (packets run inside the tube or along the line; packets under the boxes vanish into them):
  - HTTPS: a request and its response, pausing at the edge while a small `--brand-500` activity light shows TLS ending there.
  - TCP: a steady two-way stream in two lanes; packets are ink on the raw leg and turn blue where they enter the tunnel.
  - TLS: one sealed packet (blue square with a paper core) crossing the edge box in view at constant speed.
  - UDP: hollow datagrams in short bursts, no round trip.
  - TLSTCP (docs only): the TCP stream with both legs encrypted, so its packets stay blue, and the edge light stays on and breathes while TLS ends there.
- Packets move along a route described per drawing by CSS variables (`--ux`, `--uy`, `--b`, `--c`, `--d`), so one set of keyframes serves both drawings. Switching tabs restarts the motion. Under reduced motion the packets and the light are hidden; tubes, locks and labels stay.
- Keep it to these few glyphs. No filled illustrations, no extra colors.

### 7.15 Chips and status chips

- `.chip`: square inline label, Plex 12px/500, `--brand-50` fill, `--brand-100` border, `--brand-700` text ("Recommended", "v0.6.3", "Save up to 17%"). `.chip--muted`: `--ink-100` / `--ink-200` / `--ink-950`. Not a button.
- `.tag-yes`, `.tag-no`, `.tag-partial` (compare tables): the same shape, tinted from `--success`, `--danger`, `--warning` with `color-mix()`.

### 7.16 Toggle switch

- Off track `--ink-200`, on track `--brand-600`, thumb `--white`. The pill track is the one place `--radius-pill` is used.
- Focus: `--shadow-focus` on the track.

### 7.17 Inputs & selects

- Square, 1px `--ink-200`, `--white`. Text 15px `--ink-900`, placeholder `--ink-400`.
- Focus: border `--brand-500` + `--shadow-focus`.
- Joined controls (protocol select + address) share one border with a rule between them.

### 7.18 FAQ

`{{< faq >}}` renders a `.cell.faq`: h2 and `#faqSearch` on the left, flush accordion rows on the right. Rows have a top rule (last row also bottom), transparent background, questions in Plex 14px/500, a `+` / `−` marker in `--ink-500` instead of a chevron, answers in sans `--ink-700`, max 62ch.

### 7.19 Pricing

- Head: `.cell__head--center`: eyebrow, h2 (max 26ch), prose, then the monthly/yearly toggle, packed tight (8px under the eyebrow, 12px to the prose, 24px to the toggle; `48px` above and `32px` below the block instead of the full cell padding; `text-wrap: balance`). The toggle is a `1fr auto 1fr` grid, so the switch sits exactly on the center line with "Monthly" to its left and "Yearly" plus the `.chip` saving note to its right. Below 480px the chip drops to its own centered row.
- `.pricing-grid`: three plan cells in one ruled box (stacked below 1024px). Plan names Plex uppercase in a header row.
- Featured plan (`.pricecard--featured`): `--white` fill with a 2px `--brand-600` top rule and a square blue "Most popular" badge.
- Prices: Plex 600, `font-variant-numeric: tabular-nums`. Seat spinner square, single outer border.
- Pro CTAs primary blue; Free and Enterprise ghost or ruled link.

### 7.20 Closing CTA

Centered: a two-line h2 (second line muted), then the command panel and a ghost "Read the docs →".

**Remote terminal promo** (`.cta.rt-promo`, `#remote-terminal`, right under the homepage hero): the same centered shape, kept short. The h2's first line is led by a `.tag__new` "New" flag (11px Plex on `--brand-600`, middle-aligned), its second line muted; then one line of sans 17px `--ink-700` copy ending in a "Learn more" link, the launch card (§7.24, set to the visitor's OS, max 44rem) and its meta line with three facts. Spacing: 48px above, 16px to the copy, 32px to the card, 64px below. Nothing else goes in it: the demo stage right below does the explaining.

### 7.21 Footer

- Light: `--ink-50` with a 1px `--ink-200` top rule (none on the homepage, where the frame's last rule closes it). Inner width aligned with the frame.
- Column heads are eyebrows. Links sans 14px `--ink-700`, hover `--ink-950` + underline.
- Bottom bar: Plex 12px muted. Social icons: 32px square ghost tiles.

### 7.22 Compare pages

`layouts/compare/single.html`: flat hero (h1, sans sub, a square "Pinggy vs" picker), then `.comparison-table` as a ruled grid with an `--ink-950` mono header row, a `--paper` label column, and `.pinggy-better` cells tinted `--brand-50` with a 2px `--brand-600` left rule.

### 7.23 Docs

- Body sans, headings Plex. No web-font `@import` in `docs.css`.
- Sidebar: sans at every level. Active item: `--ink-100` fill with a 2px `--brand-600` inset left rule.
- Inline code: `--ink-100` band, `--ink-900` text (site-wide outside the blog).

### 7.24 Remote terminal landing (`/remote-terminal/`)

The Pinggy Devices landing page reuses the hero grid, stage band, splits, pillars, FAQ and closing CTA, and since the other product pages arrived it uses their split hero (§7.27): a short version of the demo beside the copy, and the full demo stage right under the hero. The pieces it adds are general enough to reuse on later product pages:

- **Centered hero** (`.hero.hero--center`, the base of the split hero in §7.27, which `/remote-terminal/` now uses): one column on the center line over the hero grid, no announcement tag. The h1 on one line (no 14ch cap, `text-wrap: balance`), its qualifier as a smaller muted second line (`.hero__title-sub`: `--text-h2`, 500, `--ink-500`), the lead (`#lead2`, max 44ch), three short points (`.hero__points`: sans 16px `--ink-950`, each led by its own bare 20px custom icon (§8), on one line where they fit; on phones only the last point stays (`.hero__point--no-phone` hides the others)), then the launch card and its meta line (`.hero__launch`, max 44rem). Points are claims, so keep them as true as the docs: "keeps running", not "forever". Spacing: 12px under the h1, 24px to the lead, 24px to the points, 48px to the card, 16px to the meta line; 96px above, 64px below.
- **Launch card** (`.launch`): one ruled `--white` shell. The head holds the Plex 12px uppercase title on the left and the segmented OS switch flush on the right (it drops under the title below 640px). The ink command panel (§7.9) fills the body edge to edge, with a muted `$` / `PS>` prompt (`.cmd__prompt`, `--mock-dim`) before a 15px command. Under the card, `.launch__meta`: sans 14px `--ink-500` facts split by middots (stacked on phones). The first fact follows the OS switch.
- **Segmented switch** (`.segmented`): square options in one 1px `--ink-200` shell on `--paper`, Plex `--text-ui`/500 in `--ink-500`, 44px tall. The selected option (`aria-pressed="true"`) is `--white`, `--ink-950`, with a 2px `--brand-600` inset rule along its bottom (the network diagram tab marker). Focus: a 2px `--brand-500` inset ring. Give each OS its own option (macOS, Linux, Windows), even when two share a command, so every visitor finds their system named. OS options lead with their marks: Bootstrap's `bi-apple` and `bi-windows`, and a Tux drawn inline (`.icon-linux`, 1em, `currentColor`) because Bootstrap Icons has no Linux mark.
- **Demo stage** (`{{< remote-terminal-demo >}}`, `assets/js/rtdemo.js`; under the hero on `/remote-terminal/`; the homepage plays it with `tunnel="true"`, and `/remote-terminal/` also draws the same windows in its hero with `hero="true"`, see §7.27). Each copy prefixes its sprite ids (`rt-` for the stage, `rth-` for the hero) and `rtdemo.js` runs every copy on the page, so the two share a page safely: the stage band (§7.12) with the pixel field behind two windows: the machine's terminal mock (§7.13) on the left, and on the right a light Chrome window showing the dashboard. Between them a connector through a small Pinggy box: grey dashes and a `--paper` box while waiting, then the live connector (brand dashes running into an ink box from both sides, since both ends dial out) with a white "outbound only" label. No step bar or Replay under it: the windows tell the story. The windows fill the field (32px of pixel field around them, a 9.5rem connector column, then 1fr : 1.2fr). The terminal is shorter than the browser and centered beside it: its screen has a fixed height (23rem, 30.5rem on phones where lines wrap) that just fits the finished transcript, so typing never grows the window and it doesn't end in empty rows. Keep the transcript to the lines that tell the story (the command, the install line, email, code, signed in, link, QR, connected). Text is 14px in both shells, 13px in the window chrome. Below 1280px (`--bp-xl`) the windows stack (side by side they need about 1030px to keep the 14px lines whole), max 44rem wide, and the connector turns vertical; on phones the shells drop to 13px.
  - **Chrome window** (`.chrome-win`): the browser is drawn as Chrome in its light theme so it reads as a real browser at a glance. An `--ink-100` tab strip with the traffic lights, one white tab (favicon, sans 12px title, close mark; rounded top corners that flare into the toolbar), a `+`, and a Chrome badge (logo + "Chrome", outlined like the terminal's pill) on the right. Then a white toolbar: back, forward (disabled), reload, the `--ink-100` pill omnibox with the tune icon, the URL and a star, and the menu dots. Border `--ink-300`, `--radius-artifact`, `--shadow-artifact`. The page inside uses the light tokens: a white header row (device name, status dot, page tabs with a 2px `--brand-600` underline on the current one) over a `--paper` body. Only the shell panel (`.duo__term`) is dark: `--mock-bg` with a 1px `--ink-950` edge and a 6px radius, inset 12px. The empty state before sign-in is light too.
  - **Story:** plays once when 35% of the stage is on screen: the install command types out, the install and email sign-in lines follow (strings from `static/install.sh` and the devices docs; the version comes from `data/cli_releases.yaml`), the connector goes live, the link and QR code the CLI prints after sign-in appear (the QR is made with Hugo's `images.QR` and points at the Devices page), and the browser's empty state gives way to the device. Then the shells open one tab at a time, each typing its command first: `ls` in bash, then `claude`, then `codex`. After that it cycles the tabs every 3.8s, only while the stage is visible; a click on a tab shows it and stops the cycle. Under reduced motion it draws the end state (Claude tab) and never cycles.
  - **Shell tabs** (`.shell-tab`): Plex 12px on `--mock-bar` with `--mock-line` rules. Each leads with the program's mark (`bi-terminal` for bash, the Claude mark in `--mock-claude`, the OpenAI mark for Codex in `currentColor`) and names the program and directory (the directory hides on phones). Inactive tabs are `--mock-dim`; the active one takes `--mock-bg`, `--mock-fg` and a 2px `--brand-500` top rule. The new-tab control is a bare `+`.
  - **CLI screens:** draw third-party CLIs as they really look, checked against their current releases. Claude Code: the mascot banner (its block-character drawing redrawn as an SVG in `--mock-claude`, so no font has to carry the glyphs) beside bold "Claude Code", a dim version, model and directory; `❯` before the prompt; green `●` before tool calls with `⎿` results; diff rows tinted with `color-mix()` from `--danger` / `--success` into `--mock-bg`. Codex: the `>_ OpenAI Codex` header, model and directory in a thin rounded box; the user's `›` message on a `--mock-panel` band; dim `•` actions with `└` results. Glyphs that come from fallback fonts sit in a one-cell box (`.g`) so columns hold. In the browser the shell is 14px / 1.6 and lines never wrap: they end in an ellipsis.
  - **Third-party marks** (Chrome, Claude, OpenAI, Gemini) keep their own colors and shapes: they identify real products, they are not UI color. Gradient marks (Gemini) are drawn flat in `--ink-950`. Keep them small (12 to 14px), and use them only inside product mocks or as agent chips in the device map, where each carries a `title` and an `aria-label` with the product's name.
  - **Two scenes** (`{{< remote-terminal-demo tunnel="true" >}}`, the homepage stage, right under the Remote Terminal promo): the same windows also play a localhost tunnel. A segmented switch (Localhost tunnel / Remote terminal, each with a `bi` icon) sits centered over the top of the field, 32px above the windows; below 640px it spans the field and drops the icons. In the tunnel scene the browser opens on an empty "New Tab" with the omnibox hint in `--ink-500`; the terminal types `ssh -p 443 -R0:localhost:3000 free.pinggy.io` and prints the free tunnel's output (the upgrade hint and second URL trimmed), the connector goes live with the URL, the URL types into the omnibox, and a to-do app (`.duo__site`) loads over the dashboard view, its rows rising in one after another, while the terminal logs `GET ... 200 OK` per request. Then task 4 is ticked (the box pops, the progress bar grows from 1/5 to 2/5, the Today count drops, a dark "Task completed" toast slides up) and the `PATCH` is logged. The app stands for the visitor's own app, so unlike everything else on the site it is colorful and rounded: Uncut Sans throughout, a violet brand (`--mock-app-violet`), and tag, project and avatar hues from `--mock-app-violet`, `--mock-app-pink` and the status colors, each tinted with `color-mix()` into `--white` for chips (pill, 11px 600) and avatars (24px circles with initials). A 9.5rem sidebar on a violet-tinted ground (logo tile and name, Today / Upcoming / Flagged with counts, the active one violet, three colored projects, a green-dot `localhost:3000` dev badge at the foot) beside the main column: an 18px 700 "Today" with an avatar stack, a 6px violet progress bar, five rows (round 18px checkboxes, ellipsized names, a red flag on one, a colored tag each) and "Add a task". Radii come from `--radius-pill` and `calc(--radius-artifact - 4px)`. Below 640px the sidebar, avatars and flag go. The tunnel plays first, then the remote terminal, and they alternate (3s and 3.8s holds) while the stage is on screen. A click on the switch plays that scene and stops the alternation, as does a click on a shell tab. Under reduced motion each scene draws its end state and nothing alternates.
  - **Mock hues:** green prompt and blue paths as on the homepage terminal; red and amber are `color-mix()`ed from `--danger` and `--warning` with `--mock-fg`.
- **Device map** (`.devmap`, the `#control` section): what one device lets you do, as a compact tree in the text column of a split (§7.10), under the eyebrow and h2, with the video shot on the other side. It sits straight on the page, no frame or grid, max 36rem wide. A 7.5rem rail on the left stacks the device and Pinggy: Pinggy (an `--ink-950` box, Plex 13px) sits at the rail's vertical middle, the device card above it (`--paper`, 1px `--ink-300`) joined by a short dashed brand wire running down. The device cycles through line drawings of the machines it can be (a Raspberry Pi, a cloud VM, a home PC drawn as a laptop: `--ink-950` 1.5px strokes, `--ink-100` ports, a dark `--mock-bg` screen), each with its hostname in Plex 12px; a visually hidden caption names them all. From Pinggy a 24px stub runs to a 2px `--brand-600` spine, which branches into one ruled `--paper` list (a step off the `--ink-50` page, not white), a 24px arrow with an 8px head per row. Rows share their rules (no gaps, no floating cards): a 32px ruled `--ink-50` icon box, a Plex 15px/600 title that states the fact, and one row of concrete sample in Plex 12px (meters, agent chips, `code` commands, protocol tags, a `.chip` status), no description line. Every chip in a sample is 22px tall. Each row draws its own stretch of spine and its arrow, so rows keep their natural heights. Below 1024px the split stacks (diagram, then video); below 768px the rail and arrows go and the rows become a plain ruled list.
- **Meter** (`.meter`, used in the device map's stats card): a 96 x 8px ruled `--ink-100` track with an `--ink-950` fill set by `--v`. Ink, not brand: it is data, not an action.
- **Spec table** (`.spec-table` in `.spec-table-wrap`): a ruled table inside a spec card. Uppercase Plex 12px heads in `--ink-500`, sans 14px cells in `--ink-700`, the first column in Plex 500 `--ink-950`, `.num` cells in tabular Plex. No outer border (the card supplies it); the wrapper scrolls sideways when the table can't fit. Statuses inside use `.chip` / `.chip--muted` (§7.15).

### 7.25 CLI page (`/cli/`)

A download page with a fixed structure, kept from before the redesign: a two-column hero with the illustration, one card with Install, Download and Run and Older versions, then Example Usage. It wears the §7.24 parts, but don't turn it into a landing page: no centered hero, stage, pillars, FAQ or closing CTA.

- **Hero** (`.hero.hero--plain`): the homepage's two-column hero over the hero grid, without the tag row (64px on top instead). The h1 and lead on the left, the illustration (`/assets/heroImage.webp`, transparent) on the right.
- **Card** (`{{< cli-downloads >}}`, `.cli-card` in `.cli-col`, a centered 60rem column): one ruled `--white` card whose parts (`.cli-part`, 48px padding, 16px on phones) are split by 1px `--ink-200` rules. Each part's head (`.cli-part__head`) has the eyebrow, an h2 at `--text-h2` and a sans 15px `--ink-700` lead on the left, and a `.chip` on the right ("Recommended", the version), which drops under the text on phones.
  - **Install in One Command:** a tab-strip launch card (`.launch--tabs`: the head is only the switch, flush left) over the ink command panel with its prompt. The switch has four options: macOS, Linux, Windows and npm, the npm one led by the npm mark (`.icon-npm`, drawn like `.icon-linux`). npm is an install method, not an OS, but it sits in the same switch so there is one place to install from. Under it a sans 14px `--ink-500` note (`.cli-part__note`): the device sign-in for the script tabs, Node.js and Alpine for npm. On phones the four options take their labels' widths with a 4px icon gap and padding, so they fit at 320px.
  - **Download and Run:** the same tab-strip card (Windows, macOS, Linux). Each panel (`.dl-panel`) has two download buttons side by side (primary for the common build, outline for the other; stacked on phones), a note, the run steps, and a note naming the other build.
  - **Older versions** (`.dl-older`): the last part is a `<details>`. Its summary is a Plex `--text-h3`/600 title over a sans 14px `--ink-500` line, with the FAQ's `+` / minus marker on the right; the title turns `--brand-700` on hover. Inside, a spec table of version by OS with the two builds stacked in each cell as `--ink-950` links with an `--ink-300` underline (brand on hover), so the grid of links doesn't turn the card blue.
  - Versions and links come from `data/cli_releases.yaml`.
- **Example Usage:** a centered h2 (`.cli-col__title`) over two stacked ruled cards (`.cli-example`, 48px padding, 16px apart), each led by a 40px ruled `--ink-50` icon box, then a Plex `--text-h3` title, sans 15px/600 `--ink-950` labels, and ink command panels (§7.9) with copy buttons. Then the primary docs button with a muted 14px hint beside it (`.cli-docs`).
- **Multi-line commands** (`.cli-code`): the command panel's ink as a block (`--ink-950`, `--paper` text, mono 14px / 1.7, square), comments in `--mock-dim`. Write it as a bare `<pre>` (no `<code>`), so the docs copy button and the `pre > code` colors don't reach it.

### 7.26 Product strip

`{{< product-nav current="<id>" >}}` (`.prodnav`): a thin ruled bar of links to every Pinggy product, the last row of a hero (`grid-column: 1 / -1`), so it spans the hero's content, from the h1's left edge to the configurator's right edge, not the frame. The products, URLs and icons live in `data/products.yaml`; `current` marks the page's own product (`aria-current="page"`). It goes in the homepage hero (`current="tunnels"`) and in the hero of each product landing page, so every product page carries the same map.

- **Shape:** built like the segmented switch (§7.24): one 1px `--ink-200` shell on `--paper`, options split by rules, 44px tall. Each option is a link: a 14px Bootstrap icon in its product's hue (§2.5, set per item from `hue` in the data file) and the name in Plex `--text-ui`/500, `--ink-700`, centered, on one line. Options take their names' widths and share the spare room.
- **Current product:** `--white` fill, `--ink-950` text, a 2px `--brand-600` inset rule along the top (facing the hero it belongs to). The rule stays brand on every page, whatever the product's hue.
- **New badge:** a product with `new: true` in the data file gets a small "New" chip (`.prodnav__new`, i18n `prodnavNew`) in its cell's top right corner, 4px in from the rules: the `.chip` tint (§7.15) with `--brand-700` text (5.9:1) and a 1px `--brand-600` border all round, Plex 10px/600 uppercase with eyebrow tracking, 12px line, `0 4px` padding. On the current product it drops 2px, under the brand rule. From 768px, where names are centered, a cell with a badge keeps 40px on its right (`.prodnav__item--new`), so its name centers in the room left of the badge. Below 390px the longer short names reach under the badge, so the cells grow to 52px and every name sits 12px lower. A solid `--brand-600` fill is too loud four times over in the hero, the chip's own `--brand-100` border too faint, and a badge on a cell's top rule is ambiguous once the bar breaks into rows. Take the flag off once a product has been out a while.
- **Hover:** `--white` fill, text `--ink-950`. Icons keep their hue in every state. No motion. **Focus:** a 2px `--brand-500` inset ring.
- **Entrance:** after the rest of the hero. The ruled shell fades in at 300ms (`--duration-slow`), then each cell's content rises in with `heroFadeUp` (fade + 8px, 400ms), 60ms apart in reading order from 360ms (`--i`, the item's place in the list, set by the shortcode), then each "New" chip grows out of its cell's corner (`prodnavNew`: from 40% and transparent, `--duration-slow --ease-rise`, origin top right) 260ms after its cell starts. All done by about 1.1s. Under reduced motion all three are off and the strip is drawn at once.
- **Narrow widths:** the bar never scrolls; every product stays in view. Below `xl` (1200px), where the names and the badges' room no longer fit one line, it breaks into two rows of three, each filling the width and split from the next by a rule: the first three products, then the other two and a Quickstart link (`/quickstart/`, icon in `--ink-500`, since it is not a product). Below `md` (768px, since from 640 to about 700px the second row, with the badges' room, no longer fits) it becomes a ruled two-column grid of the same six cells, each name left after its icon on one line, so every cell is the same height. The grid shows each product's `short` name from `data/products.yaml` (10 characters at most, so it fits a cell at 320px).
- **Centered heroes:** in a `.hero--center` landing hero the bar sits under the launch card, `--space-10` below it, at the homepage hero's content width (`--frame-max` less the hero's side padding). In a split hero (§7.27) it spans both columns, `--space-8` below them.

### 7.27 Split hero and files demo (`/remote-file-management/`)

**Split hero (`.hero--center.hero--split`):** the centered hero's parts move into a copy column (`.hero__copy`, 31rem) beside the product demo, so the headline, the install command and the demo share the first screen (it fits whole at 1440x820, and the demo and command stay above the fold at 1280x720). From 1200px up it is a two-column grid, left-aligned, 48px above and below, sides at `--space-12` from 1280px, so the product strip under both columns keeps the homepage hero's width. The lead is written to fit two lines in the column; the three points stand in a column; the launch card fills the column with the command at 0.875rem, and its meta keeps only the paste hint. Below 1200px it stacks and stays centered like `.hero--center`, with the demo (max 36rem) under the launch card.

**Files demo (`{{< files-demo >}}`, `.fmdemo`):** the remote terminal demo's two windows (§7.24) on a 33rem desk, overlapping as on a desktop: the Chrome window at the top right (88% wide), the machine's terminal in front of its lower left corner (75% wide, a fixed 11rem screen at 0.75rem, so typing never grows it). `assets/js/fmdemo.js` plays the story in a loop (the end holds for 6s, then the windows fade, reset and play again, only while the demo is on screen), with a short terminal part: the terminal installs the CLI, answers the file access prompt and connects; the browser comes to the front and opens the Files tab; a file is dragged onto the Documents row and uploads; the terminal comes forward and lists it with `ls`; the browser comes back and downloads the logs folder as a zip.

- **Focus:** the window in use is in front (`.is-browser-front` lifts the browser). It comes forward with a short rise (320ms, scale 0.985 to 1), and the window behind greys its traffic lights (`--ink-200` on the light window, `--mock-line` on the dark one), as macOS does. Both windows are stage artifacts (`--shadow-artifact`) and enter with `mockRise`, the browser first.
- **Files panel (`.fm`):** a light panel inside the browser page, drawn after the dashboard's Files tab: a 40px toolbar (26px ruled icon buttons, the path in Plex `--ink-500` with the last folder `--ink-950`), a 30px strip where the drop hint crossfades into the selection bar (`--brand-50`, `--brand-700` actions, Delete in a `--danger` mix; Copy to is left out to fit), a mono uppercase column head, and 32px rows split by `--ink-100` rules, folders first. Folders are `--brand-500`; that is product color inside the artifact, not chrome.
- **States:** a checked row is `--brand-50` with a filled `--brand-600` box. A drop target is `--brand-50` with a 1.5px dashed `--brand-600` outline and a "Drop to upload here" tag after the name. An updated date turns `--brand-700`.
- **Drag ghost:** a small white file page with `--shadow-md`, its name in a `--brand-600` tag, and a black cursor with a white edge. It moves with the Web Animations API from the panel's lower right and settles on the target row's dates, clear of the tag.
- **Progress toast:** bottom right, `--ink-950` fill, a 4px `--brand-500` bar on a `--mock-line` track, size and speed in Plex `--mock-dim`. A spinner while it runs, a `--success` check when it is done.
- **Chrome download:** the toolbar's download button appears when the zip starts, and Chrome's download bubble (white, `--ink-200` rule, `--shadow-lg`) drops below it when the file is saved.
- **Strings:** labels come from i18n (`fmDemo*`) through data attributes, so the script carries no page copy.
- **Phones:** the windows stack, terminal first. The Modified column, the Rename and Move to actions, and the Overview and Tunnels tabs are hidden. **Reduced motion:** the end state is drawn at once, browser in front, with no loop.

**Remote terminal hero (`{{< remote-terminal-demo hero="true" >}}`, `.rtdemo`):** the remote terminal demo (§7.24) on the same desk as the files demo, sharing its rules (the desk is 35rem here, to hold the tile under the browser): the dashboard's Chrome window at the top right, the device's terminal in front of its lower left corner, no pixel field. The terminal runs the files demo's short sign-in (install, "Connecting to Pinggy...", connected, the dashboard link, back to the prompt), then folds: it shrinks into its lower left corner and fades while a device tile grows out of the same corner, so the shell reads as running on that machine. The tile (`.rttile`, 156 x 100) is drawn like the IoT demo's tiles: a stage artifact with a ruled `--ink-50` head (`devbox`, and a green "online" that appears when the browser shows the device online), a desktop PC in ink line art whose dark screen shows a prompt, and "your device" in mono under it, the same words as the terminal's pill. It stays, linked by the stage's live connector (`.rtlink`: brand dashes into a small ink "Pinggy" box from the tile and from the browser above, with the "outbound only" label beside the box). The fold uses a wrapper (`.rtdemo__fold`), because the window's own `mockRise` fill holds its transform, and its transitions sit on `.is-folded` only, so the reset snaps back while the desk is faded. Then the browser comes to the front with the same short rise as the device comes online, and opens `ls` in bash, `claude` and `codex` in turn. The shell panel is a fixed 16rem at 0.75rem, which fits the Claude Code screen, the tallest of the three. The end holds for 2.5s, then the desk fades, resets and plays again, only while it is on screen; a click on a shell tab stops it there. Phones stack the windows, terminal first; the terminal folds toward its left edge into a tile centered in the space it held (the tile grows from 1.6x there instead of 2.4x, so even while transparent it never reaches past the screen), which keeps its height so nothing below moves, the link runs down into the browser, and the "outbound only" label is hidden. The launch card is titled "Connect a device" like the files and IoT pages, so it fits the copy column on one line.


### 7.28 AI demo and page pieces (`/ai-computer-control/`)

The page uses the split hero (§7.27). Its launch card holds the account's MCP URL instead of an install command: the switch picks the AI app (Claude, ChatGPT, Gemini, each led by its mark at 14px in `currentColor`, like the OS icons), the command panel leads with a plug icon where the other cards show `$`, and the meta line says where that app takes the URL.

**AI demo (`{{< ai-demo >}}`, `.aidemo`):** one AI app working on two devices through Pinggy. The stage is drawn at a fixed 560 x 528 and scaled to the column (`--ai-s`, set by `assets/js/aidemo.js`), so nothing reflows while it plays and phones get the same picture, smaller. `aidemo.js` plays the story in a loop (4s hold, fade, reset, only while on screen):

1. **Chat:** Claude's window opens on its greeting. The request is typed into the composer and sent ("Run the web app on my Windows PC and check that it works, then open it in Firefox on my Linux laptop and check the page"), Claude calls `list_devices` and says which devices it found.
2. **Network:** the chat shrinks into a 92 x 120 Claude node at the left, with the request above it as a bubble and a status line below (a spinner, then a `--success` check). Ruled `--ink-300` lines draw from the node through a black "Pinggy" pill to a Windows and a Linux icon, which grow into their screens. The line to the device in use carries a moving `--brand-600` dash.
3. **Windows PC:** PowerShell runs `npm run dev`, then `start http://localhost:5173` opens the app in Edge. A Pinggy toast says the tunnel is live, and the Pinggy icon stays in the tray.
4. **Linux laptop:** a terminal runs `firefox https://<tunnel>`. Firefox opens on the tunnel's URL, the page loads, a cursor types a test task and clicks Add, and the task shows up.
5. **Answer:** the screens fold back into their icons, the node grows into the chat again, and Claude answers under a "Used 9 tools on 2 devices" row, with the tunnel link in `--brand-600`.

- **Chat window:** white and ruled: a 42px `--ink-50` title bar with the traffic lights and Claude's mark and name, the conversation in Uncut Sans 13px, the user's message in an `--ink-100` bubble on the right, and Claude's turn led by its mark. Tool calls are one-line ruled rows in Plex 11px on `--paper`, with a spinner that turns into a `--success` check. The composer is a rounded ruled box with the Pinggy chip and a round send button that turns `--ink-950` while text is in it.
- **Device screens:** each is a stage artifact (`--shadow-artifact`) with a 28px `--ink-50` head (the OS icon, the device name in Plex, an online dot). Inside, the desktops are product, so hue is allowed there: a pale blue Windows desktop with a taskbar, and a dark violet GNOME desktop with a top bar and a dock. Terminals use the `--mock-*` palette; browsers are light windows with the brand icon (`bi-browser-edge` in `--brand-600`, `bi-browser-firefox` in `--warning`), an address bar and a load bar that runs once. The web app is a to-do list in `--mock-app-violet`.
- **Motion:** every step is a state class on `.aidemo` with a CSS transition, so taking a class away plays the step backwards; that is how the screens fold back. Under reduced motion the finished network view is drawn at once and stays.
- **Strings:** from i18n (`aiDemo*`) through data attributes, so the JS carries no page copy. The device names, commands, URLs and app names stay untranslated.

**Setup card (`.ai-setup`):** a spec card whose head is the app switch (Claude, ChatGPT, Gemini, Claude Code, Cursor; it scrolls sideways on phones). Each app's steps are a ruled list led by Plex numerals (`.ai-steps`), with an optional note under a rule. A command or snippet too long for one line sits in a read-only text area inside the command panel (`.cmd--block`), so it wraps and still copies.

**Drawn chat (`.aithread`):** the "one chat across devices" section draws a finished Claude conversation in a spec card (head: Claude's mark in `--mock-claude` and the name; meta: the device count). It reuses the AI demo's chat parts, the user bubble, Claude's turn and the tool rows, with their entrance animation off, so one question visibly runs on several devices and the answer says where the results differ.

**Drawn panels (`.aimock`):** where the feature has no screenshot yet, the page draws the dashboard surface in a spec card, in the files panel's style (white, `--ink-200` rule, the artifact radius less 4px): the Activity tab (time, a pill tag, the sentence the dashboard writes, such as "Claude ran: ..."), the Tunnels tab (a live dot, the name, a "Started by <app>" pill, the URL in `--brand-600`, the forwarding in `--ink-500`) and the AI app sign-in page (the app's mark and ask, what it may do, the device picker with brand checkboxes, the warning, Cancel and the brand Allow button). Tag hues are product inside the artifact: violet (`--mock-app-violet`) for AI rows, `--success` for tunnel starts. Replace a drawn panel with a real screenshot once one exists.


### 7.29 IoT demo and page pieces (`/iot-remote-access/`)

The page uses the split hero (§7.27) with the install command in its launch card, Linux first.

**IoT demo (`{{< iot-demo >}}`, `.iotdemo`):** three devices on networks that take no incoming connection, reached from one browser. Like the AI demo, the stage is drawn at a fixed 560 x 528 and scaled to the column (`--iot-s`, set by `assets/js/iotdemo.js`). The script plays the story in a loop that runs only while the demo is on screen:

1. **Connect:** three device tiles along the top (168 x 118, stage artifacts with a ruled head: the name in Plex and an online state) show a drawn Raspberry Pi, a 4G gateway and a kiosk screen, each over its network ("Behind CGNAT", "On 4G", "Behind a firewall"). One by one, each tile's `--ink-300` line draws to a black "Pinggy" pill and the device turns online (LEDs to `--success`, the kiosk's screen lights). The status line beside the pill reads "3 devices online".
2. **Dashboard:** below, a light Chrome window (560 x 338) on the Pinggy Devices list. A cursor opens greenhouse-pi, and its page fades in: the Overview tab with System facts and Usage meters. While it is open, a moving `--brand-600` dash runs on the Pi's line and the pill's line.
3. **Terminal:** the Terminal tab opens a `--mock-*` terminal that reads the Pi's temperature and the last lines of a sensor log.
4. **Tunnel:** the Tunnels tab shows a stopped `dashboard` tunnel. Start turns it into a running card with its public URL in `--brand-600`, and a click on the URL opens a second tab: the device's own web page (a `--mock-app-violet` bar, three readings, a 24-hour chart that draws once). The status reads "No port was opened on any network".
5. **Power cut:** after a 3.5s hold, the status says a power cut restarts the devices. The web page's tab closes, the browser goes back to the list, and the devices go offline one by one, right to left. Autostart then brings them back as the next run begins, so the loop has no fade and no jump.

- **Views and panes:** the browser's views (list, device page, web page) and the device page's panes (Overview, Terminal, Tunnels) are opaque white layers stacked in that order. A layer fades in over the one below, which stays drawn, so two pages never show through each other.
- **Motion:** every step is a state class on `.iotdemo` with a CSS transition, so taking a class away plays the step backwards. The keyframes reuse `aiDash`, `fmSpin` and `aiThink`; `iotLoad` runs the address bar's load line. Under reduced motion the finished state (all online, the web page open) is drawn at load and stays.
- **Strings:** from i18n (`iotDemo*`) through data attributes. Device names, commands, URLs and readings stay untranslated.

**Device list (`.aimock.iotfleet`):** a drawn Devices list in a spec card: name (Plex, bold) over a one-line description of where the device sits, a state pill (`--success` tint for Online, `--ink-100` for Offline), OS and agent version. The OS and Agent columns are hidden below 480px.

**Overview cards (`.iotover`):** the Overview tab drawn as two cards that sit side by side when there's room (`auto-fit`, 13rem minimum): System facts in a ruled `dl`, and Usage with `.meter` bars plus load and uptime. The value column takes its full width first and the label wraps, so a value never breaks mid-number.

**Real screenshots (`.iotsteps`, `.iot-shot`):** dashboard and terminal screenshots from `static/assets/iot/` go in a spec card body with a 1px `--ink-950` frame and the artifact radius less 4px. Each one gets a numbered `.tui-card__caption` under it, like the remote terminal steps.

**Activity tags:** besides `--tunnel` (§7.28), `.aimock__tag--off` (`--ink-100`) marks Disconnected, `--warn` (a `--warning` tint) marks Token rotated and `--new` (`--brand-50` with `--brand-700`) marks Added, following the dashboard's own Activity colors.

### 7.30 404 page (`layouts/_default/notfound.html`)

One `.cell--flush` in `main.frame` that fills the first screen (`.nf`, `100vh` less the navbar, capped at `52rem` so tall screens get the footer instead of an empty sheet), split `1fr / 1.15fr` by a 1px rule.

- **Left:** eyebrow, h1, one line of prose (17px), then the primary button home and a `.link-rule` to the docs, left-aligned and vertically centered, sides at `--cell-pad-x`.
- **Right:** a `.stage` band with the pixel field inset `--space-4`, cropped (never stretched) so its pixels stay square, and one terminal mock (§7.13, max `30rem`) centered on it. It requests the URL the visitor opened and gets `HTTP/2 404`, then the homepage and gets `HTTP/2 200`. Decorative, so `aria-hidden`.
- Below 1024px the halves stack, message first.

---

## 8. Iconography

- Library: Bootstrap Icons.
- Default icon color: `--ink-500`. List checks: `--brand-600`.
- Size: `16px` inline with `14px` text, `20px` inline with `16px+` text.
- Custom line icons, only where no Bootstrap icon says the specific thing (the `/remote-terminal/` hero points): a 24px viewBox drawn at 20px, `--ink-950` strokes at 1.5 with round caps and joins, no fills except one small detail, and one `--brand-600` detail per icon that carries the meaning (an AI sparkle, a pulse, a return arrow). A dashed `--ink-400` outline means something closed or gone. They stand bare, with no tile or fill behind them (`.hero__icon`).

---

## 9. Motion

```
--ease-out:      cubic-bezier(0.4, 0, 0.2, 1);
--ease-in-out:   cubic-bezier(0.4, 0, 0.6, 1);
--ease-rise:     cubic-bezier(0.2, 0.7, 0.2, 1);

--duration-fast: 120ms;
--duration-base: 180ms;
--duration-slow: 240ms;
```

### Rules

- **Hover** (color, border, background): `--duration-fast --ease-out`.
- **Hero entrance:** fade + 8px rise, staggered, about 400ms `--ease-out`. The product strip comes last: its shell, then its cells 60ms apart, then the "New" chips (§7.26).
- **Artifact rise-in** (`mockRise`): fade + 16px rise, `0.6s --ease-rise`, once.
- **Hero grid pulses:** brand comets easing along grid lines, a few at a time (§7.5).
- **Live connector:** dashed stroke offset, linear. The remote terminal demo's two wires use the same motion once the machine signs in (§7.24).
- **Demo playback** (`/remote-terminal/` and the homepage): typed lines with a little jitter, a 1s step caret, output that falls in line by line (60ms apart), and shell tabs that change every 3.8s. It plays once when the stage scrolls into view, and the tab cycle runs only while the stage is on screen and stops for good once someone clicks a tab. On the homepage the tunnel and remote terminal scenes alternate instead of cycling tabs, until someone clicks the scene switch or a tab. The `/remote-terminal/` hero doesn't cycle tabs either: it holds the end for 2.5s, then the desk fades and the story plays again, until someone clicks a tab. Under reduced motion the end state is drawn at once, even below the fold, and nothing cycles.
- **Device cycle** (the device map): the three device drawings crossfade in a 9s loop, 3s each, the next fading in as the last fades out (0.5s, `--ease-in-out`). Under reduced motion the first drawing stays and nothing cycles; below 768px the device is not shown at all.
- **Marquees:** linear, edge mask into `--ink-50`, logos grayscale at rest. Hovering a marquee pauses it, and only the hovered (or focused) logo regains its color.
- Everything above is off under `prefers-reduced-motion: reduce`.

### Forbidden

- Bouncy springs, parallax, hover lift.
- Animated background color on primary CTAs beyond the hover swap.
- Cursor-follow effects beyond the hero grid's soft line tint (the blog's full-page glow stays blog-only).

---

## 10. Focus & accessibility

- All interactive elements: visible `--shadow-focus` (or a 2px `--brand-500` inset/outline where a box-shadow would clip) on `:focus-visible`. Never remove without replacing.
- `--ink-500` on `--ink-50` and `--white` clears AA for text; `--paper` on `--ink-950` and white on `--brand-600` clear AA.
- Minimum touch target: `44 x 44px`.
- Form labels always rendered (no placeholder-only labels). `aria-label` retained where used.
- Decorative art (`.stage__art`) is `aria-hidden`; diagrams carry `title` + `desc`.

---

## 11. Responsive breakpoints

```
--bp-sm:  640px
--bp-md:  768px
--bp-lg:  1024px
--bp-xl:  1280px
```

### Behavior

- `< lg (1024px)`: hero, splits, FAQ, pricing and split cell heads stack to one column; pillars go to two columns; `--cell-pad-y` drops to 64px.
- `< md (768px)`: the hero grid is hidden.
- `< sm (640px)`: `--cell-pad-x` drops to 24px; pillars go to one column; trial button stacks under the input; the network diagram switches to its tall drawing.
