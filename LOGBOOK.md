# LOGBOOK

### [Phase 0 / Step 1] Add .gitignore, untrack node_modules: done
- What changed: added `.gitignore`; `git rm -r --cached node_modules` (676 files untracked, still present locally); created `LOGBOOK.md`.
- Decisions locked in: `node_modules/`, `dist/`, `.env*` are ignored for good. Git history was not rewritten.
- Deviations from the plan: none.
- Open questions / follow-ups: Pages source setting still unverified (checked in step 5).
- Verified by: `git ls-files | grep -c '^node_modules/'` returns 0; `git check-ignore -v node_modules/express` matches `.gitignore`; `npm start` still serves the site.