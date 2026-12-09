import React, { useMemo } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Compass,
  Play,
  RotateCcw,
  Sparkles,
  Target,
} from 'lucide-react';
import { getStepById } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import type { Lesson, QuestionStep } from '../../types/course';

export interface ReviewViewProps {
  onStartReviewSession: (reviewLesson: Lesson) => void;
  onGoToPath?: () => void;
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*([^*\n]+)\*/g, '$1');
}

function getStepPreviewText(step: QuestionStep): string {
  const raw = step.type === 'true-false' ? step.statement : step.prompt;
  return stripInlineMarkdown(raw);
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  onStartReviewSession,
  onGoToPath,
}) => {
  const {
    state,
    modules,
    activeMistakes,
    mistakeCount,
    masteredLessonCount,
    isLessonMastered,
  } = useProgressStore();

  const moduleLookup = useMemo(() => {
    const map = new Map<string, { number: number; shortTitle: string; accentColor: string }>();
    for (const mod of modules) {
      map.set(mod.id, {
        number: mod.number,
        shortTitle: mod.shortTitle,
        accentColor: mod.accentColor,
      });
    }
    return map;
  }, [modules]);

  // Resolve mistake items to their actual QuestionStep definitions
  const resolvedMistakeEntries = useMemo(() => {
    return activeMistakes
      .map((mistake) => {
        const found = getStepById(mistake.stepId);
        if (!found || found.step.type === 'concept') return null;
        return {
          mistake,
          step: found.step as QuestionStep,
          lessonTitle: found.lesson.title,
          moduleInfo: moduleLookup.get(mistake.moduleId) ?? {
            number: found.module.number,
            shortTitle: found.module.shortTitle,
            accentColor: found.module.accentColor,
          },
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [activeMistakes, moduleLookup]);

  // Collect spaced-review questions from already-mastered lessons when Mistake Bank is clear
  const spacedReviewQuestions = useMemo<QuestionStep[]>(() => {
    const masteredQuestions: QuestionStep[] = [];
    for (const mod of modules) {
      for (const lesson of mod.lessons) {
        if (!isLessonMastered(lesson.id)) continue;
        for (const step of lesson.steps) {
          if (step.type !== 'concept') {
            masteredQuestions.push(step);
          }
        }
      }
    }
    if (masteredQuestions.length === 0) return [];
    // Pick up to 5 well-spread questions across mastered content
    const maxCount = Math.min(5, masteredQuestions.length);
    if (masteredQuestions.length <= maxCount) return masteredQuestions;

    const picked: QuestionStep[] = [];
    const stride = masteredQuestions.length / maxCount;
    for (let i = 0; i < maxCount; i += 1) {
      const idx = Math.floor((i * stride + state.reviewSessionsCompleted) % masteredQuestions.length);
      const candidate = masteredQuestions[idx];
      if (!picked.some((p) => p.id === candidate.id)) {
        picked.push(candidate);
      }
    }
    // Fill any duplicates from remaining pool
    for (const q of masteredQuestions) {
      if (picked.length >= maxCount) break;
      if (!picked.some((p) => p.id === q.id)) {
        picked.push(q);
      }
    }
    return picked;
  }, [modules, isLessonMastered, state.reviewSessionsCompleted]);

  const buildReviewLesson = (steps: QuestionStep[], title: string, subtitle: string): Lesson => ({
    id: `review-session-${Date.now()}`,
    moduleId: 'review',
    order: 0,
    title,
    subtitle,
    estimatedMinutes: 2,
    xpReward: Math.max(15, steps.length * 5),
    sourceUrl: '',
    steps,
  });

  const handleStartSolidifySession = () => {
    if (resolvedMistakeEntries.length > 0) {
      const batch = resolvedMistakeEntries.slice(0, 6).map((e) => e.step);
      onStartReviewSession(
        buildReviewLesson(
          batch,
          'Mistake Bank Solidify',
          'Re-lock tricky concepts and mark them resolved'
        )
      );
      return;
    }

    if (spacedReviewQuestions.length > 0) {
      onStartReviewSession(
        buildReviewLesson(
          spacedReviewQuestions,
          '2-Min Spaced Review',
          'Keep your mastered hydrology intuition sharp'
        )
      );
    }
  };

  const handlePracticeSingleMistake = (step: QuestionStep, conceptTag: string) => {
    onStartReviewSession(
      buildReviewLesson([step], `Solidify: ${conceptTag}`, 'Quick targeted concept check')
    );
  };

  const accuracyPercent =
    state.totalQuestionsAnswered > 0
      ? Math.round((state.totalQuestionsCorrect / state.totalQuestionsAnswered) * 100)
      : null;

  const canLaunchReview =
    resolvedMistakeEntries.length > 0 || spacedReviewQuestions.length > 0;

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
              Spaced Reinforcement
            </p>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Review &amp; Solidify
            </h1>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${
              mistakeCount > 0
                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-300'
                : 'border-emerald-300 bg-emerald-50 text-[#2F6F4E] dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-300'
            }`}
          >
            {mistakeCount > 0 ? (
              <>
                <AlertCircle className="h-3.5 w-3.5" />
                {mistakeCount} to solidify
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Bank clear
              </>
            )}
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-md space-y-5 px-4 pt-4">
        {/* Primary CTA Hero Card */}
        <section className="overflow-hidden rounded-3xl border border-[#E2DFD3] bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3.5">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                resolvedMistakeEntries.length > 0
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'bg-teal-100 text-[#0E7490] dark:bg-teal-950/60 dark:text-teal-300'
              }`}
            >
              {resolvedMistakeEntries.length > 0 ? (
                <RotateCcw className="h-6 w-6" />
              ) : (
                <Sparkles className="h-6 w-6" />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                {resolvedMistakeEntries.length > 0
                  ? 'Turn slips into rock-solid intuition'
                  : spacedReviewQuestions.length > 0
                    ? 'Mistake Bank is spotless!'
                    : 'Your Mistake Bank lives here'}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {resolvedMistakeEntries.length > 0
                  ? `You have ${resolvedMistakeEntries.length} ${
                      resolvedMistakeEntries.length === 1 ? 'concept' : 'concepts'
                    } queued from recent lessons. Answer them cleanly in a quick 2-minute session to mark them resolved.`
                  : spacedReviewQuestions.length > 0
                    ? 'Zero unresolved mistakes! Run a quick 2-minute spaced review across your mastered modules to keep your fundamentals sharp.'
                    : 'Complete your first micro-lesson on the Path tab. Any tricky question automatically lands here for zero-stress spaced review.'}
              </p>
            </div>
          </div>

          <div className="mt-4">
            {canLaunchReview ? (
              <button
                type="button"
                onClick={handleStartSolidifySession}
                className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition active:translate-y-1 active:border-b-0 ${
                  resolvedMistakeEntries.length > 0
                    ? 'border-amber-700 bg-amber-500 hover:bg-amber-600'
                    : 'border-[#095367] bg-[#0E7490] hover:bg-[#0c657d] dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950'
                }`}
              >
                <Play className="h-4 w-4 fill-current" />
                Start 2-Min Solidify Session
              </button>
            ) : (
              onGoToPath && (
                <button
                  type="button"
                  onClick={onGoToPath}
                  className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#0c657d] active:translate-y-1 active:border-b-0 dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950"
                >
                  <Compass className="h-4 w-4" />
                  Start Module 1 on Path
                </button>
              )
            )}
          </div>
        </section>

        {/* Quick Review Stats Row */}
        <section className="grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Reviews
            </p>
            <p className="mt-1 text-xl font-black text-[#0E7490] dark:text-teal-400">
              {state.reviewSessionsCompleted}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Accuracy
            </p>
            <p className="mt-1 text-xl font-black text-[#2F6F4E] dark:text-emerald-400">
              {accuracyPercent !== null ? `${accuracyPercent}%` : '—'}
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2DFD3] bg-white p-3 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Mastered
            </p>
            <p className="mt-1 text-xl font-black text-slate-800 dark:text-white">
              {masteredLessonCount}
            </p>
          </div>
        </section>

        {/* Mistake Bank List */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Target className="h-3.5 w-3.5 text-[#0E7490] dark:text-teal-400" />
              Mistake Bank
            </h3>
            {resolvedMistakeEntries.length > 0 && (
              <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Tap any card to practice it directly
              </span>
            )}
          </div>

          {resolvedMistakeEntries.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#D5D1C3] bg-white/75 p-6 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <CheckCircle2 className="mx-auto h-9 w-9 text-[#2F6F4E] dark:text-emerald-400" />
              <p className="mt-2.5 text-sm font-extrabold text-slate-800 dark:text-white">
                No unresolved mistakes
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {spacedReviewQuestions.length > 0
                  ? 'Every concept you missed has been cleared! Use the button above anytime for a 2-minute spaced refresher.'
                  : 'Keep progressing along the watershed trail — tricky concepts will automatically queue up here.'}
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {resolvedMistakeEntries.map(({ mistake, step, lessonTitle, moduleInfo }) => (
                <button
                  key={mistake.stepId}
                  type="button"
                  onClick={() => handlePracticeSingleMistake(step, mistake.conceptTag)}
                  className="group flex w-full items-start justify-between gap-3 rounded-2xl border border-[#E2DFD3] bg-white p-4 text-left shadow-sm transition hover:border-amber-400 hover:bg-amber-50/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-amber-500/60"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-extrabold text-white"
                        style={{ backgroundColor: moduleInfo.accentColor }}
                      >
                        M{moduleInfo.number} · {moduleInfo.shortTitle}
                      </span>
                      <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                        {mistake.conceptTag}
                      </span>
                      {mistake.missCount > 1 && (
                        <span className="text-[10px] font-semibold text-slate-400">
                          Missed {mistake.missCount}×
                        </span>
                      )}
                    </div>

                    <p className="line-clamp-2 text-xs font-bold leading-snug text-slate-800 dark:text-slate-100">
                      {getStepPreviewText(step)}
                    </p>

                    <p className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
                      From: {lessonTitle}
                    </p>
                  </div>

                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white dark:bg-amber-950/50 dark:text-amber-300">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default ReviewView;
