# HydroQuest

An independent, unofficial, offline-first micro-learning PWA for **Surface Hydrology**. Lessons take 2-3 minutes, are mobile-first, and teach intuition before equations. All explanations, questions, and diagrams are original.

> Not affiliated with or endorsed by any instructor or university. Topic order is inspired by public surface-hydrology syllabi. External "Further Reading" links are provided for reference only.

## Features

- 6 modules and 24 micro-lessons: water cycle and mass balance, precipitation and return periods, evapotranspiration, infiltration and soil water, streamflow and runoff, Budyko and spatial hydrology.
- Question types: multiple choice, true/false, and tap-to-match. Read-and-predict Python/Pandas items need no typing.
- 20 SVG hydrology diagrams and a "Living Watershed" that comes alive as you master modules.
- **Strict stepwise mastery:** at least 80% first-pass accuracy unlocks the next lesson. Misses loop back immediately into a "Let's Solidify!" queue. Each module ends with a cumulative checkpoint.
- Positive gamification: XP, daily streaks, Hydrologist ranks, and badges. No hearts and no lockouts.
- Review tab with a Mistake Bank, a searchable Field Guide glossary, and light and dark mode.
- 100% client-side. Progress is stored in `localStorage`, with JSON export and import backup in Profile.

## Develop, build, package, back up

Windows PowerShell blocks `npm.ps1`, so use the `.cmd` shims:

```powershell
npm.cmd install
npm.cmd run dev            # dev server
npm.cmd run typecheck      # TypeScript check
npm.cmd run build          # production PWA in dist/
npm.cmd run package:mobile # releases/: standalone HTML + zips
npm.cmd run build:pages    # GitHub Pages build into docs/
npm.cmd run backup         # .local-backups/: git bundle + snapshot
```

## GitHub Pages

Live site: **https://mdondorff.github.io/hydro_courser/** (served from branch `main`, folder `/docs`).

To publish an update:

```powershell
npm.cmd run build:pages    # typecheck + vite build into docs/ (+ docs/.nojekyll)
git add -A
git commit -m "pages: update site"
git push
```

`docs/` is committed on purpose. The build uses relative URLs (`base: './'`), and the script fails if any root-absolute URL would break under the `/hydro_courser/` subpath.

`package:mobile` writes to `releases/` (gitignored):

- `HydroQuest-Standalone.html`: single offline file with no server needed.
- `HydroQuest-mobile-bundle.zip`: the HTML, how-to text, and the PWA site.
- `HydroQuest-PWA-dist.zip`: ready to drag onto Netlify Drop or any static host.
- `HOW-TO-OPEN-ON-PHONE.txt`: Android and iOS instructions.

Export your progress from **Profile** before switching versions, then import it in the new one.

## Publishing to GitHub and attribution guidelines

**Private repo (safest while testing).** Keep the repo private while you collect gaps. Netlify, Cloudflare Pages, and Vercel can all deploy from private repos.

**Public repo.** Before going public:

- Keep all content original (see `CONSTITUTION.md`, Article I).
- Keep the unofficial-companion and non-affiliation disclaimer visible in the app and this README.
- Never copy unlicensed external prose, figures, datasets, or notebooks.
- Optionally send a courtesy email to the instructors of any courses you reference.
- Choose a license for your own original content and code deliberately. No license means All Rights Reserved.

## Extending and merging other syllabi

Read [`CONSTITUTION.md`](./CONSTITUTION.md) (binding rules: originality, non-affiliation, merging standard, UX invariants) and [`CLAUDE.md`](./CLAUDE.md) (pre-flight checklist, architecture map, and the step-by-step recipe). Human contributors and AI assistants follow the same process.
