# Architecture overview

The portfolio is a static GitHub Pages website built from HTML, CSS and JavaScript. Individual pages share styles and scripts, while selected project demonstrations are kept in dedicated page and asset groups.

```mermaid
flowchart TD
  Visitor["Visitor"] --> Home["index.html"]
  Home --> About["minusta.html"]
  Home --> Samples["tyonaytteet.html"]
  Home --> Dev["koodaustyot.html"]
  Home --> Media["media-ja-viestinta.html"]
  Home --> Contact["yhteystiedot.html"]
  Pages["Portfolio pages"] --> SharedCSS["style.css + theme styles"]
  Pages --> SharedJS["script.js"]
  Samples --> Images["images/"]
  Dev --> ProjectDemos["Project demo pages"]
  ProjectDemos --> RemoteDemo["remote-job-fit-demo.html + JS/CSS"]
  ProjectDemos --> VaultDemo["The-Cultured-Vault-demo/"]
  Pages --> GitHubPages["GitHub Pages hosting"]
  Tests["Site tests and scripts"] --> Actions["GitHub Actions"]
```

## Component map

| Area | Responsibility |
|---|---|
| Main HTML pages | Home, about, work samples, development, media/communications and contact |
| `style.css` and theme stylesheets | Shared layout and visual themes |
| `script.js` and supporting scripts | Shared interactions and page utilities |
| `images/` | Portfolio imagery and visual assets |
| `remote-job-fit-demo.*` | Standalone browser demo for Remote Job Fit |
| `The-Cultured-Vault-demo/` | Portfolio demonstration area for The Cultured Vault |
| `tests/` and `scripts/` | Site validation and automated quality checks |
| GitHub Pages | Static hosting and public delivery |

## Delivery flow

1. Visitors open the home page and navigate to portfolio sections.
2. Shared CSS and JavaScript provide the site's presentation and interactions.
3. Project-specific demos load their own assets and client-side code.
4. GitHub Pages serves the static repository contents.
5. GitHub Actions runs repository quality checks.

The site does not require a server-side application or build step for its documented basic local setup.

## Verification note

This is a high-level navigation and delivery map. Individual project repositories remain the source of truth for their own application architecture.
