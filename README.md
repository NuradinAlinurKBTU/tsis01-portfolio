# Alinur Nuradin · Personal portfolio

Software Engineering TSIS #01 · Kazakh-British Technical University

An accessible student portfolio in Kazakh, Russian and English. The root page is Kazakh. The Russian and English pages are under `ru/` and `en/`. The three pages share section identifiers, presentation and a small language-switching enhancement.

## Build and preview

Install Node.js 22 or newer. There are no npm dependencies.

```sh
node build.mjs
node --test tools/release.test.mjs
```

Open `dist/index.html` for an offline preview. On a web server, open its document root for Kazakh and `/ru/` or `/en/` for the other variants. Local file preview does not apply Apache error-page settings.

## Source map

- `content.mjs` holds localized copy and the approved university contact.
- `build.mjs` generates three HTML pages, shared assets and an Apache 404 rule.
- `assets/` contains local CSS and JavaScript.
- `docs/` contains the requirements, wireframes, editable Mermaid diagrams and verification notes.
- `tools/release.test.mjs` checks generated files, metadata, links and other release contracts.

## InfinityFree release

Build the release. Upload the **contents** of `dist/` to the subdomain's `htdocs/` directory. Keep the `ru/`, `en/` and `assets/` paths intact. Include `.htaccess` for the custom 404. If the host already has a custom rule file, merge its directives. The student owns the hosting account and keeps its credentials private.

After upload, visit the public HTTPS URL in a browser. Check all three language versions, the links between sections, both viewport sizes, the stylesheet, the email link and a nonexistent path. The site uses a university email link and has no login, web form, or database.

## Source and asset permissions

The biography comes from Alinur Nuradin. The cover is a locally hosted WebP generated with the built-in OpenAI ImageGen tool and labeled as an illustration in every locale. The classroom panel is an original illustrative layout with fictional data. See `LICENSE.md` and `docs/content-and-ethics.md`.
