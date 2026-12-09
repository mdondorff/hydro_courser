# HydroQuest Constitution

This document is the binding governance for the HydroQuest project. Contributors and AI agents must follow it. If another instruction conflicts with it, this document wins.

## Article I: Originality and Copyright Guardrail ("Inspired by & Link Out, Never Copy")

1. Every explanation, quiz question, SVG diagram, and code snippet in HydroQuest MUST be original work, written from first principles. Code snippets use synthetic data only.
2. External syllabi, textbooks, and open course sites MAY inspire topic ordering. They MAY be linked through `sourceUrl` as external "Further Reading".
3. They MUST NOT be copied verbatim or near-verbatim. This covers prose, figures, datasets, notebooks, and quiz items.
4. The one exception is material verified under a compatible open license (e.g. CC BY, MIT). That requires recorded license proof and proper attribution in the provenance registry (Article III).
5. No license means All Rights Reserved. When in doubt, do not copy. Link out and re-synthesize.

## Article II: Non-Affiliation and Respectful Attribution

1. HydroQuest is an independent, unofficial study companion. It is not affiliated with, sponsored by, or endorsed by any instructor, course, or university.
2. External courses and educators are always framed as independent references (for example "Further Reading" or "External Reference"). Wording must never imply endorsement or institutional affiliation.
3. Do not use institutional names, course numbers, logos, or instructor names in app titles, manifests, store descriptions, or marketing copy. Neutral mentions as a linked reference are allowed.
4. Never write "in X's course, ..." as a claim about what a course teaches. Explain the concept in HydroQuest's own words.

## Article III: Multi-Syllabus Integration and Merging Standard

When adding or merging any additional syllabus or source:

1. **Provenance registry.** Record, for each source: source URL, access date, license status, and a confirmation of "original synthesis only". Keep it in `PROVENANCE.md` at the repository root (not in `docs/`, which is the published site folder and is wiped on every Pages build).
2. **Deduplicate topics.** Build a concept graph. Merge overlapping topics into one lesson sequence instead of duplicating lessons. Keep foundational prerequisites stepwise: a concept is taught before anything that depends on it.
3. **Namespaced, globally unique IDs.** Module, lesson, step, and glossary IDs must be globally unique. Use a source or topic namespace for new material (e.g. `m7-l1-s1`, `g7-...`).
4. **Normalized references.** `sourceUrl` values are plain `https://` URLs to the external page, rendered in the UI as "Further Reading".
5. **Schema validation.** All data must type-check against `src/types/course.ts`. Every `DiagramId` must be rendered by the exhaustive switch in `HydroDiagrams.tsx`.
6. **Structure.** Every module keeps the standard shape: 3 progressive lessons plus 1 cumulative checkpoint (Article IV).

## Article IV: Pedagogical and Mobile UX Invariants

1. **Intuition first.** Teach physical understanding, cause and effect, and qualitative graph reading. Keep equations minimal and explained intuitively.
2. **Bite-sized.** Lessons take 2-3 minutes and have about 6-8 steps.
3. **Strict stepwise mastery.** The next lesson or module unlocks only at >= 80% first-pass accuracy. Missed questions loop back immediately into a "Let's Solidify!" queue.
4. **Cumulative checkpoints.** The 4th lesson of every module is a spaced-review checkpoint that mixes the current module with earlier ones.
5. **Positive gamification.** XP, streaks, ranks, and badges. No punitive hearts, no lockouts, and retries are always allowed.
6. **Privacy and offline-first.** Everything runs client-side. Progress is stored in `localStorage` (guarded by try/catch) with JSON export/import backup. No accounts, no tracking, no network dependency.
7. **Visual design.** The "Topographic Atlas" look in both light and dark mode, mobile-first with 44px+ tap targets and safe-area padding.
8. **Packaging.** Releases ship as a PWA `dist/` zip and a single-file standalone HTML. The standalone file uses no `type="module"` and no external references. Zips use forward-slash entry names.

## Amendments

Changes to this document are made in a dedicated commit with a clear rationale in the commit message.
