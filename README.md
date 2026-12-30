# Rohil Soni: Portfolio

Personal portfolio of Rohil Soni, live at [rohilworks.online](https://rohilworks.online).

Built with **Vite + TypeScript (strict)** and plain CSS. No framework. A Three.js scroll-driven 3D scene and one section per project are planned (see Roadmap).

## Run it locally

Requires Node 22 and npm.

```bash
npm ci            # install exact dependency versions
npm run dev       # dev server with hot reload
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run typecheck` | Type-check `src/` with `tsc --noEmit` |
| `npm run build` | Type-check, then bundle into `dist/` |
| `npm run preview` | Serve the built `dist/` locally to test what ships |

## Project structure

```
index.html            entry page (loads /src/main.ts)
src/main.ts           entry point: imports CSS, starts each module
src/modules/          one TypeScript module per feature
  performance.ts      detects weak devices / reduced motion, adds `perf-lite` to <body>
  contact.ts  cursor.ts  particles.ts  projects.ts  stats.ts  parallax.ts  theme.ts
src/css/modules/      CSS files, imported in order from main.ts (order = cascade)
public/CNAME          copied as-is into dist/
src/data/projects.ts  typed project data (18 projects; draft: true hides one)
public/Rohil-Soni-Resume.pdf  resume used by both download links
LOGBOOK.md            one entry per completed step
netlify.toml          Netlify build settings
```

## Performance and accessibility

`initPerformanceMode()` adds the `perf-lite` class to `<body>` for users who prefer reduced motion, have data-saver on, or have a device with 4 or fewer CPU cores or 4 GB of memory or less. Lite mode turns off particles, the custom cursor, parallax and decorative effects.

## Deploy

Hosted on Netlify at rohilworks.online. Build settings live in `netlify.toml` (`npm run build`, publish `dist`, Node 22). Automatic builds are off: deploy manually from the Netlify dashboard (**Deploys → Trigger deploy**). To roll back, publish a previous deploy from the same page.

## Workflow

Every change follows: GitHub issue → branch `issue-<number>-<slug>` → pull request that closes the issue → squash merge. No direct commits to `main`, and merged branches are kept. Progress is recorded in `LOGBOOK.md`.

## Roadmap

- Phase 1 (done): a section per project, driven by one typed data file; 3 of 18 projects written, the rest are drafts
- Phase 2: contact form, resume download, dark mode, mobile polish
- Phase 3: Figma-designed UI and scroll animation
- Phases 4-5: Three.js scene, a 3D model per project
