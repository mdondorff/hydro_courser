# HydroQuest

**HydroQuest** is a mobile-first, offline-ready micro-learning app for **Surface Hydrology**. Learn the water cycle, rainfall, evapotranspiration, soils, streamflow, and the Budyko framework in 2-3 minute lessons that build intuition before equations.

**Live app: https://mdondorff.github.io/hydro_courser/**

Open it on your phone, then use "Add to Home Screen" (iOS Safari) or "Install app" (Android Chrome) for a full-screen, offline-capable experience.

## Features

- 6 modules and 24 micro-lessons: water cycle and mass balance, precipitation and return periods, evapotranspiration, infiltration and soil water, streamflow and runoff, Budyko and spatial hydrology.
- Question types: multiple choice, true/false, and tap-to-match. Read-and-predict Python/Pandas items need no typing.
- 20 SVG hydrology diagrams and a "Living Watershed" that comes alive as you master modules.
- **Stepwise mastery:** score at least 80% on the first pass to unlock the next lesson. Missed questions loop back right away into a "Let's Solidify!" queue, and each module ends with a cumulative checkpoint.
- Positive gamification: XP, daily streaks, Hydrologist ranks, and badges. No hearts and no lockouts.
- Review tab with a Mistake Bank, a searchable Field Guide glossary, and light and dark mode.
- 100% client-side. Progress is stored in your browser, with JSON export and import in Profile.

## Develop, build, package, back up

Windows PowerShell blocks `npm.ps1`, so use the `.cmd` shims there (on macOS/Linux use plain `npm`):

```powershell
npm.cmd install
npm.cmd run dev            # dev server
npm.cmd run typecheck      # TypeScript check
npm.cmd run build          # production PWA in dist/
npm.cmd run package:mobile # releases/: standalone HTML + zips
npm.cmd run build:pages    # GitHub Pages build into docs/
npm.cmd run backup         # .local-backups/: git bundle + snapshot
```

`package:mobile` writes to `releases/` (gitignored):

- `HydroQuest-Standalone.html`: a single offline file that needs no server.
- `HydroQuest-mobile-bundle.zip`: the HTML, a how-to text, and the PWA site.
- `HydroQuest-PWA-dist.zip`: ready to drag onto Netlify Drop or any static host.
- `HOW-TO-OPEN-ON-PHONE.txt`: Android and iOS instructions.

Export your progress from **Profile** before switching versions, then import it in the new one.

## GitHub Pages

The live site is served from branch `main`, folder `/docs`. To publish an update:

```powershell
npm.cmd run build:pages    # typecheck + vite build into docs/ (+ docs/.nojekyll)
git add -A
git commit -m "pages: update site"
git push
```

`docs/` is committed on purpose. The build uses relative URLs (`base: './'`), and the script fails if any root-absolute URL would break under the `/hydro_courser/` subpath.

## Contributing

Ideas, fixes, and new lessons are welcome. Please read [`CONSTITUTION.md`](./CONSTITUTION.md) for the content and curriculum design standards, and [`CLAUDE.md`](./CLAUDE.md) for the repository layout and step-by-step recipe for adding modules, diagrams, and glossary entries.

## License

Code and original content are released under the [MIT License](./LICENSE). All lessons, questions, and diagrams are original work. External links are provided as further reading for the curious.
