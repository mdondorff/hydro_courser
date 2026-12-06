import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { CourseModule, Lesson, WatershedLayer } from '../types/course';

export const STORAGE_KEY = 'hydrology_pwa_v1';
export const MASTERY_THRESHOLD = 80;

export interface HydrologistRank {
  level: number;
  title: string;
  minXp: number;
  nextMinXp: number | null;
  tagline: string;
}

export const HYDROLOGIST_RANKS: HydrologistRank[] = [
  {
    level: 1,
    title: 'Raindrop',
    minXp: 0,
    nextMinXp: 100,
    tagline: 'First splash into catchment thinking',
  },
  {
    level: 2,
    title: 'Stream Scout',
    minXp: 100,
    nextMinXp: 250,
    tagline: 'Tracing fluxes across the landscape',
  },
  {
    level: 3,
    title: 'Catchment Analyst',
    minXp: 250,
    nextMinXp: 450,
    tagline: 'Reading storms, soils, and hydrographs',
  },
  {
    level: 4,
    title: 'Watershed Steward',
    minXp: 450,
    nextMinXp: 700,
    tagline: 'Connecting energy, water, and land use',
  },
  {
    level: 5,
    title: 'Basin Modeler',
    minXp: 700,
    nextMinXp: 1000,
    tagline: 'Synthesizing hydrographs and data series',
  },
  {
    level: 6,
    title: 'Master Hydrologist',
    minXp: 1000,
    nextMinXp: null,
    tagline: 'Full basin intuition from raindrop to Budyko',
  },
];

export interface ExtraBadgeDefinition {
  badgeId: string;
  title: string;
  description: string;
}

export const EXTRA_BADGES: ExtraBadgeDefinition[] = [
  {
    badgeId: 'badge-streak-3',
    title: 'Steady Flow',
    description: 'Reach a 3-day hydrology learning streak',
  },
  {
    badgeId: 'badge-reviewer',
    title: 'Concept Solidifier',
    description: 'Complete a 2-minute Solidify Review session',
  },
  {
    badgeId: 'badge-perfectionist',
    title: 'Precision Gauge',
    description: 'Score 100% first-pass accuracy on any lesson',
  },
];

export interface LessonProgress {
  lessonId: string;
  bestScore: number; // 0-100
  lastScore: number; // 0-100
  mastered: boolean; // bestScore >= 80
  attempts: number;
  lastCompletedAt: string;
}

export interface MistakeItem {
  stepId: string;
  lessonId: string;
  moduleId: string;
  conceptTag: string;
  missCount: number;
  lastMissedAt: string;
}

export interface ProgressState {
  version: number;
  xp: number;
  streakDays: number;
  longestStreak: number;
  lastActiveDate: string | null; // YYYY-MM-DD local date
  darkMode: boolean;
  lessonProgress: Record<string, LessonProgress>;
  mistakes: Record<string, MistakeItem>;
  reviewSessionsCompleted: number;
  totalQuestionsAnswered: number;
  totalQuestionsCorrect: number;
}

export type LessonStatus = 'mastered' | 'unlocked' | 'locked';

export interface CompleteLessonParams {
  lessonId: string;
  firstPassScore: number; // 0-100
  totalQuestions: number;
  firstPassCorrect: number;
  xpReward: number;
  missedSteps: Array<{
    stepId: string;
    conceptTag: string;
    moduleId: string;
  }>;
}

export interface CompleteLessonResult {
  masteredNow: boolean;
  newlyMastered: boolean;
  xpEarned: number;
  newlyUnlockedBadgeId: string | null;
}

export interface CompleteReviewParams {
  resolvedStepIds: string[];
  totalQuestions: number;
  correctCount: number;
}

export interface ProgressStoreValue {
  state: ProgressState;
  modules: CourseModule[];
  currentRank: HydrologistRank;
  nextRank: HydrologistRank | null;
  rankProgressPercent: number;
  masteredLessonCount: number;
  totalLessonCount: number;
  masteredModuleCount: number;
  totalModuleCount: number;
  unlockedWatershedLayers: WatershedLayer[];
  unlockedBadgeIds: string[];
  activeMistakes: MistakeItem[];
  mistakeCount: number;
  nextRecommendedLessonId: string | null;
  isLessonUnlocked: (lessonId: string) => boolean;
  isLessonMastered: (lessonId: string) => boolean;
  getLessonProgress: (lessonId: string) => LessonProgress | undefined;
  getLessonStatus: (lessonId: string) => LessonStatus;
  isModuleUnlocked: (moduleId: string) => boolean;
  isModuleMastered: (moduleId: string) => boolean;
  getModuleProgress: (moduleId: string) => {
    mastered: number;
    total: number;
    isUnlocked: boolean;
    isMastered: boolean;
  };
  completeLesson: (params: CompleteLessonParams) => CompleteLessonResult;
  recordMistake: (item: {
    stepId: string;
    lessonId: string;
    moduleId: string;
    conceptTag: string;
  }) => void;
  resolveMistake: (stepId: string) => void;
  completeReviewSession: (params: CompleteReviewParams) => { xpEarned: number };
  toggleDarkMode: () => void;
  setDarkMode: (enabled: boolean) => void;
  exportProgressJson: () => string;
  importProgressJson: (jsonText: string) => { ok: boolean; error?: string };
  resetProgress: () => void;
}

function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayDateString(date: Date = new Date()): string {
  const yesterday = new Date(date);
  yesterday.setDate(yesterday.getDate() - 1);
  return getLocalDateString(yesterday);
}

export function createInitialProgressState(): ProgressState {
  return {
    version: 1,
    xp: 0,
    streakDays: 0,
    longestStreak: 0,
    lastActiveDate: null,
    darkMode: false,
    lessonProgress: {},
    mistakes: {},
    reviewSessionsCompleted: 0,
    totalQuestionsAnswered: 0,
    totalQuestionsCorrect: 0,
  };
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validateAndSanitizeProgress(
  raw: unknown
): { ok: true; state: ProgressState } | { ok: false; error: string } {
  if (!isPlainObject(raw)) {
    return { ok: false, error: 'Backup file must be a JSON object.' };
  }

  const base = createInitialProgressState();

  const xp =
    typeof raw.xp === 'number' && Number.isFinite(raw.xp) && raw.xp >= 0
      ? Math.round(raw.xp)
      : null;
  if (xp === null) {
    return { ok: false, error: 'Invalid or missing numeric "xp" field.' };
  }

  const streakDays =
    typeof raw.streakDays === 'number' &&
    Number.isFinite(raw.streakDays) &&
    raw.streakDays >= 0
      ? Math.round(raw.streakDays)
      : 0;

  const longestStreak =
    typeof raw.longestStreak === 'number' &&
    Number.isFinite(raw.longestStreak) &&
    raw.longestStreak >= 0
      ? Math.max(Math.round(raw.longestStreak), streakDays)
      : streakDays;

  const lastActiveDate =
    typeof raw.lastActiveDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(raw.lastActiveDate)
      ? raw.lastActiveDate
      : null;

  const darkMode = typeof raw.darkMode === 'boolean' ? raw.darkMode : false;

  const lessonProgress: Record<string, LessonProgress> = {};
  if (raw.lessonProgress !== undefined) {
    if (!isPlainObject(raw.lessonProgress)) {
      return { ok: false, error: 'Invalid "lessonProgress" field.' };
    }
    for (const [key, entry] of Object.entries(raw.lessonProgress)) {
      if (!isPlainObject(entry)) continue;
      const bestScore =
        typeof entry.bestScore === 'number' && Number.isFinite(entry.bestScore)
          ? Math.max(0, Math.min(100, Math.round(entry.bestScore)))
          : 0;
      const lastScore =
        typeof entry.lastScore === 'number' && Number.isFinite(entry.lastScore)
          ? Math.max(0, Math.min(100, Math.round(entry.lastScore)))
          : bestScore;
      const mastered =
        typeof entry.mastered === 'boolean'
          ? entry.mastered || bestScore >= MASTERY_THRESHOLD
          : bestScore >= MASTERY_THRESHOLD;
      const attempts =
        typeof entry.attempts === 'number' &&
        Number.isFinite(entry.attempts) &&
        entry.attempts >= 1
          ? Math.round(entry.attempts)
          : 1;
      const lastCompletedAt =
        typeof entry.lastCompletedAt === 'string'
          ? entry.lastCompletedAt
          : new Date().toISOString();

      lessonProgress[key] = {
        lessonId: typeof entry.lessonId === 'string' ? entry.lessonId : key,
        bestScore,
        lastScore,
        mastered,
        attempts,
        lastCompletedAt,
      };
    }
  }

  const mistakes: Record<string, MistakeItem> = {};
  if (raw.mistakes !== undefined) {
    if (!isPlainObject(raw.mistakes)) {
      return { ok: false, error: 'Invalid "mistakes" field.' };
    }
    for (const [key, entry] of Object.entries(raw.mistakes)) {
      if (!isPlainObject(entry)) continue;
      if (
        typeof entry.lessonId !== 'string' ||
        typeof entry.moduleId !== 'string' ||
        typeof entry.conceptTag !== 'string'
      ) {
        continue;
      }
      mistakes[key] = {
        stepId: typeof entry.stepId === 'string' ? entry.stepId : key,
        lessonId: entry.lessonId,
        moduleId: entry.moduleId,
        conceptTag: entry.conceptTag,
        missCount:
          typeof entry.missCount === 'number' && entry.missCount >= 1
            ? Math.round(entry.missCount)
            : 1,
        lastMissedAt:
          typeof entry.lastMissedAt === 'string'
            ? entry.lastMissedAt
            : new Date().toISOString(),
      };
    }
  }

  return {
    ok: true,
    state: {
      ...base,
      version: 1,
      xp,
      streakDays,
      longestStreak,
      lastActiveDate,
      darkMode,
      lessonProgress,
      mistakes,
      reviewSessionsCompleted:
        typeof raw.reviewSessionsCompleted === 'number' &&
        raw.reviewSessionsCompleted >= 0
          ? Math.round(raw.reviewSessionsCompleted)
          : 0,
      totalQuestionsAnswered:
        typeof raw.totalQuestionsAnswered === 'number' &&
        raw.totalQuestionsAnswered >= 0
          ? Math.round(raw.totalQuestionsAnswered)
          : 0,
      totalQuestionsCorrect:
        typeof raw.totalQuestionsCorrect === 'number' &&
        raw.totalQuestionsCorrect >= 0
          ? Math.round(raw.totalQuestionsCorrect)
          : 0,
    },
  };
}

function loadStateFromStorage(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgressState();
    const parsed = JSON.parse(raw);
    const validated = validateAndSanitizeProgress(parsed);
    return validated.ok ? validated.state : createInitialProgressState();
  } catch {
    return createInitialProgressState();
  }
}

function computeNextStreak(prev: ProgressState): {
  streakDays: number;
  longestStreak: number;
  lastActiveDate: string;
} {
  const today = getLocalDateString();
  const yesterday = getYesterdayDateString();

  let streakDays = prev.streakDays;
  if (prev.lastActiveDate === today) {
    streakDays = Math.max(1, prev.streakDays);
  } else if (prev.lastActiveDate === yesterday) {
    streakDays = prev.streakDays + 1;
  } else {
    streakDays = 1;
  }

  return {
    streakDays,
    longestStreak: Math.max(prev.longestStreak, streakDays),
    lastActiveDate: today,
  };
}

function getRankForXp(xp: number): {
  currentRank: HydrologistRank;
  nextRank: HydrologistRank | null;
  rankProgressPercent: number;
} {
  let idx = 0;
  for (let i = 0; i < HYDROLOGIST_RANKS.length; i += 1) {
    if (xp >= HYDROLOGIST_RANKS[i].minXp) {
      idx = i;
    }
  }
  const currentRank = HYDROLOGIST_RANKS[idx];
  const nextRank =
    idx + 1 < HYDROLOGIST_RANKS.length ? HYDROLOGIST_RANKS[idx + 1] : null;

  if (!nextRank) {
    return { currentRank, nextRank: null, rankProgressPercent: 100 };
  }

  const span = nextRank.minXp - currentRank.minXp;
  const gained = xp - currentRank.minXp;
  const rankProgressPercent = Math.max(
    0,
    Math.min(100, Math.round((gained / span) * 100))
  );

  return { currentRank, nextRank, rankProgressPercent };
}

const ProgressContext = createContext<ProgressStoreValue | null>(null);

export const ProgressProvider: React.FC<{
  modules: CourseModule[];
  children: React.ReactNode;
}> = ({ modules, children }) => {
  const [state, setState] = useState<ProgressState>(loadStateFromStorage);

  // Persist to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode failures gracefully
    }
  }, [state]);

  // Sync Tailwind dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  // Flat ordered lesson list across all modules (strict stepwise progression)
  const orderedLessons = useMemo<Lesson[]>(() => {
    return [...modules]
      .sort((a, b) => a.number - b.number)
      .flatMap((mod) => [...mod.lessons].sort((a, b) => a.order - b.order));
  }, [modules]);

  const lessonOrderIndex = useMemo(() => {
    const map = new Map<string, number>();
    orderedLessons.forEach((lesson, idx) => map.set(lesson.id, idx));
    return map;
  }, [orderedLessons]);

  const isLessonMastered = useCallback(
    (lessonId: string): boolean => {
      return Boolean(state.lessonProgress[lessonId]?.mastered);
    },
    [state.lessonProgress]
  );

  const isLessonUnlocked = useCallback(
    (lessonId: string): boolean => {
      const idx = lessonOrderIndex.get(lessonId);
      if (idx === undefined) return false;
      if (idx === 0) return true;
      const previousLesson = orderedLessons[idx - 1];
      return Boolean(state.lessonProgress[previousLesson.id]?.mastered);
    },
    [lessonOrderIndex, orderedLessons, state.lessonProgress]
  );

  const getLessonProgress = useCallback(
    (lessonId: string): LessonProgress | undefined => {
      return state.lessonProgress[lessonId];
    },
    [state.lessonProgress]
  );

  const getLessonStatus = useCallback(
    (lessonId: string): LessonStatus => {
      if (isLessonMastered(lessonId)) return 'mastered';
      if (isLessonUnlocked(lessonId)) return 'unlocked';
      return 'locked';
    },
    [isLessonMastered, isLessonUnlocked]
  );

  const isModuleMastered = useCallback(
    (moduleId: string): boolean => {
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod || mod.lessons.length === 0) return false;
      return mod.lessons.every((lesson) =>
        Boolean(state.lessonProgress[lesson.id]?.mastered)
      );
    },
    [modules, state.lessonProgress]
  );

  const isModuleUnlocked = useCallback(
    (moduleId: string): boolean => {
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod || mod.lessons.length === 0) return false;
      const firstLesson = [...mod.lessons].sort((a, b) => a.order - b.order)[0];
      return isLessonUnlocked(firstLesson.id);
    },
    [modules, isLessonUnlocked]
  );

  const getModuleProgress = useCallback(
    (moduleId: string) => {
      const mod = modules.find((m) => m.id === moduleId);
      if (!mod) {
        return { mastered: 0, total: 0, isUnlocked: false, isMastered: false };
      }
      const total = mod.lessons.length;
      const mastered = mod.lessons.filter((l) =>
        Boolean(state.lessonProgress[l.id]?.mastered)
      ).length;
      return {
        mastered,
        total,
        isUnlocked: isModuleUnlocked(moduleId),
        isMastered: total > 0 && mastered === total,
      };
    },
    [modules, state.lessonProgress, isModuleUnlocked]
  );

  const completeLesson = useCallback(
    (params: CompleteLessonParams): CompleteLessonResult => {
      const clampedScore = Math.max(
        0,
        Math.min(100, Math.round(params.firstPassScore))
      );
      const masteredNow = clampedScore >= MASTERY_THRESHOLD;
      const prevEntry = state.lessonProgress[params.lessonId];
      const alreadyMastered = Boolean(prevEntry?.mastered);
      const newlyMastered = masteredNow && !alreadyMastered;

      let xpEarned = 10; // Encouraging practice XP even below 80%
      if (masteredNow) {
        if (newlyMastered) {
          xpEarned = params.xpReward + (clampedScore === 100 ? 10 : 0);
        } else {
          xpEarned = Math.max(10, Math.round(params.xpReward * 0.4));
        }
      }

      // Check if this newly completes a module badge
      let newlyUnlockedBadgeId: string | null = null;
      if (newlyMastered) {
        const owningModule = modules.find((m) =>
          m.lessons.some((l) => l.id === params.lessonId)
        );
        if (owningModule) {
          const allOtherMastered = owningModule.lessons.every(
            (l) =>
              l.id === params.lessonId ||
              Boolean(state.lessonProgress[l.id]?.mastered)
          );
          if (allOtherMastered) {
            newlyUnlockedBadgeId = owningModule.badgeId;
          }
        }
      }

      const nowIso = new Date().toISOString();

      setState((prev) => {
        const existing = prev.lessonProgress[params.lessonId];
        const nextBest = Math.max(existing?.bestScore ?? 0, clampedScore);
        const nextLessonProgress: Record<string, LessonProgress> = {
          ...prev.lessonProgress,
          [params.lessonId]: {
            lessonId: params.lessonId,
            bestScore: nextBest,
            lastScore: clampedScore,
            mastered: Boolean(existing?.mastered) || nextBest >= MASTERY_THRESHOLD,
            attempts: (existing?.attempts ?? 0) + 1,
            lastCompletedAt: nowIso,
          },
        };

        const nextMistakes = { ...prev.mistakes };
        for (const missed of params.missedSteps) {
          const current = nextMistakes[missed.stepId];
          nextMistakes[missed.stepId] = {
            stepId: missed.stepId,
            lessonId: params.lessonId,
            moduleId: missed.moduleId,
            conceptTag: missed.conceptTag,
            missCount: (current?.missCount ?? 0) + 1,
            lastMissedAt: nowIso,
          };
        }

        const streakUpdate = computeNextStreak(prev);

        return {
          ...prev,
          ...streakUpdate,
          xp: prev.xp + xpEarned,
          lessonProgress: nextLessonProgress,
          mistakes: nextMistakes,
          totalQuestionsAnswered:
            prev.totalQuestionsAnswered + Math.max(0, params.totalQuestions),
          totalQuestionsCorrect:
            prev.totalQuestionsCorrect + Math.max(0, params.firstPassCorrect),
        };
      });

      return {
        masteredNow,
        newlyMastered,
        xpEarned,
        newlyUnlockedBadgeId,
      };
    },
    [modules, state.lessonProgress]
  );

  const recordMistake = useCallback(
    (item: {
      stepId: string;
      lessonId: string;
      moduleId: string;
      conceptTag: string;
    }) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const existing = prev.mistakes[item.stepId];
        return {
          ...prev,
          mistakes: {
            ...prev.mistakes,
            [item.stepId]: {
              stepId: item.stepId,
              lessonId: item.lessonId,
              moduleId: item.moduleId,
              conceptTag: item.conceptTag,
              missCount: (existing?.missCount ?? 0) + 1,
              lastMissedAt: nowIso,
            },
          },
        };
      });
    },
    []
  );

  const resolveMistake = useCallback((stepId: string) => {
    setState((prev) => {
      if (!prev.mistakes[stepId]) return prev;
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[stepId];
      return {
        ...prev,
        mistakes: nextMistakes,
      };
    });
  }, []);

  const completeReviewSession = useCallback(
    (params: CompleteReviewParams): { xpEarned: number } => {
      const xpEarned = Math.max(
        15,
        params.correctCount * 5 + params.resolvedStepIds.length * 5
      );

      setState((prev) => {
        const nextMistakes = { ...prev.mistakes };
        for (const stepId of params.resolvedStepIds) {
          delete nextMistakes[stepId];
        }
        const streakUpdate = computeNextStreak(prev);
        return {
          ...prev,
          ...streakUpdate,
          xp: prev.xp + xpEarned,
          mistakes: nextMistakes,
          reviewSessionsCompleted: prev.reviewSessionsCompleted + 1,
          totalQuestionsAnswered:
            prev.totalQuestionsAnswered + Math.max(0, params.totalQuestions),
          totalQuestionsCorrect:
            prev.totalQuestionsCorrect + Math.max(0, params.correctCount),
        };
      });

      return { xpEarned };
    },
    []
  );

  const toggleDarkMode = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const setDarkMode = useCallback((enabled: boolean) => {
    setState((prev) => ({ ...prev, darkMode: enabled }));
  }, []);

  const exportProgressJson = useCallback((): string => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        app: 'HydroQuest Surface Hydrology PWA',
        ...state,
      },
      null,
      2
    );
  }, [state]);

  const importProgressJson = useCallback(
    (jsonText: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(jsonText);
        const validated = validateAndSanitizeProgress(parsed);
        if (!validated.ok) {
          return { ok: false, error: validated.error };
        }
        setState(validated.state);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: 'Could not parse JSON file. Please choose a valid HydroQuest backup.',
        };
      }
    },
    []
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...createInitialProgressState(),
      darkMode: prev.darkMode,
    }));
  }, []);

  const { currentRank, nextRank, rankProgressPercent } = useMemo(
    () => getRankForXp(state.xp),
    [state.xp]
  );

  const masteredLessonCount = useMemo(
    () =>
      orderedLessons.filter((l) => Boolean(state.lessonProgress[l.id]?.mastered))
        .length,
    [orderedLessons, state.lessonProgress]
  );

  const unlockedWatershedLayers = useMemo<WatershedLayer[]>(() => {
    return modules
      .filter((m) => isModuleMastered(m.id))
      .map((m) => m.watershedLayer);
  }, [modules, isModuleMastered]);

  const unlockedBadgeIds = useMemo<string[]>(() => {
    const badges: string[] = [];
    for (const mod of modules) {
      if (isModuleMastered(mod.id)) {
        badges.push(mod.badgeId);
      }
    }
    if (state.longestStreak >= 3) {
      badges.push('badge-streak-3');
    }
    if (state.reviewSessionsCompleted >= 1) {
      badges.push('badge-reviewer');
    }
    const hasPerfect = Object.values(state.lessonProgress).some(
      (entry) => entry.bestScore === 100
    );
    if (hasPerfect) {
      badges.push('badge-perfectionist');
    }
    return badges;
  }, [
    modules,
    isModuleMastered,
    state.longestStreak,
    state.reviewSessionsCompleted,
    state.lessonProgress,
  ]);

  const activeMistakes = useMemo<MistakeItem[]>(() => {
    return Object.values(state.mistakes).sort((a, b) =>
      b.lastMissedAt.localeCompare(a.lastMissedAt)
    );
  }, [state.mistakes]);

  const nextRecommendedLessonId = useMemo<string | null>(() => {
    const firstUnmastered = orderedLessons.find(
      (l) => !state.lessonProgress[l.id]?.mastered
    );
    if (firstUnmastered) return firstUnmastered.id;
    return orderedLessons.length > 0
      ? orderedLessons[orderedLessons.length - 1].id
      : null;
  }, [orderedLessons, state.lessonProgress]);

  const value = useMemo<ProgressStoreValue>(
    () => ({
      state,
      modules,
      currentRank,
      nextRank,
      rankProgressPercent,
      masteredLessonCount,
      totalLessonCount: orderedLessons.length,
      masteredModuleCount: unlockedWatershedLayers.length,
      totalModuleCount: modules.length,
      unlockedWatershedLayers,
      unlockedBadgeIds,
      activeMistakes,
      mistakeCount: activeMistakes.length,
      nextRecommendedLessonId,
      isLessonUnlocked,
      isLessonMastered,
      getLessonProgress,
      getLessonStatus,
      isModuleUnlocked,
      isModuleMastered,
      getModuleProgress,
      completeLesson,
      recordMistake,
      resolveMistake,
      completeReviewSession,
      toggleDarkMode,
      setDarkMode,
      exportProgressJson,
      importProgressJson,
      resetProgress,
    }),
    [
      state,
      modules,
      currentRank,
      nextRank,
      rankProgressPercent,
      masteredLessonCount,
      orderedLessons.length,
      unlockedWatershedLayers,
      unlockedBadgeIds,
      activeMistakes,
      nextRecommendedLessonId,
      isLessonUnlocked,
      isLessonMastered,
      getLessonProgress,
      getLessonStatus,
      isModuleUnlocked,
      isModuleMastered,
      getModuleProgress,
      completeLesson,
      recordMistake,
      resolveMistake,
      completeReviewSession,
      toggleDarkMode,
      setDarkMode,
      exportProgressJson,
      importProgressJson,
      resetProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgressStore(): ProgressStoreValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgressStore must be used within a ProgressProvider');
  }
  return ctx;
}
