import { FSRSCard, FSRSRating } from '../types/toeic';

/**
 * FSRS-4.5 inspired Spaced Repetition Engine
 * Core forgetting curve: R(t, S) = (1 + t / (9 * S)) ^ (-1)
 * where t = elapsed days since lastReview, S = stability (days until R drops to 90%).
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const MINUTE_MS = 60 * 1000;

// FSRS-4.5 default-calibrated initial stability in days for Again/Hard/Good/Easy
const INITIAL_STABILITY: Record<FSRSRating, number> = {
  1: 0.25, // ~6h (re-queued in ~10m in learning state)
  2: 1.0,
  3: 2.5,
  4: 5.5,
};

// Initial difficulty on [1, 10] scale
const INITIAL_DIFFICULTY: Record<FSRSRating, number> = {
  1: 7.4,
  2: 6.2,
  3: 5.0,
  4: 3.4,
};

const DESIRED_RETENTION = 0.9;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function createNewCard(id: string, now: Date = new Date()): FSRSCard {
  return {
    id,
    stability: 0,
    difficulty: 5.0,
    reps: 0,
    lapses: 0,
    state: 'new',
    lastReview: null,
    nextReview: now.toISOString(),
  };
}

/** Alias kept for Milestone 1 contract ergonomics alongside createNewCard. */
export const createInitialCard = createNewCard;

/**
 * Retrievability R(t, S) = (1 + t / (9 * S)) ^ -1
 * Returns a probability in [0, 1].
 */
export function calculateRetrievability(card: FSRSCard, now: Date = new Date()): number {
  if (!card.lastReview || card.stability <= 0) return 0;
  const elapsedDays = Math.max(0, (now.getTime() - new Date(card.lastReview).getTime()) / DAY_MS);
  return Math.pow(1 + elapsedDays / (9 * card.stability), -1);
}

/**
 * Next interval in days for a target retention rate (default 0.9 => t = S).
 * From R = (1 + t / (9*S))^-1 => t = 9 * S * (1/R - 1).
 */
export function nextIntervalDays(stability: number, targetRetention: number = DESIRED_RETENTION): number {
  const raw = 9 * stability * (1 / targetRetention - 1);
  return Math.max(0.01, raw);
}

/**
 * Compute updated FSRSCard and next review timestamp after a review rating.
 */
export function reviewFSRSCard(
  existingCard: FSRSCard | undefined,
  id: string,
  rating: FSRSRating,
  now: Date = new Date()
): FSRSCard {
  const card = existingCard ?? createNewCard(id, now);
  const nowIso = now.toISOString();

  // First review of a brand-new card
  if (card.state === 'new' || card.reps === 0) {
    const newStability = INITIAL_STABILITY[rating];
    const newDifficulty = clamp(INITIAL_DIFFICULTY[rating], 1, 10);

    let nextReviewMs: number;
    let nextState: FSRSCard['state'];

    if (rating === 1) {
      nextState = 'learning';
      nextReviewMs = now.getTime() + 10 * MINUTE_MS; // 10 minutes
    } else if (rating === 2) {
      nextState = 'learning';
      nextReviewMs = now.getTime() + 12 * 60 * MINUTE_MS; // 12 hours
    } else {
      nextState = 'review';
      const days = Math.max(1, Math.round(nextIntervalDays(newStability)));
      nextReviewMs = now.getTime() + days * DAY_MS;
    }

    return {
      id,
      stability: Number(newStability.toFixed(3)),
      difficulty: Number(newDifficulty.toFixed(3)),
      reps: 1,
      lapses: rating === 1 ? card.lapses + 1 : card.lapses,
      state: nextState,
      lastReview: nowIso,
      nextReview: new Date(nextReviewMs).toISOString(),
    };
  }

  // Subsequent reviews
  const retrievability = calculateRetrievability(card, now);

  // Mean-reverting difficulty update (FSRS-4.5)
  const deltaD = -0.65 * (rating - 3);
  const meanRevertedD = 0.08 * 5.0 + 0.92 * (card.difficulty + deltaD);
  const nextDifficulty = clamp(meanRevertedD, 1, 10);

  let nextStability: number;
  let nextState: FSRSCard['state'];
  let nextLapses = card.lapses;
  let nextReviewMs: number;

  if (rating === 1) {
    // Lapse: stability drops sharply, relearning in 10 minutes
    nextLapses += 1;
    nextState = 'relearning';
    nextStability = Math.max(
      0.2,
      card.stability * 0.35 * Math.pow(nextDifficulty / 5, -0.3) * Math.exp(0.2 * (1 - retrievability))
    );
    nextReviewMs = now.getTime() + 10 * MINUTE_MS;
  } else {
    // Recall success: stability grows more when retrieved at lower retrievability (desirable difficulty!)
    const hardPenalty = rating === 2 ? 0.8 : 1.0;
    const easyBonus = rating === 4 ? 1.35 : 1.0;
    const difficultyFactor = Math.max(0.25, 11 - nextDifficulty);
    const stabilityFactor = Math.pow(Math.max(card.stability, 0.25), -0.15);
    const recallGain = Math.exp(0.95 * (1 - retrievability)) - 1;

    const growthMultiplier = 1 + 0.32 * difficultyFactor * stabilityFactor * (1 + recallGain) * hardPenalty * easyBonus;
    nextStability = clamp(Math.max(card.stability + 0.3, card.stability * growthMultiplier), 0.3, 365);

    nextState = 'review';
    const rawDays = nextIntervalDays(nextStability);
    const scheduledDays =
      rating === 2
        ? Math.max(0.5, Number((rawDays * 0.8).toFixed(2)))
        : rating === 4
          ? Math.max(2, Math.round(rawDays * 1.25))
          : Math.max(1, Math.round(rawDays));

    nextReviewMs = now.getTime() + scheduledDays * DAY_MS;
  }

  return {
    id,
    stability: Number(nextStability.toFixed(3)),
    difficulty: Number(nextDifficulty.toFixed(3)),
    reps: card.reps + 1,
    lapses: nextLapses,
    state: nextState,
    lastReview: nowIso,
    nextReview: new Date(nextReviewMs).toISOString(),
  };
}

/**
 * Returns true if the card is due at `now`.
 */
export function isDue(card: FSRSCard | undefined, now: Date = new Date()): boolean {
  if (!card) return false;
  return new Date(card.nextReview).getTime() <= now.getTime();
}

/**
 * Human-readable Vietnamese interval preview for each of the 4 FSRS rating buttons.
 */
export function getNextIntervalText(
  card: FSRSCard | undefined,
  rating: FSRSRating,
  now: Date = new Date()
): string {
  const simulated = reviewFSRSCard(card, card?.id ?? 'preview', rating, now);
  const diffMs = Math.max(0, new Date(simulated.nextReview).getTime() - now.getTime());
  const diffMinutes = Math.round(diffMs / MINUTE_MS);

  if (diffMinutes < 60) {
    return `${Math.max(1, diffMinutes)} phút`;
  }
  const diffHours = Math.round(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours} giờ`;
  }
  const diffDays = Math.round(diffMs / DAY_MS);
  if (diffDays < 30) {
    return `${diffDays} ngày`;
  }
  const diffMonths = Number((diffDays / 30).toFixed(1));
  return `${diffMonths} tháng`;
}

/**
 * Preview all 4 rating intervals at once for UI buttons.
 */
export function getAllIntervalPreviews(
  card: FSRSCard | undefined,
  now: Date = new Date()
): Record<FSRSRating, string> {
  return {
    1: getNextIntervalText(card, 1, now),
    2: getNextIntervalText(card, 2, now),
    3: getNextIntervalText(card, 3, now),
    4: getNextIntervalText(card, 4, now),
  };
}
