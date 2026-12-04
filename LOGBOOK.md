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