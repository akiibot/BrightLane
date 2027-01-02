# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A one-page marketing site for Brightlane Creative in plain HTML, CSS and JavaScript. There are no dependencies, package manifest, build step, linter or tests.

## Commands

Serve from the project root (Windows; `python3` is not available on this machine):

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

On macOS, `start-site.command` (or the `python3` form of the command above, as in `README.md`) does the same. Then open http://127.0.0.1:4173. Opening `index.html` from disk does not work, because asset paths are root-absolute (`/styles.css`, `/app.js`, `/assets/...`). For the same reason, deploying under a subpath would break them.

The only automated check available is a JavaScript syntax check:

```powershell
node --check app.js
```

```powershell
node --check site-config.js
```

## Architecture

`index.html` loads two deferred scripts in order: `site-config.js`, which assigns all business details and repeatable content to `window.BRIGHTLANE`, then `app.js`, which renders that data into empty containers in the HTML and wires up behaviour. Change content in `site-config.js`, layout and fixed copy in `index.html`.

### Content that lives in two places

`index.html` holds static copies of some config values, and `app.js` overwrites them at runtime. Update both, since crawlers and no-JS visitors only see the HTML:

- Page title, meta description, `og:title`, `og:description` (`seo`)
- Navigation links (`navigation`), tagline and footer summary (`company`)
- Service names in the contact form `<select>` and the `<noscript>` services list (`services`)
- The form `action` URL (`company.contactEndpoint`), used only without JavaScript

These are only in `index.html` and do not follow the config: Twitter card tags, JSON-LD organization block, footer "Explore" and "Our services" links, and the service counts (`02 / 08`, `01 — 08`).

### Rendering contracts between config, JS and CSS

- A project's `category` must exactly match an entry in `projectCategories`, or its filter will not show it. The screen-reader filter message assumes one project per category ("study", singular).
- A project's `type` selects a hand-built CSS illustration in `makeProject()` (`identity`, `social`, `website`, `campaign`; anything else falls back to `content`). A new type needs a branch there plus `.project-art-<type>` styles. `color` maps to `.project-tone-<color>`, and `id` must be unique because the dialog looks projects up by it.
- Project serials are built as `"BL / 0" + n`, so a tenth project would read `BL / 010`.
- A service's `span` (`wide` or `standard`) controls its grid width. Service titles also populate the contact form's `<select>`, followed by "Not sure yet".
- With JavaScript on (`html.js`), elements with `.reveal` are invisible until `observeReveals()` adds `.is-visible`. Call it on any container you inject after page load.
- The init calls at the bottom of `app.js` are order-dependent: `setupNavigation()` collects the links that `renderNavigation()` created.

### Conventions

- `app.js` uses ES5-style syntax (`var`, `function`, no modules) inside one IIFE, and builds DOM nodes with `element()` and `textContent`.
- Colours and fonts are CSS variables in `:root` in `styles.css`: Ink Black, Olive Green, Amber Gold and Parchment are the official palette. Responsive overrides are at the end of the file (1080px, 760px, 390px, `prefers-reduced-motion`).

## Constraints

- The projects are fictional concept studies and are labelled as such in the cards, dialog and section copy. Keep those labels, and do not invent clients, results or social profile links.
- If `company.contactEndpoint` is empty, the form validates and then reports that nothing was sent. Keep it that way: it must not show success without a successful response. The endpoint receives a JSON POST of `name`, `email`, `company`, `service`, `budget`, `message`, taken from the form field names.

## Deployment

The site is live at https://brightlanecreative.co.uk, hosted on Vercel (project `brightlane`), which deploys on every push to `main`. `.vercelignore` keeps the docs and macOS launcher off the site. DNS is at Namecheap; `www` redirects to the bare domain. If the domain changes, update `company.siteUrl`, the `og:image` value in `index.html` (for crawlers that do not run JavaScript), `sitemap.xml` and `robots.txt`. `company.contactEndpoint` is a Formspree form; `company.socialLinks` is still empty. The public address `hello@brightlanecreative.co.uk` is written directly in `index.html` (contact section, footer, JSON-LD); it is a Namecheap email forwarder, receive-only.
