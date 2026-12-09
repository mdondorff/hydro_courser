import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Lightbulb,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { COURSE_MODULES, GLOSSARY_ENTRIES } from '../../data';
import type { GlossaryEntry } from '../../types/course';
import { HydroDiagram } from '../visuals';

type CategoryFilter = 'All' | GlossaryEntry['category'];

const CATEGORY_FILTERS: CategoryFilter[] = [
  'All',
  'Core Concept',
  'Graph & Model',
  'Python & Data',
  'Balance Idea',
];

const CATEGORY_STYLES: Record<GlossaryEntry['category'], string> = {
  'Core Concept':
    'bg-teal-50 text-[#0E7490] border-teal-200/80 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
  'Graph & Model':
    'bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
  'Python & Data':
    'bg-amber-50 text-amber-800 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  'Balance Idea':
    'bg-emerald-50 text-[#2F6F4E] border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
};

export const FieldGuideView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedModuleId, setSelectedModuleId] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const moduleMap = useMemo(() => {
    const map = new Map<string, { number: number; shortTitle: string; accentColor: string }>();
    for (const mod of COURSE_MODULES) {
      map.set(mod.id, {
        number: mod.number,
        shortTitle: mod.shortTitle,
        accentColor: mod.accentColor,
      });
    }
    return map;
  }, []);

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (selectedCategory !== 'All' && entry.category !== selectedCategory) {
        return false;
      }
      if (selectedModuleId !== 'all' && entry.moduleId !== selectedModuleId) {
        return false;
      }
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.intuition.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        (entry.formula && entry.formula.toLowerCase().includes(q))
      );
    });
  }, [query, selectedCategory, selectedModuleId]);

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-[#F7F5EE] pb-28 text-slate-800 dark:bg-slate-950 dark:text-slate-100">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#E2DFD3] bg-[#F7F5EE]/95 px-4 pb-3 pt-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
        <div className="mx-auto max-w-md space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0E7490] dark:text-teal-400">
                Topographic Reference
              </p>
              <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Field Guide
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2DFD3] bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <BookOpen className="h-3.5 w-3.5 text-[#0E7490] dark:text-teal-400" />
              {filteredEntries.length} / {GLOSSARY_ENTRIES.length}
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search hydrograph, Budyko, Pandas, ET..."
              aria-label="Search glossary entries"
              className="min-h-[44px] w-full rounded-2xl border border-[#E2DFD3] bg-white pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-[#0E7490] focus:outline-none focus:ring-2 focus:ring-[#0E7490]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-teal-400"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Chips */}
          <div
            className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5"
            role="tablist"
            aria-label="Filter by category"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[36px] shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#0E7490] bg-[#0E7490] text-white shadow-sm dark:border-teal-500 dark:bg-teal-500 dark:text-slate-950'
                      : 'border-[#E2DFD3] bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-600'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Module Filter Chips */}
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-0.5">
            <button
              type="button"
              onClick={() => setSelectedModuleId('all')}
              className={`shrink-0 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition ${
                selectedModuleId === 'all'
                  ? 'border-[#2F6F4E] bg-[#2F6F4E]/15 text-[#2F6F4E] dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-300'
                  : 'border-transparent bg-slate-200/60 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-400'
              }`}
            >
              All Modules
            </button>
            {COURSE_MODULES.map((mod) => {
              const active = selectedModuleId === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setSelectedModuleId(mod.id)}
                  className={`shrink-0 rounded-xl border px-2.5 py-1 text-[11px] font-semibold transition ${
                    active
                      ? 'border-[#2F6F4E] bg-[#2F6F4E]/15 text-[#2F6F4E] dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-300'
                      : 'border-transparent bg-slate-200/60 text-slate-600 hover:bg-slate-200 dark:bg-slate-800/80 dark:text-slate-400'
                  }`}
                >
                  M{mod.number}: {mod.shortTitle}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-4 px-4 pt-4">
        {/* Independent Study Companion & Non-Affiliation Notice */}
        <section className="rounded-2xl border border-[#E2DFD3] bg-gradient-to-br from-white via-[#FAF9F5] to-teal-50/60 p-4 shadow-sm dark:border-slate-800 dark:from-slate-900 dark:via-slate-900 dark:to-teal-950/40">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2F6F4E] dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                Independent Study Companion
              </div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Original Content &amp; External References
              </h2>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                HydroQuest is an independent, unofficial study companion with original explanations, questions, and diagrams. Its topic sequence is inspired by public university surface-hydrology syllabi (such as Dr. Yair Mau&apos;s public Surface Hydrology course page), with external &ldquo;Further Reading&rdquo; links provided for reference.
              </p>
              <p className="text-[11px] font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
                Not affiliated with or endorsed by Dr. Yair Mau or the Hebrew University of Jerusalem.
              </p>
            </div>
          </div>
          <a
            href="https://yairmau.com/surface-hydrology/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#0E7490]/25 bg-[#0E7490]/10 px-3 py-1.5 text-xs font-bold text-[#0E7490] transition hover:bg-[#0E7490]/15 dark:border-teal-400/30 dark:bg-teal-500/15 dark:text-teal-300 dark:hover:bg-teal-500/25"
          >
            Further Reading: Surface Hydrology Reference
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </section>

        {/* Glossary Cards */}
        {filteredEntries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#D5D1C3] bg-white/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
              No matching concepts found
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Try clearing your search or switching back to All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('All');
                setSelectedModuleId('all');
              }}
              className="mt-4 inline-flex min-h-[40px] items-center rounded-xl border-b-4 border-[#095367] bg-[#0E7490] px-4 py-2 text-xs font-bold text-white transition active:translate-y-0.5 active:border-b-0"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEntries.map((entry) => {
              const isExpanded = Boolean(expandedIds[entry.id]);
              const modInfo = moduleMap.get(entry.moduleId);

              return (
                <article
                  key={entry.id}
                  className="overflow-hidden rounded-2xl border border-[#E2DFD3] bg-white shadow-sm transition dark:border-slate-800 dark:bg-slate-900"
                >
                  <button
                    type="button"
                    onClick={() => toggleExpanded(entry.id)}
                    aria-expanded={isExpanded}
                    className="flex min-h-[56px] w-full items-start justify-between gap-3 p-4 text-left transition hover:bg-[#FAF9F5] dark:hover:bg-slate-800/50"
                  >
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold ${
                            CATEGORY_STYLES[entry.category]
                          }`}
                        >
                          {entry.category}
                        </span>
                        {modInfo && (
                          <span className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                            M{modInfo.number} · {modInfo.shortTitle}
                          </span>
                        )}
                      </div>

                      <h3 className="text-base font-extrabold leading-snug text-slate-900 dark:text-white">
                        {entry.term}
                      </h3>

                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {entry.summary}
                      </p>
                    </div>

                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F7F5EE] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {isExpanded ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="space-y-3 border-t border-[#ECE9DF] bg-[#FAF9F5]/80 px-4 pb-4 pt-3 dark:border-slate-800 dark:bg-slate-900/60">
                      {/* Physical Intuition */}
                      <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 p-3 dark:border-amber-800/50 dark:bg-amber-950/30">
                        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                          <Lightbulb className="h-3.5 w-3.5" />
                          Physical Intuition
                        </div>
                        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                          {entry.intuition}
                        </p>
                      </div>

                      {/* Optional Formula */}
                      {entry.formula && (
                        <div className="rounded-xl border border-[#E2DFD3] bg-white px-3.5 py-2.5 text-center font-mono text-sm font-bold text-[#0E7490] shadow-sm dark:border-slate-700 dark:bg-slate-950 dark:text-teal-300">
                          {entry.formula}
                        </div>
                      )}

                      {/* Optional Compact Diagram */}
                      {entry.diagramId && (
                        <div className="overflow-hidden rounded-xl border border-[#E2DFD3] bg-white p-2 dark:border-slate-800 dark:bg-slate-950">
                          <HydroDiagram diagramId={entry.diagramId} compact />
                        </div>
                      )}

                      {/* External Reference Link */}
                      {entry.sourceUrl && (
                        <div className="flex items-center justify-between pt-1">
                          <a
                            href={entry.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#0E7490] hover:underline dark:text-teal-400"
                          >
                            Further Reading (External Reference)
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default FieldGuideView;
