# .gitcms

This folder is managed by [GitCMS](https://gitcms.dev).

- Site discovery metadata lives in `sites.jsonc`.
- Per-site settings live in `sites/<site_key>/config.jsonc`.
- Each collection is one file, `sites/<site_key>/collections/<name>.jsonc`.
- Each piece of site data is one file, `sites/<site_key>/singletons/<name>.jsonc`.
- Each of the site's own docs components is one file, `sites/<site_key>/components/<Name>.jsonc`.
- Each snippet is one file, `sites/<site_key>/snippets/<name>.jsonc`.
- Change these with the GitCMS app or `npx gitcms@latest`; agents, see `AGENTS.md`.
