import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Flame,
  Play,
  ShieldAlert,
  Sparkles,
  Tag,
} from 'lucide-react';
import {
  ALL_PARTS,
  ERROR_CATEGORIES,
  ErrorCategory,
  ErrorGraveyardViewProps,
  PartNumber,
  ToeicQuestion,
} from '../types/toeic';
import { isDue } from '../engine/fsrs';
import { SEED_S2_ERRORS } from '../engine/storage';

const CATEGORY_META: Record<ErrorCategory, { vi: string; accent: string }> = {
  Vocabulary: {
    vi: 'Từ vựng & Collocation',
    accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
  },
  Grammar: {
    vi: 'Ngữ pháp & Từ loại',
    accent: 'text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/25',
  },
  'Listening Comprehension': {
    vi: 'Nghe hiểu & Bẫy âm thanh',
    accent: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25',
  },
  Paraphrase: {
    vi: 'Diễn đạt lại (Paraphrase)',
    accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  },
  Inference: {
    vi: 'Suy luận & Hàm ý',
    accent: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25',
  },
  'Reading Speed': {
    vi: 'Tốc độ đọc & Scan chứng cứ',
    accent: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/25',
  },
  'Time Management': {
    vi: 'Phân bổ thời gian',
    accent: 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/25',
  },
  Attention: {
    vi: 'Sơ suất & Đọc ẩu bẫy',
    accent: 'text-rose-600 dark:text-rose-400 bg-rose-500/10 border-rose-500/25',
  },
};

const SEED_VOCAB_FALLBACK: Record<string, string[]> = {
  'L-P1-01': ['V001', 'V002'],
  'L-P1-02': ['V003', 'V004'],
  'L-P1-03': ['V005', 'V006'],
  'R-P5-01': ['V014'],
  'R-P5-02': ['V015'],
  'R-P5-03': ['V017'],
  'R-P5-04': ['V016'],
  'R-P5-05': ['V018'],
};

interface TrackedErrorItem {
  questionId: string;
  part: PartNumber;
  errorCategory: ErrorCategory;
  question?: ToeicQuestion;
  seedSummary?: string;
  seedSignal?: string;
  seedCode?: string;
  relatedVocabIds: string[];
  isDueToday: boolean;
  isResolved: boolean;
  wrongCount: number;
  lastTimestamp: string;
  nextReviewIso?: string;
}

function formatDueText(nextReviewIso?: string): string {
  if (!nextReviewIso) return 'Chưa lên lịch';
  const diffMs = new Date(nextReviewIso).getTime() - Date.now();
  if (diffMs <= 0) return 'Đến hạn ngay hôm nay';
  const hours = Math.round(diffMs / (60 * 60 * 1000));
  if (hours < 24) return `Ôn sau ${Math.max(1, hours)} giờ`;
  const days = Math.round(hours / 24);
  return `Ôn sau ${days} ngày`;
}

export const ErrorGraveyardView: React.FC<ErrorGraveyardViewProps> = ({
  state,
  allQuestions,
  onStartSprint,
  onJumpToVocab,
}) => {
  const [partFilter, setPartFilter] = useState<PartNumber | 'ALL'>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<ErrorCategory | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'open' | 'all' | 'resolved'>('open');
  const [expandedTrapIds, setExpandedTrapIds] = useState<Record<string, boolean>>({});

  const questionMap = useMemo(
    () => new Map(allQuestions.map((q) => [q.id, q])),
    [allQuestions]
  );

  const seedMap = useMemo(
    () => new Map(SEED_S2_ERRORS.map((s) => [s.questionId, s])),
    []
  );

  const trackedErrors = useMemo<TrackedErrorItem[]>(() => {
    const now = new Date();
    const map = new Map<string, TrackedErrorItem>();

    const resolveRelatedVocab = (qId: string, q?: ToeicQuestion): string[] => {
      if (q?.relatedVocabIds && q.relatedVocabIds.length > 0) {
        return q.relatedVocabIds;
      }
      return SEED_VOCAB_FALLBACK[qId] ?? [];
    };

    for (const rec of state.history) {
      if (rec.isCorrect) continue;
      const existing = map.get(rec.questionId);
      const q = questionMap.get(rec.questionId);
      const seed = seedMap.get(rec.questionId);
      const card = state.questionCards[rec.questionId];
      const due = card ? isDue(card, now) : !rec.resolved;

      if (!existing) {
        map.set(rec.questionId, {
          questionId: rec.questionId,
          part: rec.part,
          errorCategory: rec.errorCategory,
          question: q,
          seedSummary: seed?.summaryVi,
          seedSignal: seed?.signalVi,
          seedCode: seed?.code,
          relatedVocabIds: resolveRelatedVocab(rec.questionId, q),
          isDueToday: due,
          isResolved: rec.resolved,
          wrongCount: 1,
          lastTimestamp: rec.timestamp,
          nextReviewIso: card?.nextReview,
        });
      } else {
        existing.wrongCount += 1;
        if (!rec.resolved) existing.isResolved = false;
        if (rec.timestamp > existing.lastTimestamp) {
          existing.lastTimestamp = rec.timestamp;
        }
      }
    }

    for (const card of Object.values(state.questionCards)) {
      if (card.lapses > 0 || card.state === 'relearning') {
        if (!map.has(card.id)) {
          const q = questionMap.get(card.id);
          const seed = seedMap.get(card.id);
          if (q || seed) {
            map.set(card.id, {
              questionId: card.id,
              part: q?.part ?? seed!.part,
              errorCategory: q?.errorCategory ?? seed!.errorCategory,
              question: q,
              seedSummary: seed?.summaryVi,
              seedSignal: seed?.signalVi,
              seedCode: seed?.code,
              relatedVocabIds: resolveRelatedVocab(card.id, q),
              isDueToday: isDue(card, now),
              isResolved: card.state === 'review' && !isDue(card, now),
              wrongCount: Math.max(1, card.lapses),
              lastTimestamp: card.lastReview ?? card.nextReview,
              nextReviewIso: card.nextReview,
            });
          }
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => {
      if (a.isDueToday !== b.isDueToday) return a.isDueToday ? -1 : 1;
      if (a.isResolved !== b.isResolved) return a.isResolved ? 1 : -1;
      return b.wrongCount - a.wrongCount;
    });
  }, [state.history, state.questionCards, questionMap, seedMap]);

  const summary = useMemo(() => {
    const dueItems = trackedErrors.filter(
      (e) => (e.isDueToday || !e.isResolved) && Boolean(e.question)
    );
    const openCount = trackedErrors.filter((e) => !e.isResolved).length;
    const resolvedCount = trackedErrors.filter((e) => e.isResolved).length;
    return { dueItems, openCount, resolvedCount, total: trackedErrors.length };
  }, [trackedErrors]);

  const filteredErrors = useMemo(() => {
    return trackedErrors.filter((item) => {
      if (partFilter !== 'ALL' && item.part !== partFilter) return false;
      if (categoryFilter !== 'ALL' && item.errorCategory !== categoryFilter) return false;
      if (statusFilter === 'open' && item.isResolved && !item.isDueToday) return false;
      if (statusFilter === 'resolved' && !item.isResolved) return false;
      return true;
    });
  }, [trackedErrors, partFilter, categoryFilter, statusFilter]);

  const groupedByCategory = useMemo(() => {
    const groups: Record<ErrorCategory, TrackedErrorItem[]> = {
      Vocabulary: [],
      Grammar: [],
      'Listening Comprehension': [],
      Paraphrase: [],
      Inference: [],
      'Reading Speed': [],
      'Time Management': [],
      Attention: [],
    };
    for (const item of filteredErrors) {
      if (groups[item.errorCategory]) {
        groups[item.errorCategory].push(item);
      }
    }
    return groups;
  }, [filteredErrors]);

  const playableFilteredDueIds = useMemo(() => {
    const list = filteredErrors
      .filter((e) => (!e.isResolved || e.isDueToday) && Boolean(e.question))
      .map((e) => e.questionId);
    if (list.length > 0) return list;
    return summary.dueItems.map((e) => e.questionId);
  }, [filteredErrors, summary.dueItems]);

  const allFilteredRelatedVocabIds = useMemo(() => {
    const set = new Set<string>();
    for (const item of filteredErrors) {
      for (const vid of item.relatedVocabIds) {
        set.add(vid);
      }
    }
    return Array.from(set);
  }, [filteredErrors]);

  const handleLaunchDueErrors = () => {
    if (playableFilteredDueIds.length === 0) {
      onStartSprint({
        mode: 'weakness-sniper',
        count: 10,
        instantFeedback: true,
        timed: false,
      });
      return;
    }
    onStartSprint({
      mode: 'error-graveyard',
      count: playableFilteredDueIds.length,
      questionIds: playableFilteredDueIds,
      instantFeedback: true,
      timed: false,
    });
  };

  const handleLaunchWeaknessSniper = () => {
    onStartSprint({
      mode: 'weakness-sniper',
      count: 10,
      part: partFilter === 'ALL' ? undefined : partFilter,
      instantFeedback: true,
      timed: true,
    });
  };

  return (
    <div className="space-y-5 min-w-0">
      {/* Hero Banner */}
      <section className="rounded-3xl border border-rose-500/25 bg-gradient-to-br from-rose-600 via-rose-700 to-amber-700 text-white p-5 sm:p-6 shadow-lg shadow-rose-950/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-white/15 border border-white/20">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-200" />
              <span>FSRS Error Graveyard • 8 Nhóm Lỗi Chuẩn + Đối Chiếu Bẫy</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Kho Lỗi Sai & Phục Thù Điểm Yếu
            </h2>
            <p className="text-xs sm:text-sm text-rose-100 max-w-2xl">
              Gồm 8 lỗi nền từ 03_ERROR_LOG.csv và toàn bộ câu làm sai trong quá trình luyện. Ôn lại theo FSRS và nhảy thẳng sang từ vựng liên quan chỉ với 1 chạm.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleLaunchDueErrors}
              className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-white text-rose-700 hover:bg-rose-50 active:scale-[0.98] font-black text-xs sm:text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              <Flame className="w-4 h-4 text-rose-600" />
              <span>Cày Sạch Lỗi Đến Hạn ({playableFilteredDueIds.length})</span>
            </button>

            <button
              type="button"
              onClick={handleLaunchWeaknessSniper}
              className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-950/35 hover:bg-slate-950/50 border border-white/25 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Luyện Lại Điểm Yếu</span>
            </button>

            {onJumpToVocab && allFilteredRelatedVocabIds.length > 0 && (
              <button
                type="button"
                onClick={() => onJumpToVocab(allFilteredRelatedVocabIds)}
                className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <BookOpen className="w-4 h-4" />
                <span>Ôn Từ Vựng Liên Quan ({allFilteredRelatedVocabIds.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Summary Counters */}
        <div className="grid grid-cols-3 gap-2.5 mt-4">
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center">
            <div className="text-lg sm:text-xl font-black leading-none">{summary.openCount}</div>
            <div className="text-xs text-rose-100 mt-1">Chưa khắc phục</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center">
            <div className="text-lg sm:text-xl font-black leading-none">
              {summary.dueItems.length}
            </div>
            <div className="text-xs text-rose-100 mt-1">Đến hạn hôm nay</div>
          </div>
          <div className="rounded-2xl bg-white/10 border border-white/15 px-3 py-2.5 text-center">
            <div className="text-lg sm:text-xl font-black leading-none">{summary.resolvedCount}</div>
            <div className="text-xs text-rose-100 mt-1">Đã tiêu diệt</div>
          </div>
        </div>
      </section>

      {/* Filter Controls: Status + Part + Error Category */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
            {[
              { id: 'open' as const, label: 'Đến hạn / Mở' },
              { id: 'all' as const, label: `Tất cả (${summary.total})` },
              { id: 'resolved' as const, label: `Đã xong (${summary.resolvedCount})` },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-colors ${
                  statusFilter === s.id
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Error Category Filter Select */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="err-cat-filter"
              className="text-xs font-bold text-slate-600 dark:text-slate-400"
            >
              Nhóm lỗi:
            </label>
            <select
              id="err-cat-filter"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as ErrorCategory | 'ALL')}
              className="min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="ALL">Tất cả 8 nhóm lỗi</option>
              {ERROR_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat} — {CATEGORY_META[cat].vi}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Part Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setPartFilter('ALL')}
            className={`min-h-[36px] px-3 rounded-full text-xs font-bold whitespace-nowrap border transition-colors ${
              partFilter === 'ALL'
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
            }`}
          >
            Tất cả Part
          </button>
          {ALL_PARTS.map((p) => {
            const count = trackedErrors.filter((e) => e.part === p).length;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setPartFilter(p)}
                className={`min-h-[36px] px-3 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  partFilter === p
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                Part {p} {count > 0 ? `(${count})` : ''}
              </button>
            );
          })}
        </div>
      </section>

      {/* 8 Standard Error Categories Breakdown */}
      <section className="space-y-4">
        {filteredErrors.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
            <CheckCircle2 className="w-11 h-11 text-emerald-500 mx-auto" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Sạch bóng lỗi trong bộ lọc này!
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Tuyệt vời! Bạn có thể chuyển bộ lọc sang "Tất cả" hoặc bấm "Luyện Lại Điểm Yếu" để luyện câu khó mới.
            </p>
          </div>
        ) : (
          ERROR_CATEGORIES.map((category) => {
            const items = groupedByCategory[category];
            const meta = CATEGORY_META[category];
            if (items.length === 0) return null;

            const playableCatIds = items
              .filter((it) => Boolean(it.question))
              .map((it) => it.questionId);

            return (
              <div
                key={category}
                className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm"
              >
                <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/60">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span
                      className={`text-xs font-bold px-2.5 py-1 rounded-lg border ${meta.accent}`}
                    >
                      {category}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
                      {meta.vi}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {items.length}
                    </span>
                  </div>

                  {playableCatIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onStartSprint({
                          mode: 'error-graveyard',
                          count: playableCatIds.length,
                          questionIds: playableCatIds,
                          instantFeedback: true,
                          timed: false,
                        })
                      }
                      className="min-h-[38px] px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Luyện nhóm này ({playableCatIds.length})</span>
                    </button>
                  )}
                </div>

                <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {items.map((item) => {
                    const q = item.question;
                    const trapComp = q?.trapComparison;
                    const isTrapOpen = Boolean(expandedTrapIds[item.questionId]);

                    return (
                      <div
                        key={item.questionId}
                        className="p-4 sm:px-5 space-y-2.5 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                                Part {item.part}
                              </span>
                              <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                                {item.seedCode ? `${item.seedCode} • ${item.questionId}` : item.questionId}
                              </span>
                              {(trapComp?.trapType || q?.trapTag) && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
                                  <ShieldAlert className="w-3 h-3" />
                                  <span>{trapComp?.trapType || q?.trapTag}</span>
                                </span>
                              )}
                              {item.isDueToday && !item.isResolved && (
                                <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                                  <AlertTriangle className="w-3 h-3" />
                                  Đến hạn hôm nay
                                </span>
                              )}
                              {item.isResolved && (
                                <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                  <CheckCircle2 className="w-3 h-3" />
                                  Đã khắc phục
                                </span>
                              )}
                              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                                <Clock className="w-3 h-3" />
                                {formatDueText(item.nextReviewIso)}
                              </span>
                            </div>

                            <p className="text-sm font-semibold text-slate-900 dark:text-white line-clamp-2">
                              {q?.prompt || item.seedSummary || `Câu hỏi ${item.questionId}`}
                            </p>

                            {(item.seedSignal || q?.trapTag) && (
                              <div className="flex items-start gap-1.5 text-xs text-amber-700 dark:text-amber-300">
                                <Tag className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                <span>
                                  <strong>Dấu hiệu bẫy:</strong> {item.seedSignal || q?.trapTag}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            {trapComp && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedTrapIds((prev) => ({
                                    ...prev,
                                    [item.questionId]: !prev[item.questionId],
                                  }))
                                }
                                className="min-h-[40px] px-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1"
                              >
                                <span>Đối chiếu bẫy</span>
                                {isTrapOpen ? (
                                  <ChevronUp className="w-3.5 h-3.5" />
                                ) : (
                                  <ChevronDown className="w-3.5 h-3.5" />
                                )}
                              </button>
                            )}

                            {onJumpToVocab && item.relatedVocabIds.length > 0 && (
                              <button
                                type="button"
                                onClick={() => onJumpToVocab(item.relatedVocabIds)}
                                className="min-h-[40px] px-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>Ôn Từ Vựng Liên Quan ({item.relatedVocabIds.length})</span>
                              </button>
                            )}

                            {q && (
                              <button
                                type="button"
                                onClick={() =>
                                  onStartSprint({
                                    mode: 'error-graveyard',
                                    count: 1,
                                    questionIds: [q.id],
                                    instantFeedback: true,
                                    timed: false,
                                  })
                                }
                                className="min-h-[40px] px-3.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                              >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Làm lại ngay</span>
                              </button>
                            )}
                          </div>
                        </div>

                        {trapComp && isTrapOpen && (
                          <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-rose-500/20">
                              <div className="font-bold text-rose-600 dark:text-rose-400 mb-1">
                                Bẫy dễ chọn nhầm
                              </div>
                              <p className="text-slate-600 dark:text-slate-300">
                                {trapComp.trapChoiceSummary}
                              </p>
                            </div>
                            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-emerald-500/20">
                              <div className="font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                                Logic chuẩn
                              </div>
                              <p className="text-slate-600 dark:text-slate-300">
                                {trapComp.correctLogicSummary}
                              </p>
                            </div>
                            <div className="rounded-xl bg-white dark:bg-slate-900 p-2.5 border border-amber-500/20">
                              <div className="font-bold text-amber-700 dark:text-amber-300 mb-1 flex items-center gap-1">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>Checklist 1 giây</span>
                              </div>
                              <p className="text-slate-700 dark:text-slate-200 font-medium">
                                {trapComp.checkStepVi}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </section>

      {/* Compact Overview Pill Strip of All 8 Categories */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
        <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2.5">
          Thống kê đủ 8 nhóm lỗi chuẩn (03_ERROR_LOG.csv)
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ERROR_CATEGORIES.map((cat) => {
            const totalCat = trackedErrors.filter((e) => e.errorCategory === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(categoryFilter === cat ? 'ALL' : cat)}
                className={`rounded-xl border px-3 py-2 flex items-center justify-between gap-2 text-left transition-colors ${
                  categoryFilter === cat
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-indigo-500/40'
                }`}
              >
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                  {cat}
                </span>
                <span
                  className={`text-xs font-black px-2 py-0.5 rounded-full ${
                    totalCat > 0
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  }`}
                >
                  {totalCat}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
