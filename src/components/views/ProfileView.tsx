import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Compass,
  Download,
  Flame,
  Layers,
  Moon,
  Sparkles,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  EXTRA_BADGES,
  useProgressStore,
} from '../../store/useProgressStore';
import { BadgeIcon } from '../visuals';

export const ProfileView: React.FC = () => {
  const {
    state,
    modules,
    currentRank,
    nextRank,
    rankProgressPercent,
    masteredLessonCount,
    totalLessonCount,
    masteredModuleCount,
    totalModuleCount,
    unlockedBadgeIds,
    toggleDarkMode,
    exportProgressJson,
    importProgressJson,
    resetProgress,
  } = useProgressStore();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [backupFeedback, setBackupFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [resetConfirmStep, setResetConfirmStep] = useState<0 | 1>(0);

  const unlockedSet = useMemo(() => new Set(unlockedBadgeIds), [unlockedBadgeIds]);

  const sortedModules = useMemo(
    () => [...modules].sort((a, b) => a.number - b.number),
    [modules]
  );

  const allBadges = useMemo(() => {
    const moduleBadges = sortedModules.map((mod) => ({
      badgeId: mod.badgeId,
      title: mod.badgeTitle,
      description: mod.badgeDescription,
      tag: `Module ${mod.number}`,
    }));
    const bonusBadges = EXTRA_BADGES.map((b) => ({
      badgeId: b.badgeId,
      title: b.title,
      description: b.description,
      tag: 'Achievement',
    }));
    return [...moduleBadges, ...bonusBadges];
  }, [sortedModules]);

  const handleExportBackup = () => {
    try {
      const json = exportProgressJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateStamp = new Date().toISOString().slice(0, 10);
      const link = document.createElement('a');
      link.href = url;
      link.download = `hydroquest-backup-${dateStamp}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setBackupFeedback({
        type: 'success',
        message: `Backup downloaded as hydroquest-backup-${dateStamp}.json`,
      });
    } catch {
      setBackupFeedback({
        type: 'error',
        message: 'Could not generate backup file in this browser.',
      });
    }
  };

  const handleImportFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importProgressJson(text);
      if (res.ok) {
        setBackupFeedback({
          type: 'success',
          message: 'Progress backup restored successfully!',
        });
      } else {
        setBackupFeedback({
          type: 'error',
          message: res.error || 'Invalid backup file.',
        });
      }
      // Allow re-selecting the same filename if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    };
    reader.onerror = () => {
      setBackupFeedback({
        type: 'error',
        message: 'Could not read the selected file.',
      });
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    resetProgress();
    setResetConfirmStep(0);
    setBackupFeedback({
      type: 'success',
      message: 'All learning progress has been reset to a fresh watershed.',
    });
  };

  return (
    <div
      className="min-h-screen bg-[#F7F5EE] text-slate-800 dark:bg-slate-950 dark:text-slate-100"
      style={{ paddingBottom: 'calc(7rem + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Sticky Header */}
      <header
        className="sticky top-0 z-30 border-b border-[#E2DFD3] bg-[#F7F5EE]/95 px-4 pb-3.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95"
        style={{ paddingTop: 'max(0.875rem, env(safe-area-inset-top, 0px))' }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#0E7490] dark:text-teal-400">
              Hydrologist Dossier
            </p>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Profile &amp; Settings
            </h1>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-[#E2DFD3] bg-white px-3 py-1 text-xs font-extrabold text-[#2F6F4E] shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-emerald-400">
            <Award className="h-3.5 w-3.5" />
            {unlockedBadgeIds.length}/{allBadges.length} Badges
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-5 px-4 pt-4">
        {/* Hydrologist Rank Card */}
        <section className="relative overflow-hidden rounded-3xl border border-[#0E7490]/25 bg-gradient-to-br from-[#0E7490] via-[#0E7490] to-[#2F6F4E] p-5 text-white shadow-md dark:border-teal-700/50 dark:from-slate-900 dark:via-teal-950 dark:to-emerald-950">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border-2 border-white/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full border border-white/10"
          />

          <div className="relative">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                  Rank {currentRank.level} of 6
                </span>
                <h2 className="mt-1.5 text-2xl font-black tracking-tight">
                  {currentRank.title}
                </h2>
                <p className="mt-0.5 text-xs text-white/85">{currentRank.tagline}</p>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Compass className="h-6 w-6" />
              </div>
            </div>

            {/* XP Progress to Next Rank */}
            <div className="mt-5 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{state.xp} XP</span>
                <span>
                  {nextRank
                    ? `${nextRank.minXp - state.xp} XP to ${nextRank.title}`
                    : 'Top Hydrologist Rank Reached!'}
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-black/25">
                <div
                  className="h-full rounded-full bg-emerald-300 transition-all duration-500"
                  style={{ width: `${rankProgressPercent}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4 Stats Cards */}
        <section className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Sparkles className="h-4 w-4 text-[#0E7490] dark:text-teal-400" />
              Total XP
            </div>
            <p className="mt-1.5 text-2xl font-black text-slate-900 dark:text-white">
              {state.xp}
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-400">
              {state.totalQuestionsAnswered} questions answered
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Flame className="h-4 w-4 fill-amber-500 text-amber-500" />
              Daily Streak
            </div>
            <p className="mt-1.5 text-2xl font-black text-slate-900 dark:text-white">
              {state.streakDays}{' '}
              <span className="text-sm font-bold text-slate-400">
                {state.streakDays === 1 ? 'day' : 'days'}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-400">
              Best streak: {state.longestStreak}d
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <CheckCircle2 className="h-4 w-4 text-[#2F6F4E] dark:text-emerald-400" />
              Lessons Mastered
            </div>
            <p className="mt-1.5 text-2xl font-black text-slate-900 dark:text-white">
              {masteredLessonCount}
              <span className="text-base font-bold text-slate-400">/{totalLessonCount}</span>
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-400">
              80%+ first-pass mastery
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-500 dark:text-slate-400">
              <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              Modules Mastered
            </div>
            <p className="mt-1.5 text-2xl font-black text-slate-900 dark:text-white">
              {masteredModuleCount}
              <span className="text-base font-bold text-slate-400">/{totalModuleCount}</span>
            </p>
            <p className="mt-0.5 text-[11px] font-medium text-slate-400">
              Watershed layers alive
            </p>
          </div>
        </section>

        {/* Badge Showcase Grid */}
        <section className="rounded-3xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900 dark:text-white">
              <Award className="h-4 w-4 text-[#0E7490] dark:text-teal-400" />
              Topographic Badges
            </h2>
            <span className="text-[11px] font-semibold text-slate-400">
              Master checkpoints &amp; milestones
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {allBadges.map((badge) => {
              const unlocked = unlockedSet.has(badge.badgeId);
              return (
                <div
                  key={badge.badgeId}
                  title={badge.description}
                  className={`flex flex-col items-center rounded-2xl border p-2.5 text-center transition ${
                    unlocked
                      ? 'border-emerald-200/80 bg-emerald-50/40 dark:border-emerald-800/60 dark:bg-emerald-950/20'
                      : 'border-[#ECE9DF] bg-[#FAF9F5]/80 opacity-75 dark:border-slate-800 dark:bg-slate-950/50'
                  }`}
                >
                  <BadgeIcon badgeId={badge.badgeId} unlocked={unlocked} size={50} />
                  <p className="mt-2 line-clamp-1 text-[11px] font-extrabold text-slate-800 dark:text-slate-100">
                    {badge.title}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[9px] leading-tight text-slate-500 dark:text-slate-400">
                    {unlocked ? badge.tag : badge.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Settings & Local Backup Card */}
        <section className="space-y-4 rounded-3xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Appearance &amp; Local Storage
          </h2>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#ECE9DF] bg-[#FAF9F5] p-3.5 dark:border-slate-800 dark:bg-slate-950/60">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0E7490] shadow-sm dark:bg-slate-800 dark:text-teal-300">
                {state.darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  Dark Mode
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {state.darkMode ? 'Deep Topographic Slate' : 'Airy Topographic Ivory'}
                </p>
              </div>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={state.darkMode}
              aria-label="Toggle dark mode"
              onClick={toggleDarkMode}
              className="inline-flex min-h-[44px] min-w-[56px] shrink-0 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7490] dark:focus-visible:ring-teal-400"
            >
              <span
                className={`relative inline-flex h-8 w-14 items-center rounded-full p-1 transition-colors ${
                  state.darkMode ? 'bg-teal-500' : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                    state.darkMode ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Export / Import Backup */}
          <div className="space-y-2.5">
            <p className="text-xs font-bold text-slate-600 dark:text-slate-300">
              Progress Backup (100% Local JSON)
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleExportBackup}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-3 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0c657d] active:translate-y-0.5 active:border-b-0 dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950"
              >
                <Download className="h-4 w-4 shrink-0" />
                Export JSON
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[48px] items-center justify-center gap-1.5 rounded-2xl border-2 border-b-4 border-[#D6D2C4] bg-[#F7F5EE] px-3 py-2.5 text-xs font-extrabold text-slate-800 transition hover:border-[#0E7490] active:translate-y-0.5 active:border-b-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <Upload className="h-4 w-4 shrink-0" />
                Import JSON
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFileChange}
              className="hidden"
              aria-label="Import progress JSON backup"
            />

            {backupFeedback && (
              <div
                role="status"
                className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                  backupFeedback.type === 'success'
                    ? 'border-emerald-300 bg-emerald-50 text-[#2F6F4E] dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300'
                }`}
              >
                {backupFeedback.message}
              </div>
            )}
          </div>

          {/* Double-Confirm Reset Progress */}
          <div className="border-t border-[#ECE9DF] pt-4 dark:border-slate-800">
            {resetConfirmStep === 0 ? (
              <button
                type="button"
                onClick={() => setResetConfirmStep(1)}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100/80 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300 dark:hover:bg-rose-950/50"
              >
                <Trash2 className="h-4 w-4" />
                Reset Progress
              </button>
            ) : (
              <div className="space-y-3 rounded-2xl border-2 border-rose-300 bg-rose-50 p-3.5 dark:border-rose-800 dark:bg-rose-950/40">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600 dark:text-rose-400" />
                  <div>
                    <p className="text-xs font-extrabold text-rose-900 dark:text-rose-200">
                      Reset all HydroQuest progress?
                    </p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-rose-800/90 dark:text-rose-300/90">
                      This clears your XP, streaks, mastered lessons, badges, and Mistake Bank on this device. Export a JSON backup first if you want to keep a copy.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setResetConfirmStep(0)}
                    className="min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="min-h-[44px] rounded-xl border-b-4 border-rose-800 bg-rose-600 px-3 py-2 text-xs font-extrabold text-white active:translate-y-0.5 active:border-b-0"
                  >
                    Yes, Reset All
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Independent Study Companion Footer */}
        <p className="px-2 pb-2 text-center text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
          HydroQuest is an independent, unofficial study companion with original explanations, questions, and diagrams. Not affiliated with or endorsed by any university or instructor.
        </p>
      </main>
    </div>
  );
};

export default ProfileView;
