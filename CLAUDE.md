# CLAUDE.md

Guidance for Claude when working in this repository.

## Design system

**All UI changes must follow [`DESIGN_GUIDELINES.md`](./DESIGN_GUIDELINES.md).** Read it before introducing or editing visual styles. In short:

- Use the documented tokens (`--brand-*`, `--ink-*`, `--paper`, `--mock-*`, `--radius-*`, `--shadow-*`, `--duration-*`, `--text-*`, `--space-*`) defined in `assets/css/customization.css`. Do not introduce ad-hoc hex values, drop shadows, gradients, or border radii.
- The look is a ruled spec sheet on warm paper: the homepage is one bordered frame (`main.frame`) of `.cell` sections split by 1px `--ink-200` rules, and single pages sit in a side-ruled `.page-frame`. Structure comes from rules, not floating cards.
- IBM Plex Mono (self-hosted, `--font-display`) for headings, nav, buttons, labels and prices; Uncut Sans (`--font-sans`) for prose.
- Chrome is square and flat (`--radius-sm`..`--radius-xl` are `0`). Only product artifacts (terminal mocks, screenshots, video) get `--radius-artifact`, and only stage artifacts (the two windows in the demo stage on the homepage and `/remote-terminal/`) get `--shadow-artifact`.
- One accent (`--brand-600`), kept for the primary button, links and focus. Rely on weight and size for hierarchy. No glows, no multi-color shadows.
- Type, spacing, radius, and motion all come from the scales in the guidelines. Pick the closest token; do not invent new sizes.
- Components have canonical specs in §7 (buttons, inputs, cards, navbar, accordion, pricing card, etc.). When building a new surface, look for an existing pattern there first.
- Honor `:focus-visible` rings and `prefers-reduced-motion: reduce`.

If a request needs something the guidelines don't cover, propose an addition to `DESIGN_GUIDELINES.md` rather than one-off CSS.

### Blog post exception (typography)

The **blog post template only** (`layouts/blog/single.html` + `static/css/blog.css`, scoped under `.bp`) deliberately departs from the site type/color system. It uses three Google-loaded families - **Plus Jakarta Sans** (structure: headings, labels, UI, numbers), **Source Sans 3** (body copy), and **JetBrains Mono** (code) - and a brighter blue accent **`#2563eb`** (`--accent`, with `#1d4ed8` / `#eef2fe` / `#d6e0fb` support shades). These tokens live on the `.bp` wrapper and are namespaced `bp-*`, so they do not leak to the navbar, footer, blog list, or any other page. This exception is scoped to the reading experience of a single article; everywhere else (including the shared footer) still uses the `--brand-*`/`--ink-*` tokens with Uncut Sans and IBM Plex Mono. A legacy token block on `.bp, .bp-nav` in `customization.css` keeps the blog list and posts on their previous neutrals and radii, so retuning the site tokens doesn't reach them.

## Code structure

Hugo static site. Build with `make build`; serve locally with `make serve` (or `hugo server`).

```
aidocs/             Blog writing + blog image generation instructions
content/            Markdown + HTML page content (one folder per route)
  _index.md         Homepage (_index.es.md is the Spanish /es/ landing)
  cli/, app/, docs/, blog/, compare/, …
i18n/               UI string tables per language (en.toml, es.toml)
layouts/
  _default/         Base templates
  partials/         Navbar, footer, head, SEO blocks
  shortcodes/       Reusable embeddable blocks (cli-downloads, pinggytunnel, faq, …)
  docs/, blog/, …   Section-specific templates
assets/
  css/              customization.css (design tokens + project styles), style.css (vendored Bootstrap base), syntax.css
  js/               Alpine stores, copy-to-clipboard, tunnel command builder, search, etc.
  images/           Pipeline-processed images
static/             Files served as-is (favicons, robots.txt, downloadable binaries)
config.yaml         Hugo config (baseURL, languages, taxonomies, output formats incl. AMP)
public/             Build output - do not edit by hand
old_files/          Archive - ignore unless explicitly asked
```

Key conventions:

- **Tokens live in `assets/css/customization.css`** under `:root`. Add new styles there, not in `style.css` (vendored).
- **Shortcodes** in `layouts/shortcodes/*.html` are reused across pages - edits propagate. Most have an `.amp.html` twin for the AMP build.
- **Alpine.js** powers interactive widgets (tunnel config, seat selector, pricing toggle). Look for `x-data` / `x-model` bindings before refactoring HTML structure; existing IDs (`#bigcodecolumn`, `#finalcommand`, `#portcommand`, `#trynow`, etc.) are wired up in `assets/js/*.js`.
- **Bootstrap 5** classes are used throughout. Prefer existing utility classes; reach for custom CSS only when a token-level rule is needed.
- **AMP**: pages emit both HTML and AMP. When adding shortcodes that touch markup, add or update the matching `*.amp.html`.
- **User-visible strings in templates and shortcodes must use `{{ i18n "key" }}`**, with the text defined in `i18n/en.toml` and `i18n/es.toml`. Hardcoded English leaks onto translated pages - `tldr` alone renders on 171 posts.
- **Homepage pixel field** (the low-res art behind the stage windows) is `assets/images/home/pixel-field.png`, generated by [`scripts/pixel-field/generate.py`](./scripts/pixel-field/generate.py) (stdlib only). Edit the script and re-run it; don't hand-edit the PNG.
- **Data-graph banners** (the benchmark comparison images at the top of some posts) are generated by matplotlib scripts in [`scripts/banner-charts/`](./scripts/banner-charts/). To redraw one, edit its `<post-slug>.py`, follow that folder's `README.md` (venv + `cwebp`), and copy the resulting `.webp` into the post's `assets/images/<slug>/` folder. Only the `.py` is committed; rendered PNG/webp are gitignored. Keep the house style documented in the README, and keep the numbers in the script in sync with the post body.

## Working conventions

- Editing existing files is preferred over creating new ones; existing IDs and class names are referenced by JS and should be preserved unless a rename is intentional.
- Don't commit anything in `public/` or `resources/` - they're build artifacts.
- Don't add documentation or planning files unless asked.
- **Last-updated dates**: when updating a blog post or any page, set `lastmod` (and any matching `dateModified` in JSON-LD / schema blocks) to **one day before today's date**, not today. Keep the existing time and timezone offset.

### Git

- **Never push.** Pushing stays with the user. Ask first, every time.
- **No AI attribution in commits.** Do not list Claude or any other AI agent as an author or co-author. No `Co-Authored-By` trailer for an AI, no AI name in the author or committer fields, and no "Generated with" line in commit messages or pull request descriptions. The git user is the only author.

### Skills

Project skills live in `.claude/skills/`. Invoke one with `/<skill-name>`, or follow its `SKILL.md` directly when a request matches its description.

- **`update-cli-version`** - bump the Pinggy CLI download links on `/cli/` to a new [cli-js](https://github.com/Pinggy-io/cli-js/releases) release. All the markup is in `layouts/shortcodes/cli-downloads.html`: a current-version card (one version pill + six asset links) and an "Older versions" table that the outgoing version gets prepended to. Read [`.claude/skills/update-cli-version/SKILL.md`](./.claude/skills/update-cli-version/SKILL.md) whenever asked to update or bump the CLI version. It covers the ordering trap (global `sed` for the card *before* adding the table row), verifying every download URL with `curl -IL` (must end in `200`) before writing it, releases that were skipped upstream, and the `lastmod` bump.
- **`import-article-zip`** - turn a zipped Google-Docs-exported article (one HTML file plus an `images/` folder, usually a guest or sponsored submission) into a blog post. Read [`.claude/skills/import-article-zip/SKILL.md`](./.claude/skills/import-article-zip/SKILL.md) whenever handed a `.zip` and asked to write a post from it. The hard rule is that every source link keeps its destination, anchor text, and paragraph; the skill covers unwrapping the `google.com/url?q=` redirects, the `cwebp` banner conversion, the base64 `schemahowto` block, the future-date trap that silently drops the page from the build, and the `categories`-overrides-the-eyebrow trap.
- **`pinggy`** - reference for Pinggy tunneling itself (SSH access methods, HTTP/TCP/UDP/TLS tunnel types, persistent subdomains/custom domains, auth, SDKs). Installed from the official feed at `https://pinggy.io/.well-known/skills/pinggy/` via `npx skills add https://pinggy.io`; scoped to this repo (not a global skill) since it's mainly useful when writing or fact-checking Pinggy how-to content here. Read [`.claude/skills/pinggy/SKILL.md`](./.claude/skills/pinggy/SKILL.md) when a blog post or page needs accurate tunnel commands/behavior.
- **`human`** - make a post read like a person wrote it, and handle requests to get past AI detectors (ZeroGPT, GPTZero). Invoke with `/human`, or read [`.claude/skills/human/SKILL.md`](./.claude/skills/human/SKILL.md) whenever a user asks for text that is "less AI" or "more human". Tested on ZeroGPT: BBC and HubSpot articles written by people scored 0%, while Claude's text scored 100% even when built on real test output and sources. So the skill has two routes: a writer kit (Claude researches and runs things, a person writes the prose in their own words, Claude reviews without rewriting), and an anchored-writing method for when Claude writes, which makes posts more specific but won't pass a detector. Never invent quotes, numbers or "we tried" stories. `scripts/check_text.py <post.md>` (add `--b1` for plain-English posts) scores a draft against the human ranges and lists the longest stretches with no anchor.

## Translated blog posts (English + Spanish)

The site runs Hugo's multilingual mode. English is the default and stays at the root (`/blog/foo/`); Spanish lives under `/es/`. **Only selected posts are translated** - a post becomes bilingual purely by adding a sibling file, and everything else (language switcher, hreflang, `/es/blog/` listing) follows automatically.

To translate `content/blog/foo.md`, add `content/blog/foo.es.md`:

- **Keep the English base filename.** Hugo pairs translations by filename, so `foo.es.md` auto-links to `foo.md`. Do not rename it to the Spanish slug.
- **Set `slug:`** to the Spanish URL, e.g. `slug: "accede-a-localhost-desde-tu-movil"` → `/es/blog/accede-a-localhost-desde-tu-movil/`. The `slug` controls the URL; pairing still works because that comes from the filename.
- **Keep the original `date`**; set `lastmod` per the last-updated rule above.
- **Reuse the English `og_image` path.** Spanish posts share `assets/images/<slug>/`; do not duplicate image folders.
- **Use root-absolute image paths** (`/doc_img/...`) in `{{< figure >}}` and `{{< image >}}`. Relative `../../../` paths break on Spanish AMP pages, which sit one directory deeper (`/es/amp/blog/<slug>/`) and would resolve to `/es/doc_img/...`.
- **`schemahowto` must be re-encoded**, not copied. It is base64-encoded JSON-LD containing English prose; translate the JSON, then re-encode. Omit the field if you are not translating it - a copied English blob puts English structured data on a Spanish page.
- **Translate the `llm-context` shortcode** text too, and leave commands, flags, file paths, and terminal output untranslated.
- **Set `eyebrow:`** in the Spanish front matter. Tags stay in English (Spanish has taxonomies disabled), and the template's eyebrow falls back to the first tag, so without it a Spanish post shows an English kicker.
- **`pinggytunnel` is not translated yet.** That shortcode is a large interactive widget with ~40 hardcoded English labels, placeholders and tooltips, and it is used by 20 posts. Translating one of those posts means localising the shortcode first, otherwise the article is Spanish but the widget inside it is English.

**Keep both versions in sync.** Any change to a post with a `.es.md` sibling (links, sections, corrections, description, schema, `lastmod`) goes into both files in the same edit, without waiting to be asked.

Verify a translation with `hugo --gc --minify`, then check the built page: `<html lang="es">`, reciprocal `<link rel="alternate" hreflang>` on both language versions, and no English left in the rendered body.

UI strings live in `i18n/en.toml` and `i18n/es.toml` and are read with `{{ i18n "key" }}`. Dates use `{{ time.Format (i18n "datefmt") .Date }}` (not `.Date.Format`, which does not localise month names); the `datefmt*` values are Go layouts that carry the Spanish wording, e.g. `"2 de January de 2006"`. Note that Hugo's i18n TOML **reserves the keys `one`/`other`** - never introduce a `[table]` into these files, as it swallows every key defined after it and fails the build.

Section and landing pages for Spanish are `content/blog/_index.es.md`, `content/blog/updated/_index.es.md`, and `content/_index.es.md` (the `/es/` landing, which uses `type: blog` to pick up `layouts/blog/home.html` and the blog chrome).

## Writing style

**New blog posts follow [`aidocs/BLOG_WRITING.md`](./aidocs/BLOG_WRITING.md)**: research, crux, skeleton, image placeholders, front matter, schema, build. The writer makes no images. **Blog images follow [`aidocs/BLOG_IMAGE_GENERATOR.md`](./aidocs/BLOG_IMAGE_GENERATOR.md)**: a separate run on one post path that turns each placeholder into a WebP in `assets/images/<slug>/` and takes the post out of draft. Read the one the task needs before writing or illustrating a post. Imported zip articles follow the `import-article-zip` skill instead. The voice and style rules below apply to both docs.

- **Never use em-dashes (`—`, U+2014).** This applies everywhere in the repo: blog posts, page content, shortcodes, CSS/JS comments, code strings, commit messages - no exceptions. Use a regular hyphen `-` instead (with surrounding spaces for parenthetical breaks: ` - `). En-dashes (`–`) are also off-limits; stick to ASCII `-`.
- **Links leaving pinggy.io open in a new page.** Any URL pointing outside the `pinggy.io` domain (a different site) must open in a new tab. Markdown's `[text](url)` syntax can't set this, so write the link as an HTML anchor with `target="_blank"`: `<a href="https://example.com" target="_blank">text</a>`. Goldmark runs with `unsafe: true`, so inline HTML renders fine. Links to `pinggy.io` (and its subdomains) and internal/relative links stay as normal Markdown in the same tab.

### Blog voice

Write like a seasoned developer talking shop, the kind of post that does well on Hacker News - friendly, plainspoken, technically honest. The reader is curious and reasonably technical, but not necessarily an expert in this specific topic.

- **Lead with the concrete thing.** Open on the finding, the command, the bug, the version. No throat-clearing ("In today's fast-paced world..."), no rhetorical questions.
- **Be technically correct.** Real version numbers, exact flags, actual error messages, real file paths. If you're not sure, check or say so; don't fudge.
- **Cut marketing words.** Avoid *seamless, powerful, robust, leverage, revolutionary, cutting-edge, unleash, supercharge, game-changer, blazing-fast, effortless*. If a sentence still works after deleting the adjective, delete it.
- **Explain the unfamiliar, skip the obvious.** Give a one-line take on a tool or concept the average dev might not know; don't re-explain HTTP, SSH, or `npm install`. Link out for deeper background.
- **Show tradeoffs.** Mention what doesn't work, what's annoying, what you'd skip. Honest beats enthusiastic.
- **Nice flow, mixed rhythm.** Short sentences alongside longer ones. Active voice. Contractions and first person ("I tried...", "we found...") are fine. Not too formal, not chatty for the sake of it.
- **Concrete over abstract.** "Took 12s down to 2s on a 50k-row table" beats "significantly faster". Numbers, before/after snippets, real terminal output.
- **Headings are signposts, not clickbait.** `## Why the default port is 5173`, not `## The SHOCKING truth about Vite`.
- **No "This, that." slogans.** Don't write a title, heading, sub line, image text or sentence as two short fragments joined by a comma, such as "All guides, one page.", "What it does, and what still works." or "All problems, and none solved". It reads like ad copy. Write one plain phrase or a full sentence instead: `## Problems with CGNAT`, not `## What CGNAT breaks, and what still works`; "Every guide on one page", not "All guides, one page."
- **Code blocks earn their place.** Show the command or the diff; don't paste 80 lines of boilerplate. Annotate with `# comment` only when the line isn't self-explanatory.
- **Inline code for short plain-text snippets.** A single short line of unhighlighted plain text - a URL, an env var assignment, a filename, a value - should be inline code (single backticks), not a fenced code block. Fenced blocks (which render as the dark terminal card) are for multi-line commands/output or syntax-highlighted code. Avoid bare ` ``` ` / ` ```text ` fences for one-liners: `https://abc123.a.pinggy.link` reads better inline than as a one-line terminal card.
- **Don't sound like AI.** No *delve, dive in, it's worth noting, in conclusion, not just X but Y*, rule-of-three lists, or neat summary lines closing every section.
- **Updated posts don't read like a changelog.** When updating a post, don't add headings or text about what changed since the post's last version: no `## What Changed Since July`, "This update rechecks...", "since our July update", "the models this guide featured", and no image titles or sub lines like that either. Write the post as if it were written today. Where the history matters to the reader, say it in general terms about the subject, not the article: "Six months ago ISC was still supporting two BIND branches", "In July, these six models were free on OpenRouter". A plain freshness note ("Prices below were checked on October 27, 2026") is fine.
- **At least two small typos per blog post** (`teh`, `recieve`), in prose only - never in code, commands, URLs, names, headings, or front matter. Blog posts only, not docs or other pages.
- **Use 2027 as the year, not 2026.** When a new or updated blog post carries a year in its title, H1, description, headings, body, image text or schemahowto ("Best X in 2027", "tools to use in 2027"), write 2027. Don't leave or add 2026 in those places. This doesn't apply to front matter `date`/`lastmod`, JSON-LD `datePublished`/`dateModified`, version numbers (`2026.8`) or identifiers (`CVE-2026-25643`).
- **Write the `description` as plain sentences about what the reader gets.** One or two natural sentences: what we can do, with what, and why it's easy. Good: "With Pinggy Devices, we can connect a Raspberry Pi or any other IoT device using one simple command, without opening any ports. Then we can open a terminal and manage files directly from the browser, without managing any SSH connections." Bad: a keyword, a colon and every step of the post ("Secure IoT and edge device management with Pinggy Devices: connect each Raspberry Pi with one outbound connection, open a browser terminal, manage files, lock down and revoke access, then add..."). The schemahowto `description` copies the front matter one.
- **Hook a product how-to with the reader's pain, not threat news.** The paragraph after the general opening describes the chore the product removes, in concrete steps the reader knows: for remote device access, forwarding a port on every router, opening it in the firewall, setting up `sshd`, copying SSH keys to each device and keeping them in sync, then needing the right IP, port and key for every connection. The next paragraph says how the product replaces that (one install command, access from the browser). Don't open with botnet sizes, DDoS records, breach counts or regulation deadlines: they set a fear tone and make the post about security instead of the product.
- **Introduce the guide and the example naturally.** The intro says "This guide shows how we can manage a Raspberry Pi fleet with Pinggy Devices", not "This guide manages..." or "This guide builds...". Never name the writing scaffolding in the post: no "The worked example is...", "In this post we will cover...". Bring the example in the way a person would: "For example, say we want to manage a fleet of Raspberry Pi 5 boards on customer sites..."
- **Say a technical detail once.** Explain a mechanism (such as "one outbound connection") in the one place where it matters, not again in the description, intro, TL;DR, headings and image alt text. Headings and TL;DR labels say what the reader gets or does ("One simple command to set up remote access", "Step 1: Connect each device with one command"), not the mechanism behind it.
- **Keep the setup as simple as the goal.** A how-to about a Pinggy feature shows that feature doing the job, and the post's selling point is how simple it is. Leave out advanced side setups and side topics the reader didn't ask for: an offline SSH certificate authority, principals files, key revocation lists, signing infrastructure, OTA update tools (RAUC, SWUpdate, Mender), security hardening checklists, compliance rules (EU CRA, UK PSTI). They make the guide look harder than it is and pull focus from the product. A security point earns a place only when the reader has to act on it with the product itself (turn on 2FA, remove a device). Drop anything removed from the text from the images too.
- **Open on what the reader gains, warmly.** For a roundup or ranking, the lead says why the subject is exciting right now and what the reader gets out of it, in plain human words: "Open image models are getting better every month, and now they produce some amazing results", "these models are like a superpower if you have a good GPU", no fee per image unlike the costly APIs, prompts never leave your machine. A few warm words and an everyday image are welcome; the marketing words above are still out. Leave out downbeat comparisons that don't help the reader choose, such as how far the best open model trails the best closed one or how often it would lose a vote. If progress needs a yardstick, pick one the reader can relate to ("close to the best closed models from a few months back"). The weak spots of each option still belong in its own section.
- **Keep minor numbers out; keep the numbers that are the point.** A number stays only when it is the topic of the post and the reason people read it: the scores in a ranking, the VRAM in a hardware guide, the prices in a pricing post. Put those in a table, and in prose use only the few a reader needs to decide ("runs on an 8 GB card"). Cut the minute ones and say the same thing in words: point gaps between items ("clearly ahead", "almost the same as"), the file size of each part of a model, parameter and step counts, exact release dates ("in late November"), seconds per image, how many reference images it accepts. The lead gets one headline number at most, with a word that tells the reader how to take it ("a respectable 1,094 on the Artificial Analysis leaderboard"). TL;DR items name things in order, without scores in brackets. "Concrete over abstract" above still holds for the numbers that are the point.
- **Say where each number comes from.** When a post draws on more than one source, attach the source to every score in prose ("1,094 on Artificial Analysis"), and say early which source the ranking is mainly based on ("The ranking is primarily based on the scores from Artificial Analysis").
- **Explain a method in plain words, then stop.** Say how a benchmark works the way you'd tell a friend ("it shows people two images made from the same prompt and asks which one they like more"), and skip internals the reader won't use: the reference model fixed at 1,000, where Elo comes from, how many categories a board has, confidence-interval widths. One short "how to read the table" paragraph is fine when the table needs it.
- **Don't defend editorial choices.** No paragraph on why the list stops at six, or which items were left out and why. The reader came for what is in the list.
- **Walk the reader through with "we" and short signposts.** Open a section by saying what we did ("We have compared the best open-weight image models you can self-host today."), introduce a table right before it ("Below is a table with the top 6 open-weight models."), and end a section with a line that leads into the next ("But depending on your use case, some models may be better than others. We explore that below."). This is not the "In this post we will cover..." roadmap banned above: a signpost names only the very next thing.
- **Turn categories into tasks the reader knows.** Instead of listing benchmark categories, describe what someone actually wants to do: design a website or an app screen, remove noise from a photo, remove an unwanted crowd to get a clean shot. Remind readers of uses they may not have thought of ("an image model is not only prompt to image").
- **Point readers to look for themselves.** Where the source has examples (sample images, demos, screenshots), tell the reader to go and check them, and link them, instead of describing everything in words.
- **Plain, full phrases over clipped labels.** "Which model to choose", not "Which one for what". Simple sentences joined with everyday words ("And", "Also,", "But") are fine, and so is an honest "may" or "might".
- **Explain plainly; skip copywriting idioms.** Write like someone explaining to a colleague, not like ad copy: no "where it really shines", "what sets it apart", "this is where it gets tricky", "the good news is", "a small but useful extra", "the X's model". Open each item in a roundup with a plain statement of what it is and who it suits, then a "you" use case: "If you want to make a poster for an event, a menu for a cafe or a product shot for your online store, this is the model to try first." Give each strength a job the reader might have ("you can change the background or the clothes in a portrait, and it still looks like the same person").

### Image titles

Every body image (diagram, chart, collage, annotated screenshot) carries a
title that makes sense on its own. Images get shared, pinned, embedded and
indexed in image search without the post around them, so someone who sees
only the image must still know what it shows and which topic it belongs to.

- **Name the subject and the topic.** Put the product, protocol or task in
  the title: "How ChatGPT reaches your local MCP server", not "One tool call,
  start to finish"; "How to publish a ChatGPT plugin in 6 steps", not "From
  ZIP to the plugin directory". A title that only makes sense after reading
  the section above it needs rewriting.
- **Run the standalone test.** Cover the post, read only the image's title
  and sub line, and ask whether a stranger would know what the picture is
  about. If not, add the missing subject.
- **One line, plus a sub line for context.** The title stays on one line at
  the 60 to 66px title size (about 45 to 50 characters on a 1600px canvas).
  Context that doesn't fit goes in a sub line of about 30px under it: the
  setup, the scope or the data source, such as "ChatGPT plugin development
  through a Pinggy tunnel, one tools/call request".
- **The banner is the exception.** It already carries the post headline.
- **Images are code-built posters, never image-model output.** Build the
  banner and every diagram as HTML/CSS/SVG and render it with Playwright, as
  [`aidocs/BLOG_IMAGE_GENERATOR.md`](./aidocs/BLOG_IMAGE_GENERATOR.md)
  describes. Don't use AI image generators (Gemini, ChatGPT images, DALL-E,
  Midjourney, Ideogram): their text, logos and UI come out subtly wrong and
  the result looks generic. If someone hands over a generated image, rebuild
  it as a poster with the same idea instead of dropping it into the post.
  Screenshots of real product UI are fine.
- **The banner shows the product doing the job.** Draw the real flow the post
  teaches, with a recognisable illustration of the thing being reached, not
  abstract cards, a logo in a box or a side detail. For remote device access
  that means a browser showing a terminal, then Pinggy, then an illustration
  of the device (for example a drawn Raspberry Pi board), linked by arrows.
  Keep commands and advanced options (certificates, allowlists) off the banner.
- **Captions and alt text don't replace the title.** They still describe
  the image, and the caption should add something the title doesn't (a
  legend, a credit), not repeat it.
- **Placeholders lead with the title.** In an image placeholder, the first
  `Text` item is the proposed standalone title, and the second is its sub
  line when one is needed.

### Screenshots

Every blog post shows the real product, not only drawn diagrams. A post
that uses a Pinggy service (tunnels, Pinggy Devices, the dashboard, the CLI)
without real screenshots of it is not finished. Screenshots have been
forgotten before; check this list every time you write or update a post.

- **Reuse existing screenshots first.** Before capturing or drawing
  anything, look in three places: the Pinggy docs page for the feature
  (`static/doc_img/<feature>/`, live at `https://pinggy.io/docs/...`), the
  website's own assets (`static/assets/`, such as the `/remote-terminal/`
  page), and posts on the same topic from the last two weeks
  (`assets/images/<slug>/`). Reuse any that show what a section needs.
  Copy the file into the post's own `assets/images/<slug>/` folder, because
  `{{< image >}}` only resolves files under `assets/images/`. Screenshots
  taken from public pinggy.io pages need no blurring.
- **Capture what is missing.** When nothing fits, take a real screenshot:
  the dashboard page, the app running in the browser, the result the
  reader should see. On captures from a real account, crop or replace
  emails, tokens, device IDs and dates, and check the token is gone from
  the image, not just from the page.
- **Each how-to step with a visible result gets one.** Adding a device,
  the device showing Online, the terminal or page the reader ends up on.
  Commands and terminal output still go in code blocks.
- **Banners use real assets when they exist:** a real screenshot of the
  product doing the job and a real photo or render of the hardware (a
  Raspberry Pi, a router), not drawn mockups of them.
- **On updates, keep the post's original screenshots** and add new ones
  beside them where a section has none.

### Tags

Tags are a navigation taxonomy, not an SEO keyword field. Every distinct tag
builds a `/tags/<slug>/` page, so a tag used by one post is a thin page that
helps nobody. The blog once carried 717 distinct tags across 190 posts, 79% of
them used exactly once; it was trimmed back to ~250. Keep it that way.

- **Three to five tags. Six is the ceiling.** If a sixth feels necessary, one of
  the others is not pulling its weight.
- **The first tag is the post's primary topic, and it is visible.** With no
  `eyebrow` or `categories` in front matter, `layouts/blog/single.html` renders
  tag #1 as the kicker above the title. Put the real subject there (`Vue.js`,
  `obsidian`, `Foundry VTT`), not a generic one (`guide`, `Pinggy`).
- **Reuse an existing tag before inventing one.** Check what is already in use:
  `grep -ho '^\s*tags:.*' content/blog/*.md | grep -o '"[^"]*"' | sort | uniq -c | sort -rn`
- **Match the existing capitalisation exactly.** Hugo slugifies terms, so
  `Self-Hosted AI` and `self-hosted AI` silently merge into one page with an
  arbitrary display title. Pick the spelling already in the list.
- **Do not tag what only this post will ever use**, with one exception: the
  single primary-topic tag in position #1. Everything after it should be a tag
  that genuinely groups this post with others.
- **Never use a tag as a keyword dump.** No phrases
  (`best AI search analytics monitoring tools`), no slugs
  (`free-minecraft-port-forwarding`, `dns_probe_finished_nxdomain`), no
  one-off model names in positions 2-6. Search keywords belong in
  `description` and `schemahowto`, which is where they actually count.
- **Spanish siblings carry the same English tags** (Spanish has taxonomies
  disabled). When you change tags on `foo.md`, mirror them into `foo.es.md`.

### LLM-context comment (how-to-with-Pinggy posts only)

When writing a "how to do X with Pinggy" guide (a post whose goal is to expose/share/access something local using a Pinggy tunnel), embed a hidden LLM-context comment with the concise steps. This gives an at-a-glance summary that survives in the rendered HTML for LLMs and scrapers. **Only add it to how-to posts that use Pinggy to reach a goal** - skip it for explainer, comparison, or news posts.

Use the `llm-context` shortcode, placed at the **top level** of the markdown (not inside `{{% tldr %}}` or any other `{{% %}}` shortcode, whose inner content is re-run through Goldmark and would strip the comment):

```
{{< llm-context >}}To <goal> with Pinggy - run `<setup/start command>` (starts on port <port>), then in a new terminal run `ssh -p 443 -R0:localhost:<port> free.pinggy.io` to get a public HTTPS URL.{{< /llm-context >}}
```

Keep it to one or two sentences: the local-app step (exact command + port) and the Pinggy tunnel command. Don't reproduce the whole post.

Why the shortcode (don't hand-write the raw comment): Goldmark strips HTML comments, and `minifyOutput: true` strips them again - except `<!--# ... -->` special comments. The shortcode emits that surviving form (`layouts/shortcodes/llm-context.html`, with an `.amp.html` twin).
