import {
  ActiveCbtDraft,
  AnswerRecord,
  AppState,
  CbtAttemptRecord,
  CustomTestPackage,
  DEFAULT_BASELINE,
  ErrorCategory,
  FSRSCard,
  FSRSRating,
  PartNumber,
  ToeicQuestion,
} from '../types/toeic';
import { isDue, reviewFSRSCard } from './fsrs';
import { saveCustomPackage } from './mediaDb';

export const STORAGE_KEY = 'toeic850_app_state_v1';
export const ACTIVE_CBT_DRAFT_KEY = 'toeic850_active_cbt_session_v1';

export interface SeedDiagnosticError {
  questionId: string;
  part: PartNumber;
  errorCategory: ErrorCategory;
  code: string;
  summaryVi: string;
  signalVi: string;
}

/**
 * Pre-tagged 8 open S2 errors from d:\Learn TOEIC\03_ERROR_LOG.csv (2026-12-26).
 * Mapped onto guaranteed core question IDs in LISTENING_BANK and READING_BANK so
 * "Cày Sạch Lỗi Đến Hạn" launches playable drills immediately on Day 1.
 */
export const SEED_S2_ERRORS: SeedDiagnosticError[] = [
  {
    questionId: 'L-P1-01',
    part: 1,
    errorCategory: 'Listening Comprehension',
    code: 'P1-1',
    summaryVi: 'Tranh không có người: bẫy is/are being + V3 (phải có người đang thực hiện)',
    signalVi: "Nghe thấy 'being' trong tranh không có người → loại ngay lập tức",
  },
  {
    questionId: 'L-P1-02',
    part: 1,
    errorCategory: 'Listening Comprehension',
    code: 'P1-2',
    summaryVi: 'Phân biệt hành động (putting on) vs trạng thái đã mang sẵn (wearing)',
    signalVi: 'Kiểm tra tay có đang đưa lên đeo kính hay kính đã nằm yên trên mặt',
  },
  {
    questionId: 'L-P1-03',
    part: 1,
    errorCategory: 'Vocabulary',
    code: 'P1-3',
    summaryVi: 'Tranh bến cảng không người: từ vựng be docked at a pier & bẫy từ khóa lặp lại',
    signalVi: 'Xác minh chủ ngữ (passengers) có xuất hiện trong tranh không trước khi chọn',
  },
  {
    questionId: 'R-P5-01',
    part: 5,
    errorCategory: 'Grammar',
    code: 'P5-4',
    summaryVi: 'Action verb (operates) + more ___ → cần Trạng từ (reliably), không phải Tính từ',
    signalVi: "Soi động từ TRƯỚC 'more ___': Action verb → Adv; Linking verb → Adj",
  },
  {
    questionId: 'R-P5-02',
    part: 5,
    errorCategory: 'Grammar',
    code: 'P5-5',
    summaryVi: 'Cấu trúc find/make/keep/consider + O + Adj (confusing), không chọn Danh từ',
    signalVi: "Thấy 'find + Noun Phrase + ___' → chọn Tính từ (V-ing chỉ bản chất gây cảm giác)",
  },
  {
    questionId: 'R-P5-03',
    part: 5,
    errorCategory: 'Grammar',
    code: 'P5-8',
    summaryVi: 'Linking verb (look/seem/remain/become) + Tính từ (promising), nhầm với prominently',
    signalVi: 'Sau look / seem / remain / become luôn là Tính từ (không dùng Trạng từ)',
  },
  {
    questionId: 'R-P5-04',
    part: 5,
    errorCategory: 'Attention',
    code: 'P5-9',
    summaryVi: "Cấu trúc 'ability to ___ + Object' cần động từ nguyên mẫu (V-inf), không chọn Adv",
    signalVi: "Thấy 'to + ___ + Tân ngữ' → chọn ngay Động từ nguyên mẫu",
  },
  {
    questionId: 'R-P5-05',
    part: 5,
    errorCategory: 'Vocabulary',
    code: 'P5-11',
    summaryVi: 'Danh từ ghép reimbursement guidelines (reimbursable chỉ đi với expenses/costs)',
    signalVi: 'Kiểm tra nghĩa ghép: guidelines không thể được hoàn tiền → dùng Danh từ bổ nghĩa',
  },
];

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey(date: Date = new Date()): string {
  const prev = new Date(date.getTime() - 24 * 60 * 60 * 1000);
  return getTodayKey(prev);
}

/**
 * Strip expired ephemeral blob: URLs from legacy customAudioUrls on boot/import.
 * Persistent custom audio now uses IndexedDB audioBlobId in mediaDb.ts.
 */
function sanitizeAudioUrls(urls?: Record<string, string>): Record<string, string> {
  if (!urls || typeof urls !== 'object') return {};
  const cleaned: Record<string, string> = {};
  for (const [key, value] of Object.entries(urls)) {
    if (typeof value === 'string' && !value.startsWith('blob:')) {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export function createInitialState(): AppState {
  const seedTimestamp = '2026-12-26T14:30:00.000Z';
  const dueNowIso = '2026-12-26T15:00:00.000Z';

  const questionCards: Record<string, FSRSCard> = {};
  const history: AnswerRecord[] = [];

  for (const err of SEED_S2_ERRORS) {
    questionCards[err.questionId] = {
      id: err.questionId,
      stability: 0.25,
      difficulty: 7.4,
      reps: 1,
      lapses: 1,
      state: 'relearning',
      lastReview: seedTimestamp,
      nextReview: dueNowIso, // Immediately due in Error Graveyard
    };

    history.push({
      questionId: err.questionId,
      part: err.part,
      selectedIndex: 0,
      correctIndex: 1,
      isCorrect: false,
      timeSec: err.part === 1 ? 18 : 22,
      timestamp: seedTimestamp,
      errorCategory: err.errorCategory,
      resolved: false,
    });
  }

  return {
    baseline: DEFAULT_BASELINE,
    xp: 120,
    streakDays: 1,
    lastStudyDate: '2026-12-26',
    bestCombo: 5,
    questionCards,
    vocabCards: {},
    history,
    customQuestions: [],
    customAudioUrls: {},
    theme: 'dark',
    dailyMinutes: {
      '2026-12-26': 111,
    },
    savedVocabIds: [],
    cbtAttempts: [],
    completedMissionIds: [],
    unlockedBadges: ['baseline-diagnostic'],
    activeCrashDay: 1,
  };
}

function normalizeLoadedState(parsed: Partial<AppState>): AppState {
  const fallback = createInitialState();
  return {
    ...fallback,
    ...parsed,
    baseline: {
      ...fallback.baseline,
      ...(parsed.baseline ?? {}),
      parts: {
        ...fallback.baseline.parts,
        ...(parsed.baseline?.parts ?? {}),
      },
    },
    questionCards: parsed.questionCards ?? fallback.questionCards,
    vocabCards: parsed.vocabCards ?? {},
    history: Array.isArray(parsed.history) ? parsed.history : fallback.history,
    customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
    customAudioUrls: sanitizeAudioUrls(parsed.customAudioUrls),
    theme: parsed.theme === 'light' ? 'light' : 'dark',
    dailyMinutes: parsed.dailyMinutes ?? fallback.dailyMinutes,
    savedVocabIds: Array.isArray(parsed.savedVocabIds) ? parsed.savedVocabIds : [],
    cbtAttempts: Array.isArray(parsed.cbtAttempts) ? parsed.cbtAttempts : [],
    completedMissionIds: Array.isArray(parsed.completedMissionIds)
      ? parsed.completedMissionIds
      : [],
    unlockedBadges: Array.isArray(parsed.unlockedBadges)
      ? parsed.unlockedBadges
      : fallback.unlockedBadges,
    activeCrashDay:
      typeof parsed.activeCrashDay === 'number' &&
      parsed.activeCrashDay >= 1 &&
      parsed.activeCrashDay <= 24
        ? Math.round(parsed.activeCrashDay)
        : 1,
  };
}

export function loadAppState(): AppState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createInitialState();
      saveAppState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const normalized = normalizeLoadedState(parsed);
    return normalized;
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: AppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

function updateStreak(state: AppState, now: Date): { streakDays: number; lastStudyDate: string } {
  const today = getTodayKey(now);
  if (state.lastStudyDate === today) {
    return { streakDays: Math.max(1, state.streakDays), lastStudyDate: today };
  }
  if (state.lastStudyDate === getYesterdayKey(now)) {
    return { streakDays: state.streakDays + 1, lastStudyDate: today };
  }
  return { streakDays: 1, lastStudyDate: today };
}

function mergeBadges(
  existing: string[] | undefined,
  candidates: string[]
): string[] {
  const set = new Set(existing ?? []);
  for (const b of candidates) {
    if (b) set.add(b);
  }
  return Array.from(set);
}

/**
 * Record an answered TOEIC question, update FSRS card, resolve prior open errors if correct,
 * update XP, streak, bestCombo, and daily study minutes.
 */
export function recordAnswer(
  state: AppState,
  params: {
    question: ToeicQuestion;
    selectedIndex: number;
    timeSec: number;
    rating?: FSRSRating;
    currentCombo?: number;
  },
  now: Date = new Date()
): AppState {
  const { question, selectedIndex, timeSec, currentCombo = 0 } = params;
  const isCorrect = selectedIndex === question.correctIndex;
  const rating: FSRSRating =
    params.rating ?? (isCorrect ? (timeSec <= question.targetSeconds ? 3 : 2) : 1);

  const existingCard = state.questionCards[question.id];
  const updatedCard = reviewFSRSCard(existingCard, question.id, rating, now);

  // If answered correctly, mark prior unresolved mistakes for this question as resolved
  const updatedHistory: AnswerRecord[] = state.history.map((rec) =>
    rec.questionId === question.id && !rec.resolved && isCorrect
      ? { ...rec, resolved: true }
      : rec
  );

  const newRecord: AnswerRecord = {
    questionId: question.id,
    part: question.part,
    selectedIndex,
    correctIndex: question.correctIndex,
    isCorrect,
    timeSec: Math.max(1, Math.round(timeSec)),
    timestamp: now.toISOString(),
    errorCategory: question.errorCategory,
    resolved: isCorrect,
  };

  const todayKey = getTodayKey(now);
  const { streakDays, lastStudyDate } = updateStreak(state, now);
  const xpGain = isCorrect ? 15 + Math.min(20, currentCombo * 2) : 5;
  const addedMinutes = Math.max(0.25, timeSec / 60);
  const prevMinutes = state.dailyMinutes[todayKey] ?? 0;

  const newBadges: string[] = [];
  if (streakDays >= 3) newBadges.push('streak-3');
  if (streakDays >= 7) newBadges.push('streak-7');
  if (currentCombo >= 10) newBadges.push('combo-10');

  const nextState: AppState = {
    ...state,
    xp: state.xp + xpGain,
    streakDays,
    lastStudyDate,
    bestCombo: Math.max(state.bestCombo, currentCombo),
    questionCards: {
      ...state.questionCards,
      [question.id]: updatedCard,
    },
    history: [...updatedHistory, newRecord],
    dailyMinutes: {
      ...state.dailyMinutes,
      [todayKey]: Number((prevMinutes + addedMinutes).toFixed(1)),
    },
    unlockedBadges: mergeBadges(state.unlockedBadges, newBadges),
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * Update FSRS rating for a question explicitly after viewing the explanation.
 */
export function rateQuestionCard(
  state: AppState,
  questionId: string,
  rating: FSRSRating,
  now: Date = new Date()
): AppState {
  const updatedCard = reviewFSRSCard(state.questionCards[questionId], questionId, rating, now);
  const nextState: AppState = {
    ...state,
    questionCards: {
      ...state.questionCards,
      [questionId]: updatedCard,
    },
  };
  saveAppState(nextState);
  return nextState;
}

/**
 * Review a vocabulary flashcard with FSRS rating (1=Again, 2=Hard, 3=Good, 4=Easy).
 */
export function reviewVocab(
  state: AppState,
  vocabId: string,
  rating: FSRSRating,
  now: Date = new Date()
): AppState {
  const updatedCard = reviewFSRSCard(state.vocabCards[vocabId], vocabId, rating, now);
  const todayKey = getTodayKey(now);
  const { streakDays, lastStudyDate } = updateStreak(state, now);
  const xpGain = rating === 1 ? 3 : rating === 2 ? 6 : rating === 3 ? 10 : 12;

  const nextState: AppState = {
    ...state,
    xp: state.xp + xpGain,
    streakDays,
    lastStudyDate,
    vocabCards: {
      ...state.vocabCards,
      [vocabId]: updatedCard,
    },
    dailyMinutes: {
      ...state.dailyMinutes,
      [todayKey]: Number(((state.dailyMinutes[todayKey] ?? 0) + 0.3).toFixed(1)),
    },
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * Toggle a micro-session mission block from the 24-day crash plan.
 */
export function toggleMissionBlock(
  state: AppState,
  missionId: string,
  now: Date = new Date()
): AppState {
  const prevCompleted = state.completedMissionIds ?? [];
  const exists = prevCompleted.includes(missionId);
  const nextCompleted = exists
    ? prevCompleted.filter((id) => id !== missionId)
    : [...prevCompleted, missionId];

  const { streakDays, lastStudyDate } = updateStreak(state, now);
  const newBadges: string[] = [];
  if (!exists) {
    newBadges.push('first-mission');
    if (nextCompleted.length >= 5) newBadges.push('mission-5');
    if (nextCompleted.length >= 20) newBadges.push('mission-20');
  }

  const nextState: AppState = {
    ...state,
    xp: exists ? state.xp : state.xp + 25,
    streakDays: exists ? state.streakDays : streakDays,
    lastStudyDate: exists ? state.lastStudyDate : lastStudyDate,
    completedMissionIds: nextCompleted,
    unlockedBadges: mergeBadges(state.unlockedBadges, newBadges),
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * Select the learner's active day (1..24) in the 24-day crash plan.
 */
export function setActiveCrashDay(state: AppState, day: number): AppState {
  const clampedDay = Math.min(24, Math.max(1, Math.round(day)));
  const nextState: AppState = {
    ...state,
    activeCrashDay: clampedDay,
  };
  saveAppState(nextState);
  return nextState;
}

/**
 * Persist a completed CBT mock test attempt and unlock milestone score badges.
 */
export function recordCbtAttempt(
  state: AppState,
  attempt: CbtAttemptRecord
): AppState {
  const completedDate = new Date(attempt.completedAt);
  const validNow = Number.isNaN(completedDate.getTime()) ? new Date() : completedDate;
  const todayKey = getTodayKey(validNow);
  const { streakDays, lastStudyDate } = updateStreak(state, validNow);
  const addedMinutes = Math.max(1, Number((attempt.durationSec / 60).toFixed(1)));
  const xpGain = attempt.totalQuestions >= 180 ? 80 : 30;

  const newBadges: string[] = ['first-cbt'];
  if (attempt.scaledTotal >= 700) newBadges.push('score-700');
  if (attempt.scaledTotal >= 850) newBadges.push('score-850');

  const prevAttempts = state.cbtAttempts ?? [];
  const deduped = prevAttempts.filter((a) => a.id !== attempt.id);

  const nextState: AppState = {
    ...state,
    xp: state.xp + xpGain,
    streakDays,
    lastStudyDate,
    cbtAttempts: [...deduped, attempt],
    dailyMinutes: {
      ...state.dailyMinutes,
      [todayKey]: Number(((state.dailyMinutes[todayKey] ?? 0) + addedMinutes).toFixed(1)),
    },
    unlockedBadges: mergeBadges(state.unlockedBadges, newBadges),
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * 1-click save a question from Practice / CBT Instant-Explain directly into Error Graveyard + FSRS relearning.
 */
export function saveWrongQuestionToErrorLog(
  state: AppState,
  question: ToeicQuestion,
  selectedIndex: number,
  timeSec = 20,
  now: Date = new Date()
): AppState {
  const nextCard = reviewFSRSCard(state.questionCards[question.id], question.id, 1, now);
  // Make sure it is immediately due in Error Graveyard
  const dueCard: FSRSCard = {
    ...nextCard,
    state: 'relearning',
    nextReview: now.toISOString(),
  };

  const entry: AnswerRecord = {
    questionId: question.id,
    part: question.part,
    selectedIndex,
    correctIndex: question.correctIndex,
    isCorrect: false,
    timeSec: Math.max(1, Math.round(timeSec)),
    timestamp: now.toISOString(),
    errorCategory: question.errorCategory,
    resolved: false,
  };

  const shouldAddCustom =
    question.sourceType === 'User-Imported-ETS' &&
    !state.customQuestions.some((q) => q.id === question.id);

  const nextState: AppState = {
    ...state,
    questionCards: {
      ...state.questionCards,
      [question.id]: dueCard,
    },
    history: [...state.history, entry],
    customQuestions: shouldAddCustom
      ? [...state.customQuestions, question]
      : state.customQuestions,
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * 1-click save vocabulary IDs from an explained question into Priority SRS (due immediately).
 */
export function saveVocabToPrioritySrs(
  state: AppState,
  vocabIds: string[],
  now: Date = new Date()
): AppState {
  const cleanIds = Array.from(new Set(vocabIds.map((id) => id.trim()).filter(Boolean)));
  if (cleanIds.length === 0) return state;

  const existingSaved = new Set(state.savedVocabIds ?? []);
  const nextVocabCards = { ...state.vocabCards };
  const nowIso = now.toISOString();

  for (const id of cleanIds) {
    existingSaved.add(id);
    const prev = nextVocabCards[id];
    nextVocabCards[id] = prev
      ? {
          ...prev,
          state: 'learning',
          nextReview: nowIso,
        }
      : {
          id,
          stability: 0.25,
          difficulty: 6.5,
          reps: 0,
          lapses: 0,
          state: 'learning',
          lastReview: null,
          nextReview: nowIso,
        };
  }

  const nextState: AppState = {
    ...state,
    savedVocabIds: Array.from(existingSaved),
    vocabCards: nextVocabCards,
  };

  saveAppState(nextState);
  return nextState;
}

/**
 * Persist active in-progress CBT session across browser reloads.
 */
export function saveActiveCbtDraft(draft: ActiveCbtDraft): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ACTIVE_CBT_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadActiveCbtDraft(testId: string): ActiveCbtDraft | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ACTIVE_CBT_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ActiveCbtDraft>;
    if (!parsed || parsed.testId !== testId) return null;
    return parsed as ActiveCbtDraft;
  } catch {
    return null;
  }
}

export function clearActiveCbtDraft(testId?: string): void {
  if (typeof window === 'undefined') return;
  try {
    if (testId) {
      const existing = loadActiveCbtDraft(testId);
      if (!existing) return;
    }
    window.localStorage.removeItem(ACTIVE_CBT_DRAFT_KEY);
  } catch {
    // ignore
  }
}

/**
 * Import user-provided ETS/custom practice questions (deduplicated by id).
 */
export function importCustomQuestions(
  state: AppState,
  incoming: ToeicQuestion[],
  audioUrls?: Record<string, string>
): AppState {
  const map = new Map<string, ToeicQuestion>();
  for (const q of state.customQuestions) {
    map.set(q.id, q);
  }
  for (const q of incoming) {
    map.set(q.id, {
      ...q,
      sourceType: 'User-Imported-ETS',
    });
  }

  const nextState: AppState = {
    ...state,
    customQuestions: Array.from(map.values()),
    customAudioUrls: audioUrls
      ? sanitizeAudioUrls({ ...state.customAudioUrls, ...audioUrls })
      : state.customAudioUrls,
  };
  saveAppState(nextState);
  return nextState;
}

export function deleteCustomQuestion(state: AppState, questionId: string): AppState {
  const nextState: AppState = {
    ...state,
    customQuestions: state.customQuestions.filter((q) => q.id !== questionId),
  };
  saveAppState(nextState);
  return nextState;
}

export function toggleThemeState(state: AppState): AppState {
  const nextState: AppState = {
    ...state,
    theme: state.theme === 'dark' ? 'light' : 'dark',
  };
  saveAppState(nextState);
  return nextState;
}

/**
 * Export full AppState + customPackages metadata JSON string for PC <-> Laptop sync.
 */
export function exportBackupJson(
  state: AppState,
  customPackages?: CustomTestPackage[]
): string {
  let cbtSessions: unknown = null;
  if (typeof window !== 'undefined') {
    try {
      const rawCbt = window.localStorage.getItem('toeic850_cbt_sessions_v1');
      if (rawCbt) cbtSessions = JSON.parse(rawCbt);
    } catch {
      cbtSessions = null;
    }
  }
  const payload = {
    app: 'toeic-850-app',
    version: 3,
    exportedAt: new Date().toISOString(),
    state,
    customPackages: customPackages ?? [],
    cbtSessions,
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Parse and import backup JSON returning both normalized AppState and CustomTestPackages.
 */
export function importBackupBundle(jsonText: string): {
  state: AppState;
  customPackages: CustomTestPackage[];
} {
  const parsed = JSON.parse(jsonText);
  const candidate: Partial<AppState> = parsed?.state ?? parsed;
  if (!candidate || typeof candidate !== 'object' || !Array.isArray(candidate.history)) {
    throw new Error('File backup không đúng định dạng TOEIC 850+ App.');
  }
  if (typeof window !== 'undefined' && Array.isArray(parsed?.cbtSessions)) {
    try {
      window.localStorage.setItem(
        'toeic850_cbt_sessions_v1',
        JSON.stringify(parsed.cbtSessions)
      );
    } catch {
      // ignore storage errors
    }
  }
  const merged = normalizeLoadedState(candidate);
  saveAppState(merged);

  const customPackages: CustomTestPackage[] = Array.isArray(parsed?.customPackages)
    ? parsed.customPackages
    : [];

  for (const pkg of customPackages) {
    if (pkg && pkg.id && Array.isArray(pkg.questions)) {
      void saveCustomPackage(pkg);
    }
  }

  return { state: merged, customPackages };
}

/**
 * Backward-compatible backup importer returning AppState directly.
 */
export function importBackupJson(jsonText: string): AppState {
  return importBackupBundle(jsonText).state;
}

function escapeCsvCell(val: string | number | boolean | null | undefined): string {
  const str = String(val ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/**
 * Export unresolved & past mistakes in the exact schema of d:\Learn TOEIC\03_ERROR_LOG.csv.
 */
export function exportErrorLogCsv(state: AppState, allQuestions: ToeicQuestion[]): string {
  const qMap = new Map(allQuestions.map((q) => [q.id, q]));
  const headers = [
    'Date',
    'Part',
    'Question_Number',
    'Question_Code_Or_Prompt',
    'Source_Type',
    'Learner_Answer',
    'Verified_Correct_Answer',
    'Error_Category',
    'Knowledge_Gap',
    'Recognition_Signal',
    'Related_Vocab',
    'Similar_Practice',
    'Resolved_Status',
  ];

  const letters = ['A', 'B', 'C', 'D'];
  const wrongRecords = state.history.filter((r) => !r.isCorrect);

  const rows = wrongRecords.map((rec) => {
    const q = qMap.get(rec.questionId);
    const seedNote = SEED_S2_ERRORS.find((s) => s.questionId === rec.questionId);
    const dateStr = rec.timestamp.slice(0, 10);
    const selectedLetter = letters[rec.selectedIndex] ?? String(rec.selectedIndex);
    const correctLetter = letters[rec.correctIndex] ?? String(rec.correctIndex);

    return [
      dateStr,
      `Part ${rec.part}`,
      rec.questionId,
      q ? q.prompt.slice(0, 100) : seedNote?.summaryVi ?? rec.questionId,
      q?.sourceType ?? 'AI-Generated',
      selectedLetter,
      correctLetter,
      rec.errorCategory,
      q?.explanationVi ?? seedNote?.summaryVi ?? '',
      q?.trapTag ?? seedNote?.signalVi ?? '',
      q?.relatedVocabIds?.join('; ') ?? '',
      'FSRS Error Graveyard',
      rec.resolved ? 'Resolved' : 'Open',
    ]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

/**
 * Export daily study summary matching d:\Learn TOEIC\02_DAILY_STUDY_LOG.csv style.
 */
export function exportStudyLogCsv(state: AppState): string {
  const headers = [
    'Date',
    'Minutes_Studied',
    'Questions_Answered',
    'Correct_Count',
    'Accuracy_Pct',
    'Parts_Practiced',
    'XP_Total',
    'Streak_Days',
  ];

  const byDate = new Map<
    string,
    { answered: number; correct: number; parts: Set<PartNumber> }
  >();

  for (const rec of state.history) {
    const date = rec.timestamp.slice(0, 10);
    const entry = byDate.get(date) ?? { answered: 0, correct: 0, parts: new Set<PartNumber>() };
    entry.answered += 1;
    if (rec.isCorrect) entry.correct += 1;
    entry.parts.add(rec.part);
    byDate.set(date, entry);
  }

  const allDates = Array.from(
    new Set([...Object.keys(state.dailyMinutes), ...Array.from(byDate.keys())])
  ).sort();

  const rows = allDates.map((date) => {
    const mins = Math.round(state.dailyMinutes[date] ?? 0);
    const stats = byDate.get(date);
    const answered = stats?.answered ?? 0;
    const correct = stats?.correct ?? 0;
    const pct = answered > 0 ? `${Math.round((correct / answered) * 100)}%` : '0%';
    const parts = stats
      ? Array.from(stats.parts)
          .sort((a, b) => a - b)
          .map((p) => `P${p}`)
          .join(' ')
      : '-';

    return [date, mins, answered, correct, pct, parts, state.xp, state.streakDays]
      .map(escapeCsvCell)
      .join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

/**
 * Compute live due counts for badges & Dashboard.
 */
export function getDueCounts(
  state: AppState,
  allVocabIds: string[],
  now: Date = new Date()
): { dueQuestions: number; dueVocab: number; unresolvedErrors: number } {
  const dueQuestions = Object.values(state.questionCards).filter((c) => isDue(c, now)).length;
  const dueVocab = allVocabIds.filter((id) => {
    const card = state.vocabCards[id];
    return !card || isDue(card, now);
  }).length;

  const unresolvedSet = new Set(
    state.history.filter((h) => !h.isCorrect && !h.resolved).map((h) => h.questionId)
  );

  return {
    dueQuestions,
    dueVocab,
    unresolvedErrors: unresolvedSet.size,
  };
}
