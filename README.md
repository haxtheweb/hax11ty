[![Project Status: Active – The project has reached a stable, usable state and is being actively developed.](https://www.repostatus.org/badges/latest/active.svg)](https://www.repostatus.org/#active)
[![build](https://github.com/haxtheweb/hax11ty/actions/workflows/main.yml/badge.svg?branch=master)](https://github.com/haxtheweb/hax11ty/actions/workflows/main.yml?query=branch%3Amaster)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/haxtheweb/hax11ty/badge)](https://securityscorecards.dev/viewer/?uri=github.com/haxtheweb/hax11ty)
[![License](https://img.shields.io/github/license/haxtheweb/hax11ty)](https://github.com/haxtheweb/hax11ty/blob/master/LICENSE)
[![Contributor Covenant](https://img.shields.io/badge/Contributor%20Covenant-2.1-4baaaa.svg)](https://github.com/haxtheweb/.github/blob/main/CODE_OF_CONDUCT.md)
[![Community Support](https://badgen.net/badge/support/community/cyan?icon=awesome)](https://github.com/haxtheweb/.github/blob/main/SUPPORT.md)
[![Discord](https://badgen.net/badge/icon/discord?icon=discord&label)](https://discord.gg/aCGxmRHEJP)
[![#HAXTheWeb](https://img.shields.io/badge/-HAXTheWeb-999999FF?style=flat&logo=data:image/svg%2bxml;base64,PHN2ZyBpZD0iZmVhMTExZTAtMjEwZC00Y2QwLWJhMWQtZGZmOTQyODc0Njg1IiBkYXRhLW5hbWU9IkxheWVyIDEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgdmlld0JveD0iMCAwIDE4NC40IDEzNS45NyI+PGRlZnM+PHN0eWxlPi5lMWJjMjAyNS0xODAwLTRkYzItODc4NS1jNDZlZDEwM2Y0OTJ7ZmlsbDojMjMxZjIwO308L3N0eWxlPjwvZGVmcz48cGF0aCBjbGFzcz0iZTFiYzIwMjUtMTgwMC00ZGMyLTg3ODUtYzQ2ZWQxMDNmNDkyIiBkPSJNNzguMDcsODMuNDVWNTVIODYuMnY4LjEzaDE2LjI2djQuMDdoNC4wN1Y4My40NUg5OC40VjY3LjE5SDg2LjJWODMuNDVaIi8+PHBvbHlnb24gcG9pbnRzPSIxNTMuMTMgNjMuNyAxNTMuMTMgNTEuMzkgMTQwLjU0IDUxLjM5IDE0MC41NCAzOS4wOSAxMjcuOTUgMzkuMDkgMTI3Ljk1IDI2Ljc5IDEwMi43OCAyNi43OSAxMDIuNzggMzkuMDkgMTE1LjM2IDM5LjA5IDExNS4zNiA1MS4zOSAxMjcuOTUgNTEuMzkgMTI3Ljk1IDYzLjcgMTQwLjU0IDYzLjcgMTQwLjU0IDc2IDEyNy4zNiA3NiAxMjcuMzYgODguMyAxMTQuNzggODguMyAxMTQuNzggMTAwLjYxIDEwMi4xOSAxMDAuNjEgMTAyLjE5IDExMi45MSAxMjcuMzYgMTEyLjkxIDEyNy4zNiAxMDAuNjEgMTM5Ljk1IDEwMC42MSAxMzkuOTUgODguMyAxNTIuNTQgODguMyAxNTIuNTQgNzYgMTY1LjcyIDc2IDE2NS43MiA2My43IDE1My4xMyA2My43Ii8+PHBvbHlnb24gcG9pbnRzPSIzMy4xMyA2My43IDMzLjEzIDUxLjM5IDQ1LjcyIDUxLjM5IDQ1LjcyIDM5LjA5IDU4LjMxIDM5LjA5IDU4LjMxIDI2Ljc5IDgzLjQ4IDI2Ljc5IDgzLjQ4IDM5LjA5IDcwLjg5IDM5LjA5IDcwLjg5IDUxLjM5IDU4LjMxIDUxLjM5IDU4LjMxIDYzLjcgNDUuNzIgNjMuNyA0NS43MiA3NiA1OC44OSA3NiA1OC44OSA4OC4zIDcxLjQ4IDg4LjMgNzEuNDggMTAwLjYxIDg0LjA3IDEwMC42MSA4NC4wNyAxMTIuOTEgNTguODkgMTEyLjkxIDU4Ljg5IDEwMC42MSA0Ni4zMSAxMDAuNjEgNDYuMzEgODguMyAzMy43MiA4OC4zIDMzLjcyIDc2IDIwLjU0IDc2IDIwLjU0IDYzLjcgMzMuMTMgNjMuNyIvPjwvc3ZnPg==)](https://haxtheweb.org/)

# HAX11ty
The authoring experience of HAX and the ability to make fast, static file backed websites rapidly.
Get all the details you want on [HAXTheWeb.org](https://haxtheweb.org/haxcms-1)!
HAX seeks to be the smallest possible back-end CMS to make HAX work and be able to build websites with it. Leveraging JSON Outline Schema, HAX is able to author multiple pages, which it then writes onto the file system. This way a slim server layer is just for basic authentication, knowing how to save files, and placing them in version control.

## Onboarding

New to the HAX ecosystem? **[Start here](https://github.com/haxtheweb/issues/blob/master/CONTRIBUTING.md)** — the single onboarding guide covers prerequisites, cloning the core repos, installing, and running each project locally.

# HAXcms + 11ty

This wrapper on 11ty provides conventions to simplify how you build and deploy HAXcms in a static form.

## Quick Install

```bash
curl -fsSL https://raw.githubusercontent.com/haxtheweb/hax11ty/master/hax11tyme.sh -o hax11tyme.sh && sh hax11tyme.sh
```

## Starting the repo usage

- Clone the repo / use it as a template
- `npm install`
- `npm start` to work locally and view changes

## gh-pages workflow

There are already github actions setup that will work out of the box after you change these two settings:

- Use this repo as a template to make your own
- Edit `src/settings.js` and ensure the line that has `var gitOrg` is set to your organization (gitRepo as well if you change the repo name)
- Then make sure you enable actions by clicking the Actions tab and telling it to run
  By changing these settings up front all changes to the repo should automatically build out your github pages site!

## Adding content / working locally

All files that you'll want to modify are found in the `src/` directory

- Add pages into the `src/content/` directory, `.md` or `.html` with greymatter allows you to set title, description, order and slug of the page
  - A page's address comes from its file: `src/content/guides/install.md` is `/guides/install/`, and `src/content/guides/index.md` is the page for `/guides/`. Set `slug:` in the front matter to choose another.
  - A page whose address starts with another page's (`guides/install` under `guides`) is nested under it in the menu. `order:` sorts pages within the same level.
  - The first page in the outline is also the home page (`/`)
- `src/files/` is where you can place files you manually want to include in your site, referenced within content
- `src/styles.css` has some default settings and styles which you can modify
- `src/settings.js` - modify theme used, additional settings

## What gets built

The build follows the layout a HAXcms site has, so the result can be opened with HAXcms or the HAX CLI:

- `site.json`: the outline, with each page's `slug` and `location`
- `pages/<slug>/index.html`: the page's content, and `pages/<slug>/index.md`, a markdown copy (linked from `llms.txt`)
- `<slug>/index.html`: the page as its own address, with the content already in the HTML so it can be read before any script runs
- `llms.txt`, `robots.txt`, `sitemap.xml`, `rss.xml`, `atom.xml`, `lunrSearchIndex.json`, `manifest.json`, `service-worker.js`

## Server rendering the web components (SSR)

`npm run build` renders the web components in each page to HTML with [Lit SSR](https://lit.dev/docs/ssr/overview/), so a page's content is in the file before any script runs. Search engines, AI crawlers, feed readers and visitors with JavaScript off see the rendered elements (as declarative shadow DOM) instead of empty tags, and when the page loads the web components take over as usual.

- It never fails a build. An element that throws, hangs, renders nothing or is too large keeps the markup you wrote and the rest of the page is still rendered. A page grows by at most 8 MB.
- The build prints a summary (how many elements rendered, how many fell back and why) and writes `app/ssr-report.json`. It is a report, not a check.
- Turn it off with `HAX11TY_SSR=0 npm run build`, or set `ssr: false` in `src/settings.js`.
- Skip a single element by adding `data-ssr="false"` to it.
- Rendered pages are larger (each element repeats its shadow styles; about 10x before compression for pages with many elements). Pages link one shared `assets/hax11ty-ssr.css` (design system variables and basic tag styles) that is removed again once the page's scripts take over.
- `npm start` (the dev server) does not render. Run `npm run build` to see the result, or `npm run ssr` to render an existing `app/_site`.
- The rendering kit in `scripts/ssr/` is copied from [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs/tree/main/src/lib/ssr) until it is published as a package.

## Publishing

Publishing with hax11ty is a snap and we have multiple methods of publishing we support. As long as you stick to just modifying the files mentioned

### Publishing to github with assets included

- `npm run build` will build it into the `dist` directory
- Or, if you use github actions, you should be able to just change files

### Publishing to github leveraging CDN network
- `npm run build:cdn` will publish your site as if it is leveraging our CDN network
- This will default to cdn.webcomponents.psu.edu but can be set to point to other sources in `src/settings.js`

### Publishing without the assets (pages only)

A build that includes `build/` falls back to the CDN at runtime if that folder is not in the published files. You can host just the generated pages (for example on surge, netlify or github pages) and the web components are read from `https://cdn.hax.cloud/cdn/`. Change the fallback in `src/settings.js` (`fallbackCdn`).

### Keeping the assets current

`app/build/` (the unbundled web components), `build.js` / `build-haxcms.js`, `app/wc-registry*.json`, `app/.well-known/agent-skills/`, the managed-file templates in `app/_haxcms/site/` (robots.txt, manifest.json, service-worker.js, ...) and the SSR kit in `scripts/ssr/` are copies of what [haxcms-nodejs](https://github.com/haxtheweb/haxcms-nodejs) ships. Refresh them with:

```bash
npm run sync-assets                         # shallow-clones haxcms-nodejs main
npm run sync-assets -- --from <checkout>    # or use a checkout you already have
npm run sync-assets -- --dry-run            # report what would change
```

`app/assets-source.json` records which haxcms-nodejs commit the assets came from. Translation files are left as they are unless you pass `--locales all`.

When haxcms-nodejs starts or stops managing a file, `sync-assets` stops and asks for a decision: add the file to the rendered, copied or skipped list in `app/lib/managed.js`.

The **Sync with HAX core** workflow (`.github/workflows/sync-core.yml`) does this weekly: it syncs from haxcms-nodejs main, builds, tests and checks the output against the HAXcms site contract, then opens or updates one pull request (`sync/haxcms-nodejs`) with the results and any decisions needed. It can also be started by hand from the Actions tab.

### Taking into HAXiam or HAXcms local versions

`npm run local-build` will build it into the `dist` directory, tweaking paths to be more compatible with HAXcms local and shared hosting solutions

## 11ty expert

You can find all 11ty configuration and settings inside the `app/` folder. Only modify these things if you have experience with 11ty as you'll be forking from the suported build workflows.

# Get Help / Issues / Support
- Discord Channel - https://discord.gg/aCGxmRHEJP
- Unified issue queue - https://github.com/haxtheweb/issues/issues
- Using Merlin directly in any HAX spaces and type "Issue" to jump start a report!

## Watch and Learn more about HAX here:
- Try Hax: https://hax.cloud
- HAXCellence https://haxtheweb.org/what-is-hax
- Youtube channel - https://www.youtube.com/@haxtheweb

# Related links and tech
- [NPM Package list](https://www.npmjs.com/org/haxtheweb)
- [HAXcms (NodeJS)](https://github.com/haxtheweb/haxcms-nodejs)
- [HAXcms (PHP)](https://github.com/haxtheweb/haxcms-php)
- [Storybook docs](https://open-apis.hax.cloud/)
- [HAX [dot] PSU](https://hax.psu.edu)
- [HAX doc site](https://haxtheweb.org/)
- [HAX + 11ty](https://github.com/haxtheweb/hax11ty)


![HAX Traveler: World Changer](https://raw.githubusercontent.com/haxtheweb/art/refs/heads/main/haxtheweb/hax-traveler-world-changer.jpg)

