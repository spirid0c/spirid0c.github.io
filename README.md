# Louison Prévost-Bonnefille — Systems Architect & End-to-End Builder Portfolio

Bilingual (**EN / FR**) engineering & innovation portfolio built with **React 18, TypeScript, Tailwind CSS, and Three.js**, featuring interactive 3D hardware digital twins with CAD callout arrows, verified CDC/FAD/DDC/DDF/DDV component spec sheets, and full case studies.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

- **Vercel (recommended):** Import this repository on [vercel.com/new](https://vercel.com/new). `vercel.json` is pre-configured for SPA routes (`/projects/:slug`).
- **GitHub Pages (root domain):** Push to `spirid0c/spirid0c.github.io`, then enable **Settings → Pages → Source: GitHub Actions**. `.github/workflows/deploy-pages.yml` builds and publishes automatically.
