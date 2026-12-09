import React, { useMemo } from 'react';
import {
  Check,
  Clock,
  Code2,
  Compass,
  Droplets,
  Flame,
  Lock,
  Play,
  Sparkles,
  Star,
  Trophy,
} from 'lucide-react';
import {
  MASTERY_THRESHOLD,
  useProgressStore,
} from '../../store/useProgressStore';
import type { Lesson } from '../../types/course';
import { BadgeIcon, LivingWatershed } from '../visuals';

export interface PathViewProps {
  onStartLesson: (lesson: Lesson) => void;
}

export const PathView: React.FC<PathViewProps> = ({ onStartLesson }) => {
  const {
    state,
    modules,
    currentRank,
    unlockedWatershedLayers,
    masteredLessonCount,
    totalLessonCount,
    nextRecommendedLessonId,
    getLessonStatus,
    getLessonProgress,
    getModuleProgress,
  } = useProgressStore();

  const sortedModules = useMemo(
    () => [...modules].sort((a, b) => a.number - b.number),
    [modules]
  );

  const recommendedLesson = useMemo(() => {
    if (!nextRecommendedLessonId) return null;
    for (const mod of sortedModules) {
      const found = mod.lessons.find((l) => l.id === nextRecommendedLessonId);
      if (found) return { lesson: found, module: mod };
    }
    return null;
  }, [sortedModules, nextRecommendedLessonId]);

  const activeModuleNumber = useMemo(() => {
    if (recommendedLesson) return recommendedLesson.module.number;
    return sortedModules[sortedModules.length - 1]?.number ?? 1;
  }, [recommendedLesson, sortedModules]);

  return (
    <div
      className="min-h-screen bg-[#F7F5EE] text-slate-800 dark:bg-slate-950 dark:text-slate-100"
      style={{ paddingBottom: 'calc(7rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Sticky Compact Top Bar */}
      <header
        className="sticky top-0 z-30 border-b border-[#E2DFD3] bg-[#F7F5EE]/95 px-4 pb-2.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95"
        style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top, 0px))' }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0E7490] text-white shadow-sm dark:bg-teal-500 dark:text-slate-950">
              <Droplets className="h-5 w-5" strokeWidth={2.4} />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-sm font-black tracking-tight text-slate-900 dark:text-white">
                HydroQuest
              </h1>
              <p className="truncate text-[10px] font-bold uppercase tracking-wider text-[#2F6F4E] dark:text-emerald-400">
                {currentRank.title}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {/* Streak Flame Pill */}
            <div
              title="Daily streak"
              className="inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-700 dark:border-amber-800/70 dark:bg-amber-950/50 dark:text-amber-300"
            >
              <Flame className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>{state.streakDays}</span>
            </div>

            {/* XP Pill */}
            <div
              title="Total experience points"
              className="inline-flex items-center gap-1 rounded-full border border-teal-200/90 bg-teal-50 px-2.5 py-1 text-xs font-extrabold text-[#0E7490] dark:border-teal-800/70 dark:bg-teal-950/50 dark:text-teal-300"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0E7490] dark:text-teal-400" />
              <span>{state.xp} XP</span>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-5 px-4 pt-4">
        {/* Hero Living Watershed Card */}
        <section className="overflow-hidden rounded-3xl border border-[#E2DFD3] bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between border-b border-[#EFECE2] px-4 py-3 dark:border-slate-800">
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#0E7490] dark:text-teal-400">
                Surface Hydrology · Watershed Atlas
              </p>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Your Living Watershed
              </h2>
            </div>
            <span className="rounded-full bg-[#F7F5EE] px-2.5 py-1 text-[11px] font-bold text-slate-600 ring-1 ring-[#E2DFD3] dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
              {masteredLessonCount}/{totalLessonCount} Mastered
            </span>
          </div>

          <div className="p-3">
            <LivingWatershed
              unlockedLayers={unlockedWatershedLayers}
              activeModuleNumber={activeModuleNumber}
            />
          </div>

          {recommendedLesson && (
            <div className="border-t border-[#EFECE2] bg-[#FAF9F5] px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Up Next · Module {recommendedLesson.module.number}
                  </p>
                  <p className="truncate text-sm font-extrabold text-slate-900 dark:text-white">
                    {recommendedLesson.lesson.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartLesson(recommendedLesson.lesson)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0c657d] active:translate-y-0.5 active:border-b-0 dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Continue
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Stepwise Skill Trail for Modules 1–6 */}
        <div className="space-y-6">
          {sortedModules.map((mod) => {
            const modProg = getModuleProgress(mod.id);
            const sortedLessons = [...mod.lessons].sort((a, b) => a.order - b.order);

            return (
              <section
                key={mod.id}
                aria-labelledby={`module-heading-${mod.id}`}
                className="overflow-hidden rounded-3xl border border-[#E2DFD3] bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Colored Topographic Module Header */}
                <div
                  className="relative overflow-hidden px-4 py-4 text-white"
                  style={{
                    background: `linear-gradient(135deg, ${mod.accentColor} 0%, ${mod.accentColor}dd 100%)`,
                  }}
                >
                  {/* Subtle topographic contour rings */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border-2 border-white/15"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-3 -top-3 h-20 w-20 rounded-full border border-white/20"
                  />

                  <div className="relative flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-black/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                          Module {mod.number}
                        </span>
                        <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">
                          {modProg.mastered}/{modProg.total} Mastered
                        </span>
                      </div>
                      <h3
                        id={`module-heading-${mod.id}`}
                        className="mt-1.5 text-lg font-extrabold leading-snug tracking-tight"
                      >
                        {mod.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/90">
                        {mod.description}
                      </p>
                    </div>

                    <div className="shrink-0 rounded-2xl bg-white/15 p-1.5 backdrop-blur-sm">
                      <BadgeIcon
                        badgeId={mod.badgeId}
                        unlocked={modProg.isMastered}
                        size={40}
                      />
                    </div>
                  </div>
                </div>

                {/* Winding Vertical Skill Nodes */}
                <div className="relative px-4 py-5">
                  {/* Subtle vertical river trail connector */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-10 left-9 top-10 w-0.5 border-l-2 border-dashed border-[#DAD6C8] dark:border-slate-700"
                  />

                  <ol className="relative space-y-3.5">
                    {sortedLessons.map((lesson, idx) => {
                      const status = getLessonStatus(lesson.id);
                      const progress = getLessonProgress(lesson.id);
                      const isCheckpoint = Boolean(lesson.isCheckpoint);
                      const isRecommended = lesson.id === nextRecommendedLessonId;

                      // Subtle gentle winding feel on mobile without breaking alignment
                      const offsetClass =
                        idx === 1 ? 'pl-2' : idx === 2 ? 'pl-4' : idx === 3 ? 'pl-1' : '';

                      const lockHint =
                        idx === 0 && mod.number > 1
                          ? `Master Module ${mod.number - 1} Checkpoint (${MASTERY_THRESHOLD}%+) to unlock`
                          : `Master previous lesson (${MASTERY_THRESHOLD}%+) to unlock`;

                      return (
                        <li key={lesson.id} className={`relative ${offsetClass}`}>
                          <div
                            className={`rounded-2xl border-2 p-3.5 transition-all ${
                              status === 'mastered'
                                ? isCheckpoint
                                  ? 'border-amber-300/90 bg-gradient-to-br from-amber-50/80 to-emerald-50/40 dark:border-amber-600/60 dark:from-amber-950/30 dark:to-emerald-950/20'
                                  : 'border-emerald-200/90 bg-emerald-50/40 dark:border-emerald-800/70 dark:bg-emerald-950/20'
                                : status === 'unlocked'
                                  ? isCheckpoint
                                    ? 'border-[#0E7490] bg-gradient-to-br from-teal-50/70 to-amber-50/50 shadow-md ring-2 ring-[#0E7490]/15 dark:border-teal-400 dark:from-teal-950/40 dark:to-amber-950/20 dark:ring-teal-400/20'
                                    : 'border-[#0E7490] bg-white shadow-md ring-2 ring-[#0E7490]/15 dark:border-teal-400 dark:bg-slate-900 dark:ring-teal-400/20'
                                  : 'border-[#EAE7DC] bg-[#FAF9F5]/80 opacity-80 dark:border-slate-800 dark:bg-slate-900/50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              {/* Status Node Medallion */}
                              <div
                                className={`relative mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 shadow-sm ${
                                  status === 'mastered'
                                    ? isCheckpoint
                                      ? 'border-amber-400 bg-amber-400 text-slate-950'
                                      : 'border-[#2F6F4E] bg-[#2F6F4E] text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950'
                                    : status === 'unlocked'
                                      ? isCheckpoint
                                        ? 'border-amber-500 bg-amber-500 text-white'
                                        : 'border-[#0E7490] bg-[#0E7490] text-white dark:border-teal-400 dark:bg-teal-500 dark:text-slate-950'
                                      : 'border-[#DDD9CC] bg-[#EFECE2] text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-500'
                                }`}
                              >
                                {isRecommended && status === 'unlocked' && (
                                  <span
                                    aria-hidden="true"
                                    className="absolute -inset-1 animate-ping rounded-2xl border-2 border-[#0E7490]/40 dark:border-teal-400/40"
                                    style={{ animationDuration: '2.4s' }}
                                  />
                                )}
                                {status === 'mastered' ? (
                                  isCheckpoint ? (
                                    <Trophy className="h-5 w-5" strokeWidth={2.4} />
                                  ) : (
                                    <Check className="h-5 w-5" strokeWidth={3} />
                                  )
                                ) : status === 'unlocked' ? (
                                  isCheckpoint ? (
                                    <Compass className="h-5 w-5" strokeWidth={2.4} />
                                  ) : (
                                    <Play className="h-4 w-4 fill-current" />
                                  )
                                ) : (
                                  <Lock className="h-4 w-4" />
                                )}
                              </div>

                              {/* Lesson Info */}
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {isCheckpoint ? (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                                      <Trophy className="h-3 w-3" />
                                      Cumulative Checkpoint
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                      Lesson {mod.number}.{lesson.order}
                                    </span>
                                  )}

                                  {lesson.includesPython && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-bold text-teal-300 dark:bg-slate-800 dark:text-teal-300">
                                      <Code2 className="h-3 w-3" />
                                      Python
                                    </span>
                                  )}

                                  {status === 'mastered' && progress && (
                                    <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-[#2F6F4E] dark:bg-emerald-950/70 dark:text-emerald-300">
                                      <Star className="h-3 w-3 fill-current" />
                                      {progress.bestScore}%
                                    </span>
                                  )}
                                </div>

                                <h4
                                  className={`mt-1 text-sm font-extrabold leading-snug ${
                                    status === 'locked'
                                      ? 'text-slate-500 dark:text-slate-400'
                                      : 'text-slate-900 dark:text-white'
                                  }`}
                                >
                                  {lesson.title}
                                </h4>

                                <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">
                                  {lesson.subtitle}
                                </p>

                                {/* Action Row */}
                                {status === 'locked' ? (
                                  <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
                                    <Lock className="h-3 w-3 shrink-0" />
                                    {lockHint}
                                  </p>
                                ) : status === 'unlocked' ? (
                                  <div className="mt-3 flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-500 dark:text-slate-400">
                                      <Clock className="h-3.5 w-3.5" />
                                      {lesson.estimatedMinutes} min · +{lesson.xpReward} XP
                                    </span>

                                    <button
                                      type="button"
                                      onClick={() => onStartLesson(lesson)}
                                      className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border-b-4 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition active:translate-y-0.5 active:border-b-0 ${
                                        isCheckpoint
                                          ? 'border-amber-700 bg-amber-500 hover:bg-amber-600'
                                          : 'border-[#095367] bg-[#0E7490] hover:bg-[#0c657d] dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950'
                                      }`}
                                    >
                                      <Play className="h-3.5 w-3.5 fill-current" />
                                      {progress && progress.attempts > 0
                                        ? `Retry (Best ${progress.bestScore}%)`
                                        : isCheckpoint
                                          ? 'Take Checkpoint'
                                          : 'Start'}
                                    </button>
                                  </div>
                                ) : (
                                  <div className="mt-2.5 flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-bold text-[#2F6F4E] dark:text-emerald-400">
                                      Mastered · {lesson.estimatedMinutes} min
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onStartLesson(lesson)}
                                      className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-[#D8D4C7] bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:border-[#0E7490] hover:text-[#0E7490] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400"
                                    >
                                      Practice Again
                                    </button>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default PathView;
