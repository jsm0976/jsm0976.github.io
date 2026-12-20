# jsm0976.github.io

Personal portfolio, CV, research overview, and technical writing site for **Seongmin Jang (장성민)** — designed to work equally well for AI/software engineering roles and graduate research applications.

## Structure
- `index.html` — Single-page main site (About, Honors, Projects, Research, Writing, Print-ready CV)
- `styles.css` — Light/dark editorial design system + `@media print` CV rules
- `app.js` — KR/EN language toggle, theme toggle, project filters, interactive verified metric charts, email copy toast
- `posts/fact-law.html` — Full technical write-up for **Fact Law** (2026 AI-Roundup 2nd Place)
- `.nojekyll` — Disables Jekyll processing for instant zero-build GitHub Pages deployment

## Local Preview
Open `index.html` directly in a browser, or serve locally with Node:
```bash
npx --yes serve .
```

## Deploy to GitHub Pages (when ready)
1. Create a public repo named `jsm0976.github.io` on GitHub.
2. Push this folder's contents to `main`.
3. In **Settings → Pages**, set Source to **Deploy from a branch (`main` / `/ (root)`)**.
4. Your site will be live at `https://jsm0976.github.io`.
