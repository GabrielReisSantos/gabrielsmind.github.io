# GabrielsMind

An Astro website for Gabriel Reis Santos, with security reports, lab documentation, project repositories, credentials, and contact links.

The homepage brings the main material together in one place. PDFs open directly, project links lead to documentation or repositories, and navigation remains visible on mobile.

## Routes

| Content | Path |
| --- | --- |
| Homepage | `/` |
| Reports and PDFs | `/reports/` |
| Projects | `/projects/` |
| Proxmox architecture notes | `/projects/proxmox-cluster-security-lab/` |
| CyberLab topology | `/cyberlab/` |
| Cyber Academy overview | `/academy/` |
| Interactive Cyber Academy | `/training/` |
| Certifications and learning plans | `/certifications/` |
| About | `/about/` |
| Articles and site notes | `/blog/` |
| Contact | `/contact/` |

## Local development

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run verify:content
npm run build
npm run dev
```

The root build includes the Astro portfolio. The interactive Academy has its own dependencies and build:

```bash
npm --prefix academy ci
npm --prefix academy run build
mkdir -p public/training
cp -R academy/dist/. public/training/
npm run build
```

Generated Academy files under `public/training/` are ignored by Git. The Academy can also be developed separately with `npm --prefix academy run dev`.

## Content and verification

Shared profile details, report listings, project links, and credentials live in `src/data/site.ts`. Lab documentation lives in `src/content/projects/`; PDFs and their covers live in `public/reports/`.

`npm run verify:content` checks that routes, original assets, document destinations, projects, and credentials are preserved. The production build and browser checks provide additional validation. Academy checks are defined in `academy/package.json`.

## Deployment

Pushing `main` starts `.github/workflows/deploy.yml`. It runs the Academy quality workflow, downloads the validated Academy build into `public/training/`, and builds and deploys the combined website to GitHub Pages.
