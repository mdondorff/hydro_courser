# CLAUDE.md: Operating Manual for AI Agents and Contributors

**Binding authority: [`CONSTITUTION.md`](./CONSTITUTION.md).** Read it first. If anything here conflicts with it, the Constitution wins.

## Pre-flight checklist (before authoring or merging ANY syllabus or material)

- [ ] **License:** What is the source's license? No license means All Rights Reserved. Record it in the root `PROVENANCE.md`.
- [ ] **Original synthesis:** Write explanations, questions, diagrams, and code from first principles. Do not paste or lightly paraphrase source text, figures, datasets, or notebooks.
- [ ] **Link out:** Put the external page in `sourceUrl`. It is shown as "Further Reading".
- [ ] **Non-affiliation wording:** No institution or instructor names in titles, manifests, descriptions, or claims like "in X's course...". Keep the unofficial-companion disclaimer.
- [ ] **No duplication:** Check existing modules and glossary for overlapping concepts before adding new lessons.

## Architecture and ownership map

| Path | Purpose |
| --- | --- |
| `src/types/course.ts` | Shared schema (`DiagramId`, steps, `Lesson`, `CourseModule`, `GlossaryEntry`). Do not rename fields. |
| `src/data/modules*.ts`, `glossary*.ts` | Course content. `src/data/index.ts` aggregates it into `COURSE_MODULES` and `GLOSSARY_ENTRIES` plus lookup helpers. |
| `src/components/visuals/` | SVG: `HydroDiagrams.tsx` (exhaustive `DiagramId` switch), `LivingWatershed.tsx`, `BadgeIcons.tsx`. |
| `src/components/views/`, `lesson/`, `layout/` | Path, Review, Field Guide, and Profile views; `LessonRunner`; `BottomNav`. |
| `src/store/useProgressStore.ts` | Progress context: `localStorage` key `hydrology_pwa_v1`, mastery, mistakes, XP, streaks, backup. |
| `scripts/` | `backup-history.ps1` (git bundle and snapshot), `package-mobile.mjs` (standalone HTML and zips), `build-pages.mjs` (GitHub Pages build into `docs/`). |
| `PROVENANCE.md` | Source provenance registry (Constitution Article III.1). |

## Recipe: add a new module or merge a new syllabus

1. Complete the pre-flight checklist and add an entry to the root `PROVENANCE.md`.
2. Map the new topics onto the existing concept graph. Extend or reorder existing modules instead of duplicating.
3. Add a `CourseModule` with: unique `id` and `number`, a `watershedLayer`, `accentColor`, and badge fields. If a new layer or badge is needed, extend `WatershedLayer`, `LivingWatershed`, and `BadgeIcons` together.
4. Write 3 lessons (`order` 1-3, `xpReward: 25`, 6-8 steps each) plus 1 checkpoint (`order: 4`, `isCheckpoint: true`, `xpReward: 50`, 6-7 questions mixing this module with earlier ones).
5. Every `LessonStep.id` is globally unique (e.g. `m7-l1-s1`). MCQ `correctIndex` must be in bounds. Match steps have 3-4 pairs. Set `includesPython: true` only if there is a Python read-and-predict item.
6. If you add a `DiagramId`: update the union in `src/types/course.ts`, add a case in the `HydroDiagrams.tsx` switch (keep the `never` check), and use it.
7. Add 10-12 glossary entries to a `glossary*.ts` file. Export and aggregate them in `src/data/index.ts`.
8. Run the verification checklist below.

## Commands (Windows PowerShell: always use the `.cmd` shims)

```powershell
npm.cmd install
npm.cmd run dev            # local dev server
npm.cmd run typecheck      # tsc --noEmit
npm.cmd run build          # tsc + vite build + PWA (dist/)
npm.cmd run package:mobile # releases/*.zip + HydroQuest-Standalone.html
npm.cmd run build:pages    # GitHub Pages build into docs/ (commit docs/ afterwards)
npm.cmd run backup         # .local-backups/ git bundle + HEAD zip + history log
```

**GitHub Pages:** the live site is https://mdondorff.github.io/hydro_courser/ (branch `main`, folder `/docs`). After any user-visible change, run `npm.cmd run build:pages` and commit `docs/` together with the source change. `docs/` must stay tracked (not gitignored) and must contain no root-absolute URLs (`/assets/...`, `/sw.js`). The script enforces this.

`npm.cmd install` may need network access. Only one agent should run `git` write commands at a time.

## Verification checklist

- [ ] `npx.cmd tsc --noEmit` exits 0.
- [ ] `npm.cmd run build` succeeds and `dist/` contains `sw.js` and `manifest.webmanifest`.
- [ ] `npm.cmd run package:mobile` succeeds. `releases/HydroQuest-Standalone.html` has no `type="module"`, no external `src`/`href`, and no `import.meta`.
- [ ] Zips use forward-slash entry names, and files extracted from them are byte-identical to `dist/`.
- [ ] Data checks: 4 lessons per module, unique IDs, valid `correctIndex`, and every used `diagramId` rendered.
- [ ] `npm.cmd run build:pages` succeeds and `docs/` has `.nojekyll`, `index.html`, `sw.js`, `manifest.webmanifest` with only relative URLs.
- [ ] Commit iteratively (`iter-N: ...`), tag the commit, then run `npm.cmd run backup`.
