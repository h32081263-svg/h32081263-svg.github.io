import { AppState, PartNumber, SprintConfig, ToeicQuestion } from '../types/toeic';
import { calculateRetrievability, isDue } from './fsrs';

/**
 * Evidence-based Smart Queue Generator
 * Combines:
 * 1. FSRS-4.5 Spaced Repetition (due & low-retrievability cards first)
 * 2. Desirable Difficulty & Pacing-Aware Weighting tuned to the learner's 26/12/2026 baseline:
 *    - Part 1 (33.3%): highest ROI priority
 *    - Part 7 Triple Passages (33.3%): critical Reading bottleneck
 *    - Part 6 Sentence Insertion (50%): explicit weak tag
 *    - Part 5 (53.3%): foundational grammar/word-form gap
 *    - Part 4 (56.7%): fatigue Q82-99 drop zone
 *    - Pacing Guardrail penalty boost: parts/questions with fast-wrong rush mistakes (P5 <8s, P7 <18s)
 * 3. Trap-Comparison Drills (`trapFocus` / `focusTrapTag`)
 * 4. Interleaved Practice: alternates parts/skills while ALWAYS keeping grouped questions
 *    (same `groupId` in Part 3, 4, 6, 7) contiguous and in natural order!
 */

export type TrapAwareSprintConfig = SprintConfig & {
  trapFocus?: string;
  focusTrapTag?: string;
};

const BASELINE_PART_WEIGHT: Record<PartNumber, number> = {
  1: 2.9, // 2/6 (33.3%) — Red Alert
  7: 2.4, // 25/54 (46.3%, Triple 33.3%)
  5: 2.15, // 16/30 (53.3%)
  6: 2.05, // 8/16 (50.0%)
  4: 1.95, // 17/30 (56.7%, fatigue Q82-99)
  2: 1.55, // 18/25 (72.0%, late Q26-31 drop)
  3: 1.45, // 27/39 (69.2%, domino Q52-66)
};

interface QuestionBlock {
  key: string;
  part: PartNumber;
  questions: ToeicQuestion[];
  priority: number;
}

/**
 * Group questions by `groupId` (preserving order inside each group).
 * Ungrouped questions become 1-question blocks.
 */
function buildBlocks(questions: ToeicQuestion[]): QuestionBlock[] {
  const groupOrder: string[] = [];
  const groupMap = new Map<string, ToeicQuestion[]>();

  for (const q of questions) {
    const key = q.groupId ? `${q.part}::${q.groupId}` : `single::${q.id}`;
    if (!groupMap.has(key)) {
      groupMap.set(key, []);
      groupOrder.push(key);
    }
    groupMap.get(key)!.push(q);
  }

  return groupOrder.map((key) => {
    const qs = groupMap.get(key)!;
    return {
      key,
      part: qs[0].part,
      questions: qs,
      priority: 0,
    };
  });
}

function isWeaknessTagMatch(q: ToeicQuestion): boolean {
  const sub = `${q.subType} ${q.trapTag} ${q.trapComparison?.trapType ?? ''} ${q.passageTitle ?? ''}`.toLowerCase();
  if (q.part === 1) return true; // 33.3% baseline
  if (q.part === 2) {
    return (
      sub.includes('gián tiếp') ||
      sub.includes('indirect') ||
      sub.includes('statement') ||
      sub.includes('late') ||
      sub.includes('negative') ||
      sub.includes('tag') ||
      q.difficulty >= 2
    );
  }
  if (q.part === 3 || q.part === 4) {
    return (
      q.part === 4 ||
      q.difficulty >= 2 ||
      Boolean(q.svgVisual) ||
      sub.includes('intended') ||
      sub.includes('hàm ý') ||
      sub.includes('graphic') ||
      sub.includes('paraphrase')
    );
  }
  if (q.part === 5) return true; // 53.3% baseline
  if (q.part === 6) {
    return (
      sub.includes('chèn câu') ||
      sub.includes('insertion') ||
      sub.includes('liên từ') ||
      sub.includes('connector') ||
      q.difficulty >= 2
    );
  }
  if (q.part === 7) {
    const docCount = q.passageTexts?.length ?? 1;
    return (
      docCount >= 2 ||
      sub.includes('triple') ||
      sub.includes('chèn câu') ||
      Boolean(q.trapComparison) ||
      q.difficulty >= 2
    );
  }
  return false;
}

function matchesTrapFocus(q: ToeicQuestion, trapFocus?: string): boolean {
  if (!trapFocus || !trapFocus.trim()) return true;
  const terms = trapFocus
    .toLowerCase()
    .split(/[,;|/]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  if (terms.length === 0) return true;

  const haystack = [
    q.trapTag,
    q.subType,
    q.trapComparison?.trapType ?? '',
    q.trapComparison?.trapChoiceSummary ?? '',
    q.trapComparison?.checkStepVi ?? '',
    q.errorCategory,
  ]
    .join(' ')
    .toLowerCase();

  return terms.some((term) => haystack.includes(term));
}

/**
 * Compute per-part pacing-rush penalty from recent learner history:
 * detects when the learner is missing questions quickly (e.g. P5 <8s, P7 <18s).
 */
function computePacingRushMap(state: AppState): {
  rushByPart: Record<PartNumber, number>;
  rushedQuestionIds: Set<string>;
} {
  const rushByPart: Record<PartNumber, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
  };
  const rushedQuestionIds = new Set<string>();

  for (const rec of state.history) {
    if (rec.isCorrect) continue;
    const isP5Rush = rec.part === 5 && rec.timeSec < 8;
    const isP7Rush = rec.part === 7 && rec.timeSec < 18;
    const isGeneralRush = rec.timeSec > 0 && rec.timeSec < 6 && rec.part >= 5;
    if (isP5Rush || isP7Rush || isGeneralRush) {
      rushByPart[rec.part] = Math.min(20, rushByPart[rec.part] + 4);
      if (!rec.resolved) {
        rushedQuestionIds.add(rec.questionId);
      }
    }
  }

  return { rushByPart, rushedQuestionIds };
}

/**
 * Score a single question block for priority scheduling.
 */
function scoreBlock(
  block: QuestionBlock,
  state: AppState,
  mode: SprintConfig['mode'],
  now: Date,
  pacingCtx: { rushByPart: Record<PartNumber, number>; rushedQuestionIds: Set<string> },
  trapFocus?: string
): number {
  let maxScore = 0;

  for (const q of block.questions) {
    let score = BASELINE_PART_WEIGHT[q.part] * 10;

    // Baseline P1 / P4 / P5 / P7 priority boosts
    const docCount = q.passageTexts?.length ?? 1;
    const subLower = `${q.subType} ${q.trapTag}`.toLowerCase();
    if (q.part === 1) score += 12;
    if (q.part === 4) score += 9;
    if (q.part === 5) score += 10;
    if (q.part === 7 && docCount >= 3) score += 18; // Triple passage 33.3%
    if (q.part === 6 && (subLower.includes('chèn') || subLower.includes('insertion'))) score += 14;

    // Pacing-aware weakness boost
    score += pacingCtx.rushByPart[q.part] ?? 0;
    if (pacingCtx.rushedQuestionIds.has(q.id)) {
      score += 22;
    }

    // Structured TrapComparison questions carry higher pedagogical value for anti-trap training
    if (q.trapComparison) {
      score += 7;
    }
    if (trapFocus && matchesTrapFocus(q, trapFocus)) {
      score += 32;
    }

    // FSRS urgency boost
    const card = state.questionCards[q.id];
    if (card) {
      if (isDue(card, now)) {
        const r = calculateRetrievability(card, now);
        score += 45 + (1 - r) * 25 + card.lapses * 8;
      } else {
        score -= 22;
      }
    } else {
      score += 12;
    }

    // Mode-specific shaping
    if (mode === 'weakness-sniper') {
      if (isWeaknessTagMatch(q)) score += 28;
      if ([1, 4, 5, 7].includes(q.part)) score += 10;
      if (q.difficulty === 3) score += 8;
    }

    score += Math.random() * 6;
    if (score > maxScore) maxScore = score;
  }

  return maxScore;
}

/**
 * Interleave blocks across parts so the learner alternates skills (Interleaved Practice)
 * while respecting top priority and keeping multi-question groups intact.
 */
function selectInterleavedBlocks(blocks: QuestionBlock[], targetCount: number): ToeicQuestion[] {
  const remaining = [...blocks].sort((a, b) => b.priority - a.priority);
  const selected: ToeicQuestion[] = [];
  let lastPart: PartNumber | null = null;

  while (selected.length < targetCount && remaining.length > 0) {
    const slotsLeft = targetCount - selected.length;

    let chosenIdx = remaining.findIndex(
      (b) => b.part !== lastPart && b.questions.length <= slotsLeft
    );

    if (chosenIdx === -1) {
      chosenIdx = remaining.findIndex((b) => b.questions.length <= slotsLeft);
    }

    if (chosenIdx === -1) {
      if (selected.length === 0) {
        chosenIdx = 0;
      } else {
        const smallestIdx = remaining.reduce(
          (best, cur, idx) => (cur.questions.length < remaining[best].questions.length ? idx : best),
          0
        );
        if (remaining[smallestIdx].questions.length <= slotsLeft + 2) {
          chosenIdx = smallestIdx;
        } else {
          break;
        }
      }
    }

    const [picked] = remaining.splice(chosenIdx, 1);
    selected.push(...picked.questions);
    lastPart = picked.part;
  }

  return selected;
}

/**
 * Generate a practice queue for PracticeRunner based on SprintConfig and live AppState.
 */
export function generateSmartQueue(
  allQuestions: ToeicQuestion[],
  state: AppState,
  config: TrapAwareSprintConfig,
  now: Date = new Date()
): ToeicQuestion[] {
  const targetCount = Math.max(1, config.count);
  const trapFocus = config.focusTrapTag ?? config.trapFocus;
  const pacingCtx = computePacingRushMap(state);

  // Explicit questionIds override (e.g., launching specific due items from ErrorGraveyardView)
  if (config.questionIds && config.questionIds.length > 0) {
    const idSet = new Set(config.questionIds);
    const matched = allQuestions.filter((q) => idSet.has(q.id));
    const blocks = buildBlocks(matched);
    return blocks.flatMap((b) => b.questions).slice(0, Math.max(targetCount, matched.length));
  }

  let pool: ToeicQuestion[] = [];

  if (config.mode === 'custom-ets') {
    pool =
      state.customQuestions.length > 0
        ? state.customQuestions
        : allQuestions.filter((q) => q.sourceType === 'User-Imported-ETS');
    if (config.part) {
      pool = pool.filter((q) => q.part === config.part);
    }
    if (trapFocus) {
      const trapFiltered = pool.filter((q) => matchesTrapFocus(q, trapFocus));
      if (trapFiltered.length > 0) pool = trapFiltered;
    }
    const blocks = buildBlocks(pool).map((b) => ({
      ...b,
      priority: scoreBlock(b, state, 'custom-ets', now, pacingCtx, trapFocus),
    }));
    return selectInterleavedBlocks(blocks, targetCount);
  }

  if (config.mode === 'part-drill' && config.part) {
    pool = allQuestions.filter((q) => q.part === config.part);
    if (trapFocus) {
      const trapFiltered = pool.filter((q) => matchesTrapFocus(q, trapFocus));
      if (trapFiltered.length > 0) pool = trapFiltered;
    }
    const blocks = buildBlocks(pool).map((b) => ({
      ...b,
      priority: scoreBlock(b, state, 'part-drill', now, pacingCtx, trapFocus),
    }));
    blocks.sort((a, b) => b.priority - a.priority);
    const picked: ToeicQuestion[] = [];
    for (const block of blocks) {
      if (picked.length >= targetCount) break;
      if (picked.length > 0 && picked.length + block.questions.length > targetCount + 2) {
        continue;
      }
      picked.push(...block.questions);
    }
    return picked;
  }

  if (config.mode === 'error-graveyard') {
    const unresolvedIds = new Set(
      state.history.filter((h) => !h.isCorrect && !h.resolved).map((h) => h.questionId)
    );
    const dueIds = new Set(
      Object.values(state.questionCards)
        .filter((c) => isDue(c, now) && (c.lapses > 0 || c.state === 'relearning' || c.state === 'learning'))
        .map((c) => c.id)
    );
    pool = allQuestions.filter((q) => unresolvedIds.has(q.id) || dueIds.has(q.id));
    if (config.part) {
      pool = pool.filter((q) => q.part === config.part);
    }
    const blocks = buildBlocks(pool).map((b) => ({
      ...b,
      priority: scoreBlock(b, state, 'error-graveyard', now, pacingCtx, trapFocus),
    }));
    return selectInterleavedBlocks(blocks, targetCount);
  }

  if (config.mode === 'weakness-sniper') {
    pool = allQuestions.filter((q) => isWeaknessTagMatch(q));
    if (config.part) {
      const byPart = pool.filter((q) => q.part === config.part);
      if (byPart.length > 0) pool = byPart;
    }
    if (trapFocus) {
      const trapFiltered = pool.filter((q) => matchesTrapFocus(q, trapFocus));
      if (trapFiltered.length > 0) pool = trapFiltered;
    }
    if (pool.length === 0) pool = allQuestions;
    const blocks = buildBlocks(pool).map((b) => ({
      ...b,
      priority: scoreBlock(b, state, 'weakness-sniper', now, pacingCtx, trapFocus),
    }));
    return selectInterleavedBlocks(blocks, targetCount);
  }

  // Default: 'smart-interleaved' (supports optional trapFocus drill)
  pool = allQuestions;
  if (config.part) {
    const byPart = pool.filter((q) => q.part === config.part);
    if (byPart.length > 0) pool = byPart;
  }
  if (trapFocus) {
    const trapFiltered = pool.filter((q) => matchesTrapFocus(q, trapFocus));
    if (trapFiltered.length > 0) pool = trapFiltered;
  }
  const blocks = buildBlocks(pool).map((b) => ({
    ...b,
    priority: scoreBlock(b, state, 'smart-interleaved', now, pacingCtx, trapFocus),
  }));
  return selectInterleavedBlocks(blocks, targetCount);
}

/**
 * Convenience helper for launching targeted Trap-Comparison Drills while keeping groupId blocks intact.
 */
export function generateTrapComparisonQueue(
  allQuestions: ToeicQuestion[],
  state: AppState,
  options: { part?: PartNumber; trapKeywords?: string[]; count?: number },
  now: Date = new Date()
): ToeicQuestion[] {
  const focusStr = options.trapKeywords?.join(', ');
  return generateSmartQueue(
    allQuestions,
    state,
    {
      mode: options.part ? 'part-drill' : 'weakness-sniper',
      part: options.part,
      count: options.count ?? 10,
      instantFeedback: true,
      timed: true,
      focusTrapTag: focusStr,
    },
    now
  );
}

/**
 * Helper to compute live per-part accuracy from AppState.history.
 */
export function computeLivePartStats(
  state: AppState
): Record<PartNumber, { answered: number; correct: number; accuracyPct: number | null }> {
  const result = {
    1: { answered: 0, correct: 0, accuracyPct: null as number | null },
    2: { answered: 0, correct: 0, accuracyPct: null as number | null },
    3: { answered: 0, correct: 0, accuracyPct: null as number | null },
    4: { answered: 0, correct: 0, accuracyPct: null as number | null },
    5: { answered: 0, correct: 0, accuracyPct: null as number | null },
    6: { answered: 0, correct: 0, accuracyPct: null as number | null },
    7: { answered: 0, correct: 0, accuracyPct: null as number | null },
  };

  for (const rec of state.history) {
    const slot = result[rec.part];
    if (!slot) continue;
    slot.answered += 1;
    if (rec.isCorrect) slot.correct += 1;
  }

  for (const p of [1, 2, 3, 4, 5, 6, 7] as PartNumber[]) {
    const slot = result[p];
    slot.accuracyPct = slot.answered > 0 ? Math.round((slot.correct / slot.answered) * 100) : null;
  }

  return result;
}
