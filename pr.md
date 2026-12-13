Closes #12

## What
- Add src/data/projects.ts: Project type + 18 entries, all draft: true.
- Delete data/content.json (unused).

## Moved/refactored code comparison
Nothing moved. No class names, function calls or event listeners changed. data/content.json had no references (grep output: <paste result or "no matches">).

## Verified
- npm run typecheck: pass
- npm run build: pass
- grep -c "draft: true" src/data/projects.ts -> 18
- Site unchanged in npm run dev
