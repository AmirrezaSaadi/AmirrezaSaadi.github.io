# amirrezasaadi.github.io

Personal site. The page at the root is a pixel-terminal CV: plain HTML, CSS and JS, no build step, no frameworks, fonts and icons inlined.

Live: https://amirrezasaadi.github.io/

## Structure

```
.
├── index.html                    # the CV page (served at the domain root)
├── static/css/style.css          # all styles (fonts inlined as base64)
├── static/css/noscript.css       # fallback styles when JS is off
├── static/js/main.js             # bitmap font, terminal, projects, starfield
├── static/resume.pdf             # résumé, linked from the contact slide
├── cv/index.html                 # /cv -> redirects to /
├── legacy/                       # old Go portfolio, ARCHIVED (not used anymore)
└── .github/workflows/pages.yml   # copies the files into _site/ and deploys to Pages
```

## Editing

- **Content** lives in `static/js/main.js`: `SKILLS`, `SKILL_MORE`, `TRACK`, `PROJECTS`, `PROFILE` at the top of the file. The terminal output, project cards, stack and track record are all rendered from those arrays.
- **Styles** are in `static/css/style.css`. The page is five slides (`hero`, `whoami`, `projects`, `stack`, `contact`) with hash deep links.
- **Markup** is in `index.html` (slides, HUD, contact tiles, favicon).
- Pushing to `main` deploys it. The workflow only copies files — there is no build step.

## legacy/ — not used anymore

`legacy/` is the previous portfolio: a Go server (`main.go`) that rendered a one-page site from Go templates and served `/api/health`, `/api/projects`, `/api/skills`, `/api/experience` and `/api/contact`, plus a dev-theme CSS/JS bundle and a Dockerfile.

It was retired when the pixel CV became the site. It is **not built, not deployed, not linked and not maintained** — it is kept only for reference (and as a Go sample). Don't update content there.

## Contact

- Email: Amirrezasaadi@proton.me
- GitHub: https://github.com/AmirrezaSaadi
