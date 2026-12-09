import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  MASTERY_THRESHOLD,
  useProgressStore,
} from '../../store/useProgressStore';
import type {
  ConceptStep,
  Lesson,
  LessonStep,
  MatchStep,
  McqStep,
  QuestionStep,
  TrueFalseStep,
} from '../../types/course';
import { BadgeIcon, HydroDiagram } from '../visuals';

export interface LessonResultPayload {
  lessonId: string;
  moduleId: string;
  firstPassCorrect: number;
  totalQuestions: number;
  scorePercent: number;
  passed: boolean;
  missedStepIds: string[];
  resolvedStepIds: string[];
  xpEarned: number;
  newlyUnlockedBadgeId: string | null;
  isReviewSession: boolean;
}

export interface LessonRunnerProps {
  lesson: Lesson;
  mode?: 'lesson' | 'review';
  moduleTitle?: string;
  onExit: () => void;
  onComplete?: (result: LessonResultPayload) => void;
}

type RunnerPhase = 'main' | 'solidify-intro' | 'solidify' | 'summary';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleRightIndices(length: number, seed: string): number[] {
  const indices = Array.from({ length }, (_, idx) => idx);
  if (length <= 1) return indices;

  let state = hashString(seed) || 1;
  for (let i = length - 1; i > 0; i -= 1) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  const isIdentity = indices.every((val, idx) => val === idx);
  if (isIdentity) {
    const first = indices.shift()!;
    indices.push(first);
  }
  return indices;
}

const ENCOURAGING_CORRECT = [
  'Spot on!',
  'Great physical intuition!',
  'Solid hydrology!',
  'Right on the contour!',
];

const INLINE_MD_REGEX = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;

function renderInlineMarkdown(
  text: string,
  options?: { darkSurface?: boolean }
): React.ReactNode {
  if (!text) return text;
  const parts = text.split(INLINE_MD_REGEX);
  if (parts.length === 1) return text;

  const strongClass = options?.darkSurface
    ? 'font-extrabold text-white'
    : 'font-extrabold text-slate-900 dark:text-white';
  const codeClass = options?.darkSurface
    ? 'rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-teal-300'
    : 'rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-[0.9em] font-semibold text-[#0E7490] dark:bg-slate-800 dark:text-teal-300';

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className={strongClass}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className={codeClass}>
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return part;
  });
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  lesson,
  mode = 'lesson',
  moduleTitle,
  onExit,
  onComplete,
}) => {
  const { modules, completeLesson, completeReviewSession } = useProgressStore();

  const [runNonce, setRunNonce] = useState(0);
  const [phase, setPhase] = useState<RunnerPhase>('main');
  const [mainIndex, setMainIndex] = useState(0);
  const [solidifyQueue, setSolidifyQueue] = useState<QuestionStep[]>([]);
  const [solidifyTotal, setSolidifyTotal] = useState(0);
  const [solidifyCompleted, setSolidifyCompleted] = useState(0);
  const [solidifyAttemptCount, setSolidifyAttemptCount] = useState(0);

  // Mastery tracking across the run
  const [firstPassResults, setFirstPassResults] = useState<Record<string, boolean>>({});
  const [missedSteps, setMissedSteps] = useState<
    Array<{ stepId: string; conceptTag: string; moduleId: string }>
  >([]);
  const [resolvedStepIds, setResolvedStepIds] = useState<string[]>([]);

  // Authoritative completion result returned by useProgressStore
  const [recordedOutcome, setRecordedOutcome] = useState<{
    xpEarned: number;
    passed: boolean;
    newlyMastered: boolean;
    newlyUnlockedBadgeId: string | null;
  } | null>(null);

  // Per-step interaction state
  const [selectedMcqIndex, setSelectedMcqIndex] = useState<number | null>(null);
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [wasCurrentCorrect, setWasCurrentCorrect] = useState<boolean | null>(null);

  // Match step state
  const [selectedLeftIdx, setSelectedLeftIdx] = useState<number | null>(null);
  const [selectedRightIdx, setSelectedRightIdx] = useState<number | null>(null);
  const [matchedLeftIndices, setMatchedLeftIndices] = useState<number[]>([]);
  const [matchMismatchFlash, setMatchMismatchFlash] = useState<{
    left: number;
    right: number;
  } | null>(null);
  const [hadMatchMistake, setHadMatchMistake] = useState(false);

  // Exit confirmation modal
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Ensure completion is committed once per run
  const completedRunRef = useRef<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const owningModule = useMemo(
    () => modules.find((m) => m.id === lesson.moduleId),
    [modules, lesson.moduleId]
  );

  const currentStep: LessonStep | null = useMemo(() => {
    if (phase === 'main') {
      return lesson.steps[mainIndex] ?? null;
    }
    if (phase === 'solidify') {
      return solidifyQueue[0] ?? null;
    }
    return null;
  }, [phase, lesson.steps, mainIndex, solidifyQueue]);

  const totalQuestionSteps = useMemo(
    () => lesson.steps.filter((s) => s.type !== 'concept').length,
    [lesson.steps]
  );

  const rightOrder = useMemo(() => {
    if (!currentStep || currentStep.type !== 'match') return [];
    const seed = `${currentStep.id}-${runNonce}-${phase}-${solidifyAttemptCount}`;
    return shuffleRightIndices(currentStep.pairs.length, seed);
  }, [currentStep, runNonce, phase, solidifyAttemptCount]);

  const resetStepInteraction = () => {
    setSelectedMcqIndex(null);
    setSelectedTf(null);
    setIsSubmitted(false);
    setWasCurrentCorrect(null);
    setSelectedLeftIdx(null);
    setSelectedRightIdx(null);
    setMatchedLeftIndices([]);
    setMatchMismatchFlash(null);
    setHadMatchMistake(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const restartLesson = () => {
    completedRunRef.current = null;
    setRunNonce((n) => n + 1);
    setPhase('main');
    setMainIndex(0);
    setSolidifyQueue([]);
    setSolidifyTotal(0);
    setSolidifyCompleted(0);
    setSolidifyAttemptCount(0);
    setFirstPassResults({});
    setMissedSteps([]);
    setResolvedStepIds([]);
    setRecordedOutcome(null);
    setShowExitConfirm(false);
    resetStepInteraction();
  };

  useEffect(() => {
    completedRunRef.current = null;
    setPhase('main');
    setMainIndex(0);
    setSolidifyQueue([]);
    setSolidifyTotal(0);
    setSolidifyCompleted(0);
    setSolidifyAttemptCount(0);
    setFirstPassResults({});
    setMissedSteps([]);
    setResolvedStepIds([]);
    setRecordedOutcome(null);
    setShowExitConfirm(false);
    resetStepInteraction();
  }, [lesson.id]);

  const summaryStats = useMemo(() => {
    const firstPassCorrect = Object.values(firstPassResults).filter(Boolean).length;
    const total = totalQuestionSteps;
    const scorePercent = total > 0 ? Math.round((firstPassCorrect / total) * 100) : 100;
    const passed = mode === 'review' ? true : scorePercent >= MASTERY_THRESHOLD;
    return {
      firstPassCorrect,
      totalQuestions: total,
      scorePercent,
      passed,
    };
  }, [firstPassResults, totalQuestionSteps, mode]);

  // Commit completion to useProgressStore once when entering summary
  useEffect(() => {
    if (phase !== 'summary' || completedRunRef.current === runNonce) return;
    completedRunRef.current = runNonce;

    if (mode === 'review') {
      const reviewRes = completeReviewSession({
        resolvedStepIds,
        totalQuestions: summaryStats.totalQuestions,
        correctCount: summaryStats.firstPassCorrect,
      });
      setRecordedOutcome({
        xpEarned: reviewRes.xpEarned,
        passed: true,
        newlyMastered: false,
        newlyUnlockedBadgeId: null,
      });
      onComplete?.({
        lessonId: lesson.id,
        moduleId: lesson.moduleId,
        firstPassCorrect: summaryStats.firstPassCorrect,
        totalQuestions: summaryStats.totalQuestions,
        scorePercent: summaryStats.scorePercent,
        passed: true,
        missedStepIds: missedSteps.map((m) => m.stepId),
        resolvedStepIds,
        xpEarned: reviewRes.xpEarned,
        newlyUnlockedBadgeId: null,
        isReviewSession: true,
      });
    } else {
      const lessonRes = completeLesson({
        lessonId: lesson.id,
        firstPassScore: summaryStats.scorePercent,
        totalQuestions: summaryStats.totalQuestions,
        firstPassCorrect: summaryStats.firstPassCorrect,
        xpReward: lesson.xpReward,
        missedSteps,
      });
      setRecordedOutcome({
        xpEarned: lessonRes.xpEarned,
        passed: lessonRes.masteredNow,
        newlyMastered: lessonRes.newlyMastered,
        newlyUnlockedBadgeId: lessonRes.newlyUnlockedBadgeId,
      });
      onComplete?.({
        lessonId: lesson.id,
        moduleId: lesson.moduleId,
        firstPassCorrect: summaryStats.firstPassCorrect,
        totalQuestions: summaryStats.totalQuestions,
        scorePercent: summaryStats.scorePercent,
        passed: lessonRes.masteredNow,
        missedStepIds: missedSteps.map((m) => m.stepId),
        resolvedStepIds,
        xpEarned: lessonRes.xpEarned,
        newlyUnlockedBadgeId: lessonRes.newlyUnlockedBadgeId,
        isReviewSession: false,
      });
    }
  }, [
    phase,
    runNonce,
    mode,
    lesson.id,
    lesson.moduleId,
    lesson.xpReward,
    summaryStats,
    missedSteps,
    resolvedStepIds,
    completeLesson,
    completeReviewSession,
    onComplete,
  ]);

  const recordQuestionOutcome = (step: QuestionStep, isCorrect: boolean) => {
    setIsSubmitted(true);
    setWasCurrentCorrect(isCorrect);

    if (phase === 'main') {
      setFirstPassResults((prev) =>
        step.id in prev ? prev : { ...prev, [step.id]: isCorrect }
      );
      if (isCorrect) {
        setResolvedStepIds((prev) =>
          prev.includes(step.id) ? prev : [...prev, step.id]
        );
      } else {
        setMissedSteps((prev) =>
          prev.some((m) => m.stepId === step.id)
            ? prev
            : [
                ...prev,
                {
                  stepId: step.id,
                  conceptTag: step.conceptTag,
                  moduleId: lesson.moduleId,
                },
              ]
        );
        setSolidifyQueue((prev) =>
          prev.some((q) => q.id === step.id) ? prev : [...prev, step]
        );
      }
    } else if (phase === 'solidify') {
      if (isCorrect) {
        setResolvedStepIds((prev) =>
          prev.includes(step.id) ? prev : [...prev, step.id]
        );
      }
    }
  };

  const handleCheckAnswer = () => {
    if (!currentStep || isSubmitted) return;

    if (currentStep.type === 'mcq' && selectedMcqIndex !== null) {
      recordQuestionOutcome(currentStep, selectedMcqIndex === currentStep.correctIndex);
    } else if (currentStep.type === 'true-false' && selectedTf !== null) {
      recordQuestionOutcome(currentStep, selectedTf === currentStep.correct);
    }
  };

  const tryMatchPair = (leftIdx: number, rightIdx: number, step: MatchStep) => {
    if (leftIdx === rightIdx) {
      const nextMatched = [...matchedLeftIndices, leftIdx];
      setMatchedLeftIndices(nextMatched);
      setSelectedLeftIdx(null);
      setSelectedRightIdx(null);
      setMatchMismatchFlash(null);

      if (nextMatched.length === step.pairs.length) {
        recordQuestionOutcome(step, !hadMatchMistake);
      }
    } else {
      setHadMatchMistake(true);
      setMatchMismatchFlash({ left: leftIdx, right: rightIdx });
      setTimeout(() => {
        setMatchMismatchFlash(null);
        setSelectedLeftIdx(null);
        setSelectedRightIdx(null);
      }, 520);
    }
  };

  const handleSelectLeft = (leftIdx: number, step: MatchStep) => {
    if (isSubmitted || matchedLeftIndices.includes(leftIdx) || matchMismatchFlash) return;
    if (selectedRightIdx !== null) {
      tryMatchPair(leftIdx, selectedRightIdx, step);
    } else {
      setSelectedLeftIdx((prev) => (prev === leftIdx ? null : leftIdx));
    }
  };

  const handleSelectRight = (rightIdx: number, step: MatchStep) => {
    if (isSubmitted || matchedLeftIndices.includes(rightIdx) || matchMismatchFlash) return;
    if (selectedLeftIdx !== null) {
      tryMatchPair(selectedLeftIdx, rightIdx, step);
    } else {
      setSelectedRightIdx((prev) => (prev === rightIdx ? null : rightIdx));
    }
  };

  const handleAdvance = () => {
    if (phase === 'main') {
      const nextIdx = mainIndex + 1;
      if (nextIdx < lesson.steps.length) {
        setMainIndex(nextIdx);
        resetStepInteraction();
      } else if (solidifyQueue.length > 0) {
        setSolidifyTotal(solidifyQueue.length);
        setSolidifyCompleted(0);
        setPhase('solidify-intro');
        resetStepInteraction();
      } else {
        setPhase('summary');
      }
      return;
    }

    if (phase === 'solidify') {
      const [currentQ, ...rest] = solidifyQueue;
      if (!currentQ) {
        setPhase('summary');
        return;
      }

      if (wasCurrentCorrect) {
        setSolidifyCompleted((c) => c + 1);
        setSolidifyQueue(rest);
        if (rest.length === 0) {
          setPhase('summary');
        } else {
          setSolidifyAttemptCount((c) => c + 1);
          resetStepInteraction();
        }
      } else {
        // Loop missed solidify item to the end until answered correctly
        setSolidifyQueue([...rest, currentQ]);
        setSolidifyAttemptCount((c) => c + 1);
        resetStepInteraction();
      }
    }
  };

  const handleRequestExit = () => {
    if (phase === 'summary' || (phase === 'main' && mainIndex === 0 && !isSubmitted)) {
      onExit();
    } else {
      setShowExitConfirm(true);
    }
  };

  const progressPercent = useMemo(() => {
    if (phase === 'summary') return 100;
    if (phase === 'main') {
      const stepProgress = isSubmitted ? mainIndex + 1 : mainIndex;
      return Math.min(100, Math.round((stepProgress / Math.max(1, lesson.steps.length)) * 100));
    }
    if (phase === 'solidify-intro') return 100;
    const total = Math.max(1, solidifyTotal);
    const done = isSubmitted && wasCurrentCorrect ? solidifyCompleted + 1 : solidifyCompleted;
    return Math.min(100, Math.round((done / total) * 100));
  }, [
    phase,
    mainIndex,
    lesson.steps.length,
    isSubmitted,
    solidifyTotal,
    solidifyCompleted,
    wasCurrentCorrect,
  ]);

  const encouragingHeading = useMemo(() => {
    const idx = (mainIndex + solidifyAttemptCount) % ENCOURAGING_CORRECT.length;
    return ENCOURAGING_CORRECT[idx];
  }, [mainIndex, solidifyAttemptCount]);

  const renderConceptStep = (step: ConceptStep) => (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0E7490]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E7490] dark:bg-teal-500/15 dark:text-teal-300">
          <BookOpen className="h-3.5 w-3.5" />
          Key Concept
        </span>
      </div>

      <h2 className="text-xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white">
        {step.title}
      </h2>

      {step.diagramId && (
        <div className="overflow-hidden rounded-2xl border border-[#E2DFD3] bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <HydroDiagram diagramId={step.diagramId} />
        </div>
      )}

      <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-700 dark:text-slate-200">
          {renderInlineMarkdown(step.body)}
        </p>
      </div>

      {step.equation && (
        <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/90 to-white p-4 shadow-sm dark:border-teal-800/60 dark:from-teal-950/50 dark:to-slate-900">
          <div className="text-center font-mono text-base font-extrabold tracking-tight text-[#0E7490] dark:text-teal-300">
            {step.equation.formula}
          </div>
          <p className="mt-2 text-center text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {renderInlineMarkdown(step.equation.intuition)}
          </p>
        </div>
      )}

      {step.codeSnippet && (
        <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-3.5 py-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-300">
              <Code2 className="h-3.5 w-3.5" />
              {step.codeSnippet.title}
            </span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
              Python · Pandas
            </span>
          </div>
          <pre className="overflow-x-auto px-3.5 py-3 font-mono text-xs leading-relaxed text-emerald-200">
            <code>{step.codeSnippet.code}</code>
          </pre>
          <p className="border-t border-slate-800 bg-slate-950/40 px-3.5 py-2 text-[11px] leading-relaxed text-slate-300">
            {renderInlineMarkdown(step.codeSnippet.caption, { darkSurface: true })}
          </p>
        </div>
      )}

      <div className="rounded-2xl border-l-4 border-[#2F6F4E] bg-[#2F6F4E]/10 p-4 dark:border-emerald-400 dark:bg-emerald-950/40">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2F6F4E] dark:text-emerald-300">
          <Lightbulb className="h-3.5 w-3.5" />
          Key Takeaway
        </div>
        <p className="text-sm font-semibold leading-snug text-slate-900 dark:text-emerald-50">
          {renderInlineMarkdown(step.takeaway)}
        </p>
      </div>

      {step.sourceUrl && (
        <div className="flex justify-end">
          <a
            href={step.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-[#0E7490] hover:underline dark:text-teal-400"
          >
            Further Reading (External Reference)
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );

  const renderMcqStep = (step: McqStep) => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sky-800 dark:bg-sky-950/70 dark:text-sky-300">
          Quick Check
        </span>
        <span className="rounded-full border border-[#E2DFD3] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          {step.conceptTag}
        </span>
      </div>

      <h2 className="text-lg font-extrabold leading-snug text-slate-900 dark:text-white">
        {renderInlineMarkdown(step.prompt)}
      </h2>

      {step.diagramId && (
        <div className="overflow-hidden rounded-2xl border border-[#E2DFD3] bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <HydroDiagram diagramId={step.diagramId} />
        </div>
      )}

      {step.codeSnippet && (
        <div className="overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 text-slate-100 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-3.5 py-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-teal-300">
              <Code2 className="h-3.5 w-3.5" />
              Read &amp; Predict
            </span>
            <span className="font-mono text-[10px] text-slate-400">Python · Pandas</span>
          </div>
          <pre className="overflow-x-auto px-3.5 py-3 font-mono text-xs leading-relaxed text-emerald-200">
            <code>{step.codeSnippet}</code>
          </pre>
        </div>
      )}

      <div className="space-y-2.5" role="radiogroup" aria-label="Answer choices">
        {step.options.map((option, idx) => {
          const isSelected = selectedMcqIndex === idx;
          const isRightAnswer = idx === step.correctIndex;
          const letter = String.fromCharCode(65 + idx);

          let cardClass =
            'border-[#E2DFD3] bg-white text-slate-800 hover:border-[#0E7490]/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-teal-500/60';
          let badgeClass =
            'bg-[#F7F5EE] text-slate-600 dark:bg-slate-800 dark:text-slate-300';

          if (!isSubmitted && isSelected) {
            cardClass =
              'border-[#0E7490] bg-[#0E7490]/10 text-slate-900 ring-2 ring-[#0E7490]/25 dark:border-teal-400 dark:bg-teal-500/15 dark:text-white dark:ring-teal-400/20';
            badgeClass = 'bg-[#0E7490] text-white dark:bg-teal-400 dark:text-slate-950';
          } else if (isSubmitted && isRightAnswer) {
            cardClass =
              'border-[#2F6F4E] bg-emerald-50 text-emerald-950 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-100';
            badgeClass = 'bg-[#2F6F4E] text-white dark:bg-emerald-400 dark:text-slate-950';
          } else if (isSubmitted && isSelected && !isRightAnswer) {
            cardClass =
              'border-amber-500 bg-amber-50 text-amber-950 dark:border-amber-400 dark:bg-amber-950/40 dark:text-amber-100';
            badgeClass = 'bg-amber-500 text-white';
          } else if (isSubmitted) {
            cardClass =
              'border-[#E2DFD3]/70 bg-white/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-500';
          }

          return (
            <button
              key={idx}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={isSubmitted}
              onClick={() => setSelectedMcqIndex(idx)}
              className={`flex min-h-[54px] w-full items-center gap-3 rounded-2xl border-2 p-3.5 text-left transition-all duration-150 ${cardClass}`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold ${badgeClass}`}
              >
                {isSubmitted && isRightAnswer ? (
                  <Check className="h-4 w-4" strokeWidth={2.8} />
                ) : (
                  letter
                )}
              </span>
              <span className="text-sm font-semibold leading-snug">
                {renderInlineMarkdown(option)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderTrueFalseStep = (step: TrueFalseStep) => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#2F6F4E] dark:bg-emerald-950/70 dark:text-emerald-300">
          True or False
        </span>
        <span className="rounded-full border border-[#E2DFD3] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          {step.conceptTag}
        </span>
      </div>

      {step.diagramId && (
        <div className="overflow-hidden rounded-2xl border border-[#E2DFD3] bg-white p-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <HydroDiagram diagramId={step.diagramId} />
        </div>
      )}

      <div className="rounded-2xl border border-[#E2DFD3] bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-base font-extrabold leading-snug text-slate-900 dark:text-white">
          &ldquo;{renderInlineMarkdown(step.statement)}&rdquo;
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[true, false].map((val) => {
          const isSelected = selectedTf === val;
          const isRightAnswer = step.correct === val;
          const label = val ? 'True' : 'False';

          let btnClass =
            'border-[#D6D2C4] border-b-[#C6C1B0] bg-white text-slate-800 hover:border-[#0E7490] dark:border-slate-700 dark:border-b-slate-800 dark:bg-slate-900 dark:text-slate-100';

          if (!isSubmitted && isSelected) {
            btnClass =
              'border-[#0E7490] border-b-[#095367] bg-[#0E7490] text-white dark:border-teal-400 dark:border-b-teal-600 dark:bg-teal-500 dark:text-slate-950';
          } else if (isSubmitted && isRightAnswer) {
            btnClass =
              'border-[#2F6F4E] border-b-[#1E4A33] bg-[#2F6F4E] text-white dark:border-emerald-400 dark:border-b-emerald-600 dark:bg-emerald-500 dark:text-slate-950';
          } else if (isSubmitted && isSelected && !isRightAnswer) {
            btnClass =
              'border-amber-500 border-b-amber-700 bg-amber-500 text-white';
          } else if (isSubmitted) {
            btnClass =
              'border-[#E2DFD3] border-b-[#E2DFD3] bg-white/50 text-slate-400 dark:border-slate-800 dark:border-b-slate-800 dark:bg-slate-900/40 dark:text-slate-500';
          }

          return (
            <button
              key={label}
              type="button"
              disabled={isSubmitted}
              onClick={() => setSelectedTf(val)}
              className={`flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-2xl border-2 border-b-4 px-4 py-3 text-base font-extrabold transition-all active:translate-y-0.5 active:border-b-2 ${btnClass}`}
            >
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  const renderMatchStep = (step: MatchStep) => (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E7490] dark:bg-teal-950/70 dark:text-teal-300">
          Tap to Match
        </span>
        <span className="rounded-full border border-[#E2DFD3] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          {matchedLeftIndices.length} / {step.pairs.length} paired
        </span>
      </div>

      <h2 className="text-lg font-extrabold leading-snug text-slate-900 dark:text-white">
        {renderInlineMarkdown(step.prompt)}
      </h2>

      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        Tap one item on the left and its match on the right.
      </p>

      {matchMismatchFlash && (
        <div
          role="status"
          className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
        >
          Not quite that pair — try another connection!
        </div>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <div className="space-y-2.5">
          {step.pairs.map((pair, leftIdx) => {
            const isMatched = matchedLeftIndices.includes(leftIdx);
            const isSelected = selectedLeftIdx === leftIdx;
            const isMismatched = matchMismatchFlash?.left === leftIdx;

            let pillClass =
              'border-[#E2DFD3] bg-white text-slate-800 hover:border-[#0E7490] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
            if (isMatched) {
              pillClass =
                'border-[#2F6F4E]/60 bg-emerald-50 text-[#2F6F4E] dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-300';
            } else if (isMismatched) {
              pillClass =
                'border-amber-500 bg-amber-50 text-amber-900 animate-pulse dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-200';
            } else if (isSelected) {
              pillClass =
                'border-[#0E7490] bg-[#0E7490]/10 text-[#0E7490] ring-2 ring-[#0E7490]/25 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-200';
            }

            return (
              <button
                key={`left-${leftIdx}`}
                type="button"
                disabled={isMatched || isSubmitted}
                onClick={() => handleSelectLeft(leftIdx, step)}
                className={`flex min-h-[64px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-bold leading-snug transition ${pillClass}`}
              >
                <span>{renderInlineMarkdown(pair.left)}</span>
                {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightOrder.map((origIdx) => {
            const pair = step.pairs[origIdx];
            const isMatched = matchedLeftIndices.includes(origIdx);
            const isSelected = selectedRightIdx === origIdx;
            const isMismatched = matchMismatchFlash?.right === origIdx;

            let pillClass =
              'border-[#E2DFD3] bg-white text-slate-700 hover:border-[#0E7490] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
            if (isMatched) {
              pillClass =
                'border-[#2F6F4E]/60 bg-emerald-50 text-[#2F6F4E] dark:border-emerald-500/60 dark:bg-emerald-950/40 dark:text-emerald-300';
            } else if (isMismatched) {
              pillClass =
                'border-amber-500 bg-amber-50 text-amber-900 animate-pulse dark:border-amber-400 dark:bg-amber-950/60 dark:text-amber-200';
            } else if (isSelected) {
              pillClass =
                'border-[#0E7490] bg-[#0E7490]/10 text-[#0E7490] ring-2 ring-[#0E7490]/25 dark:border-teal-400 dark:bg-teal-500/15 dark:text-teal-200';
            }

            return (
              <button
                key={`right-${origIdx}`}
                type="button"
                disabled={isMatched || isSubmitted}
                onClick={() => handleSelectRight(origIdx, step)}
                className={`flex min-h-[64px] w-full items-center justify-between gap-2 rounded-2xl border-2 px-3 py-2.5 text-left text-xs font-semibold leading-snug transition ${pillClass}`}
              >
                <span>{renderInlineMarkdown(pair.right)}</span>
                {isMatched && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Solidify Interlude Phase
  if (phase === 'solidify-intro') {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col bg-[#F7F5EE] text-slate-900 dark:bg-slate-950 dark:text-slate-100"
        style={{
          paddingTop: 'env(safe-area-inset-top, 0px)',
          paddingBottom: 'env(safe-area-inset-bottom, 0px)',
        }}
      >
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-100 text-amber-600 shadow-sm dark:bg-amber-950/60 dark:text-amber-300">
            <RotateCcw className="h-10 w-10" strokeWidth={2.2} />
          </div>
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
            Let&apos;s Solidify!
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Lock in {solidifyQueue.length}{' '}
            {solidifyQueue.length === 1 ? 'tricky idea' : 'tricky ideas'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Zero penalties here — answering these once more right now builds lasting intuition before we wrap up.
          </p>

          <button
            type="button"
            onClick={() => {
              setPhase('solidify');
              resetStepInteraction();
            }}
            className="mt-8 flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-amber-700 bg-amber-500 px-6 py-3.5 text-base font-extrabold text-white shadow-sm transition hover:bg-amber-600 active:translate-y-1 active:border-b-0"
          >
            Solidify Now
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    );
  }

  // Summary / Completion Screen
  if (phase === 'summary') {
    const isReview = mode === 'review';
    const passed = recordedOutcome?.passed ?? summaryStats.passed;
    const xpEarned = recordedOutcome?.xpEarned ?? (passed ? lesson.xpReward : 10);
    const isFinalModuleCheckpoint = Boolean(
      lesson.isCheckpoint &&
        owningModule &&
        modules.length > 0 &&
        owningModule.number >= Math.max(...modules.map((m) => m.number))
    );
    const unlockedBadgeMod =
      !isReview && passed && (recordedOutcome?.newlyUnlockedBadgeId || lesson.isCheckpoint)
        ? owningModule
        : undefined;

    return (
      <div
        className="fixed inset-0 z-50 overflow-y-auto bg-[#F7F5EE] text-slate-900 dark:bg-slate-950 dark:text-slate-100"
        style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
      >
        <div className="mx-auto flex min-h-full max-w-md flex-col justify-between px-5 py-8">
          <div className="space-y-5">
            <div className="flex flex-col items-center pt-4 text-center">
              {unlockedBadgeMod ? (
                <div className="mb-3 flex flex-col items-center">
                  <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-4 shadow-md dark:border-amber-700/50 dark:from-amber-950/50 dark:to-slate-900">
                    <BadgeIcon badgeId={unlockedBadgeMod.badgeId} unlocked size={80} />
                  </div>
                  <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:bg-amber-950/70 dark:text-amber-300">
                    <Award className="h-3.5 w-3.5" />
                    Badge Unlocked: {unlockedBadgeMod.badgeTitle}
                  </span>
                </div>
              ) : (
                <div
                  className={`mb-4 flex h-20 w-20 items-center justify-center rounded-3xl shadow-sm ${
                    isReview
                      ? 'bg-teal-100 text-[#0E7490] dark:bg-teal-950/70 dark:text-teal-300'
                      : passed
                        ? 'bg-emerald-100 text-[#2F6F4E] dark:bg-emerald-950/70 dark:text-emerald-300'
                        : 'bg-amber-100 text-amber-600 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  {isReview ? (
                    <Sparkles className="h-10 w-10" />
                  ) : passed ? (
                    <Trophy className="h-10 w-10" />
                  ) : (
                    <RefreshCw className="h-10 w-10" />
                  )}
                </div>
              )}

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {isReview
                  ? 'Solidify Session Complete!'
                  : passed
                    ? isFinalModuleCheckpoint
                      ? 'Course Mastered!'
                      : lesson.isCheckpoint
                        ? 'Module Checkpoint Mastered!'
                        : 'Lesson Mastered!'
                    : 'Solid Practice — Almost There!'}
              </h1>

              <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {isReview
                  ? 'Awesome review! Every Mistake Bank concept you answered correctly is now marked resolved.'
                  : passed
                    ? isFinalModuleCheckpoint
                      ? 'You synthesized all 6 modules of Surface Hydrology and brought every layer of your living watershed to life!'
                      : lesson.isCheckpoint
                        ? 'Your watershed just came more alive! The next module is now unlocked.'
                        : 'You hit 80%+ first-pass accuracy. The next lesson on your trail is unlocked!'
                    : 'You reinforced the tricky ideas and earned practice XP. Take a quick 2-min retry to hit 80%+ and unlock the next step!'}
              </p>

              {unlockedBadgeMod && (
                <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {unlockedBadgeMod.badgeDescription}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  First-Pass Score
                </p>
                <p
                  className={`mt-1 text-3xl font-black ${
                    summaryStats.scorePercent >= MASTERY_THRESHOLD
                      ? 'text-[#2F6F4E] dark:text-emerald-400'
                      : 'text-amber-600 dark:text-amber-400'
                  }`}
                >
                  {summaryStats.scorePercent}%
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {summaryStats.firstPassCorrect} of {summaryStats.totalQuestions} clean
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {passed || isReview ? 'XP Earned' : 'Practice XP'}
                </p>
                <p className="mt-1 text-3xl font-black text-[#0E7490] dark:text-teal-400">
                  +{xpEarned}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {missedSteps.length > 0
                    ? `${missedSteps.length} solidified`
                    : 'Flawless run!'}
                </p>
              </div>
            </div>

            {!isReview && (
              <div className="rounded-2xl border border-[#E2DFD3] bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="mb-2 flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-600 dark:text-slate-300">Mastery Target</span>
                  <span
                    className={
                      passed
                        ? 'text-[#2F6F4E] dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }
                  >
                    {passed ? '80%+ Achieved ✓' : 'Hit 80%+ to unlock next'}
                  </span>
                </div>
                <div className="relative h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      passed ? 'bg-[#2F6F4E] dark:bg-emerald-400' : 'bg-amber-500'
                    }`}
                    style={{ width: `${summaryStats.scorePercent}%` }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 top-0 w-0.5 bg-slate-900/50 dark:bg-white/60"
                    style={{ left: `${MASTERY_THRESHOLD}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div
            className="mt-8 space-y-2.5"
            style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom, 0px))' }}
          >
            {!isReview && !passed && (
              <button
                type="button"
                onClick={restartLesson}
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-6 py-3.5 text-base font-extrabold text-white shadow-sm transition hover:bg-[#0c657d] active:translate-y-1 active:border-b-0"
              >
                <RotateCcw className="h-5 w-5" />
                Quick 2-Min Retry
              </button>
            )}

            <button
              type="button"
              onClick={onExit}
              className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-6 py-3.5 text-base font-extrabold transition active:translate-y-1 active:border-b-0 ${
                !isReview && !passed
                  ? 'border-[#D5D1C3] bg-white text-slate-700 hover:bg-[#FAF9F5] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  : 'border-[#1E4A33] bg-[#2F6F4E] text-white hover:bg-[#275d41] dark:border-emerald-700 dark:bg-emerald-500 dark:text-slate-950'
              }`}
            >
              {isReview ? 'Back to Review' : 'Continue to Path'}
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const canCheck =
    currentStep?.type === 'mcq'
      ? selectedMcqIndex !== null
      : currentStep?.type === 'true-false'
        ? selectedTf !== null
        : false;

  const currentExplanation =
    currentStep && currentStep.type !== 'concept' ? currentStep.explanation : '';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F7F5EE] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Top Bar */}
      <header
        className="shrink-0 border-b border-[#E2DFD3] bg-[#F7F5EE]/95 px-4 pb-3 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95"
        style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
      >
        <div className="mx-auto flex max-w-md items-center gap-3">
          <button
            type="button"
            onClick={handleRequestExit}
            aria-label="Exit lesson"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E2DFD3] bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
              <span className="truncate text-slate-600 dark:text-slate-300">
                {phase === 'solidify'
                  ? 'Let’s Solidify!'
                  : moduleTitle || owningModule?.shortTitle || lesson.title}
              </span>
              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                  phase === 'solidify'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'bg-white text-slate-600 ring-1 ring-[#E2DFD3] dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
                }`}
              >
                {phase === 'solidify'
                  ? `Solidify ${Math.min(solidifyCompleted + 1, solidifyTotal)} / ${solidifyTotal}`
                  : `${mainIndex + 1} / ${lesson.steps.length}`}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E6E3D7] dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  phase === 'solidify'
                    ? 'bg-amber-500'
                    : 'bg-[#0E7490] dark:bg-teal-400'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Scrollable Step Content */}
      <main
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-4 pb-6 pt-5"
      >
        <div className="mx-auto max-w-md">
          {currentStep?.type === 'concept' && renderConceptStep(currentStep)}
          {currentStep?.type === 'mcq' && renderMcqStep(currentStep)}
          {currentStep?.type === 'true-false' && renderTrueFalseStep(currentStep)}
          {currentStep?.type === 'match' && renderMatchStep(currentStep)}
        </div>
      </main>

      {/* Sticky Bottom Action & Feedback Footer */}
      <footer
        className={`shrink-0 border-t transition-colors ${
          isSubmitted
            ? wasCurrentCorrect
              ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-800/70 dark:bg-emerald-950/90'
              : 'border-amber-200 bg-amber-50 dark:border-amber-800/70 dark:bg-amber-950/90'
            : 'border-[#E2DFD3] bg-white/95 dark:border-slate-800 dark:bg-slate-900/95'
        }`}
        style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom, 0px))' }}
      >
        <div className="mx-auto max-w-md space-y-3 px-4 pt-3.5">
          {isSubmitted && currentStep && currentStep.type !== 'concept' && (
            <div className="space-y-1.5" role="status" aria-live="polite">
              <div className="flex items-center gap-2">
                {wasCurrentCorrect ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2F6F4E] dark:text-emerald-400" />
                ) : (
                  <Lightbulb className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                )}
                <p
                  className={`text-sm font-extrabold ${
                    wasCurrentCorrect
                      ? 'text-[#2F6F4E] dark:text-emerald-300'
                      : 'text-amber-800 dark:text-amber-200'
                  }`}
                >
                  {wasCurrentCorrect
                    ? encouragingHeading
                    : currentStep.type === 'match'
                      ? 'Matched! Let’s reinforce this pair shortly.'
                      : 'Good catch — let’s lock this in!'}
                </p>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {renderInlineMarkdown(currentExplanation)}
              </p>
              {!wasCurrentCorrect && (
                <p className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                  {phase === 'main'
                    ? 'Added to your Let’s Solidify queue at the end of this lesson.'
                    : 'We’ll bring this one back once more so it sticks.'}
                </p>
              )}
            </div>
          )}

          {currentStep?.type === 'concept' ? (
            <button
              type="button"
              onClick={handleAdvance}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-6 py-3 text-base font-extrabold text-white shadow-sm transition hover:bg-[#0c657d] active:translate-y-1 active:border-b-0 dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950"
            >
              Got it
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : isSubmitted ? (
            <button
              type="button"
              onClick={handleAdvance}
              className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-6 py-3 text-base font-extrabold text-white shadow-sm transition active:translate-y-1 active:border-b-0 ${
                wasCurrentCorrect
                  ? 'border-[#1E4A33] bg-[#2F6F4E] hover:bg-[#275d41] dark:border-emerald-700 dark:bg-emerald-500 dark:text-slate-950'
                  : 'border-amber-700 bg-amber-500 hover:bg-amber-600'
              }`}
            >
              Continue
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : currentStep?.type === 'match' ? (
            <div className="flex min-h-[48px] items-center justify-center rounded-2xl border border-dashed border-[#D5D1C3] bg-[#F7F5EE] px-4 py-2.5 text-xs font-bold text-slate-500 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-400">
              Match all {currentStep.pairs.length} pairs above to continue
            </div>
          ) : (
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheckAnswer}
              className={`flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl border-b-4 px-6 py-3 text-base font-extrabold transition ${
                canCheck
                  ? 'border-[#095367] bg-[#0E7490] text-white shadow-sm hover:bg-[#0c657d] active:translate-y-1 active:border-b-0 dark:border-teal-700 dark:bg-teal-500 dark:text-slate-950'
                  : 'cursor-not-allowed border-slate-300 bg-slate-200 text-slate-400 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-500'
              }`}
            >
              Check Answer
            </button>
          )}
        </div>
      </footer>

      {/* Exit Confirmation Modal */}
      {showExitConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="exit-lesson-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 p-4 backdrop-blur-sm sm:items-center"
        >
          <div className="w-full max-w-sm rounded-3xl border border-[#E2DFD3] bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-900">
            <h3
              id="exit-lesson-title"
              className="text-lg font-extrabold text-slate-900 dark:text-white"
            >
              Pause your expedition?
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              If you leave now, your progress in this 2-minute session won&apos;t be recorded.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setShowExitConfirm(false)}
                className="min-h-[48px] w-full rounded-2xl border-b-4 border-[#095367] bg-[#0E7490] px-4 py-2.5 text-sm font-extrabold text-white transition active:translate-y-0.5 active:border-b-0"
              >
                Keep Learning
              </button>
              <button
                type="button"
                onClick={onExit}
                className="min-h-[44px] w-full rounded-2xl border border-[#E2DFD3] bg-[#F7F5EE] px-4 py-2.5 text-sm font-bold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LessonRunner;
