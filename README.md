# migispace

**MigiSpace (MigiS): Build Less. Rent Smart.**
We turn vacant land into rental income with modular container units, shared between land owners, investors and MigiSpace.

## What's here
| Folder | What |
|---|---|
| `docs/` | Static showcase website (HTML/CSS/JS, no build step). GitHub Pages serves this folder from `main` |
| `project-docs/design/` | Design tokens and page specs |
| `project-docs/content/` | Website copy and SEO text |
| `project-docs/testing/` | Test plan and release checklist |

Coming later: `api/` (Java Spring Boot), `web/` (React tenant app + investor/owner portal), `mobile/` (Expo).

## Run locally
```bash
cd docs
python3 -m http.server 8080
# open http://localhost:8080
```
Or just double-click `docs/index.html`.

## Contact form
Set your public email in `docs/assets/js/main.js`:
```js
var MIGISPACE_CONTACT_EMAIL = "you@example.com";
```

## Live site
https://anandj1982.github.io/migispace/
