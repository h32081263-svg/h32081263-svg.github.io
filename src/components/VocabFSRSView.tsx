import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Filter,
  Headphones,
  Image as ImageIcon,
  Lightbulb,
  List,
  PenTool,
  RotateCcw,
  Search,
  ShieldAlert,
  Sparkles,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { FSRSRating, PartNumber, VocabFSRSViewProps, VocabItem } from '../types/toeic';
import { getAllIntervalPreviews, isDue } from '../engine/fsrs';
import { FULL_VOCAB_BANK } from '../data/vocabCatalog';
import {
  AudioPictureSniperGame,
  getVisualForWord,
  MatchDashGame,
  PictureCatchGame,
} from './VocabGames';
import {
  AudioListeningMatchMode,
  ConfusableTrapQuizMode,
  QuickContextClozeMode,
  speakVocabOffline,
  stopVocabOfflineAudio,
} from './VocabFastLearnModes';

type VocabMode =
  | 'flashcards'
  | 'quick-cloze'
  | 'audio-match'
  | 'confusable-quiz'
  | 'picture-catch'
  | 'match-dash'
  | 'audio-sniper'
  | 'list';

const LIST_PAGE_SIZE = 40;

export const VocabFSRSView: React.FC<VocabFSRSViewProps> = ({
  vocabBank,
  state,
  onReviewVocab,
  focusVocabIds,
  onClearFocusVocab,
}) => {
  // Automatically upgrade legacy 403-item VOCAB_BANK (or empty fallback) to FULL_VOCAB_BANK (988+)
  const effectiveVocabBank = useMemo<VocabItem[]>(() => {
    if (
      vocabBank.length === 0 ||
      (vocabBank.length >= 400 && vocabBank.length < FULL_VOCAB_BANK.length)
    ) {
      return FULL_VOCAB_BANK;
    }
    return vocabBank;
  }, [vocabBank]);

  const [mode, setMode] = useState<VocabMode>('flashcards');
  const [selectedTopic, setSelectedTopic] = useState<string>('ALL');
  const [selectedPart, setSelectedPart] = useState<PartNumber | 'ALL'>('ALL');
  const [onlyDue, setOnlyDue] = useState<boolean>(false);
  const [onlySaved, setOnlySaved] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [listLimit, setListLimit] = useState<number>(LIST_PAGE_SIZE);

  // Visual 3D Flashcard state
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [hideWordOnFront, setHideWordOnFront] = useState<boolean>(false);
  const [cardIndex, setCardIndex] = useState<number>(0);

  useEffect(() => {
    return () => {
      stopVocabOfflineAudio();
    };
  }, []);

  const savedSet = useMemo(
    () => new Set(state.savedVocabIds ?? []),
    [state.savedVocabIds]
  );

  const focusSet = useMemo(
    () =>
      focusVocabIds && focusVocabIds.length > 0 ? new Set(focusVocabIds) : null,
    [focusVocabIds]
  );

  const focusWordsPreview = useMemo(() => {
    if (!focusSet) return [];
    return effectiveVocabBank.filter((v) => focusSet.has(v.id));
  }, [effectiveVocabBank, focusSet]);

  const topics = useMemo(() => {
    const set = new Set<string>();
    for (const v of effectiveVocabBank) {
      if (v.topicPart) set.add(v.topicPart);
    }
    return ['ALL', ...Array.from(set).sort()];
  }, [effectiveVocabBank]);

  const stats = useMemo(() => {
    let dueCount = 0;
    let masteredCount = 0;
    let learningCount = 0;
    const now = new Date();
    for (const v of effectiveVocabBank) {
      const card = state.vocabCards[v.id];
      if (!card || isDue(card, now)) dueCount += 1;
      if (card && card.state === 'review' && card.stability >= 3.5) {
        masteredCount += 1;
      } else if (card && card.reps > 0) {
        learningCount += 1;
      }
    }
    return {
      total: effectiveVocabBank.length,
      dueCount,
      masteredCount,
      learningCount,
      savedCount: savedSet.size,
    };
  }, [effectiveVocabBank, state.vocabCards, savedSet.size]);

  const filteredVocab = useMemo(() => {
    const now = new Date();
    const q = searchQuery.trim().toLowerCase();
    const items = effectiveVocabBank.filter((v) => {
      if (focusSet && !focusSet.has(v.id)) return false;
      if (onlySaved && !savedSet.has(v.id)) return false;
      if (selectedTopic !== 'ALL' && v.topicPart !== selectedTopic) return false;
      if (selectedPart !== 'ALL') {
        const matchesPart =
          v.partTag === selectedPart || v.topicPart.includes(String(selectedPart));
        if (!matchesPart) return false;
      }
      if (onlyDue) {
        const card = state.vocabCards[v.id];
        if (card && !isDue(card, now)) return false;
      }
      if (q) {
        const vis = getVisualForWord(v.id);
        const hay =
          `${v.word} ${v.meaningVi} ${v.definitionEn ?? ''} ${v.synonyms} ${v.collocations} ${v.topicPart} ${v.confusableTrap ?? ''} ${vis.memoryHookVi}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Prioritize saved/due & unseen cards first for FSRS efficiency
    return items.sort((a, b) => {
      const savedA = savedSet.has(a.id) ? 1 : 0;
      const savedB = savedSet.has(b.id) ? 1 : 0;
      if (savedA !== savedB) return savedB - savedA;
      const ca = state.vocabCards[a.id];
      const cb = state.vocabCards[b.id];
      const dueA = !ca || isDue(ca, now) ? 1 : 0;
      const dueB = !cb || isDue(cb, now) ? 1 : 0;
      if (dueA !== dueB) return dueB - dueA;
      const lapsesA = ca?.lapses ?? 0;
      const lapsesB = cb?.lapses ?? 0;
      return lapsesB - lapsesA;
    });
  }, [
    effectiveVocabBank,
    focusSet,
    onlySaved,
    savedSet,
    selectedTopic,
    selectedPart,
    onlyDue,
    searchQuery,
    state.vocabCards,
  ]);

  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
    setListLimit(LIST_PAGE_SIZE);
  }, [selectedTopic, selectedPart, onlyDue, onlySaved, searchQuery, focusVocabIds]);

  const currentCardItem: VocabItem | undefined =
    filteredVocab.length > 0 ? filteredVocab[cardIndex % filteredVocab.length] : undefined;

  const currentFSRSCard = currentCardItem ? state.vocabCards[currentCardItem.id] : undefined;
  const intervalPreviews = useMemo(
    () => getAllIntervalPreviews(currentFSRSCard),
    [currentFSRSCard]
  );

  const handleRateFlashcard = useCallback(
    (rating: FSRSRating) => {
      if (!currentCardItem) return;
      onReviewVocab(currentCardItem.id, rating);
      setIsFlipped(false);
      setCardIndex((prev) => (filteredVocab.length > 1 ? (prev + 1) % filteredVocab.length : 0));
    },
    [currentCardItem, filteredVocab.length, onReviewVocab]
  );

  // Keyboard shortcuts for Visual Flashcards (Space = flip, 1-4 = FSRS rate, R = speak)
  useEffect(() => {
    if (mode !== 'flashcards' || !currentCardItem) return;
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        setIsFlipped((f) => !f);
      } else if (e.key.toLowerCase() === 'r') {
        speakVocabOffline(currentCardItem.word);
      } else if (isFlipped && ['1', '2', '3', '4'].includes(e.key)) {
        handleRateFlashcard(Number(e.key) as FSRSRating);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, currentCardItem, isFlipped, handleRateFlashcard]);

  const modeTabs: {
    id: VocabMode;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string;
  }[] = [
    {
      id: 'flashcards',
      label: '🃏 Thẻ FSRS 3D',
      shortLabel: '🃏 Thẻ FSRS',
      icon: Sparkles,
      accent: 'from-indigo-600 to-violet-600',
    },
    {
      id: 'quick-cloze',
      label: '✍️ Quick Context Cloze',
      shortLabel: '✍️ Điền Ngữ Cảnh',
      icon: PenTool,
      accent: 'from-blue-600 to-indigo-600',
    },
    {
      id: 'audio-match',
      label: '🔊 Audio Listening Match',
      shortLabel: '🔊 Nghe Khớp',
      icon: Headphones,
      accent: 'from-sky-600 to-cyan-600',
    },
    {
      id: 'confusable-quiz',
      label: '⚖️ Confusable Trap Quiz',
      shortLabel: '⚖️ Bẫy Cặp Từ',
      icon: ShieldAlert,
      accent: 'from-amber-600 to-orange-600',
    },
    {
      id: 'picture-catch',
      label: '🖼️ Nhìn Hình Bắt Chữ',
      shortLabel: '🖼️ Bắt Chữ',
      icon: ImageIcon,
      accent: 'from-fuchsia-600 to-indigo-600',
    },
    {
      id: 'match-dash',
      label: '⚡ Ghép Cặp Thần Tốc',
      shortLabel: '⚡ Ghép Cặp',
      icon: Zap,
      accent: 'from-emerald-600 to-teal-600',
    },
    {
      id: 'audio-sniper',
      label: '🎧 Nghe & Săn Hình',
      shortLabel: '🎧 Săn Hình',
      icon: Volume2,
      accent: 'from-violet-600 to-purple-600',
    },
    {
      id: 'list',
      label: '📋 Tra Cứu Kho Từ',
      shortLabel: '📋 Tra Cứu',
      icon: List,
      accent: 'from-slate-700 to-slate-800',
    },
  ];

  const fsrsButtons: {
    rating: FSRSRating;
    label: string;
    style: string;
  }[] = [
    {
      rating: 1,
      label: 'Again • Quên',
      style:
        'border-rose-500/35 bg-rose-500/10 hover:bg-rose-600 hover:text-white text-rose-700 dark:text-rose-300',
    },
    {
      rating: 2,
      label: 'Hard • Khó',
      style:
        'border-amber-500/35 bg-amber-500/10 hover:bg-amber-600 hover:text-white text-amber-700 dark:text-amber-300',
    },
    {
      rating: 3,
      label: 'Good • Tốt',
      style:
        'border-emerald-500/35 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-700 dark:text-emerald-300',
    },
    {
      rating: 4,
      label: 'Easy • Dễ',
      style:
        'border-sky-500/35 bg-sky-500/10 hover:bg-sky-600 hover:text-white text-sky-700 dark:text-sky-300',
    },
  ];

  const isGameOrFastMode =
    mode === 'picture-catch' ||
    mode === 'match-dash' ||
    mode === 'audio-sniper' ||
    mode === 'quick-cloze' ||
    mode === 'audio-match' ||
    mode === 'confusable-quiz';

  const resetFilters = () => {
    setSelectedTopic('ALL');
    setSelectedPart('ALL');
    setOnlyDue(false);
    setOnlySaved(false);
    setSearchQuery('');
    onClearFocusVocab?.();
  };

  return (
    <div className="space-y-4 sm:space-y-5 min-w-0">
      {/* Focus Banner when jumped from Error Graveyard or CBT/Practice */}
      {focusSet && (
        <div className="rounded-2xl border-2 border-amber-500/40 bg-amber-500/10 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1 min-w-0">
            <div className="text-xs font-black uppercase tracking-wide text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>
                Đang lọc {focusWordsPreview.length} từ vựng từ Kho Lỗi Sai / Câu Vừa Làm
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {focusWordsPreview.slice(0, 8).map((v) => (
                <span
                  key={v.id}
                  className="px-2.5 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-amber-500/30 text-xs font-bold text-slate-800 dark:text-amber-100"
                >
                  {v.word}
                </span>
              ))}
              {focusWordsPreview.length > 8 && (
                <span className="text-xs font-semibold text-amber-800 dark:text-amber-300 self-center">
                  +{focusWordsPreview.length - 8} từ khác
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onClearFocusVocab?.()}
            className="min-h-[40px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center"
          >
            <X className="w-4 h-4" />
            <span>Xóa lọc từ câu sai</span>
          </button>
        </div>
      )}

      {/* Header, Mode Arena Tabs & Filters */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Kho Từ Vựng 850+ ({stats.total} từ) • Học Nhanh & FSRS-4.5</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Ngữ cảnh TOEIC thực chiến, cặp từ dễ nhầm, phát âm offline 100% & 6 chế độ luyện chống chán
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border border-indigo-500/20">
              {stats.dueCount} đến hạn
            </span>
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
              {stats.masteredCount} nhớ sâu
            </span>
            {stats.savedCount > 0 && (
              <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20">
                {stats.savedCount} đã lưu
              </span>
            )}
          </div>
        </div>

        {/* 8 Interactive Modes Grid (fits cleanly on 1280x720 & 1920x1080) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {modeTabs.map((tab) => {
            const isActive = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMode(tab.id)}
                className={`min-h-[44px] px-3 py-2 rounded-2xl text-xs font-bold border transition-all flex items-center justify-center text-center active:scale-[0.98] ${
                  isActive
                    ? `bg-gradient-to-r ${tab.accent} text-white border-transparent shadow-md`
                    : 'bg-slate-50 dark:bg-slate-950/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                }`}
              >
                <span className="hidden md:inline truncate">{tab.label}</span>
                <span className="md:hidden truncate">{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Search, Saved Filter, Due Filter & Topic/Part Selectors */}
        <div className="space-y-2.5">
          <div className="flex flex-col lg:flex-row gap-2">
            {!isGameOrFastMode && (
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm từ tiếng Anh, nghĩa Việt, bẫy nhầm lẫn, collocation..."
                  className="w-full min-h-[42px] pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Lọc theo chủ đề từ vựng"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-full"
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t === 'ALL' ? `Tất cả chủ đề (${effectiveVocabBank.length})` : t}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlySaved((v) => !v)}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                  onlySaved
                    ? 'bg-amber-600 text-white border-amber-600'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                }`}
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>Từ từ câu sai / Đã lưu ({stats.savedCount})</span>
              </button>

              <button
                type="button"
                onClick={() => setOnlyDue((v) => !v)}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-colors shrink-0 ${
                  onlyDue
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Chỉ từ đến hạn</span>
              </button>
            </div>
          </div>

          {/* Part 1-7 Quick Filter Pills (wrapped cleanly without horizontal overflow) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedPart('ALL')}
              className={`min-h-[32px] px-3 rounded-full text-xs font-semibold border transition-colors ${
                selectedPart === 'ALL'
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
              }`}
            >
              Mọi Part ({filteredVocab.length} khớp)
            </button>
            {([1, 2, 3, 4, 5, 6, 7] as PartNumber[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setSelectedPart(p)}
                className={`min-h-[32px] px-3 rounded-full text-xs font-semibold border transition-colors ${
                  selectedPart === p
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                Part {p}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Empty Filter State */}
      {filteredVocab.length === 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            {onlySaved && stats.savedCount === 0
              ? 'Chưa có từ nào trong danh sách "Từ từ câu sai / Đã lưu"'
              : 'Không có từ nào khớp bộ lọc hiện tại!'}
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {onlySaved && stats.savedCount === 0
              ? 'Khi làm sai hoặc giải thích câu hỏi ở Practice / CBT, bấm "Lưu từ vào SRS" để gom vào đây ôn tập trung.'
              : 'Bạn đã ôn xong các từ đến hạn trong bộ lọc này, hoặc thử đặt lại bộ lọc.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
          >
            Hiện tất cả {effectiveVocabBank.length} từ
          </button>
        </div>
      )}

      {/* MODE 1: VISUAL 3D-FLIP FLASHCARDS */}
      {mode === 'flashcards' && currentCardItem && (() => {
        const visual = getVisualForWord(currentCardItem.id);
        return (
          <section className="max-w-3xl mx-auto space-y-4">
            {/* Sub-header controls: Card counter + "Hide word" recall toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Thẻ FSRS{' '}
                <strong className="text-slate-900 dark:text-white">
                  {(cardIndex % filteredVocab.length) + 1}
                </strong>{' '}
                / {filteredVocab.length}
              </span>

              <button
                type="button"
                onClick={() => setHideWordOnFront((v) => !v)}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 transition-colors ${
                  hideWordOnFront
                    ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                {hideWordOnFront ? (
                  <Eye className="w-3.5 h-3.5" />
                ) : (
                  <EyeOff className="w-3.5 h-3.5" />
                )}
                <span>
                  {hideWordOnFront
                    ? '👁️ Đang ẩn chữ (Nhớ từ hình/nghĩa)'
                    : '🙈 Ẩn từ mặt trước'}
                </span>
              </button>
            </div>

            {/* 3D Flip Container */}
            <div
              className="cursor-pointer select-none"
              style={{ perspective: '1200px' }}
              onClick={() => setIsFlipped((f) => !f)}
            >
              <div
                className="grid transition-transform duration-500"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                }}
              >
                {/* FRONT FACE */}
                <div
                  className="col-start-1 row-start-1 rounded-3xl border-2 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-lg flex flex-col justify-between gap-4"
                  style={{
                    backfaceVisibility: 'hidden',
                    borderColor: `${visual.accentColor}45`,
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className="text-xs font-bold px-3 py-1 rounded-full border"
                        style={{
                          backgroundColor: `${visual.accentColor}15`,
                          borderColor: `${visual.accentColor}40`,
                          color: visual.accentColor,
                        }}
                      >
                        {currentCardItem.topicPart}
                      </span>
                      {currentCardItem.partTag && (
                        <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                          Part {currentCardItem.partTag}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {!currentFSRSCard
                        ? 'Thẻ mới'
                        : currentFSRSCard.state === 'review'
                          ? `Ôn tập • S=${currentFSRSCard.stability.toFixed(1)}d`
                          : 'Đang củng cố'}
                    </span>
                  </div>

                  {/* Illustration */}
                  <div className="w-full max-w-md mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 shadow-inner [&_svg]:w-full [&_svg]:h-full [&_svg]:block">
                    <div
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ __html: visual.svg }}
                    />
                  </div>

                  {/* Word / Recall Area */}
                  <div className="text-center space-y-2">
                    {hideWordOnFront ? (
                      <div className="rounded-2xl bg-amber-500/10 border border-dashed border-amber-500/40 px-4 py-3 space-y-1">
                        <div className="text-sm font-black text-amber-800 dark:text-amber-300">
                          🙈 Thử nhớ từ tiếng Anh từ gợi ý!
                        </div>
                        <div className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Gợi ý: {currentCardItem.definitionEn || visual.visualCue} ({currentCardItem.pos})
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
                          {currentCardItem.word}
                        </div>
                        <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                          <span className="font-mono">{currentCardItem.ipa}</span>
                          <span>•</span>
                          <span className="italic font-bold text-indigo-600 dark:text-indigo-400">
                            ({currentCardItem.pos})
                          </span>
                        </div>
                      </>
                    )}

                    <div className="flex items-center justify-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakVocabOffline(currentCardItem.word, 0.95);
                        }}
                        className="min-h-[42px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-2 shadow-md shadow-indigo-600/20"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>Phát âm chuẩn</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakVocabOffline(currentCardItem.word, 0.72);
                        }}
                        className="min-h-[42px] px-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold"
                      >
                        🐢 0.7x chậm
                      </button>
                    </div>
                  </div>

                  <div className="text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1.5">
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Chạm thẻ (hoặc Space) để xem Nghĩa Việt, Giải thích EN, Bẫy nhầm & Ví dụ</span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  className="col-start-1 row-start-1 rounded-3xl border-2 border-emerald-500/35 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-lg flex flex-col justify-between gap-3"
                  style={{
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-20 h-14 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 shrink-0 [&_svg]:w-full [&_svg]:h-full"
                        dangerouslySetInnerHTML={{ __html: visual.svg }}
                      />
                      <div className="min-w-0">
                        <div className="text-lg sm:text-xl font-black text-slate-900 dark:text-white leading-tight">
                          {currentCardItem.word}{' '}
                          <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                            ({currentCardItem.pos})
                          </span>
                        </div>
                        <div className="text-sm sm:text-base font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {currentCardItem.meaningVi}
                        </div>
                        {currentCardItem.definitionEn && (
                          <div className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                            {currentCardItem.definitionEn}
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakVocabOffline(currentCardItem.example, 0.95);
                      }}
                      aria-label="Nghe câu ví dụ"
                      className="min-w-[44px] min-h-[44px] rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Confusable Trap or Visual Memory Hook */}
                  {currentCardItem.confusableTrap ? (
                    <div className="rounded-2xl bg-rose-500/10 border border-rose-500/30 p-3 flex items-start gap-2.5">
                      <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-black text-rose-800 dark:text-rose-300 uppercase tracking-wide">
                          ⚠️ Cảnh báo bẫy dễ nhầm
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-rose-50 mt-0.5 leading-relaxed">
                          {currentCardItem.confusableTrap}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 p-3 flex items-start gap-2.5">
                      <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-black text-amber-800 dark:text-amber-300 uppercase tracking-wide">
                          💡 Mẹo nhớ nhanh
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-amber-50 mt-0.5 leading-relaxed">
                          {visual.memoryHookVi}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* TOEIC Example */}
                  <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 space-y-1">
                    <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      Ví dụ thực chiến TOEIC
                    </div>
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      “{currentCardItem.example}”
                    </p>
                  </div>

                  {/* Collocations & Synonyms */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl bg-indigo-500/5 border border-indigo-500/20 p-2.5">
                      <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-0.5">
                        Collocations (Cụm đi kèm)
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        {currentCardItem.collocations}
                      </div>
                    </div>
                    <div className="rounded-xl bg-violet-500/5 border border-violet-500/20 p-2.5">
                      <div className="font-bold text-violet-700 dark:text-violet-300 mb-0.5">
                        Synonyms / Paraphrase
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        {currentCardItem.synonyms}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    <strong className="text-slate-800 dark:text-slate-200">Word Family:</strong>{' '}
                    {currentCardItem.wordFamily}
                  </div>
                </div>
              </div>
            </div>

            {/* 4 FSRS-4.5 Rating Buttons */}
            {isFlipped ? (
              <div className="space-y-2 animate-slide-up">
                <div className="text-center text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Chấm mức độ nhớ FSRS-4.5 (hoặc nhấn phím 1–4):
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {fsrsButtons.map((btn) => (
                    <button
                      key={btn.rating}
                      type="button"
                      onClick={() => handleRateFlashcard(btn.rating)}
                      className={`min-h-[58px] rounded-2xl border p-2 flex flex-col items-center justify-center transition-all active:scale-[0.97] ${btn.style}`}
                    >
                      <span className="text-xs sm:text-sm font-black">{btn.label}</span>
                      <span className="text-xs opacity-85 mt-0.5">
                        {intervalPreviews[btn.rating]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="w-full min-h-[50px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md shadow-indigo-600/20 transition-colors"
              >
                Lật thẻ xem nghĩa, bẫy từ vựng & chấm FSRS-4.5
              </button>
            )}
          </section>
        );
      })()}

      {/* FAST-LEARN MODE 1: QUICK CONTEXT CLOZE */}
      {mode === 'quick-cloze' && filteredVocab.length > 0 && (
        <QuickContextClozeMode
          key={`cloze-${selectedTopic}-${selectedPart}-${onlyDue}-${onlySaved}-${focusVocabIds?.join(',') ?? ''}`}
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* FAST-LEARN MODE 2: AUDIO LISTENING MATCH */}
      {mode === 'audio-match' && filteredVocab.length > 0 && (
        <AudioListeningMatchMode
          key={`amatch-${selectedTopic}-${selectedPart}-${onlyDue}-${onlySaved}-${focusVocabIds?.join(',') ?? ''}`}
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* FAST-LEARN MODE 3: CONFUSABLE PAIR TRAP QUIZ */}
      {mode === 'confusable-quiz' && (
        <ConfusableTrapQuizMode
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* VISUAL GAME 1: 🖼️ NHÌN HÌNH BẮT CHỮ */}
      {mode === 'picture-catch' && filteredVocab.length > 0 && (
        <PictureCatchGame
          key={`catch-${selectedTopic}-${selectedPart}-${onlyDue}-${onlySaved}`}
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* VISUAL GAME 2: ⚡ GHÉP CẶP THẦN TỐC */}
      {mode === 'match-dash' && filteredVocab.length > 0 && (
        <MatchDashGame
          key={`dash-${selectedTopic}-${selectedPart}-${onlyDue}-${onlySaved}`}
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* VISUAL GAME 3: 🎧 NGHE & SĂN HÌNH */}
      {mode === 'audio-sniper' && filteredVocab.length > 0 && (
        <AudioPictureSniperGame
          key={`sniper-${selectedTopic}-${selectedPart}-${onlyDue}-${onlySaved}`}
          vocabPool={filteredVocab}
          allVocab={effectiveVocabBank}
          onReviewVocab={onReviewVocab}
        />
      )}

      {/* LIST / CATALOG VIEW (PAGINATED FOR INSTANT LAPTOP RENDERING) */}
      {mode === 'list' && filteredVocab.length > 0 && (
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredVocab.slice(0, listLimit).map((v) => {
              const card = state.vocabCards[v.id];
              const due = !card || isDue(card);
              const vis = getVisualForWord(v.id);
              const isSaved = savedSet.has(v.id);
              return (
                <div
                  key={v.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5 sm:p-4 space-y-2.5 shadow-sm min-w-0"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-20 h-14 sm:w-24 sm:h-16 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 shrink-0 [&_svg]:w-full [&_svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: vis.svg }}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                              {v.word}
                            </span>
                            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                              ({v.pos})
                            </span>
                            {v.partTag && (
                              <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                P{v.partTag}
                              </span>
                            )}
                          </div>
                          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            {v.ipa}
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                            {v.meaningVi}
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          {isSaved && (
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                              Đã lưu
                            </span>
                          )}
                          <span
                            className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                              due
                                ? 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300'
                                : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {due ? 'Đến hạn' : 'Đã nhớ'}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakVocabOffline(v.word)}
                            aria-label={`Phát âm ${v.word}`}
                            className="min-w-[38px] min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {v.definitionEn && (
                    <div className="text-xs text-slate-600 dark:text-slate-400">
                      {v.definitionEn}
                    </div>
                  )}

                  {v.confusableTrap && (
                    <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 px-2.5 py-1.5 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      <span>{v.confusableTrap}</span>
                    </div>
                  )}

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    “{v.example}”
                  </p>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span>
                      <strong className="text-slate-700 dark:text-slate-300">Cụm:</strong>{' '}
                      {v.collocations}
                    </span>
                    <span>
                      <strong className="text-slate-700 dark:text-slate-300">Đồng nghĩa:</strong>{' '}
                      {v.synonyms}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredVocab.length > listLimit && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setListLimit((n) => n + LIST_PAGE_SIZE)}
                className="min-h-[44px] px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold shadow"
              >
                Hiển thị thêm {Math.min(LIST_PAGE_SIZE, filteredVocab.length - listLimit)} từ (
                {listLimit}/{filteredVocab.length})
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
