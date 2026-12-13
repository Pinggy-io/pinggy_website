---
title: "Portable Markdown: The .pmd Text File That Wants to Replace PDF"
description: "Portable Markdown puts a document's Markdown, CSS, fonts and images in one plain text file that lays out into the same pages on every machine. Here is how the .pmd format works, what its checker catches, and where the 0.1 draft still falls short of PDF."
date: 2026-12-12T18:30:00+05:30
lastmod: 2026-12-12T18:30:00+05:30
draft: false
tags: ["Portable Markdown", "open source", "developer tools", "rust"]
og_image: "images/portable_markdown_pmd_pdf_alternative/portable_markdown_pmd_pdf_alternative_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlBvcnRhYmxlIE1hcmtkb3duOiBUaGUgLnBtZCBUZXh0IEZpbGUgVGhhdCBXYW50cyB0byBSZXBsYWNlIFBERiIsCiAgImRlc2NyaXB0aW9uIjogIlBvcnRhYmxlIE1hcmtkb3duIHB1dHMgYSBkb2N1bWVudCdzIE1hcmtkb3duLCBDU1MsIGZvbnRzIGFuZCBpbWFnZXMgaW4gb25lIHBsYWluIHRleHQgZmlsZSB0aGF0IGxheXMgb3V0IGludG8gdGhlIHNhbWUgcGFnZXMgb24gZXZlcnkgbWFjaGluZS4gSGVyZSBpcyBob3cgdGhlIC5wbWQgZm9ybWF0IHdvcmtzLCB3aGF0IGl0cyBjaGVja2VyIGNhdGNoZXMsIGFuZCB3aGVyZSB0aGUgMC4xIGRyYWZ0IHN0aWxsIGZhbGxzIHNob3J0IG9mIFBERi4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvcG9ydGFibGVfbWFya2Rvd25fcG1kX3BkZl9hbHRlcm5hdGl2ZS9wb3J0YWJsZV9tYXJrZG93bl9wbWRfcGRmX2FsdGVybmF0aXZlX2Jhbm5lci53ZWJwIiwKICAiYXV0aG9yIjogICAgeyAiQHR5cGUiOiAiT3JnYW5pemF0aW9uIiwgIm5hbWUiOiAiUGluZ2d5IiB9LAogICJwdWJsaXNoZXIiOiB7ICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLCAibmFtZSI6ICJQaW5nZ3kiLCAidXJsIjogImh0dHBzOi8vcGluZ2d5LmlvIiB9LAogICJkYXRlUHVibGlzaGVkIjogIjIwMjYtMTItMTJUMTg6MzA6MDArMDU6MzAiLAogICJkYXRlTW9kaWZpZWQiOiAiMjAyNi0xMi0xMlQxODozMDowMCswNTozMCIsCiAgIm1haW5FbnRpdHlPZlBhZ2UiOiB7ICJAdHlwZSI6ICJXZWJQYWdlIiwgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL3BvcnRhYmxlX21hcmtkb3duX3BtZF9wZGZfYWx0ZXJuYXRpdmUvIiB9LAogICJhcnRpY2xlU2VjdGlvbiI6ICJEZXZlbG9wZXIgVG9vbHMiLAogICJwcm9maWNpZW5jeUxldmVsIjogIkludGVybWVkaWF0ZSIsCiAgImtleXdvcmRzIjogIlBvcnRhYmxlIE1hcmtkb3duLCBQTUQgZmlsZSBmb3JtYXQsIC5wbWQsIFBERiBhbHRlcm5hdGl2ZSwgTWFya2Rvd24gdG8gUERGLCBkZXRlcm1pbmlzdGljIGxheW91dCwgcG1kLXJzIiwKICAiYWJvdXQiOiBbCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBvcnRhYmxlIE1hcmtkb3duIiwgImRlc2NyaXB0aW9uIjogIkEgZHJhZnQgZG9jdW1lbnQgZm9ybWF0IHRoYXQgc3RvcmVzIE1hcmtkb3duLCBDU1MsIGZvbnRzIGFuZCBpbWFnZXMgaW4gb25lIFVURi04IHRleHQgZmlsZSB3aXRoIHNwZWNpZmllZCBwYWdlIGxheW91dC4iIH0sCiAgICB7ICJAdHlwZSI6ICJUaGluZyIsICJuYW1lIjogIlBERiIsICJkZXNjcmlwdGlvbiI6ICJUaGUgZml4ZWQtbGF5b3V0IGRvY3VtZW50IGZvcm1hdCBQb3J0YWJsZSBNYXJrZG93biBpcyBwb3NpdGlvbmVkIGFnYWluc3QgYW5kIGNhbiBleHBvcnQgdG8uIiB9CiAgXQp9Cjwvc2NyaXB0Pgo="
outputs:
  - HTML
  - AMP
---

{{< image "portable_markdown_pmd_pdf_alternative/portable_markdown_pmd_pdf_alternative_banner.webp" "A .pmd text file with %PMD markers on the left and the invoice page it lays out into on the right" >}}

The smallest valid Portable Markdown file is 80 bytes of plain text: a version line, a title, a heading, one paragraph and an end marker. The largest of the four samples on <a href="https://portablemarkdown.com" target="_blank">portablemarkdown.com</a> is 140 KB, and it is still a text file you can open in `vim`, with three weights of Noto Serif sitting at the bottom as base64. That is the whole pitch of the `.pmd` format: one UTF-8 file holds the Markdown, the stylesheet, the fonts and the pictures, and the rules that break it into lines and pages are part of the spec, so every conforming renderer produces the same pages.

It is a 0.1 draft that is only a couple of days old, with one implementation and no release. I read the spec, went through the samples and poked at the reference viewer to see how much of the "PDF alternative" claim holds up today.

{{% tldr %}}
1. **A `.pmd` file is one text file with sections.** Lines starting with `%PMD:` split it into meta, body, style, assets, layout, form, comments and signature. The body is a strict subset of CommonMark.
2. **Layout is specified, not left to the renderer.** Fonts must be embedded, all lengths are integers (1/1000 of a point), and Unicode data is pinned to 16.0.0, so two renderers should break lines and pages in the same places.
3. **Tables can carry formulas that a checker verifies.** Change a total by hand and the reference viewer reports `the formula gives 8127.64, and the cell holds 8000.00`.
4. **Fonts dominate the file size.** In the 113 KB invoice sample, 97% of the bytes are base64 font data and 1.8 KB is the document itself.
5. **It is not a PDF replacement yet.** No signatures, no footnotes, no math, no right-to-left layout, and nothing on your customer's laptop opens a `.pmd`. The CLI does export a tagged PDF, which is the practical way to use it today.
{{% /tldr %}}

## What is inside a .pmd file

A PMD file starts with `%PMD-0.1`. After that, every line that begins with `%PMD:` is a section marker, wherever it appears. That one rule means a program can find the sections without parsing anything inside them: split on the markers and you have the parts.

Here is the minimal sample from the spec repository, all 80 bytes of it:

```
%PMD-0.1
%PMD:meta
title: Hello
%PMD:body
# Hello

A single paragraph.
%PMD:end
```

Only `meta`, `body` and `end` are required. A real document adds more sections, always in the same order:

{{< image "portable_markdown_pmd_pdf_alternative/pmd_file_sections.webp" "The eight sections of a Portable Markdown file in order: meta, body, style, asset, layout, form, comments and signature" >}}

*Section order is fixed. Only meta, body and the end marker are required.*

The `meta` section is `key: value` lines, not YAML. The `style` section is CSS, cut down to what a page needs: fonts, sizes, colours, margins, borders, columns, `@page` rules with running headers and page counters. Each `asset` section is one embedded file with an id, a media type and an encoding, like `%PMD:asset serif-regular font/ttf base64`. An SVG can be stored as `utf8`, so a chart stays readable and diffable in the same file as the text that talks about it.

## How the body differs from the Markdown you write

The body is described as "a strict subset of CommonMark, plus tables, attributes and directives". Strict is the word that matters. Regular Markdown is forgiving to the point of being ambiguous: indent a line by four spaces and you may get a code block you didn't ask for. PMD takes the opposite line. Every body has exactly one reading, and where Markdown habits usually produce something other than what the author meant, the parser reports an error instead of guessing.

In practice that means a list written with `* ` or `+ ` is an error (`bad-list-marker`), any stray indentation is an error (`bad-indent`), and there is no lazy continuation in list items. Emphasis is `*text*` only. Raw HTML, `_` emphasis, reference links, autolinks, footnotes, strikethrough, task lists and math are all out of 0.1; text that uses their syntax is read as plain text.

What it adds is borrowed from the generic directive syntax a few Markdown dialects already use:

```
## Order lines {#lines}

::: figure {#fig-revenue}
![Revenue by quarter](asset:revenue-chart)
:::

See page :page{of=fig-revenue}.
```

`{#id .class key=value}` attaches attributes, `::: name` opens a block directive, and `:name[content]{attrs}` is an inline one. Images can only point at `asset:<id>`. An image at a URL is a validation error (`external-image`), and so is a relative link. Nothing in a valid file reaches outside the file.

If you've written Markdown for years this will feel fussy, and the `%PMD:` markers in particular look odd next to the `---` front matter everyone already uses. The percent sign is a nod to PDF's `%PDF-1.x` header and has no deeper reason. The strictness does buy something, though: the spec repository ships 23 deliberately broken files, each named after the error a checker must report for it, and that is only possible when the grammar has no "it depends".

## How the same file becomes the same pages everywhere

HTML reflows. A Markdown file rendered through pandoc and a browser's print dialog will paginate differently on two machines because the fonts, the hyphenation and the line breaker differ. PDF avoids this by storing the finished pages: glyphs at coordinates, with the original structure mostly thrown away.

PMD keeps the source and tries to make layout a pure function of the file's bytes. The layout document (proposed for 0.2, and what the reference implementation follows) gets there with four rules:

- Nothing comes from outside the file. No system fonts, no fallback fonts. A character with no glyph in the embedded faces is an error (`missing-glyph`), and bold and italic are never synthesised.
- All arithmetic is on integers. One unit is 1/1000 of a point, so an A4 page is `595276` by `841890` units. Every division states how it rounds. Floating point is never used.
- Reference data is pinned. Line break opportunities come from the Unicode line breaking algorithm with Unicode 16.0.0 properties.
- Nothing is worked around. Where a browser would substitute or guess, PMD errors out or follows one stated rule.

The layout model is deliberately small: blocks stacked down a page, optionally in columns, with first-fit line breaking. Text is shaped one segment at a time, so kerning and ligatures never cross a break opportunity. The spec admits this "costs a little typographic quality"; in return a word's width never depends on its neighbours, which is what keeps the maths reproducible.

The guarantee is about geometry, not pixels. Two renderers may anti-alias differently, but every line break, page break and box coordinate should match.

{{< image "portable_markdown_pmd_pdf_alternative/pmd_layout_pipeline.webp" "A .pmd file goes through the layout rules into a recorded layout section, which a verifier recomputes and a viewer paints" >}}

The interesting part is the optional `%PMD:layout` section. A compiler can write the result of layout into the file as plain records, one per line:

```
%PMD:layout
version 1
face serif-regular
face serif-bold
page 595276 841890 1
font 1 20000 000000
text 90626 70866 Invoice 150846 2026-0412
```

That reads as: an A4 page labelled `1`, switch to face 1 at 20pt in black, then on the baseline 90.626pt down, the word "Invoice" starts at x = 70.866pt and "2026-0412" at 150.846pt. There is exactly one valid way to write the records for a given layout, so verifying a file means laying it out again and comparing bytes. Any difference is `stale-layout`. A simple viewer can skip the layout rules entirely and just paint what the section says.

The spec is upfront about the hole this opens: since the layout records repeat words from the body, someone can craft a file whose layout section shows text the body doesn't contain. Only a verifier catches that, so a program that wants to know what a document says must read the body, never the layout section.

## Tables that check their own arithmetic

This is the feature I'd actually use. A `table` directive can declare a type for each column, and a column or a row can carry a formula. Here is the core of the invoice sample:

```
::: table {#order header-columns=1}
:: column {name=item}
:: column {name=qty type=number}
:: column {name=price type=number decimals=2 unit=EUR}
:: column {name=net type=number decimals=2 unit=EUR is="qty * price"}

| Item             | Qty  | Unit price | Net      |
|:-----------------|-----:|-----------:|---------:|
| Paper, A4, 80 g  | 1200 |       4.50 |  5400.00 |
| Toner, black     |   20 |      61.90 |  1238.00 |
| Envelopes, C5    |  350 |       0.12 |    42.00 |
| Returned pallet  |    1 |     -18.00 |   -18.00 |
| Subtotal         |    < |          < |  6662.00 | {name=subtotal .sum is="sum(above)"}
| VAT 22%          |    < |          < |  1465.64 | {name=vat is="round(subtotal * 0.22, 2)"}
| Total due        |    < |          < |  8127.64 | {#total .sum is="subtotal + vat"}
:::
```

The numbers are still written out in the cells. A formula is not a spreadsheet cell that gets computed at display time; it is a claim about the number, and a checker confirms it. Values are worked out as exact fractions, rounding happens once at the end (half away from zero), and each cell is checked against the numbers the file states rather than against other formulas' results.

I opened the invoice in the viewer on the project site, which runs the reference implementation as WebAssembly, and changed `8127.64` to `8000.00`. It refused to re-render and printed:

```
A number no longer agrees with its formula. The pages show the text as it was before.
Line 28: column net: the formula gives 8127.64, and the cell holds 8000.00
```

{{< image "portable_markdown_pmd_pdf_alternative/pmd_viewer_wrong_value.webp" "The portablemarkdown.com viewer showing the invoice source with an edited total and a yellow error bar naming line 28" >}}

*The reference viewer after editing the invoice total by hand. Screenshot: {{< link href="https://portablemarkdown.com" >}}portablemarkdown.com{{< /link >}}, December 2026.*

The file stores `1238.00` and the stylesheet decides it is shown as `1.238,00`, through two PMD-specific properties (`number-decimal` and `number-group`). So a program reading the invoice gets machine-readable numbers from the raw rows, with no locale parsing and no OCR, and a human gets the formatting they expect on teh page.

The formula language is small on purpose: `+ - * /`, `sum`, `count`, `min`, `max` over the rows above, `abs` and `round`. There are no conditions and no way to reference the previous row, so a running balance can't be expressed yet. Both are listed as open questions.

## Forms and comments are layers, not edits

A form field is an inline directive in the body, such as `:field{name=email}` or `:check{name=day-1}`. The answers don't go into the body. They live in their own section at the end:

```
%PMD:form
full-name: Ada Lovelace
email: ada@example.org
day-1: yes
lunch: vegetarian
```

Filling in a form changes that section and nothing else, so the body, style and assets stay byte-identical and no page moves. Extracting what someone answered is reading five lines of `name: value`. Anyone who has tried to pull field values out of a filled PDF will see the appeal. Comments work the same way: each one names the body line it's about and optionally quotes a passage, and adding one never changes the document underneath.

The weak spot is that a comment finds its block by line number. Edit the body and comments can end up pointing at the wrong paragraph; the checker reports the ones whose quote no longer matches, but the spec hasn't decided yet whether comments should anchor to ids instead.

## Fonts are most of the file

Embedding fonts as base64 text is the obvious cost of "everything in one text file", so I measured the invoice sample from the spec repository section by section.

{{< image "portable_markdown_pmd_pdf_alternative/pmd_invoice_bytes.webp" "Bar chart of bytes per section in invoice.pmd: three base64 fonts of about 35 to 40 KB each, body 1,804 bytes, style 1,130, meta and markers 107" >}}

*Data: invoice.pmd from the {{< link href="https://github.com/portable-markdown/spec" >}}PMD spec repository{{< /link >}}, measured per section on December 12, 2026.*

Of 112,732 bytes, 109,691 are the three font faces, already subsetted to Latin text. The body is 1,804 bytes. Base64 adds a third on top of the binary size, and the spec lists "a binary tail after the text" as an open question, at the price of the file no longer being plain text.

It's less bad than it sounds. A one-page PDF invoice with three embedded font subsets lands in the same range, and the text compresses well in transit. But it does mean a `.pmd` in git diffs cleanly only in its first few dozen lines; change a font and you get a 500-line base64 diff. The site's viewer folds those blocks into a single "454 lines of base64, 35 kB" row, and any editor plugin would need to do the same.

## What it can't do yet

The project is honest about being a draft, and the list of gaps is long. The ones that matter most if you're thinking "PDF alternative":

- **No signatures.** A `%PMD:signature` section is reserved, and how it works is not specified. Open questions include what bytes a signature covers when a form is filled in after signing.
- **No footnotes, floats, math or hyphenation.** The spec says plainly that for a book or a thesis, Typst and LaTeX are the tools to reach for.
- **Left-to-right text only in the implementation.** Arabic joining, Devanagari and dictionary-broken scripts like Thai are open questions.
- **One implementation.** The shaping rules lean on the OpenType spec, which leaves some behaviour to implementers, and "until there is a conformance suite, the reference implementation's output is the tie-breaker". A determinism guarantee backed by a single renderer is a promise, not a proven property.
- **Nothing opens it.** PDF wins because every phone, browser and print shop already reads it. A `.pmd` attachment today is a text file full of base64 to whoever recieves it. The extension also collides with old Adobe PageMaker documents, which is why the first line, not the extension, identifies the format.
- **No release.** The reference implementation, `pmd-rs`, had its first commit on December 10, 2026 and stood at 83 commits two days later. That pace, and the uniform style of the docs, suggest heavy AI assistance, and plenty of people have dismissed it on those grounds. I'd judge it on the spec, which is more careful than a weekend project usually gets, but a two-day-old format has no track record and may never get one.

There's also a fair design objection: once you add attributes, directives, typed columns and a CSS section, you're no longer writing Markdown so much as a new markup language that happens to look like it. Typst, AsciiDoc and plain HTML with print CSS all occupy nearby ground.

## PMD next to PDF, Typst and EPUB

| | PMD 0.1 | PDF | Typst / LaTeX | EPUB |
|:--|:--|:--|:--|:--|
| File is readable text | Yes | No | Source yes, output no | Zipped HTML |
| Same pages everywhere | By spec, one implementation | Yes | Output PDF, yes | No, it reflows |
| Fonts and images inside | Yes, base64 | Yes, binary | In the output PDF | Yes |
| Structure a program can read | The body, directly | Only if tagged | From source | Yes |
| Checked table formulas | Yes | No | No | No |
| Signatures | Reserved | Yes | Via PDF | Yes |
| Opens on any device | No | Yes | Via PDF | Most |

The row that sets PMD apart is the fourth one. A PDF is a picture of a document with text recovered from it afterwards, which is why extracting a table from one is a research problem. In a PMD file the reading order, heading levels, table cells and form values are the source, and the pages are derived from them. If documents are increasingly read by programs and language models as well as people, that inversion is the idea worth stealing even if this particular format goes nowhere.

## Try it yourself

The quickest test needs no install. Open <a href="https://portablemarkdown.com" target="_blank">portablemarkdown.com</a>, pick the Invoice sample and edit a number in the source pane; the pages on the right follow, or the checker tells you why they can't. Download buttons give you the edited `.pmd`, a tagged PDF, the first page as SVG and the structure as JSON. The file is processed in your browser and isn't uploaded.

For local use there is a `pmd` command in the <a href="https://github.com/portable-markdown/pmd-rs" target="_blank">pmd-rs repository</a>. It has no release, so it's a build from source. I have not built the CLI for this post; these commands are from its README, and everything I tested above was in the browser viewer, which runs the same Rust code compiled to WebAssembly:

```bash
git clone --recurse-submodules https://github.com/portable-markdown/pmd-rs
cd pmd-rs
cargo run --release -p pmd-cli -- check spec/samples/invoice.pmd
cargo run --release -p pmd-cli -- pdf spec/samples/invoice.pmd invoice.pdf
cargo run --release -p pmd-cli -- compile notes.md notes.pmd
```

`compile` is the one to try on your own writing. It takes a CommonMark file with pipe tables and footnotes, rewrites it in PMD's stricter syntax, embeds Noto Serif and Noto Sans Mono, and prints a note for everything it had to drop or change. From there `pdf` gets you a file you can actually send to someone.

That is also the realistic way to use Portable Markdown right now: as a source format with a checker, exporting PDF at the edge. Whether `.pmd` itself ever becomes something people email each other depends on a second implementation showing up and agreeing with the first, byte for byte. The <a href="https://github.com/portable-markdown/spec" target="_blank">spec repository</a> is short enough to read in an evening (382 lines for the container and body, 712 for layout), and it's MIT licensed if you want to try writing that second renderer.
