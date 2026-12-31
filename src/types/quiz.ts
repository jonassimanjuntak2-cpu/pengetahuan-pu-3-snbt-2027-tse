export type AppScreen = 'cover' | 'instructions' | 'exam' | 'results';

export type StimulusType = 'wacana' | 'korpus_bahasa';

export interface PassageParagraph {
  id: string;
  sentences: {
    number: number;
    text: string;
    highlightPhrase?: string;
    isBlank?: boolean;
  }[];
}

export interface CorpusEntry {
  source: string;
  translation: string;
}

export interface StimulusGroup {
  id: string;
  label: string;
  shortTitle: string;
  instruction: string;
  stimulusType: StimulusType;
  language: 'id' | 'en' | 'mixed';
  sourceNote: string;
  questionNumbers: number[];
  paragraphs?: PassageParagraph[];
  corpus?: CorpusEntry[];
  corpusIntro?: string;
  footerMotivation: string;
}

export type CompetencyDomain =
  | 'Kohesi & Struktur Paragraf'
  | 'Semantik & Relasi Makna'
  | 'Sintaksis & Kalimat Efektif'
  | 'Morfologi & Pembentukan Kata'
  | 'Penalaran Bahasa Hipotetis';

export interface QuestionOption {
  label: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
  /** Optional italic substring rendered inside the option (e.g., for affix comparison questions). */
  italicPhrase?: string;
  /** Specific explanation why this option is correct or incorrect. */
  analysis: string;
}

export interface QuestionItem {
  id: number;
  groupId: string;
  competency: CompetencyDomain;
  subSkill: string;
  prompt: string;
  /** Optional italicized or emphasized phrase displayed inside the question stem for precision. */
  stemHighlight?: string;
  options: [QuestionOption, QuestionOption, QuestionOption, QuestionOption, QuestionOption];
  correctIndex: 0 | 1 | 2 | 3 | 4;
  /** 2PL IRT discrimination parameter (a > 0, typically 0.85–1.85). */
  irtA: number;
  /** 2PL IRT difficulty parameter (b in [-1.5, 2.2]). */
  irtB: number;
  difficultyLabel: 'Menengah-HOTS' | 'Tinggi-HOTS' | 'Ekstrem-HOTS';
  conceptTested: string;
  stimulusAnalysis: string;
  reasoningSteps: string[];
  formalExplanation: string;
  fastExplanation: string;
  fastKeywords: string[];
  conclusion: string;
  language: 'id' | 'en' | 'mixed';
}

export interface StoredProgress {
  version: number;
  screen: AppScreen;
  activeGroupIndex: number;
  answers: Record<number, number>; // questionId -> optionIndex (0..4)
  flagged: number[]; // optional bookmarked question ids
  elapsedSeconds: number;
  submittedAt: string | null;
}

export interface CompetencyBreakdown {
  domain: CompetencyDomain;
  correct: number;
  total: number;
  accuracy: number;
  avgDifficulty: number;
  status: 'Kuat' | 'Perlu Penguatan' | 'Prioritas Utama';
}

export interface IrtSimulationResult {
  theta: number;
  standardError: number;
  score: number; // 200..800
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  rawRatio: number;
  performanceBand: {
    title: string;
    summary: string;
    motivation: string;
    colorTone: 'cyan' | 'emerald' | 'amber' | 'rose';
  };
  competencies: CompetencyBreakdown[];
  recommendations: string[];
  itemDiagnostics: {
    questionId: number;
    groupId: string;
    competency: CompetencyDomain;
    isCorrect: boolean;
    isAnswered: boolean;
    irtA: number;
    irtB: number;
    expectedProb: number;
    information: number;
  }[];
}
