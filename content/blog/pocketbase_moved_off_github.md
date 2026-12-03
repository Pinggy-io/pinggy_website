---
title: "PocketBase Left GitHub: What Breaks in Your Go Module, Updates and Dockerfile"
description: "PocketBase archived its GitHub repo and moved to ganigeorgiev.com. The Go module path changed at v0.41.0, so old imports stay on v0.40.6 with no warning. Here is what to change in go.mod, Dockerfiles and release feeds."
date: 2026-11-29T10:00:00+05:30
lastmod: 2026-11-29T10:00:00+05:30
draft: false
tags: ["PocketBase", "open source", "self-hosted", "developer tools", "database"]
og_image: "images/pocketbase_moved_off_github/pocketbase_moved_off_github_banner.webp"
schemahowto: "PHNjcmlwdCB0eXBlPSJhcHBsaWNhdGlvbi9sZCtqc29uIj4KewogICJAY29udGV4dCI6ICJodHRwczovL3NjaGVtYS5vcmciLAogICJAdHlwZSI6ICJUZWNoQXJ0aWNsZSIsCiAgImhlYWRsaW5lIjogIlBvY2tldEJhc2UgTGVmdCBHaXRIdWI6IFdoYXQgQnJlYWtzIGluIFlvdXIgR28gTW9kdWxlLCBVcGRhdGVzIGFuZCBEb2NrZXJmaWxlIiwKICAiZGVzY3JpcHRpb24iOiAiUG9ja2V0QmFzZSBhcmNoaXZlZCBpdHMgR2l0SHViIHJlcG8gYW5kIG1vdmVkIHRvIGdhbmlnZW9yZ2lldi5jb20uIFRoZSBHbyBtb2R1bGUgcGF0aCBjaGFuZ2VkIGF0IHYwLjQxLjAsIHNvIG9sZCBpbXBvcnRzIHN0YXkgb24gdjAuNDAuNiB3aXRoIG5vIHdhcm5pbmcuIEhlcmUgaXMgd2hhdCB0byBjaGFuZ2UgaW4gZ28ubW9kLCBEb2NrZXJmaWxlcyBhbmQgcmVsZWFzZSBmZWVkcy4iLAogICJpbWFnZSI6ICJodHRwczovL3BpbmdneS5pby9pbWFnZXMvcG9ja2V0YmFzZV9tb3ZlZF9vZmZfZ2l0aHViL3BvY2tldGJhc2VfbW92ZWRfb2ZmX2dpdGh1Yl9iYW5uZXIud2VicCIsCiAgImF1dGhvciI6IHsKICAgICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLAogICAgIm5hbWUiOiAiUGluZ2d5IgogIH0sCiAgInB1Ymxpc2hlciI6IHsKICAgICJAdHlwZSI6ICJPcmdhbml6YXRpb24iLAogICAgIm5hbWUiOiAiUGluZ2d5IiwKICAgICJ1cmwiOiAiaHR0cHM6Ly9waW5nZ3kuaW8iCiAgfSwKICAiZGF0ZVB1Ymxpc2hlZCI6ICIyMDI2LTExLTI5VDEwOjAwOjAwKzA1OjMwIiwKICAiZGF0ZU1vZGlmaWVkIjogIjIwMjYtMTEtMjlUMTA6MDA6MDArMDU6MzAiLAogICJtYWluRW50aXR5T2ZQYWdlIjogewogICAgIkB0eXBlIjogIldlYlBhZ2UiLAogICAgIkBpZCI6ICJodHRwczovL3BpbmdneS5pby9ibG9nL3BvY2tldGJhc2VfbW92ZWRfb2ZmX2dpdGh1Yi8iCiAgfSwKICAiYXJ0aWNsZVNlY3Rpb24iOiAiRGV2ZWxvcGVyIFRvb2xzIiwKICAicHJvZmljaWVuY3lMZXZlbCI6ICJJbnRlcm1lZGlhdGUiLAogICJrZXl3b3JkcyI6ICJQb2NrZXRCYXNlIEdpdEh1YiBhcmNoaXZlZCwgUG9ja2V0QmFzZSBuZXcgcmVwb3NpdG9yeSwgZ2FuaWdlb3JnaWV2LmNvbS9wb2NrZXRiYXNlL3BvY2tldGJhc2UsIFBvY2tldEJhc2UgR28gbW9kdWxlIHBhdGgsIFBvY2tldEJhc2UgdXBkYXRlIGNvbW1hbmQsIFBvY2tldEJhc2UgRG9ja2VyZmlsZSBkb3dubG9hZCBVUkwsIEJ1Z1N0YWdlIiwKICAiYWJvdXQiOiBbCiAgICB7CiAgICAgICJAdHlwZSI6ICJUaGluZyIsCiAgICAgICJuYW1lIjogIlBvY2tldEJhc2UiLAogICAgICAiZGVzY3JpcHRpb24iOiAiT3BlbiBzb3VyY2UgYmFja2VuZCBpbiBvbmUgR28gYmluYXJ5IHdpdGggU1FMaXRlLCBhdXRoLCBmaWxlIHN0b3JhZ2UgYW5kIHJlYWx0aW1lIHN1YnNjcmlwdGlvbnMuIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgIm5hbWUiOiAiR28gbW9kdWxlIHBhdGggbWlncmF0aW9uIiwKICAgICAgImRlc2NyaXB0aW9uIjogIkZyb20gdjAuNDEuMCB0aGUgbW9kdWxlIGlzIGdhbmlnZW9yZ2lldi5jb20vcG9ja2V0YmFzZS9wb2NrZXRiYXNlOyBnaXRodWIuY29tL3BvY2tldGJhc2UvcG9ja2V0YmFzZSBzdG9wcyBhdCB2MC40MC42LiIKICAgIH0sCiAgICB7CiAgICAgICJAdHlwZSI6ICJUaGluZyIsCiAgICAgICJuYW1lIjogInBvY2tldGJhc2UgdXBkYXRlIGNvbW1hbmQiLAogICAgICAiZGVzY3JpcHRpb24iOiAiQmluYXJpZXMgb2xkZXIgdGhhbiB2MC40MC42IHF1ZXJ5IEdpdEh1YiBmb3IgcmVsZWFzZXM7IHYwLjQwLjYgYW5kIGxhdGVyIHF1ZXJ5IGdhbmlnZW9yZ2lldi5jb20uIgogICAgfSwKICAgIHsKICAgICAgIkB0eXBlIjogIlRoaW5nIiwKICAgICAgIm5hbWUiOiAiQnVnU3RhZ2UiLAogICAgICAiZGVzY3JpcHRpb24iOiAiQSBtaW5pbWFsIHNlbGYtaG9zdGVkIGdpdCBmb3JnZSB3aXRob3V0IHB1bGwgcmVxdWVzdHMsIHdyaXR0ZW4gYnkgdGhlIFBvY2tldEJhc2UgbWFpbnRhaW5lci4iCiAgICB9LAogICAgewogICAgICAiQHR5cGUiOiAiVGhpbmciLAogICAgICAibmFtZSI6ICJHbyBtb2R1bGUgcHJveHkiLAogICAgICAiZGVzY3JpcHRpb24iOiAicHJveHkuZ29sYW5nLm9yZyBjYWNoZXMgbW9kdWxlIHZlcnNpb25zIGFuZCB0aGUgY2hlY2tzdW0gZGF0YWJhc2UgcmVjb3JkcyB0aGVpciBoYXNoZXMuIgogICAgfQogIF0KfQo8L3NjcmlwdD4K"
outputs:
  - HTML
  - AMP
---

{{< image "pocketbase_moved_off_github/pocketbase_moved_off_github_banner.webp" "PocketBase left GitHub: the archived github.com/pocketbase/pocketbase repo stops at v0.40.6 and ganigeorgiev.com/pocketbase/pocketbase carries v0.41.0 and later" >}}

On October 26, 2026, the <a href="https://github.com/pocketbase/pocketbase" target="_blank">PocketBase repository on GitHub</a> was archived, and v0.41.0 came out the same day under a new Go module path: `ganigeorgiev.com/pocketbase/pocketbase`. Nothing redirects. If your `go.mod` still says `github.com/pocketbase/pocketbase`, it resolves to v0.40.6, `go get -u` reports nothing newer, and it'll keep doing that forever. I checked this in a clean module on November 29, 2026: the new path was already at v0.42.3 while the old one sat four releases behind without a single warning.

PocketBase, if you haven't used it, is a backend in one Go binary: SQLite, auth, file storage, realtime subscriptions and an admin dashboard, served on port 8090. It had 61.6k stars when the repo went read-only, and a lot of side projects run on it. This post covers what the move changes for each way of using it, and the two places where the migration is easy to get wrong.

{{% tldr %}}
1. **The Go module path changed at v0.41.0.** Everything under `github.com/pocketbase/` is now under `ganigeorgiev.com/pocketbase/`, including `dbx` and `ozzo-validation`. The old path is frozen at v0.40.6.
2. **Old imports fail silently.** `go list -m -u github.com/pocketbase/pocketbase` shows no update, so Dependabot, Renovate and `go get -u` all have nothing to offer.
3. **Prebuilt binaries need two hops.** A binary older than v0.40.6 still asks GitHub for updates and lands on v0.40.6. That release asks the new host, so a second `./pocketbase update` gets you current.
4. **Dockerfiles and scripts need a new URL**: `https://ganigeorgiev.com/meta/pocketbase/pocketbase/download/v0.42.3/pocketbase_0.42.3_linux_amd64.zip`.
5. **`npm install pocketbase` is unchanged.** GitHub watchers and release notifications were not carried over, so resubscribe to the Atom feed.
{{% /tldr %}}

## What moved and when

The maintainer, Gani Georgiev, announced the plan on September 12, 2026 in a discussion titled <a href="https://github.com/pocketbase/pocketbase/discussions/7841" target="_blank">"Preparations to migrate from GitHub"</a>. The new home is his own domain, running BugStage, a small git forge he wrote on top of PocketBase itself. BugStage has discussions and releases but no pull requests; contributions arrive as patches attached to a discussion.

{{< image "pocketbase_moved_off_github/pocketbase_github_move_timeline.webp" "Timeline of PocketBase leaving GitHub: announced September 12, last GitHub release v0.40.6 on October 23, repo archived and v0.41.0 released on the new module path on October 26, v0.42.3 on November 16, 2026" >}}

*Three days separate the last GitHub release from the first one on the new module path. Data: proxy.golang.org, November 2026.*

The stated reasons are about GitHub as a community. In the announcement thread he lists spam accounts, weak moderation and brigading, and says he had reported more than 50 spam users, many of them still active. Outages were explicitly not the reason. He also turned down an official read-only mirror, on the grounds that it would be extra work and would keep the dependency he's trying to drop. Anyone else is free to mirror it.

What stayed on GitHub: the archived source, and the old releases. The announcement said the existing release assets, close to 300 releases and over 25 GB, would stay where they are and not be copied over. What moved: issues and discussions (migrated with their numbers), all new releases, and every Go module under the `pocketbase` org.

## Why your Go build stays on v0.40.6

This is the part that bites, because nothing errors. A Go module's identity is its import path. `github.com/pocketbase/pocketbase` and `ganigeorgiev.com/pocketbase/pocketbase` are, as far as teh toolchain is concerned, two unrelated modules that happen to share a history. The old one got its last tag on October 23. The new one starts existing, in the sense of having a matching `go.mod`, at v0.41.0.

I set up a minimal app with the pre-move import, a single custom route registered in `app.OnServe()`, and asked Go for updates:

```bash
$ go mod init myapp && go mod tidy
$ grep pocketbase/pocketbase go.mod
require github.com/pocketbase/pocketbase v0.40.6

$ go list -m -u github.com/pocketbase/pocketbase
github.com/pocketbase/pocketbase v0.40.6
```

When an update exists, `go list -m -u` prints it in square brackets after the current version. Here there are no brackets. From Go's point of view you are on the latest release, and any bot that watches the module path sees the same thing. The archived repo can't publish a deprecation notice in `go.mod` either, since that would need a new commit and a new tag.

The security angle is the one I'd worry about. v0.42.0 moved the prebuilt binaries to Go 1.27.4 for upstream security fixes and v0.41.1 bumped `golang.org/x/net` for the same reason. Neither is critical on its own, per the changelog, but a project pinned to the old path will never recieve the next one that is.

One more detail: PocketBase's `go.mod` declares `go 1.27`. My machine had Go 1.24.7, and the toolchain switch kicked in on the first `go get` with `go: downloading go1.27.0 (linux/amd64)`. If you build with `GOTOOLCHAIN=local` in CI, that's a hard failure, not a download.

## Migrating go.mod without the two common mistakes

The fix is a prefix swap plus a version bump, and each half has a trap.

**Trap one: swapping the path but keeping the version.** The obvious move is a find-and-replace across the project, `go.mod` included. I did exactly that and got this:

```
$ sed -i 's#github.com/pocketbase/pocketbase#ganigeorgiev.com/pocketbase/pocketbase#g' main.go go.mod
$ go mod tidy
go: myapp imports
	ganigeorgiev.com/pocketbase/pocketbase/core: ganigeorgiev.com/pocketbase/pocketbase@v0.40.6: parsing go.mod:
	module declares its path as: github.com/pocketbase/pocketbase
	        but was required as: ganigeorgiev.com/pocketbase/pocketbase
```

The new host serves the full git history, so the v0.40.6 tag exists there too. But the `go.mod` inside that tag still declares the GitHub path, and Go refuses the mismatch. Only v0.41.0 and later can be required under the new name.

**Trap two: only moving the main module.** The helper modules moved as well. PocketBase v0.42.3 requires `ganigeorgiev.com/pocketbase/dbx v1.13.0` and `ganigeorgiev.com/pocketbase/ozzo-validation/v4 v4.4.1`, while the GitHub copy of `dbx` ends at v1.12.0. If your code imports `github.com/pocketbase/dbx` to build queries, you'd be passing one module's types into functions that expect another's. Swap the whole `github.com/pocketbase/` prefix, not just the main package. As of November 29, two snippets in the official <a href="https://pocketbase.io/docs/go-overview/" target="_blank">Go overview docs</a> (the custom SQLite driver examples) still show the GitHub `dbx` import, so don't copy those lines as they are.

The sequence that follows from both:

```bash
# 1. swap the prefix in source files only
grep -rl 'github.com/pocketbase/' --include='*.go' . \
  | xargs sed -i 's#github.com/pocketbase/#ganigeorgiev.com/pocketbase/#g'

# 2. drop the old requirement and pull the new module
go mod edit -droprequire github.com/pocketbase/pocketbase
go get ganigeorgiev.com/pocketbase/pocketbase@latest
go mod tidy
```

A caveat on what I tested. I ran step 1 and reproduced both the frozen version and the mismatch error above. I did not complete a build on the new path in my sandbox, so step 2 comes from the v0.41.0 changelog and from the module proxy, which reports `ganigeorgiev.com/pocketbase/pocketbase@latest` as v0.42.3 (tagged November 16, 2026) with the right module declaration.

Oddly, the changelog entry itself is a casualty of the migration. The v0.41.0 notes, as shipped in the v0.42.3 source, tell you to replace all occurrences of `https://ganigeorgiev.com/pocketbase/` with `https://ganigeorgiev.com/pocketbase/`. The release also "replaced github.com urls with the new host", and that pass evidently ran over the instructions too. Read the first one as `github.com/pocketbase/`.

If your builds don't go through `proxy.golang.org` (a `GOPROXY=direct` setup, or a corporate proxy with an allowlist), the new host has to be reachable from the build machine. Git access there is HTTP only and read-only.

## Updating a prebuilt binary takes two hops

Most people don't use PocketBase as a Go library. They download the executable and run `./pocketbase serve`. That binary has a built-in `update` command, and where it looks depends on how old it is.

{{< image "pocketbase_moved_off_github/pocketbase_update_two_hops.webp" "The pocketbase update command takes two runs from an old binary: the first asks api.github.com and stops at v0.40.6, the second asks ganigeorgiev.com and reaches v0.42.3" >}}

*Run the update command twice. The first run stops at the last GitHub release.*

Before v0.40.6, the command came from a plugin called `ghupdate`, which queries `https://api.github.com` for the latest release. The latest release GitHub will ever have is v0.40.6. In that release the example app that the official binaries are built from registers a different plugin:

```go
update.MustRegister(app, app.RootCmd, update.Config{
	BaseURL:    "https://ganigeorgiev.com",
	Project:    "pocketbase",
	Repository: "pocketbase",
})
```

So a v0.36 binary that runs `./pocketbase update` lands on v0.40.6 and reports success. Run it again and the new plugin asks the BugStage instance for the highest semver release and fetches that. I read this from the source of both versions and didn't run the hop myself, but it matches the v0.40.6 release note: "The next time when you run update, new releases will be fetched from `https://ganigeorgiev.com`". Check with `./pocketbase --version` afterwards. If it says 0.40.6, you're one hop short.

The same applies if you embed PocketBase in your own Go binary and registered `ghupdate` against your own GitHub repo. That still works for your releases; it just isn't how upstream ships any more.

## Dockerfiles, install scripts and release feeds

PocketBase has no official Docker image. The docs give you a minimal Dockerfile that downloads the release zip, and most community images and Ansible roles copy it. The download line is what changes:

```diff
 ARG PB_VERSION=0.42.3
-ADD https://github.com/pocketbase/pocketbase/releases/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip
+ADD https://ganigeorgiev.com/meta/pocketbase/pocketbase/download/v${PB_VERSION}/pocketbase_${PB_VERSION}_linux_amd64.zip /tmp/pb.zip
```

The old URL keeps working for v0.40.6 and earlier. Bump `PB_VERSION` past that without changing the host and there's no file to fetch, so the build fails, which is at least loud. The file naming is unchanged (`pocketbase_<version>_<os>_<arch>.zip`), and the changelog says the `/meta/.../download/` path is a stable redirect to the real file, meant for exactly this use.

Anything that scraped the GitHub Releases API for the latest tag needs rewriting, because the new host's JSON has a different shape. For plain notifications there's an Atom feed at `https://ganigeorgiev.com/meta/pocketbase/pocketbase/releases.atom`, and the maintainer says adding `?channel=default` filters out experimental and maintenance releases. GitHub watchers were not migrated, so if "Watch -> Releases" was how you heard about security fixes, that channel is now silent.

The JavaScript SDK is the one thing that needs no action. It's still `pocketbase` on npm; 0.29.0 was published on November 11, 2026, after the move, and only its homepage field points at the new host. The Dart SDK repo moved alongside it.

## What you give up, and what still protects you

A project with 61.6k stars now lives on one person's domain, on forge software that the same person describes as "a side-project of a side-project" and asks you to lower your expectations for. That is a real change in risk and it's worth being plain about.

The fair worry is continuity. An archived GitHub repo costs nothing to leave online; a self-hosted forge needs a paid domain and a patched server for as long as you want the code reachable. Discovery takes a hit too, and so does the casual drive-by fix, since there's no fork-and-PR flow.

Two things soften it for Go users. Every version you can `go get` is cached by `proxy.golang.org` and its hash is recorded in the public checksum database, so a version that has been fetched once can't be quietly swapped, and it stays fetchable even if the origin is down. And git being git, a full mirror is one `git clone --mirror` away from the origin the proxy records, `https://ganigeorgiev.com/git/pocketbase/pocketbase`. If PocketBase sits under something you earn money from, keeping your own mirror and a copy of the release zip you deploy is a cheap habit.

The security reporting policy moved too, and it's stricter than most. Reports go through a private discussion on the new host or by email, and the `SECURITY.md` says reports written with an LLM, or with inflated severity, "will NOT be reviewed no matter of their validity". You can read that as a maintainer protecting his evenings from a flood of generated reports, or as a project that might miss a real bug because of how it was phrased. Both readings are reasonable. Either way it's a policy to know about before you depend on the project.

## Check your own project

Three commands tell you where you stand:

```bash
# Go projects: any hit means you are pinned to the frozen path
grep -rn 'github.com/pocketbase/' go.mod $(git ls-files '*.go')

# Prebuilt binary: anything at or below 0.40.6 needs the update command
./pocketbase --version

# Docker and CI: find hard-coded download URLs
grep -rn 'github.com/pocketbase/pocketbase/releases' .
```

Then subscribe to the Atom feed, because nothing else will tell you about the next release. If you maintain a community Docker image or a deployment template that other people pull, fix that first: your users are pinned to v0.40.6 through you and have even less chance of noticing.
