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
  click Home "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/index.html" "Open index.html" _blank
  click About "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/minusta.html" "Open minusta.html" _blank
  click Samples "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/tyonaytteet.html" "Open tyonaytteet.html" _blank
  click Dev "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/koodaustyot.html" "Open koodaustyot.html" _blank
  click Media "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/media-ja-viestinta.html" "Open media-ja-viestinta.html" _blank
  click Contact "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/yhteystiedot.html" "Open yhteystiedot.html" _blank
  click Pages "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/index.html" "Open index.html" _blank
  click SharedCSS "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/style.css" "Open style.css" _blank
  click SharedJS "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/script.js" "Open script.js" _blank
  click Images "https://github.com/MarikaMatala/MarikaMatala.github.io/tree/main/images/" "Open images/" _blank
  click ProjectDemos "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/koodaustyot.html" "Open koodaustyot.html" _blank
  click RemoteDemo "https://github.com/MarikaMatala/MarikaMatala.github.io/blob/main/remote-job-fit-demo.html" "Open remote-job-fit-demo.html" _blank
  click VaultDemo "https://github.com/MarikaMatala/MarikaMatala.github.io/tree/main/The-Cultured-Vault-demo/" "Open The-Cultured-Vault-demo/" _blank
  click GitHubPages "https://marikamatala.github.io/" "Open https://marikamatala.github.io/" _blank
  click Tests "https://github.com/MarikaMatala/MarikaMatala.github.io/tree/main/tests/" "Open tests/" _blank
  click Actions "https://github.com/MarikaMatala/MarikaMatala.github.io/tree/main/.github/workflows/" "Open .github/workflows/" _blank
```

## Interactive diagram

Select a diagram node to open its corresponding source file, folder or project page in GitHub. Links open in a new tab.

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
