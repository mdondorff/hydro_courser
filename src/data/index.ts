import type {
  CourseModule,
  GlossaryEntry,
  Lesson,
  LessonStep,
} from '../types/course';
import { modules1to3 } from './modules1to3';
import { modules4to6 } from './modules4to6';
import { glossary1to3 } from './glossary1to3';
import { glossary4to6 } from './glossary4to6';

export const COURSE_MODULES: CourseModule[] = [
  ...modules1to3,
  ...modules4to6,
].sort((a, b) => a.number - b.number);

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  ...glossary1to3,
  ...glossary4to6,
];

const ALL_LESSONS: Lesson[] = COURSE_MODULES.flatMap((mod) =>
  [...mod.lessons].sort((a, b) => a.order - b.order)
);

const MODULE_BY_ID = new Map<string, CourseModule>(
  COURSE_MODULES.map((mod) => [mod.id, mod])
);

const LESSON_BY_ID = new Map<string, Lesson>(
  ALL_LESSONS.map((lesson) => [lesson.id, lesson])
);

const STEP_BY_ID = new Map<
  string,
  { step: LessonStep; lesson: Lesson; module: CourseModule }
>();

for (const mod of COURSE_MODULES) {
  for (const lesson of mod.lessons) {
    for (const step of lesson.steps) {
      STEP_BY_ID.set(step.id, { step, lesson, module: mod });
    }
  }
}

export function getAllLessons(): Lesson[] {
  return ALL_LESSONS;
}

export function getModuleById(moduleId: string): CourseModule | undefined {
  return MODULE_BY_ID.get(moduleId);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSON_BY_ID.get(lessonId);
}

export function getStepById(
  stepId: string
): { step: LessonStep; lesson: Lesson; module: CourseModule } | undefined {
  return STEP_BY_ID.get(stepId);
}
