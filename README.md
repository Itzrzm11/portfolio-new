# Cyber Security Portfolio — Mohanaram P

A premium, production-ready 3D cyber-security-themed portfolio built with React,
React Three Fiber, Framer Motion and plain CSS.

## Tech Stack

- **React 18 + Vite** — app shell and dev/build tooling
- **React Three Fiber / drei / three.js** — the interactive 3D cube in the hero section
- **Framer Motion** — scroll reveals, page/section transitions, hover and tap micro-interactions
- **React Icons** — all iconography (skills, tools, socials, UI)
- **Plain CSS** (CSS custom properties, no framework) — one stylesheet per component

## Getting Started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

## Project Structure

```
src/
  assets/            static assets (images, icons you add yourself)
  components/         one component + one CSS file per UI piece
  hooks/               useActiveSection, useMousePosition
  pages/               reserved for future multi-page routing
  styles/              variables.css (design tokens), global.css (reset/base), per-component CSS
  utils/               data.js — all editable content (skills, projects, education, links)
  App.jsx
  main.jsx
```

## Customizing Content

Almost everything you'd want to change — skills, project list, education, certifications,
social links and contact details — lives in `src/utils/data.js`. Edit that file and the
whole site updates.

Colors, fonts and spacing are defined once as CSS variables in `src/styles/variables.css`.

### Resume

`public/resume.pdf` ships with a starter resume generated from the content in this
project. Replace it with your own PDF (keep the filename `resume.pdf`, or update the
`href` in `src/components/Hero.jsx`) to change what the "Download Resume" button serves.

### Contact form

The contact form in `src/components/Contact.jsx` simulates a submission locally.
GitHub Pages only serves static files, so to actually receive messages, wire the
form's `handleSubmit` up to a service such as [Formspree](https://formspree.io),
[EmailJS](https://www.emailjs.com) or your own API endpoint.

## Deploying to GitHub Pages

1. Push this project to a GitHub repository.
2. In `vite.config.js`, set `base` to `'/your-repo-name/'` (already defaulted to a
   relative `'./'`, which works for most Pages setups without edits).
3. Either:
   - **Automatic:** the included workflow at `.github/workflows/deploy.yml` builds and
     deploys to GitHub Pages on every push to `main` — just enable "GitHub Actions" as
     the Pages source in your repo settings, or
   - **Manual:** run `npm run deploy` (uses the `gh-pages` package to push the `dist`
     folder to a `gh-pages` branch — set that branch as the Pages source instead).

## Performance & Accessibility Notes

- The 3D scene is capped with `dpr={[1, 1.8]}` and disabled zoom/pan to stay light on
  mobile GPUs.
- All decorative background layers (particles, grid, blobs) are CSS-only — no per-frame
  JavaScript — so they don't compete with the 3D canvas for frame budget.
- `prefers-reduced-motion` is respected globally (see `src/styles/global.css`).
- Semantic landmarks (`header`, `main`, `section`, `footer`) and visible focus states are
  used throughout.

## License

Free to use and modify for your own portfolio.
