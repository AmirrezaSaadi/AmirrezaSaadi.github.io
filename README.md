# amirrezasaadi.github.io

Personal site. The page at the root is a self-contained pixel-terminal CV: one HTML file, no build step, no frameworks, fonts and icons inlined.

Live: https://amirrezasaadi.github.io/

## Structure

```
.
├── index.html                    # the CV (served at the domain root)
├── static/resume.pdf             # résumé, linked from the contact slide
├── demo/index.html               # old /demo URL -> redirects to /
├── cv/index.html                 # /cv -> redirects to /
├── legacy/                       # old Go portfolio, ARCHIVED (not used anymore)
└── .github/workflows/pages.yml   # copies the files into _site/ and deploys to Pages
```

## Editing

Everything lives in `index.html`:

- content arrays at the top of `<script>`: `SKILLS`, `SKILL_MORE`, `TRACK`, `PROJECTS`, `PROFILE`
- the hand-drawn 5×7 bitmap font and the canvas wordmark / starfield
- the styles, inlined in `<style>`

Pushing to `main` deploys it. The workflow only copies files — there is no build step.

## legacy/ — not used anymore

`legacy/` is the previous portfolio: a Go server (`main.go`) that rendered a one-page site from Go templates and served `/api/health`, `/api/projects`, `/api/skills`, `/api/experience` and `/api/contact`, plus a dev-theme CSS/JS bundle and a Dockerfile.

It was retired when the pixel CV became the site. It is **not built, not deployed, not linked and not maintained** — it is kept only for reference (and as a Go sample). Don't update content there; the CV's data lives in `index.html`.

## Contact

- Email: Amirrezasaadi@proton.me
- GitHub: https://github.com/AmirrezaSaadi
