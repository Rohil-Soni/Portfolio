# LOGBOOK

### [Phase 0 / Step 1] Add .gitignore, untrack node_modules: done
- What changed: added `.gitignore`; `git rm -r --cached node_modules` (676 files untracked, still present locally); created `LOGBOOK.md`.
- Decisions locked in: `node_modules/`, `dist/`, `.env*` are ignored for good. Git history was not rewritten.
- Deviations from the plan: none.
- Open questions / follow-ups: Pages source setting still unverified (checked in step 5).
- Verified by: `git ls-files | grep -c '^node_modules/'` returns 0; `git check-ignore -v node_modules/express` matches `.gitignore`; `npm start` still serves the site.


### [Phase 0 / Step 2] Remove dead files and Express server: done
- What changed: deleted `js/modules/stringCanvas.js`, `data/visits.json`, `.env.example`, `server.js`; `npm uninstall express helmet compression`; removed `start` and `dev` scripts from `package.json`.
- Decisions locked in: `data/content.json` kept until Phase 1. Old branches are never deleted; PRs are merged without `--delete-branch`. Express is gone for good (Vite dev server replaces it in step 3).
- Deviations from the plan: none.
- Open questions / follow-ups: no `npm run dev` until step 3 (use `python -m http.server 3000` meanwhile).
- Verified by: grep showed no remaining references; page loads from a static server and looks unchanged.


### [Phase 0 / Step 3] Vite + TypeScript setup: done
- What changed: added devDependencies `vite` (8.4.1) and `typescript` (7.0.2), Node node-v26.13.1; scripts `dev`, `build`, `preview`, `typecheck`; new `tsconfig.json` (strict), `vite.config.ts` (`base: '/'`), `src/vite-env.d.ts`, `public/CNAME`.
- Decisions locked in: `base: '/'` (custom domain at root). `build` = `tsc --noEmit && vite build`. Root `index.html` stays the entry.
- Deviations from the plan: `CNAME` was copied to `public/`, not moved. The root copy stays until step 5, because Pages still deploys from the repo root and needs it there.
- Open questions / follow-ups: delete root `CNAME` in step 5 after switching Pages to GitHub Actions.
- Verified by: `npm run typecheck` and `npm run build` pass with zero errors; `dist/CNAME` contains `rohilworks.online`; `npm run dev` and `npm run preview` look identical to the old site.


### [Phase 0 / Step 4] Convert js/ to src/ TypeScript, bundle CSS: done
- What changed: `js/` moved to `src/` and renamed to `.ts`; types added (`PerformanceMode` return type, `NavigatorWithHints`, `HTMLElement` generics on queries, typed callbacks); `css/modules` moved to `src/css/modules`; `css/styles.css` deleted; `src/main.ts` imports the 13 CSS files in the original order; `index.html` now loads `/src/main.ts` and no longer links `css/styles.css`.
- Decisions locked in: CSS import order in `src/main.ts` is the cascade order, so don't reorder it. Imports have no file extension.
- Deviations from the plan: none.
- Open questions / follow-ups: `src/modules/cards.ts` still hijacks the wheel (non-passive listener); Phase 2 removes it. Do NOT trigger a Netlify deploy until Step 5 sets the build command and publish dir.
- Verified by: `npm run typecheck` and `npm run build` pass with zero errors; dev and preview behave like the old site.


### [Phase 0 / Step 5] Configure Netlify build via netlify.toml: done
- What changed: added `netlify.toml` (build `npm run build`, publish `dist`, `NODE_VERSION=22`); removed root `CNAME`.
- Decisions locked in: hosting is Netlify with manual deploys (builds stopped in the dashboard), not GitHub Pages. Build config lives in `netlify.toml`, not the dashboard. `public/CNAME` stays so `dist/CNAME` exists.
- Deviations from the plan: GitHub Actions deploy workflow replaced by Netlify config because Pages is not in use (Pages source set to GitHub Actions, no workflow, no custom domain). Step 3 and Step 4 notes about "Pages deploys from the repo root" are outdated for the same reason. Step 4's first commit had behaviour bugs (class names `pref-lite`/`reduce-motion`, dropped `initCardHoverGlow`, double parallax) that were fixed in a follow-up commit before merge, so "Deviations: none" there is not accurate.
- Open questions / follow-ups: whether to turn on continuous builds or deploy previews later; whether to remove `public/CNAME` as unneeded on Netlify (kept for now to honour the locked convention).
- Verified by: local `npm ci && npm run build` succeeds; `dist/index.html` references `/assets/*`; manual Netlify deploy serves the built site on rohilworks.online.


### [Phase 0 / Step 6] Write a real README: done
- What changed: replaced the empty `README.md` with project overview, run and build instructions, structure, deploy and workflow notes, and roadmap.
- Decisions locked in: README documents Netlify manual deploys and the issue → branch → PR workflow. Roadmap lines are plans, not commitments.
- Deviations from the plan: none.
- Open questions / follow-ups: README roadmap must be updated at the end of each phase. Phase 0 is complete once the deploy check passes.
- Verified by: a fresh clone followed `npm ci` and `npm run dev` from the README alone.

### [Phase 1 / Step 1] Typed project data model: done
- What changed: added `src/data/projects.ts` (`Project` type, 18 entries, all `draft: true`); deleted `data/content.json`.
- Decisions locked in: slugs are kebab-case of the repo names (e.g. `3d-car-racer`, `f1-car`) and are the section ids from now on. `links.repo` is the full GitHub URL. Draft `status` is a placeholder (`prototype`). Slugs starting with a digit need `getElementById` or `CSS.escape`, not a `#` selector. PRs are merged manually by Rohil.
- Deviations from the plan: none.
- Open questions / follow-ups: `name` is the raw repo name; prettify when each project is written up. `structure.md` was not attached; update it if it mentions `data/content.json`.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep -c "draft: true" src/data/projects.ts` returns 18; site unchanged in dev.