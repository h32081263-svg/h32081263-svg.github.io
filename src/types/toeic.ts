export type PartNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ErrorCategory =
  | 'Vocabulary'
  | 'Grammar'
  | 'Listening Comprehension'
  | 'Paraphrase'
  | 'Inference'
  | 'Reading Speed'
  | 'Time Management'
  | 'Attention';

export type SourceType = 'AI-Generated' | 'User-Imported-ETS';

export interface PassageDocument {
  label: string;
  content: string;
}

export interface TranscriptLine {
  speaker: string;
  text: string;
}

export interface TrapComparison {
  trapType: string;            // e.g., "Bẫy being + V3", "Sound-alike", "Word Form", "NOT/Inference"
  trapChoiceSummary: string;   // Why the tempting distractor looks right
  correctLogicSummary: string; // How to verify the true answer quickly
  checkStepVi: string;         // 1-line checklist rule for exam day
}

export interface ToeicQuestion {
  id: string;
  part: PartNumber;
  sourceType: SourceType;
  subType: string;
  difficulty: 1 | 2 | 3;
  groupId?: string;
  passageTitle?: string;
  passageTexts?: PassageDocument[];
  transcript?: string;
  transcriptLines?: TranscriptLine[];
  svgVisual?: string;
  prompt: string;
  signalHtml?: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  optionReasonsVi: string[];
  trapTag: string;
  errorCategory: ErrorCategory;
  relatedVocabIds?: string[];
  targetSeconds: number;
  // Milestone 1 extensions
  questionNumber?: number;     // 1..200 in Full CBT Exam
  testId?: string;             // e.g., 'full-test-1' .. 'full-test-4', 'ets-sample-60'
  audioUrl?: string;           // e.g., '/local-materials/ETS_Sample_Audio/01_Part1_Q1-Q2.wav'
  audioStartSec?: number;      // Optional start offset inside shared track
  audioEndSec?: number;        // Optional end offset inside shared track
  audioBlobId?: string;        // IndexedDB mediaBlobs key for user-imported local audio
  imageBlobId?: string;        // IndexedDB mediaBlobs key for user-imported local image
  imageUrl?: string;           // Optional local/external image URL
  explanationEn?: string;      // Concise English rationale alongside explanationVi
  passageEvidence?: string;    // Exact quote/line proving the answer
  trapComparison?: TrapComparison;
}

export interface VocabItem {
  id: string;
  word: string;
  ipa: string;
  pos: string;
  meaningVi: string;
  wordFamily: string;
  collocations: string;
  example: string;
  synonyms: string;
  topicPart: string;
  // Milestone 1 extensions
  definitionEn?: string;
  confusableTrap?: string;
  partTag?: PartNumber;
}

export type FSRSState = 'new' | 'learning' | 'review' | 'relearning';

export interface FSRSCard {
  id: string;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  state: FSRSState;
  lastReview: string | null;
  nextReview: string;
}

/** 1 = Again (Quên), 2 = Hard (Khó), 3 = Good (Tốt), 4 = Easy (Dễ) */
export type FSRSRating = 1 | 2 | 3 | 4;

export interface AnswerRecord {
  questionId: string;
  part: PartNumber;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  timeSec: number;
  timestamp: string;
  errorCategory: ErrorCategory;
  resolved: boolean;
}

export type SprintMode =
  | 'smart-interleaved'
  | 'weakness-sniper'
  | 'part-drill'
  | 'error-graveyard'
  | 'custom-ets';

export interface SprintConfig {
  mode: SprintMode;
  count: number;
  part?: PartNumber;
  instantFeedback: boolean;
  timed: boolean;
  /** Optional explicit question IDs (e.g., launching specific due errors from ErrorGraveyardView). */
  questionIds?: string[];
}

export interface PartBaseline {
  part: PartNumber;
  label: string;
  correct: number;
  total: number;
  targetCorrect: number;
  note: string;
}

export interface LearnerBaseline {
  testDate: string;
  examDate: string;
  examLocation: string;
  totalCorrect: number;
  totalQuestions: number;
  estimatedScore: number;
  targetScore: number;
  targetCorrect: number;
  fastReaderNote: string;
  parts: Record<PartNumber, PartBaseline>;
}

export interface CbtAttemptRecord {
  id: string;
  testId: string;
  testTitle: string;
  mode: 'practice' | 'exam';
  completedAt: string;
  durationSec: number;
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  listeningCorrect: number;
  listeningTotal: number;
  readingCorrect: number;
  readingTotal: number;
  scaledListening: number;     // 5..495 (multiple of 5)
  scaledReading: number;       // 5..495 (multiple of 5)
  scaledTotal: number;         // 10..990 (multiple of 5)
  byPart: Record<PartNumber, { correct: number; total: number }>;
}

export interface BuiltInCbtTestMeta {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  questionCount: number;
  partCounts: Record<PartNumber, number>;
  loader: () => Promise<ToeicQuestion[]>;
}

export interface BuiltInCbtTestSpec {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  questions: ToeicQuestion[];
}

export interface CustomTestPackage {
  id: string;
  title: string;
  sourceFormat: 'json' | 'csv';
  createdAt: string;
  questions: ToeicQuestion[];
  mediaMap: Record<string, string>; // filename or qId -> IndexedDB blob id
}

export interface DailyMissionBlock {
  id: string;                  // e.g., 'd01-b1'
  title: string;
  minutes: number;             // 5..45 min micro-session
  focusPart?: PartNumber | 'vocab' | 'traps' | 'cbt';
  sprintConfig?: SprintConfig;
  descriptionVi: string;
}

export interface CrashDayPlan {
  day: number;                 // 1..24
  dateIso: string;             // 2026-12-29 .. 2027-01-21
  phase:
    | 'Phase 1: Vá Lỗ Hổng'
    | 'Phase 2: Bứt Phá P3-P4-P7'
    | 'Phase 3: Tăng Tốc 850+'
    | 'Phase 4: Chốt Phong Độ';
  title: string;
  targetGoalVi: string;
  totalMinutes: number;        // ~240 min (4h/day)
  blocks: DailyMissionBlock[];
}

export interface ActiveCbtDraft {
  testId: string;
  mode: 'practice' | 'exam';
  timerMode: 'unified-120' | 'split-45-75';
  selectedParts?: PartNumber[];
  currentIdx: number;
  answers: Record<string, number>;
  flaggedIds: Record<string, boolean>;
  activeSection: 'L' | 'R';
  listeningRemainingSec: number;
  readingRemainingSec: number;
  totalElapsedSec: number;
  updatedAt: string;
}

export interface AppState {
  baseline: LearnerBaseline;
  xp: number;
  streakDays: number;
  lastStudyDate: string | null;
  bestCombo: number;
  questionCards: Record<string, FSRSCard>;
  vocabCards: Record<string, FSRSCard>;
  history: AnswerRecord[];
  customQuestions: ToeicQuestion[];
  customAudioUrls: Record<string, string>;
  theme: 'dark' | 'light';
  dailyMinutes: Record<string, number>;
  // Milestone 1 extensions
  savedVocabIds?: string[];
  cbtAttempts?: CbtAttemptRecord[];
  completedMissionIds?: string[];
  unlockedBadges?: string[];
  activeCrashDay?: number;     // 1..24
}

export type NavTab = 'dashboard' | 'plan24' | 'practice' | 'cbt' | 'vocab' | 'errors' | 'custom';

export interface AudioDeckProps {
  question: ToeicQuestion;
  audioUrlOverride?: string;
  blindMode?: boolean;
  onToggleBlindMode?: () => void;
  isRevealed?: boolean;
  compact?: boolean;
}

export interface DashboardViewProps {
  state: AppState;
  allQuestions: ToeicQuestion[];
  vocabBank: VocabItem[];
  onStartSprint: (config: SprintConfig) => void;
  onNavigate: (tab: NavTab) => void;
  onOpenScienceGuide: () => void;
  onToggleMission?: (missionId: string) => void;
  onStartFullTest?: (testId: string, mode: 'practice' | 'exam') => void;
}

export interface StudyPlan24ViewProps {
  state: AppState;
  onToggleMission: (missionId: string) => void;
  onSelectCrashDay: (day: number) => void;
  onStartSprint: (config: SprintConfig) => void;
  onStartFullTest: (testId: string, mode: 'practice' | 'exam') => void;
}

export interface PracticeRunnerProps {
  questions: ToeicQuestion[];
  config: SprintConfig;
  state: AppState;
  vocabBank: VocabItem[];
  onRecordAnswer: (
    question: ToeicQuestion,
    selectedIndex: number,
    timeSec: number,
    currentCombo: number
  ) => void;
  onRateQuestion: (questionId: string, rating: FSRSRating) => void;
  onSaveToErrorLog?: (question: ToeicQuestion, selectedIndex: number) => void;
  onSaveToVocabSrs?: (vocabIds: string[]) => void;
  onExit: () => void;
  onRestartSprint: (config: SprintConfig) => void;
}

export interface BuiltInCbtRunnerProps {
  test: BuiltInCbtTestSpec;
  initialMode: 'practice' | 'exam';
  selectedParts: PartNumber[];
  timerMode?: 'unified-120' | 'split-45-75';
  vocabBank?: VocabItem[];
  onRecordAnswer: (
    question: ToeicQuestion,
    selectedIndex: number,
    timeSec: number,
    currentCombo: number
  ) => void;
  onCompleteAttempt?: (attempt: CbtAttemptRecord) => void;
  onSaveToErrorLog?: (question: ToeicQuestion, selectedIndex: number) => void;
  onSaveToVocabSrs?: (vocabIds: string[]) => void;
  onExit: () => void;
}

export interface CbtPdfStudioViewProps {
  allQuestions: ToeicQuestion[];
  builtInTestMetas?: BuiltInCbtTestMeta[];
  customPackages?: CustomTestPackage[];
  vocabBank?: VocabItem[];
  pendingLaunch?: { testId: string; mode: 'practice' | 'exam' } | null;
  onClearPendingLaunch?: () => void;
  onRecordAnswer: (
    question: ToeicQuestion,
    selectedIndex: number,
    timeSec: number,
    currentCombo: number
  ) => void;
  onCompleteAttempt?: (attempt: CbtAttemptRecord) => void;
  onSaveWrongToFsrs: (question: ToeicQuestion, selectedIndex: number) => void;
  onSaveToVocabSrs?: (vocabIds: string[]) => void;
}

export interface VocabFSRSViewProps {
  vocabBank: VocabItem[];
  state: AppState;
  onReviewVocab: (vocabId: string, rating: FSRSRating) => void;
  focusVocabIds?: string[];
  onClearFocusVocab?: () => void;
}

export interface ErrorGraveyardViewProps {
  state: AppState;
  allQuestions: ToeicQuestion[];
  onStartSprint: (config: SprintConfig) => void;
  onJumpToVocab?: (vocabIds: string[]) => void;
}

export interface CustomTestLabViewProps {
  state: AppState;
  allQuestions: ToeicQuestion[];
  customPackages?: CustomTestPackage[];
  onImportCustom: (questions: ToeicQuestion[], audioUrls?: Record<string, string>) => void;
  onSaveCustomPackage?: (pkg: CustomTestPackage) => Promise<void>;
  onDeleteCustom: (questionId: string) => void;
  onDeleteCustomPackage?: (packageId: string) => Promise<void>;
  onLaunchPackageCbt?: (pkg: CustomTestPackage, mode: 'practice' | 'exam') => void;
  onStartSprint: (config: SprintConfig) => void;
  onImportBackup: (jsonText: string) => void;
  onResetState?: () => void;
}

export interface ScienceGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ERROR_CATEGORIES: ErrorCategory[] = [
  'Vocabulary',
  'Grammar',
  'Listening Comprehension',
  'Paraphrase',
  'Inference',
  'Reading Speed',
  'Time Management',
  'Attention',
];

export const ALL_PARTS: PartNumber[] = [1, 2, 3, 4, 5, 6, 7];

function getRollingIsoDate(offsetDays = 0): string {
  const dt = new Date();
  dt.setDate(dt.getDate() + offsetDays);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export const DEFAULT_BASELINE: LearnerBaseline = {
  testDate: getRollingIsoDate(0),
  examDate: getRollingIsoDate(24),
  examLocation: 'Thi máy tính (CBT) • Chuẩn IIG',
  totalCorrect: 113,
  totalQuestions: 200,
  estimatedScore: 574,
  targetScore: 850,
  targetCorrect: 172,
  fastReaderNote: 'Hoàn thành dư 9 phút - cần chậm lại đối chiếu bẫy',
  parts: {
    1: {
      part: 1,
      label: 'Part 1 • Tranh',
      correct: 2,
      total: 6,
      targetCorrect: 6,
      note: 'Báo động đỏ (33.3%): yếu tranh 1 người, không người, bẫy being + V3',
    },
    2: {
      part: 2,
      label: 'Part 2 • Hỏi-Đáp',
      correct: 18,
      total: 25,
      targetCorrect: 23,
      note: 'Sập 6 câu cuối Q26–31 (gián tiếp, statement, bẫy đồng âm)',
    },
    3: {
      part: 3,
      label: 'Part 3 • Hội thoại',
      correct: 27,
      total: 39,
      targetCorrect: 34,
      note: 'Mất nhịp dây chuyền Q52–66, paraphrase & câu hàm ý',
    },
    4: {
      part: 4,
      label: 'Part 4 • Bài nói',
      correct: 17,
      total: 30,
      targetCorrect: 25,
      note: 'Đuối sức nửa sau Q82–99, thông báo & biểu đồ',
    },
    5: {
      part: 5,
      label: 'Part 5 • Ngữ pháp',
      correct: 16,
      total: 30,
      targetCorrect: 27,
      note: 'Hổng Word Form, Action vs Linking verb & 4 câu khó cuối',
    },
    6: {
      part: 6,
      label: 'Part 6 • Điền đoạn',
      correct: 8,
      total: 16,
      targetCorrect: 14,
      note: 'Yếu câu Chèn câu (Sentence Insertion) & liên từ ngữ cảnh',
    },
    7: {
      part: 7,
      label: 'Part 7 • Đọc hiểu',
      correct: 25,
      total: 54,
      targetCorrect: 43,
      note: 'Triple Passage 5/15 (33.3%) — đọc nhanh dư 9 phút nhưng thiếu đối chiếu bẫy',
    },
  },
};
