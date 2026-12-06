export type DiagramId =
  | 'water-budget-box'
  | 'storage-vs-flux'
  | 'watershed-delineation'
  | 'precip-seasonality'
  | 'precip-interannual'
  | 'return-period-curve'
  | 'et-components'
  | 'et-energy-water'
  | 'et-pet-vs-aet'
  | 'infiltration-curve'
  | 'soil-textures'
  | 'runoff-mechanisms'
  | 'storm-hydrograph'
  | 'unit-hydrograph'
  | 'urban-vs-forest-hydrograph'
  | 'budyko-curve'
  | 'budyko-shifts'
  | 'spatial-elevation-rain'
  | 'pandas-timeseries'
  | 'pandas-exceedance';

export interface ConceptStep {
  id: string;
  type: 'concept';
  title: string;
  body: string;
  takeaway: string;
  diagramId?: DiagramId;
  equation?: { formula: string; intuition: string };
  codeSnippet?: { title: string; code: string; caption: string };
  sourceUrl?: string;
}

export interface McqStep {
  id: string;
  type: 'mcq';
  prompt: string;
  diagramId?: DiagramId;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptTag: string;
}

export interface TrueFalseStep {
  id: string;
  type: 'true-false';
  statement: string;
  diagramId?: DiagramId;
  correct: boolean;
  explanation: string;
  conceptTag: string;
}

export interface MatchStep {
  id: string;
  type: 'match';
  prompt: string;
  pairs: Array<{ left: string; right: string }>;
  explanation: string;
  conceptTag: string;
}

export type LessonStep = ConceptStep | McqStep | TrueFalseStep | MatchStep;
export type QuestionStep = McqStep | TrueFalseStep | MatchStep;

export interface Lesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  xpReward: number;
  isCheckpoint?: boolean;
  includesPython?: boolean;
  sourceUrl: string;
  steps: LessonStep[];
}

export type WatershedLayer =
  | 'cycle'
  | 'precipitation'
  | 'evapotranspiration'
  | 'infiltration'
  | 'streamflow'
  | 'budyko';

export interface CourseModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  watershedLayer: WatershedLayer;
  accentColor: string;
  badgeId: string;
  badgeTitle: string;
  badgeDescription: string;
  sourceUrl: string;
  lessons: Lesson[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  moduleId: string;
  category: 'Core Concept' | 'Graph & Model' | 'Python & Data' | 'Balance Idea';
  summary: string;
  intuition: string;
  diagramId?: DiagramId;
  formula?: string;
  sourceUrl: string;
}
