import { ALL_PARTS, AppState, PartNumber } from '../types/toeic';

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function roundToNearest5(val: number): number {
  return Math.round(val / 5) * 5;
}

/**
 * Calibrated TOEIC L+R section score converter.
 * Always returns multiples of 5 within official bounds:
 * - Listening: 5..495
 * - Reading: 5..495
 * - Total: 10..990
 */
export function calculateScaledToeicScore(
  lCorrect: number,
  lTotal: number,
  rCorrect: number,
  rTotal: number
): { scaledL: number; scaledR: number; scaledTotal: number } {
  const lRatio = lTotal > 0 ? clamp(lCorrect / lTotal, 0, 1) : 0;
  const rRatio = rTotal > 0 ? clamp(rCorrect / rTotal, 0, 1) : 0;

  // Monotonic TOEIC-calibrated curve:
  // Listening tends to award slightly more leniency at the top (~96%+ -> 495, ~64% -> 320).
  const rawL =
    lTotal <= 0
      ? 5
      : lRatio >= 0.96
        ? 495
        : 5 + 490 * (0.72 * lRatio + 0.28 * Math.pow(lRatio, 0.72));

  // Reading curve (~98%+ -> 495, ~49% -> 255, ~85% -> 425).
  const rawR =
    rTotal <= 0
      ? 5
      : rRatio >= 0.98
        ? 495
        : 5 + 490 * (0.78 * rRatio + 0.22 * Math.pow(rRatio, 0.85));

  const scaledL = clamp(roundToNearest5(rawL), 5, 495);
  const scaledR = clamp(roundToNearest5(rawR), 5, 495);
  const scaledTotal = clamp(scaledL + scaledR, 10, 990);

  return { scaledL, scaledR, scaledTotal };
}

/**
 * Pacing Guardrail tailored to the learner's profile (finished 9m early on baseline).
 * Flags careless rush errors: Part 5 < 8s or Part 7 < 18s answered incorrectly.
 */
export function evaluatePacingGuardrail(
  part: PartNumber,
  timeSec: number,
  isCorrect: boolean
): { triggered: boolean; messageVi: string } {
  if (isCorrect) {
    return { triggered: false, messageVi: '' };
  }

  if (part === 5 && timeSec < 8) {
    return {
      triggered: true,
      messageVi: `Cảnh báo đọc ẩu (Part 5 chỉ mất ${Math.round(
        timeSec
      )}s): Bạn đang dư 9 phút Reading ở bài baseline — hãy dừng thêm 5–7 giây để soi Từ loại / Động từ trước khi chốt đáp án!`,
    };
  }

  if (part === 7 && timeSec < 18) {
    return {
      triggered: true,
      messageVi: `Cảnh báo lướt nhanh quá mức (Part 7 chỉ mất ${Math.round(
        timeSec
      )}s): Đừng vội chọn theo cảm tính — hãy dùng 9 phút dư để đối chiếu đúng câu bằng chứng trong bài đọc!`,
    };
  }

  return { triggered: false, messageVi: '' };
}

/**
 * Computes predicted TOEIC score blending the learner's baseline (574/990, 113/200),
 * live per-part practice history, and recent CBT full/mini attempts.
 */
export function computePredictedScore(state: AppState): {
  scaledL: number;
  scaledR: number;
  scaledTotal: number;
  projectedCorrect: number;
} {
  const partStats: Record<PartNumber, { answered: number; correct: number }> = {
    1: { answered: 0, correct: 0 },
    2: { answered: 0, correct: 0 },
    3: { answered: 0, correct: 0 },
    4: { answered: 0, correct: 0 },
    5: { answered: 0, correct: 0 },
    6: { answered: 0, correct: 0 },
    7: { answered: 0, correct: 0 },
  };

  for (const rec of state.history) {
    const slot = partStats[rec.part];
    if (!slot) continue;
    slot.answered += 1;
    if (rec.isCorrect) slot.correct += 1;
  }

  let projectedL = 0;
  let projectedR = 0;

  for (const part of ALL_PARTS) {
    const base = state.baseline.parts[part];
    const live = partStats[part];
    const baseRatio = base.total > 0 ? base.correct / base.total : 0.5;

    let blendedRatio = baseRatio;
    if (live.answered >= 3) {
      const liveRatio = live.correct / live.answered;
      const liveWeight = Math.min(0.65, live.answered / Math.max(10, base.total * 1.5));
      blendedRatio = baseRatio * (1 - liveWeight) + liveRatio * liveWeight;
    }

    const expectedPartCorrect = blendedRatio * base.total;
    if (part <= 4) {
      projectedL += expectedPartCorrect;
    } else {
      projectedR += expectedPartCorrect;
    }
  }

  // Incorporate recent CBT attempt performance (weighted up to 35% when >= 50 questions)
  const attempts = state.cbtAttempts ?? [];
  if (attempts.length > 0) {
    const latest = attempts[attempts.length - 1];
    if (latest.listeningTotal > 0) {
      const lAttemptScore = (latest.listeningCorrect / latest.listeningTotal) * 100;
      const lWeight = clamp(latest.listeningTotal / 100, 0.1, 0.35);
      projectedL = projectedL * (1 - lWeight) + lAttemptScore * lWeight;
    }
    if (latest.readingTotal > 0) {
      const rAttemptScore = (latest.readingCorrect / latest.readingTotal) * 100;
      const rWeight = clamp(latest.readingTotal / 100, 0.1, 0.35);
      projectedR = projectedR * (1 - rWeight) + rAttemptScore * rWeight;
    }
  }

  const roundedL = Math.round(clamp(projectedL, 0, 100));
  const roundedR = Math.round(clamp(projectedR, 0, 100));
  const projectedCorrect = clamp(roundedL + roundedR, 0, 200);
  const { scaledL, scaledR, scaledTotal } = calculateScaledToeicScore(
    roundedL,
    100,
    roundedR,
    100
  );

  return {
    scaledL,
    scaledR,
    scaledTotal,
    projectedCorrect,
  };
}
