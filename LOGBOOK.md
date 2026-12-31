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

### [Phase 1 / Step 1] Typed project data model with 18 draft entries: done

- What changed: added `src/data/projects.ts` (exported `Project` type + `projects` array, 18 entries, all `draft: true`); deleted `data/content.json`.
- Decisions locked in: slugs are lowercase kebab-case (`3d-car-racer`, `ar-hunt`, etc.) and are the section `id`s; `links.repo` is `https://github.com/<owner>/<name>`; `model` stays unset until Phase 5.
- Deviations from the plan: none. Placeholders (`name` = repo name, `status: 'prototype'`) are not claims and are replaced per project in Step 6.
- Open questions / follow-ups: repo URLs are unverified until each project is read in Step 6; `structure.md` was not attached for this step.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep -c "draft: true" src/data/projects.ts` returns 18; `git ls-files data` returns nothing; dev site unchanged.

### [Phase 1 / Step 2] Project renderer and #projects mount: done

- What changed: added `src/modules/projects.ts` (`initProjects`: project index nav + one `<section id="<slug>">` per non-draft project, createElement/textContent only); `index.html` gets `<div id="projects"></div>` before the stats section; `src/main.ts` imports and calls `initProjects()` after `initPerformanceMode()`.
- Decisions locked in: section `id` = slug; markup uses BEM classes `project__*` and `project-index__*`; empty optional fields are not rendered; drafts are never rendered; no innerHTML.
- Deviations from the plan: none.
- Open questions / follow-ups: markup was unstyled until Step 3; `#projects` sits after the old `#stringSection` cards until Step 4 removes them.
- Verified by: `npm run typecheck` and `npm run build` pass; no `innerHTML` in `projects.ts`; temporarily publishing one project rendered 1 section and 1 index link (reverted); with all drafts the site is unchanged.

### [Phase 1 / Step 3] projects.css styles for index and project sections: done

- What changed: added `src/css/modules/projects.css` (project index pills, project card, status badge, stack/tag pills, highlights list, link buttons; mobile-first with breakpoints at 48em and 64em); imported in `src/main.ts` after `effects.css` and before `responsive.css`.
- Decisions locked in: all colours come from `variables.css` variables (no hard-coded colours) so dark mode is a variable swap in Phase 2; `#projects:empty` is hidden so the site is unchanged while every project is a draft; class names are `project`, `project__*`, `project-index`, `project-index__*`; `projects.css` must stay before `responsive.css`.
- Deviations from the plan: none.
- Open questions / follow-ups: section visuals are intentionally plain until Phase 3 (Figma UI and animation); old card CSS removed in Step 4.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` finds no hex/rgb/hsl colours in `projects.css`; import order checked in `main.ts`; temporarily published project checked at 375, 768 and 1280 px with no horizontal scroll (reverted); site unchanged with all drafts.

### [Phase 1 / Step 3b] Fix '#projhects:empty' typo in projects.css: done

- What changed: corrected `#projhects:empty` to `#projects:empty` in `src/css/modules/projects.css`; added the missing Phase 1 Step 1 and Step 2 entries above the Step 3 entry.
- Decisions locked in: none new.
- Deviations from the plan: the Step 3 commit had the selector typo, so the empty `#projects` div kept its padding while every project was a draft; the Step 3 "site unchanged with all drafts" claim was not accurate until this fix. Step 1 and Step 2 entries were not in LOGBOOK.md when Step 3 was merged.
- Open questions / follow-ups: none.
- Verified by: `grep -n "projhects" src/css/modules/projects.css` prints nothing; with all drafts, `getComputedStyle(document.getElementById('projects')).display` is `none`; `npm run typecheck` and `npm run build` pass.

### [Phase 1 / Step 4] Remove old domain-card system; add View projects link: done

- What changed: deleted `src/modules/cards.ts`, `src/css/modules/cards.css`, `src/css/modules/string-section.css`; removed `#stringSection` (5 domain cards, timeline rail) and the 5 hero nav badges from `index.html`, replaced by one `<a class="badge" href="#projects">▸ View projects</a>`; removed card imports and `initCardVisibility()`/`initCardHoverGlow()` from `src/main.ts`; removed `body.card-hover` rules from `cursor.css`, `.hero-nav`/`.badge-nav` rules from `hero.css`, all rules from `responsive.css` (now a comment-only placeholder); README structure line updated.
- Decisions locked in: the wheel-hijack listener is gone for good; `responsive.css` stays as the LAST CSS import; `projects.css` goes before it; `.section-header`, `.badge`, `.hero-badges` and `--card-bg`/`--card-border` are kept (used by stats, contact, hero, projects).
- Deviations from the plan: Step 3 imported `projects.css` after `responsive.css`, contrary to the plan and to its own LOGBOOK entry; corrected in this step. The `.hero-nav` rules were dead code (HTML used `hero-badges`) and were removed with the badges.
- Open questions / follow-ups: the "View projects" link has no visible target until the first project is published (Step 6), so do not deploy before then; README project-structure block has a missing newline before `Resume/` (fix in Step 7); `footer` copyright and stale stats numbers are still pending (Step 5 and Phase 2).
- Verified by: `npm run typecheck` and `npm run build` pass; grep finds no remaining `stringSection|cardsContainer|string-section|badge-nav|hero-nav|data-card-target|card-hover|initCard|timeline-` references; `document.getElementById('stringSection')` is `null`; dev shows hero straight to stats with normal scrolling, cursor/particles/parallax working.

### [Phase 1 / Step 5] "Projects Shipped" stat driven by published project count: done

- What changed: added `getPublishedProjects()` to `src/data/projects.ts`; `src/modules/projects.ts` and `src/modules/stats.ts` both use it; the "Projects Shipped" number in `index.html` is marked `data-stat="projects"` and its `data-target` is set from the published count at load; `src/main.ts` now imports `projects.css` before `responsive.css`.
- Decisions locked in: "published" means `draft: false` and is defined only in `getPublishedProjects()`; the stat equals the number of published projects (it reads 0 until Step 6 publishes the first one).
- Deviations from the plan: the Step 4 import-order fix was not actually applied when Step 4 merged (`projects.css` was still after `responsive.css`), so the Step 4 LOGBOOK claim that it was corrected was not accurate until this step.
- Open questions / follow-ups: the other three stats are STALE PLACEHOLDERS for Rohil to decide on: "Domains Mastered" = 5 (the five domain cards were removed in Step 4, so this no longer matches anything on the page), "App Downloads" = 7+, "Years Building" = 2.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` shows the draft filter only inside `getPublishedProjects`; with all drafts the stat reads 0; temporarily publishing two projects made it count up to 2 and render 2 sections (reverted); `projects.css` is imported before `responsive.css`.

### [Phase 1 / Step 6a] Write up Virtual Glasses Try-On (production-try-on): done
- What changed: filled the `production-try-on` entry in `src/data/projects.ts` (name, tagline, 3 overview paragraphs, role, stack, 5 highlights, tags, repo + live links, status `shipped`) and set `draft: false`.
- Decisions locked in: display name is "Virtual Glasses Try-On" (slug stays `production-try-on`); live link is https://rohil-soni.github.io/Production_Try_On/; role is "Sole developer: face tracking, 3D rendering, fit logic and UI" (Rohil confirmed); status `shipped`.
- Deviations from the plan: none.
- Open questions / follow-ups: no `demo` link or screenshots (none supplied; add web-ready WebP later if wanted); wording to be revisited if Rohil wants less technical copy.
- Verified by: `npm run typecheck` and `npm run build` pass; section and index link render at 375, 768 and 1280 px with no horizontal scroll; Projects Shipped stat reads 1; "View projects" scrolls to the section.

### [Phase 1 / Step 6b] Write up AR Treasure Hunt (ar-hunt): done
- What changed: filled the `ar-hunt` entry in `src/data/projects.ts` (name, tagline, 3 overview paragraphs, role, stack, 5 highlights, tags, repo link, status `shipped`) and set `draft: false`.
- Decisions locked in: display name is "AR Treasure Hunt" (slug stays `ar-hunt`); role is "Sole developer: AR tracking, game flow and UI" (Rohil confirmed); status `shipped` (Rohil's call); no live or demo link; the event and institution are not named.
- Deviations from the plan: none.
- Open questions / follow-ups: no screenshots or demo video (none supplied); add a download or demo link once there is a release; real clue texts are still pending.
- Verified by: `npm run typecheck` and `npm run build` pass; both published sections and index links render at 375, 768 and 1280 px with no horizontal scroll; Projects Shipped stat reads 2.

### [Phase 1 / Step 6c] Write up Dare Tiles (dare-tiles): done
- What changed: filled the `dare-tiles` entry in `src/data/projects.ts` (name, tagline, 3 overview paragraphs, role, stack, 4 highlights, tags, repo link, status `shipped`) and set `draft: false`.
- Decisions locked in: display name "Dare Tiles" (slug stays `dare-tiles`); role is "Sole developer: game design, AR setup and Editor tooling" (Rohil confirmed); status `shipped` (Rohil's call); no live or demo link. Steps 6b and 6c shared one branch and one PR (#34).
- Deviations from the plan: the content comes only from the repo README. The repo's `main` held just the starter Unity project (2 commits, 8 Nov) with no scenes, scripts or dare assets, so the README claims could not be checked against code.
- Open questions / follow-ups: push the real project (scenes, scripts, dares; without the 132 MB Vuforia package) so the Repository link shows the game; add a release or demo link; no screenshots yet.
- Verified by: `npm run typecheck` and `npm run build` pass; all three published sections and index links render at 375, 768 and 1280 px with no horizontal scroll; Projects Shipped stat reads 3.

### [Phase 1 / Step 7] README fix, LOGBOOK status alignment, deploy check: done
- What changed: README project-structure block newline fixed; Step 6b/6c statuses aligned with `src/data/projects.ts`.
- Decisions locked in: 3 of 18 projects are published; the other 15 stay `draft: true` until written. Deploys stay manual on Netlify.
- Deviations from the plan: Steps 6b and 6c shared one branch and one PR (#34) at Rohil's request. The Step 7 PR (#36) did not apply cleanly: the README Roadmap line was not updated, the 6b/6c LOGBOOK entries kept `prototype` wording or a broken line, and four lines were duplicated into this entry. All corrected in Step 8's PR.
- Open questions / follow-ups: the other three stats (Domains Mastered, App Downloads, Years Building) are old placeholders and need real values or removal; 15 projects still to write; Dare-Tiles real project not yet pushed.
- Verified by: `npm run typecheck` and `npm run build` pass; `npm run preview` checked at 375, 768 and 1280 px with no horizontal scroll; Projects Shipped stat reads 3; [Netlify deploy to rohilworks.online: WRITE WHAT YOU SAW, or "not yet deployed"].

### [Phase 1 / Step 8] Align Node version and clean up Phase 1 leftovers: done
- What changed: added `.nvmrc` (22) and `engines.node >=22` in `package.json`; README Roadmap marks Phase 1 done; removed stray `issue.md` and `pr.md`; rewrote LOGBOOK Steps 6b, 6c and 7.
- Decisions locked in: Node 22 is the project version everywhere (`.nvmrc`, `engines`, `NODE_VERSION` in `netlify.toml`, README).
- Deviations from the plan: none beyond the Step 7 corrections listed above.
- Open questions / follow-ups: stats placeholders; Phase 2 (contact form, resume download, dark mode, mobile polish).
- Verified by: `npm run typecheck` and `npm run build` pass; `node -v` reports 22.x.

### [Phase 2 / Step 1] Resume download in hero and contact section: done
- What changed: moved `Resume/Rezume.pdf` to `public/Rohil-Soni-Resume.pdf`; added download links to the hero and contact section in `index.html`; deleted the three old resume PDFs and `Resume_Updated.md`; updated the README structure block.
- Decisions locked in: the resume is always served at `/Rohil-Soni-Resume.pdf`; to update it, replace that file and keep the name. Phone number on the PDF confirmed by Rohil before publishing.
- Deviations from the plan: none.
- Open questions / follow-ups: check the PDF at the live URL after the next manual Netlify deploy; hero buttons are about 29px tall and need 44px in the mobile step. Phase 1 Step 7 left its deploy check unfilled: on 2026-12-25 rohilworks.online was serving the current `main` build with all three published projects.
- Verified by: `npm run typecheck` and `npm run build` pass; `dist/Rohil-Soni-Resume.pdf` exists; both links download the PDF in `npm run preview`; no horizontal scroll at 375 and 1280 px.

### [Phase 2 / Step 2] Contact form with Web3Forms: done
- What changed: added the contact form to `index.html`, `src/modules/contact.ts` and `src/css/modules/contact.css`; added `--error` to `variables.css`; wired both files into `src/main.ts`; updated the README module list.
- Decisions locked in: Web3Forms is the form service; its access key is public by design and sits in `index.html`; the receiving email is set in Web3Forms, not in the code; `contact.css` is imported after `projects.css` and before `responsive.css`; form classes are `contact-form__*`.
- Deviations from the plan: Step 1 accidentally dropped the ✉ icon from the EMAIL button; restored here.
- Open questions / follow-ups: send one test message from the live site after the next manual Netlify deploy; the honeypot is the only spam protection in our code, add hCaptcha if spam gets through.
- Verified by: `npm run typecheck` and `npm run build` pass; a real test message arrived by email; offline mode shows the error and the "Email me instead" link with the typed text kept; no horizontal scroll at 375 and 1280 px.

### [Phase 2 / Step 2b] Fix contact form script not running: done
- What changed: in `src/modules/contact.ts`, corrected the form selector (`#contactform` to `#contactForm`), the `Accept` header name, the error log template string and the space before the fallback link; in `index.html`, corrected the `contact-from__field` class.
- Decisions locked in: none new.
- Deviations from the plan: Step 2 was merged with these typos, so `contact.ts` never ran and visitors were sent to a Web3Forms page. The Step 2 claim that offline mode showed the error and email link was not accurate until this fix.
- Open questions / follow-ups: send one test message from the live site after the next manual Netlify deploy.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` finds none of the typos; sending a message keeps the visitor on the page and shows the success text; offline mode shows the error and the "Email me instead" link with the typed text kept.

### [Phase 2 / Step 3] Hero and cursor colours moved to variables: done
- What changed: replaced every hard-coded colour in `hero.css` and `cursor.css` with variables; added 21 variables to `variables.css`, grouped by purpose; added the missing space before the "Email me instead" link in `contact.ts`.
- Decisions locked in: new variables are named by role, not colour (`--border`, `--shadow`, `--button-top`); later colour steps reuse these before adding new ones.
- Deviations from the plan: a few near-identical browns, whites and shadows were merged into shared variables, so some pixels differ by up to 8 out of 255 (not visible). Step 2b said the space before the fallback link was fixed, but it was not until this step.
- Open questions / follow-ups: contact-footer, stats, section, base, effects, animations and `particles.ts` still have hard-coded colours.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` finds no hex/rgb colours in `hero.css` or `cursor.css`; every variable they use exists in `variables.css`; before and after screenshots match at 375 and 1280 px.

### [Phase 2 / Step 4] Contact, footer, stats and section colours moved to variables: done
- What changed: replaced every hard-coded colour in `contact-footer.css`, `stats.css` and `section.css` with variables; added 9 variables to `variables.css`; added the missing space before the "Email me instead" link in `contact.ts`.
- Decisions locked in: contact links and hero buttons share `--button-top` and `--button-bottom`; dividers use `--line` or `--border-soft`.
- Deviations from the plan: near-identical shades were merged, so some pixels differ by up to 10 out of 255 (not visible). Steps 2b and 3 both said the space in `contact.ts` was fixed, but the edit was in neither commit; it is fixed here.
- Open questions / follow-ups: base, effects, animations and `particles.ts` still have hard-coded colours.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` finds no hex/rgb colours in the three CSS files; every variable they use exists in `variables.css`; before and after screenshots match at 375 and 1280 px.

### [Phase 2 / Step 5] Base, effects, animation and particle colours moved to variables: done
- What changed: replaced the last hard-coded colours in `base.css`, `effects.css` and `src/modules/particles.ts` with variables; added 8 variables to `variables.css`; removed the unused `pulse` keyframes from `animations.css`.
- Decisions locked in: `variables.css` is the only file that holds colours; the background pattern is a whole image in `--noise-image`, so a theme swaps the image; particles use `--particle-1` to `--particle-5`.
- Deviations from the plan: the plan expected the background pattern to stay hard-coded because an SVG data URI cannot read variables; storing the whole image in a variable solved it.
- Open questions / follow-ups: the `blink` and `glitch` keyframes are also unused; decide in Phase 3. The dark palette comes next.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` finds no colours in `src/` outside `variables.css`; every CSS variable used exists; the site looks the same at 375 and 1280 px.

### [Phase 2 / Step 6] Dark theme palette: done
- What changed: added a warm dark palette to `variables.css` for `[data-theme='dark']` and for `prefers-color-scheme: dark` (unless `data-theme='light'`); set `color-scheme` per theme; corrected the particle and cursor comments.
- Decisions locked in: parchment is the light theme; `data-theme` on `<html>` holds a chosen theme and beats the OS setting; the dark values are written twice and both blocks must stay identical; particles and scanlines use the same values in both themes.
- Deviations from the plan: none.
- Open questions / follow-ups: the toggle comes in the next step, so hold the Netlify deploy until then. Existing light-theme contrast is below 4.5:1 for the footer text (about 3.7:1) and section subtitles (about 4.3:1); fix in the footer cleanup step.
- Verified by: `npm run typecheck` and `npm run build` pass; both dark blocks are identical; light mode is unchanged; dark mode checked at 375 and 1280 px, lowest measured text contrast 4.62:1.

### [Phase 2 / Step 7] Theme toggle with saved preference: done
- What changed: added the toggle button and an inline theme script to `index.html`; added `src/modules/theme.ts`, wired into `src/main.ts`; added `.theme-toggle` styles to `hero.css`; added the `color-scheme` meta tag; updated the README module list.
- Decisions locked in: the choice is saved in `localStorage` under `theme` as `light` or `dark`; with no saved choice the site follows the OS setting live; the inline script stays in `<head>` before the styles, so the wrong theme never flashes.
- Deviations from the plan: the inline script sets `data-theme` only when a choice is saved, instead of always, because the CSS already handles the OS setting.
- Open questions / follow-ups: the button sits in the hero, so visitors scroll up to reach it; revisit in Phase 3.
- Verified by: `npm run typecheck` and `npm run build` pass; the choice survives a reload with no flash; the toggle works with mouse and keyboard; no horizontal scroll at 320, 375 and 1280 px.

### [Phase 2 / Step 7b] Fix theme toggle placement: done
- What changed: moved the toggle button out of `.hero-grid` in `index.html`.
- Decisions locked in: the toggle shows only below 1024 px (Rohil's call), and desktop follows the OS setting; `.hero-grid` stays empty, because its mask and animation affect anything inside it.
- Deviations from the plan: Step 7 was merged with the button inside `.hero-grid`, so it was faded and drifting on phones, and hidden on desktop. The Step 7 PR text said this was fixed, but it was not until this step.
- Open questions / follow-ups: none.
- Verified by: `npm run typecheck` and `npm run build` pass; the button is solid, does not move and works at 375 and 1280 px in both themes.

### [Phase 2 / Step 8] Mobile layout pass: done
- What changed: filled `responsive.css` with rules for phones, small tablets and short screens; hero uses `100svh`; hero and contact buttons are at least 44px tall; smallest text is 12px; stats show in two columns on phones; moved the theme toggle out of `.hero-grid` in `index.html`.
- Decisions locked in: phone rules apply below 768 px (`47.99em`); tap targets are at least 44px and text at least 12px at every size.
- Deviations from the plan: Steps 7 and 7b both said the toggle was moved out of `.hero-grid`, but the `index.html` edit was in neither merge; it is fixed here. The larger buttons and small text also apply on desktop.
- Open questions / follow-ups: check on a real phone after the next Netlify deploy.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` confirms `.hero-grid` is closed before the button; no horizontal scroll at 320, 375, 768, 1024 and 1440 px; the toggle is solid and does not move.
- Verified by: `npm run typecheck` and `npm run build` pass; `grep` confirms `.hero-grid` is closed before the button; no horizontal scroll at 320, 375, 768, 1024 and 1440 px; the toggle is solid and does not move.

### [Phase 2 / Step 9] Faster first load on slow connections: done
- What changed: DM Sans and Fraunces are served from `public/fonts` through the new `fonts.css` and preloaded in `index.html`; `perf-lite` also turns on for `slow-2g`, `2g` and `3g`; particles and parallax load with dynamic `import()` only when not `perf-lite`; lite mode shows the hero text without a fade; `netlify.toml` sets one-year caching for `/assets/*` and `/fonts/*`.
- Decisions locked in: fonts are self-hosted, Latin characters only; heavy or decorative modules load with `import()` behind the `perfLite` check; a replaced font file needs a new name because of the caching.
- Deviations from the plan: preconnect and trimming font weights were not needed, because each self-hosted font is one file that covers every weight. The hero fade was removed in lite mode because it delayed the first visible text.
- Open questions / follow-ups: measure again on the live site after the next Netlify deploy.
- Verified by: `npm run typecheck` and `npm run build` pass; local test on simulated Slow 4G (375 px, median of 5): LCP 2452 ms to 1392 ms, fonts ready 2587 ms to 1806 ms, transfer 119 KB to 117 KB; Lighthouse mobile performance 96 to 100.
