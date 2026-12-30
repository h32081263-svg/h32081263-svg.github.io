import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  Flame,
  LayoutGrid,
  Lightbulb,
  Lock,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  Volume2,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ALL_PARTS,
  ActiveCbtDraft,
  BuiltInCbtRunnerProps,
  CbtAttemptRecord,
  PartNumber,
  ToeicQuestion,
  VocabItem,
} from '../types/toeic';
import { FULL_VOCAB_BANK } from '../data/vocabCatalog';
import {
  calculateScaledToeicScore,
  evaluatePacingGuardrail,
} from '../engine/scoring';
import {
  clearActiveCbtDraft,
  loadActiveCbtDraft,
  saveActiveCbtDraft,
} from '../engine/storage';
import { getMediaBlobUrl } from '../engine/mediaDb';
import { AudioDeck } from './AudioDeck';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const UNIFIED_SECONDS = 7200; // 120 minutes
const SPLIT_L_SECONDS = 2700; // 45 minutes
const SPLIT_R_SECONDS = 4500; // 75 minutes

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function playFeedbackBeep(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  ok: boolean
) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = ok ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(ok ? 660 : 190, now);
    if (ok) osc.frequency.setValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  } catch {
    // ignore audio errors
  }
}

function findMatchingVocabItems(
  q: ToeicQuestion,
  vocabBank: VocabItem[]
): VocabItem[] {
  if (q.relatedVocabIds && q.relatedVocabIds.length > 0) {
    const idSet = new Set(q.relatedVocabIds);
    const direct = vocabBank.filter((v) => idSet.has(v.id));
    if (direct.length > 0) return direct.slice(0, 6);
  }

  const hay = [
    q.prompt,
    ...q.options,
    q.transcript ?? '',
    q.passageEvidence ?? '',
    q.passageTexts?.[0]?.content.slice(0, 450) ?? '',
  ]
    .join(' ')
    .toLowerCase();

  const matches: VocabItem[] = [];
  for (const item of vocabBank) {
    if (item.word.length < 5 || item.word.includes(' ')) continue;
    const w = item.word.toLowerCase();
    if (hay.includes(w)) {
      matches.push(item);
      if (matches.length >= 4) break;
    }
  }
  return matches;
}

export const BuiltInCbtRunner: React.FC<BuiltInCbtRunnerProps> = ({
  test,
  initialMode,
  selectedParts,
  timerMode: propTimerMode = 'unified-120',
  vocabBank = FULL_VOCAB_BANK,
  onRecordAnswer,
  onCompleteAttempt,
  onSaveToErrorLog,
  onSaveToVocabSrs,
  onExit,
}) => {
  const initialQueue = useMemo(() => {
    const partSet = new Set(selectedParts);
    return test.questions
      .filter((q) => partSet.has(q.part))
      .sort((a, b) => {
        if (a.part !== b.part) return a.part - b.part;
        return (a.questionNumber ?? 0) - (b.questionNumber ?? 0);
      });
  }, [test.questions, selectedParts]);

  // Restore saved draft if present for this test & mode
  const initialDraft = useMemo<ActiveCbtDraft | null>(() => {
    const d = loadActiveCbtDraft(test.id);
    if (!d) return null;
    if (d.mode !== initialMode) return null;
    return d;
  }, [test.id, initialMode]);

  const hasListening = useMemo(
    () => initialQueue.some((q) => q.part <= 4),
    [initialQueue]
  );
  const hasReading = useMemo(
    () => initialQueue.some((q) => q.part >= 5),
    [initialQueue]
  );

  const [queue, setQueue] = useState<ToeicQuestion[]>(initialQueue);
  const [mode, setMode] = useState<'practice' | 'exam'>(
    initialDraft?.mode ?? initialMode
  );
  const [timerMode, setTimerMode] = useState<'unified-120' | 'split-45-75'>(
    initialDraft?.timerMode ?? propTimerMode
  );
  const [answers, setAnswers] = useState<Record<string, number>>(
    initialDraft?.answers ?? {}
  );
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>(
    initialDraft?.flaggedIds ?? {}
  );
  const [currentIdx, setCurrentIdx] = useState<number>(() => {
    const idx = initialDraft?.currentIdx ?? 0;
    return idx >= 0 && idx < initialQueue.length ? idx : 0;
  });
  const [activeSection, setActiveSection] = useState<'L' | 'R'>(() => {
    if (initialDraft?.activeSection) return initialDraft.activeSection;
    return hasListening ? 'L' : 'R';
  });
  const [listeningRemainingSec, setListeningRemainingSec] = useState<number>(
    initialDraft?.listeningRemainingSec ?? SPLIT_L_SECONDS
  );
  const [readingRemainingSec, setReadingRemainingSec] = useState<number>(
    initialDraft?.readingRemainingSec ?? SPLIT_R_SECONDS
  );
  const [totalElapsedSec, setTotalElapsedSec] = useState<number>(
    initialDraft?.totalElapsedSec ?? 0
  );

  const [submitted, setSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [combo, setCombo] = useState(0);
  const [activeDocTab, setActiveDocTab] = useState(0);
  const [navFilter, setNavFilter] = useState<
    'all' | 'wrong' | 'flagged' | PartNumber
  >('all');
  const [blindModeMap, setBlindModeMap] = useState<Record<string, boolean>>({});
  const [savedErrorMap, setSavedErrorMap] = useState<Record<string, boolean>>(
    {}
  );
  const [savedVocabMap, setSavedVocabMap] = useState<Record<string, boolean>>(
    {}
  );
  const [pacingWarningMap, setPacingWarningMap] = useState<
    Record<string, string>
  >({});
  const [resolvedImageUrl, setResolvedImageUrl] = useState<string | null>(null);
  const [draftRestoredBanner, setDraftRestoredBanner] = useState<boolean>(
    Boolean(initialDraft && Object.keys(initialDraft.answers).length > 0)
  );

  // Responsive Palette: docked at >=1440px, collapsible slide-over drawer below 1440px
  const [isWideDesktop, setIsWideDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1440 : false
  );
  const [paletteOpen, setPaletteOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1440 : false
  );

  const questionStartRef = useRef<number>(Date.now());
  const audioCtxRef = useRef<AudioContext | null>(null);
  const attemptEmittedRef = useRef<boolean>(false);

  useEffect(() => {
    const onResize = () => {
      const wide = window.innerWidth >= 1440;
      setIsWideDesktop(wide);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const currentQuestion = queue[currentIdx];

  // Resolve IndexedDB image if question uses imageBlobId
  useEffect(() => {
    let cancelled = false;
    if (!currentQuestion?.imageBlobId || currentQuestion.svgVisual) {
      setResolvedImageUrl(null);
      return;
    }
    getMediaBlobUrl(currentQuestion.imageBlobId)
      .then((url) => {
        if (!cancelled) setResolvedImageUrl(url);
      })
      .catch(() => {
        if (!cancelled) setResolvedImageUrl(null);
      });
    return () => {
      cancelled = true;
    };
  }, [currentQuestion?.id, currentQuestion?.imageBlobId, currentQuestion?.svgVisual]);

  useEffect(() => {
    setActiveDocTab(0);
    questionStartRef.current = Date.now();
  }, [currentIdx]);

  // Compute summary stats & scaled TOEIC score
  const report = useMemo(() => {
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let lCorrect = 0;
    let lTotal = 0;
    let rCorrect = 0;
    let rTotal = 0;
    const byPart: Record<PartNumber, { correct: number; total: number }> = {
      1: { correct: 0, total: 0 },
      2: { correct: 0, total: 0 },
      3: { correct: 0, total: 0 },
      4: { correct: 0, total: 0 },
      5: { correct: 0, total: 0 },
      6: { correct: 0, total: 0 },
      7: { correct: 0, total: 0 },
    };

    for (const q of queue) {
      byPart[q.part].total += 1;
      if (q.part <= 4) lTotal += 1;
      else rTotal += 1;

      const sel = answers[q.id];
      if (sel !== undefined) {
        answered += 1;
        if (sel === q.correctIndex) {
          correct += 1;
          byPart[q.part].correct += 1;
          if (q.part <= 4) lCorrect += 1;
          else rCorrect += 1;
        } else {
          wrong += 1;
        }
      }
    }

    const { scaledL, scaledR, scaledTotal } = calculateScaledToeicScore(
      lCorrect,
      lTotal,
      rCorrect,
      rTotal
    );

    return {
      answered,
      total: queue.length,
      correct,
      wrong,
      lCorrect,
      lTotal,
      rCorrect,
      rTotal,
      scaledL,
      scaledR,
      scaledTotal,
      byPart,
    };
  }, [queue, answers]);

  const handleSubmitExam = useCallback(() => {
    if (!submitted) {
      let runningCombo = 0;
      for (const q of queue) {
        const sel = answers[q.id];
        if (sel !== undefined) {
          runningCombo = sel === q.correctIndex ? runningCombo + 1 : 0;
          if (mode === 'exam') {
            onRecordAnswer(q, sel, q.targetSeconds, runningCombo);
          }
        }
      }
      setSubmitted(true);
      clearActiveCbtDraft(test.id);

      if (!attemptEmittedRef.current && onCompleteAttempt) {
        attemptEmittedRef.current = true;
        const attempt: CbtAttemptRecord = {
          id: `cbt-${test.id}-${Date.now()}`,
          testId: test.id,
          testTitle: test.title,
          mode,
          completedAt: new Date().toISOString(),
          durationSec: Math.max(1, totalElapsedSec),
          totalQuestions: report.total,
          answeredCount: report.answered,
          correctCount: report.correct,
          listeningCorrect: report.lCorrect,
          listeningTotal: report.lTotal,
          readingCorrect: report.rCorrect,
          readingTotal: report.rTotal,
          scaledListening: report.scaledL,
          scaledReading: report.scaledR,
          scaledTotal: report.scaledTotal,
          byPart: report.byPart,
        };
        onCompleteAttempt(attempt);
      }
    }
    setShowSummary(true);
  }, [
    submitted,
    queue,
    answers,
    mode,
    onRecordAnswer,
    test.id,
    test.title,
    onCompleteAttempt,
    totalElapsedSec,
    report,
  ]);

  const advanceToReadingSection = useCallback(() => {
    setActiveSection('R');
    const firstReadingIdx = queue.findIndex((q) => q.part >= 5);
    if (firstReadingIdx >= 0) {
      setCurrentIdx(firstReadingIdx);
    }
  }, [queue]);

  // Countdown / Elapsed Timer loop
  useEffect(() => {
    if (showSummary || submitted) return;
    const id = window.setInterval(() => {
      setTotalElapsedSec((prev) => {
        const nextTotal = prev + 1;
        if (mode === 'exam' && timerMode === 'unified-120' && nextTotal >= UNIFIED_SECONDS) {
          window.setTimeout(() => handleSubmitExam(), 0);
        }
        return nextTotal;
      });

      if (mode === 'exam' && timerMode === 'split-45-75') {
        if (activeSection === 'L') {
          setListeningRemainingSec((prev) => {
            if (prev <= 1) {
              if (hasReading) {
                window.setTimeout(() => advanceToReadingSection(), 0);
              } else {
                window.setTimeout(() => handleSubmitExam(), 0);
              }
              return 0;
            }
            return prev - 1;
          });
        } else {
          setReadingRemainingSec((prev) => {
            if (prev <= 1) {
              window.setTimeout(() => handleSubmitExam(), 0);
              return 0;
            }
            return prev - 1;
          });
        }
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [
    showSummary,
    submitted,
    mode,
    timerMode,
    activeSection,
    hasReading,
    advanceToReadingSection,
    handleSubmitExam,
  ]);

  // Persist active draft across browser reloads (in exam mode or active practice progress)
  useEffect(() => {
    if (submitted || showSummary) return;
    const draft: ActiveCbtDraft = {
      testId: test.id,
      mode,
      timerMode,
      currentIdx,
      answers,
      flaggedIds,
      activeSection,
      listeningRemainingSec,
      readingRemainingSec,
      totalElapsedSec,
      updatedAt: new Date().toISOString(),
    };
    saveActiveCbtDraft(draft);
  }, [
    submitted,
    showSummary,
    test.id,
    mode,
    timerMode,
    currentIdx,
    answers,
    flaggedIds,
    activeSection,
    listeningRemainingSec,
    readingRemainingSec,
    totalElapsedSec,
  ]);

  const isCurrentSectionLocked = Boolean(
    mode === 'exam' &&
      timerMode === 'split-45-75' &&
      activeSection === 'R' &&
      currentQuestion &&
      currentQuestion.part <= 4 &&
      !submitted
  );

  const selectedOpt = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = selectedOpt !== undefined;
  const isRevealed = Boolean(
    currentQuestion && ((mode === 'practice' && isAnswered) || submitted)
  );
  const isCorrect = Boolean(
    currentQuestion && isAnswered && selectedOpt === currentQuestion.correctIndex
  );

  const relatedVocab = useMemo<VocabItem[]>(
    () => (currentQuestion ? findMatchingVocabItems(currentQuestion, vocabBank) : []),
    [currentQuestion, vocabBank]
  );

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!currentQuestion) return;
      if (submitted) return;
      if (isCurrentSectionLocked) return;
      // In Practice Instant-Explain mode, selecting immediately locks that question
      if (mode === 'practice' && answers[currentQuestion.id] !== undefined) return;

      const timeSpent = Math.max(
        1,
        Math.round((Date.now() - questionStartRef.current) / 1000)
      );
      const right = optIdx === currentQuestion.correctIndex;
      const nextCombo = right ? combo + 1 : 0;

      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }));

      if (mode === 'practice') {
        playFeedbackBeep(audioCtxRef, right);
        setCombo(nextCombo);
        onRecordAnswer(currentQuestion, optIdx, timeSpent, nextCombo);

        const guardrail = evaluatePacingGuardrail(
          currentQuestion.part,
          timeSpent,
          right
        );
        if (guardrail.triggered) {
          setPacingWarningMap((prev) => ({
            ...prev,
            [currentQuestion.id]: guardrail.messageVi,
          }));
        }
      }
    },
    [
      currentQuestion,
      submitted,
      isCurrentSectionLocked,
      mode,
      answers,
      combo,
      onRecordAnswer,
    ]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (showSummary || !currentQuestion) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const k = e.key.toUpperCase();
      const idx = OPTION_LETTERS.indexOf(k);
      if (idx >= 0 && idx < currentQuestion.options.length) {
        e.preventDefault();
        handleSelectOption(idx);
      } else if (e.key === 'ArrowRight' && currentIdx < queue.length - 1) {
        setCurrentIdx((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && currentIdx > 0) {
        setCurrentIdx((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showSummary, currentQuestion, currentIdx, queue.length, handleSelectOption]);

  const handleSaveErrorClick = () => {
    if (!currentQuestion) return;
    const chosen = selectedOpt ?? (currentQuestion.correctIndex === 0 ? 1 : 0);
    onSaveToErrorLog?.(currentQuestion, chosen);
    setSavedErrorMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleSaveVocabClick = () => {
    if (!currentQuestion || relatedVocab.length === 0) return;
    const ids = relatedVocab.map((v) => v.id);
    onSaveToVocabSrs?.(ids);
    setSavedVocabMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
  };

  const handleRetryWrongOnly = () => {
    const wrongQuestions = queue.filter(
      (q) => answers[q.id] === undefined || answers[q.id] !== q.correctIndex
    );
    if (wrongQuestions.length === 0) return;
    clearActiveCbtDraft(test.id);
    attemptEmittedRef.current = false;
    setQueue(wrongQuestions);
    setAnswers({});
    setFlaggedIds({});
    setCurrentIdx(0);
    setMode('practice');
    setSubmitted(false);
    setShowSummary(false);
    setTotalElapsedSec(0);
  };

  const handleResetTest = () => {
    clearActiveCbtDraft(test.id);
    attemptEmittedRef.current = false;
    setAnswers({});
    setFlaggedIds({});
    setSubmitted(false);
    setCurrentIdx(0);
    setActiveSection(hasListening ? 'L' : 'R');
    setListeningRemainingSec(SPLIT_L_SECONDS);
    setReadingRemainingSec(SPLIT_R_SECONDS);
    setTotalElapsedSec(0);
    setPacingWarningMap({});
  };

  // ==================== SCORE REPORT SCREEN ====================
  if (showSummary) {
    return (
      <div className="space-y-4 animate-fade-in max-w-5xl mx-auto">
        <section className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-5 sm:p-6 shadow-xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
                <Trophy className="w-3.5 h-3.5 text-amber-300" />
                <span>KẾT QUẢ BÀI THI CBT • THANG ĐIỂM 10–990</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black mt-2">{test.title}</h2>
              <p className="text-xs text-indigo-100 mt-0.5">
                Thời gian làm bài: {formatClock(totalElapsedSec)} • Đã trả lời {report.answered}/{report.total} câu
              </p>
            </div>
            <button
              type="button"
              onClick={onExit}
              className="min-h-[40px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold"
            >
              ← Về Thư viện Đề
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/15 border border-white/20 p-4 text-center">
              <div className="text-xs font-bold text-indigo-100 uppercase">Tổng điểm quy đổi</div>
              <div className="text-4xl font-black text-amber-300 mt-1">
                {report.scaledTotal} <span className="text-base text-white/75">/ 990</span>
              </div>
              <div className="text-xs text-indigo-100 mt-1">
                Đúng {report.correct}/{report.total} câu (
                {Math.round((report.correct / Math.max(1, report.total)) * 100)}%)
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center">
              <div className="text-xs font-bold text-indigo-100 uppercase">
                Listening (P1–P4)
              </div>
              <div className="text-3xl font-black text-emerald-300 mt-1">
                {report.scaledL} <span className="text-sm text-white/70">/ 495</span>
              </div>
              <div className="text-xs text-indigo-100 mt-1">
                {report.lCorrect}/{report.lTotal} câu đúng
              </div>
            </div>

            <div className="rounded-2xl bg-white/10 border border-white/15 p-4 text-center">
              <div className="text-xs font-bold text-indigo-100 uppercase">
                Reading (P5–P7)
              </div>
              <div className="text-3xl font-black text-sky-300 mt-1">
                {report.scaledR} <span className="text-sm text-white/70">/ 495</span>
              </div>
              <div className="text-xs text-indigo-100 mt-1">
                {report.rCorrect}/{report.rTotal} câu đúng
              </div>
            </div>
          </div>
        </section>

        {/* Per-part breakdown */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
          <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-500" />
            <span>Phân tích độ chính xác 7 Part</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ALL_PARTS.map((p) => {
              const st = report.byPart[p];
              if (st.total === 0) return null;
              const pct = Math.round((st.correct / st.total) * 100);
              return (
                <div
                  key={p}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-800 dark:text-slate-100">Part {p}</span>
                    <span
                      className={
                        pct >= 80
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : pct >= 55
                            ? 'text-amber-600 dark:text-amber-400'
                            : 'text-rose-600 dark:text-rose-400'
                      }
                    >
                      {st.correct}/{st.total} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 80
                          ? 'bg-emerald-500'
                          : pct >= 55
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                setShowSummary(false);
                setCurrentIdx(0);
              }}
              className="min-h-[42px] px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow"
            >
              <Eye className="w-4 h-4" />
              <span>Xem lại chi tiết & Giải thích từng câu</span>
            </button>

            {report.total - report.correct > 0 && (
              <button
                type="button"
                onClick={handleRetryWrongOnly}
                className="min-h-[42px] px-5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow"
              >
                <Flame className="w-4 h-4" />
                <span>
                  Làm lại CHỈ {report.total - report.correct} câu sai / bỏ trống
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onExit}
              className="min-h-[42px] px-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200"
            >
              Chọn bộ đề khác
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-3">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <div className="text-base font-bold">
          Không có câu hỏi nào trong các Part bạn chọn.
        </div>
        <button
          type="button"
          onClick={onExit}
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
        >
          Quay lại Thư viện Đề
        </button>
      </div>
    );
  }

  const isListening = currentQuestion.part <= 4;
  const hasPassage = Boolean(
    currentQuestion.passageTexts && currentQuestion.passageTexts.length > 0
  );

  // Compute displayed countdown / elapsed timer
  const displayClock =
    mode === 'exam'
      ? timerMode === 'split-45-75'
        ? activeSection === 'L'
          ? listeningRemainingSec
          : readingRemainingSec
        : Math.max(0, UNIFIED_SECONDS - totalElapsedSec)
      : totalElapsedSec;

  const visibleNavItems = queue
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      if (navFilter === 'all') return true;
      if (navFilter === 'flagged') return Boolean(flaggedIds[q.id]);
      if (navFilter === 'wrong') {
        const sel = answers[q.id];
        return sel !== undefined && sel !== q.correctIndex;
      }
      return q.part === navFilter;
    });

  const displayQuestionNum =
    currentQuestion.questionNumber ?? currentIdx + 1;

  const isBlindForQuestion =
    blindModeMap[currentQuestion.id] !== undefined
      ? blindModeMap[currentQuestion.id]
      : !isRevealed;

  const renderPaletteContent = () => (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1">
        <button
          type="button"
          onClick={() => setNavFilter('all')}
          className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
            navFilter === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Tất cả ({queue.length})
        </button>
        {ALL_PARTS.map((p) => {
          const cnt = report.byPart[p].total;
          if (cnt === 0) return null;
          return (
            <button
              key={p}
              type="button"
              onClick={() => setNavFilter(p)}
              className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                navFilter === p
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              P{p} ({cnt})
            </button>
          );
        })}
        {(mode === 'practice' || submitted) && (
          <button
            type="button"
            onClick={() => setNavFilter('wrong')}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
              navFilter === 'wrong'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
            }`}
          >
            ✕ Sai ({report.wrong})
          </button>
        )}
        <button
          type="button"
          onClick={() => setNavFilter('flagged')}
          className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
            navFilter === 'flagged'
              ? 'bg-amber-500 text-white'
              : 'bg-amber-500/10 text-amber-700 dark:text-amber-300'
          }`}
        >
          🚩 ({Object.values(flaggedIds).filter(Boolean).length})
        </button>
      </div>

      <div className="max-h-[420px] overflow-y-auto pr-1">
        <div className="grid grid-cols-5 sm:grid-cols-6 gap-1.5">
          {visibleNavItems.map(({ q, idx }) => {
            const sel = answers[q.id];
            const rev = sel !== undefined && (mode === 'practice' || submitted);
            const ok = rev && sel === q.correctIndex;
            const bad = rev && sel !== q.correctIndex;
            const lockedQ =
              mode === 'exam' &&
              timerMode === 'split-45-75' &&
              activeSection === 'R' &&
              q.part <= 4 &&
              !submitted;

            let cls =
              'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent';
            if (ok)
              cls =
                'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/40';
            else if (bad)
              cls =
                'bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/40';
            else if (sel !== undefined)
              cls =
                'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-500/40';

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  if (!isWideDesktop) setPaletteOpen(false);
                }}
                className={`relative h-9 rounded-lg text-xs font-bold border transition-all ${cls} ${
                  idx === currentIdx ? 'ring-2 ring-indigo-500' : ''
                } ${lockedQ ? 'opacity-65' : ''}`}
              >
                {q.questionNumber ?? idx + 1}
                {flaggedIds[q.id] && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white dark:border-slate-900" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-3 min-w-0">
      {/* TOP PARROTO CBT HEADER BAR */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={onExit}
            className="min-h-[36px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Thoát</span>
          </button>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
              {test.title}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
              <span className="font-bold text-indigo-600 dark:text-indigo-400">
                {mode === 'practice'
                  ? '⚡ Giải thích tức thì'
                  : timerMode === 'split-45-75'
                    ? `⏱️ Thi thật 45p/75p (Phần ${activeSection === 'L' ? 'Listening' : 'Reading'})`
                    : '⏱️ Thi thật 120p'}
              </span>
              <span>•</span>
              <span>
                Đã chọn {report.answered}/{report.total}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {!submitted && (
            <button
              type="button"
              onClick={() =>
                setMode((m) => (m === 'practice' ? 'exam' : 'practice'))
              }
              className={`min-h-[36px] px-2.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1 ${
                mode === 'practice'
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-500/15 border-amber-500/35 text-amber-700 dark:text-amber-300'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>{mode === 'practice' ? 'Practice Mode' : 'Exam Mode'}</span>
            </button>
          )}

          {/* Split-45-75 Section Advance Button */}
          {mode === 'exam' &&
            timerMode === 'split-45-75' &&
            activeSection === 'L' &&
            hasReading &&
            !submitted && (
              <button
                type="button"
                onClick={advanceToReadingSection}
                className="min-h-[36px] px-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold inline-flex items-center gap-1"
              >
                <span>Chuyển sang Reading</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

          {mode === 'exam' && !submitted && (
            <button
              type="button"
              onClick={() =>
                setTimerMode((tm) =>
                  tm === 'unified-120' ? 'split-45-75' : 'unified-120'
                )
              }
              title="Đổi kiểu đồng hồ 120p chung hoặc 45p L + 75p R"
              className="min-h-[36px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-[11px] font-bold text-slate-700 dark:text-slate-200"
            >
              {timerMode === 'unified-120' ? '120p Chung' : '45p L / 75p R'}
            </button>
          )}

          <div
            data-testid="cbt-timer-clock"
            className="min-h-[36px] px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5"
          >
            <Clock className="w-3.5 h-3.5 text-indigo-500" />
            <span>{formatClock(displayClock)}</span>
          </div>

          <button
            type="button"
            onClick={() => setPaletteOpen((v) => !v)}
            aria-label="Mở bảng câu hỏi 1–200"
            className={`min-h-[36px] px-2.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 ${
              paletteOpen
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Bảng câu ({queue.length})</span>
          </button>

          <button
            type="button"
            onClick={handleSubmitExam}
            className="min-h-[36px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-sm"
          >
            {submitted ? 'Xem bảng điểm' : 'Nộp bài'}
          </button>
        </div>
      </section>

      {draftRestoredBanner && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2 text-xs text-indigo-800 dark:text-indigo-200 flex items-center justify-between gap-2">
          <span>
            <strong>Đã khôi phục phiên làm bài đang dở:</strong> {report.answered}/{report.total} câu đã lưu tự động.
          </span>
          <button
            type="button"
            onClick={() => setDraftRestoredBanner(false)}
            className="font-bold underline shrink-0"
          >
            Ẩn
          </button>
        </div>
      )}

      {/* MAIN PARROTO LAPTOP SPLIT-PANE + OPTIONAL >=1440px DOCKED PALETTE */}
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex-1 min-w-0 grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start">
          {/* LEFT PANE (7/12): VISUAL / AUDIO DECK / PASSAGE */}
          <section className="lg:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3 min-w-0 lg:max-h-[calc(100vh-145px)] lg:overflow-y-auto">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-xl bg-indigo-600 text-white text-xs font-black">
                  Q{displayQuestionNum} ({currentIdx + 1}/{queue.length})
                </span>
                <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200">
                  Part {currentQuestion.part} • {currentQuestion.subType}
                </span>
                {isCurrentSectionLocked && (
                  <span className="px-2 py-1 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>Listening đã khóa</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlaggedIds((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold border inline-flex items-center gap-1 ${
                  flaggedIds[currentQuestion.id]
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flaggedIds[currentQuestion.id] ? 'Đã gắn cờ' : 'Gắn cờ'}</span>
              </button>
            </div>

            {/* UNIFIED 3-TIER OFFLINE AUDIO DECK (Part 1–4) */}
            {isListening && (
              <AudioDeck
                question={currentQuestion}
                blindMode={mode === 'exam' && !submitted ? true : isBlindForQuestion}
                onToggleBlindMode={
                  mode === 'exam' && !submitted
                    ? undefined
                    : () =>
                        setBlindModeMap((prev) => ({
                          ...prev,
                          [currentQuestion.id]: !isBlindForQuestion,
                        }))
                }
                isRevealed={isRevealed}
                compact
              />
            )}

            {/* SVG PHOTOGRAPH / GRAPHIC VISUAL (Part 1, 3, 4) */}
            {currentQuestion.svgVisual && (
              <div
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 overflow-hidden flex items-center justify-center [&_svg]:max-h-[240px] [&_svg]:w-auto [&_svg]:max-w-full"
                dangerouslySetInnerHTML={{ __html: currentQuestion.svgVisual }}
              />
            )}

            {resolvedImageUrl && !currentQuestion.svgVisual && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2.5 flex items-center justify-center">
                <img
                  src={resolvedImageUrl}
                  alt={`Question ${displayQuestionNum} visual`}
                  className="max-h-[240px] w-auto rounded-xl object-contain"
                />
              </div>
            )}

            {/* READING PASSAGE (Part 6 & 7 Single / Double / Triple) */}
            {hasPassage && currentQuestion.passageTexts && (
              <div className="space-y-2.5">
                {currentQuestion.passageTitle && (
                  <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white">
                    📄 {currentQuestion.passageTitle}
                  </div>
                )}
                {currentQuestion.passageTexts.length > 1 && (
                  <div className="flex flex-wrap gap-1.5">
                    {currentQuestion.passageTexts.map((doc, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveDocTab(idx)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                          activeDocTab === idx
                            ? 'bg-indigo-600 text-white border-indigo-600'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent'
                        }`}
                      >
                        {doc.label}
                      </button>
                    ))}
                  </div>
                )}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 max-h-[340px] overflow-y-auto">
                  <div className="text-[11px] font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400 mb-1.5">
                    {currentQuestion.passageTexts[activeDocTab]?.label}
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {currentQuestion.passageTexts[activeDocTab]?.content}
                  </pre>
                </div>
              </div>
            )}

            {/* QUESTION PROMPT (Part 3–7 or revealed) */}
            {(!isListening || currentQuestion.part >= 3 || isRevealed) && (
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5">
                <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1">
                  Câu hỏi
                </div>
                {isRevealed && currentQuestion.signalHtml ? (
                  <div
                    className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed"
                    dangerouslySetInnerHTML={{
                      __html: currentQuestion.signalHtml,
                    }}
                  />
                ) : (
                  <p className="text-sm font-bold text-slate-900 dark:text-white leading-relaxed">
                    {currentQuestion.prompt}
                  </p>
                )}
              </div>
            )}
          </section>

          {/* RIGHT PANE (5/12): OPTIONS + INSTANT EXPLAIN + TRAP COMPARISON */}
          <section className="lg:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3.5 min-w-0 lg:max-h-[calc(100vh-145px)] lg:overflow-y-auto">
            <div className="space-y-2">
              {currentQuestion.options.map((optText, idx) => {
                const isSel = selectedOpt === idx;
                const isRightOpt = idx === currentQuestion.correctIndex;
                const hideTextInBlind =
                  (currentQuestion.part === 1 || currentQuestion.part === 2) &&
                  !isRevealed;

                let btnStyle =
                  'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 hover:border-indigo-400 text-slate-800 dark:text-slate-100';
                if (isRevealed) {
                  if (isRightOpt) {
                    btnStyle =
                      'bg-emerald-500/15 border-emerald-500 text-emerald-900 dark:text-emerald-100';
                  } else if (isSel && !isRightOpt) {
                    btnStyle =
                      'bg-rose-500/15 border-rose-500 text-rose-900 dark:text-rose-100';
                  } else {
                    btnStyle =
                      'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-500 opacity-75';
                  }
                } else if (isSel) {
                  btnStyle =
                    'bg-indigo-600/15 border-indigo-600 text-indigo-900 dark:text-indigo-100';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={
                      submitted ||
                      isCurrentSectionLocked ||
                      (mode === 'practice' && isAnswered)
                    }
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-2.5 sm:p-3 rounded-2xl border-2 transition-all flex items-start gap-2.5 disabled:cursor-default ${btnStyle}`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 ${
                        isRevealed && isRightOpt
                          ? 'bg-emerald-500 text-white'
                          : isRevealed && isSel && !isRightOpt
                            ? 'bg-rose-500 text-white'
                            : isSel
                              ? 'bg-indigo-600 text-white'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {OPTION_LETTERS[idx]}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs sm:text-sm font-semibold leading-snug">
                        {hideTextInBlind
                          ? `Nghe phương án (${OPTION_LETTERS[idx]}) — Ẩn chữ như thi thật`
                          : optText}
                      </div>
                      {isRevealed && currentQuestion.optionReasonsVi[idx] && (
                        <div className="text-[11px] mt-1 leading-relaxed opacity-90">
                          → {currentQuestion.optionReasonsVi[idx]}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Pacing Guardrail Warning */}
            {pacingWarningMap[currentQuestion.id] && (
              <div className="rounded-2xl border border-amber-500/40 bg-amber-500/15 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
                <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <span>{pacingWarningMap[currentQuestion.id]}</span>
              </div>
            )}

            {/* INSTANT EXPLANATION & TRAP COMPARISON CARD */}
            {isRevealed && (
              <div
                className={`rounded-2xl p-3.5 border space-y-2.5 ${
                  isCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-rose-500/10 border-rose-500/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-black text-xs sm:text-sm">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span className="text-emerald-700 dark:text-emerald-300">
                          CHÍNH XÁC! Đáp án ({OPTION_LETTERS[currentQuestion.correctIndex]})
                        </span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        <span className="text-rose-700 dark:text-rose-300">
                          CHƯA ĐÚNG! Đáp án chuẩn là ({OPTION_LETTERS[currentQuestion.correctIndex]})
                        </span>
                      </>
                    )}
                  </div>
                </div>

                {/* Explanation Vi + En */}
                <div className="space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-100">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{currentQuestion.explanationVi}</span>
                  </div>
                  {currentQuestion.explanationEn && (
                    <div className="pl-6 text-[11px] text-slate-600 dark:text-slate-300 italic">
                      EN: {currentQuestion.explanationEn}
                    </div>
                  )}
                </div>

                {/* Passage Evidence */}
                {currentQuestion.passageEvidence && (
                  <div className="rounded-xl bg-white/80 dark:bg-slate-950/70 border border-indigo-500/20 px-3 py-2 text-xs text-slate-700 dark:text-slate-200">
                    <strong className="text-indigo-600 dark:text-indigo-400">
                      📌 Bằng chứng:
                    </strong>{' '}
                    “{currentQuestion.passageEvidence}”
                  </div>
                )}

                {/* Structured TrapComparison Card */}
                {currentQuestion.trapComparison && (
                  <div className="rounded-xl bg-white/90 dark:bg-slate-950/80 border border-amber-500/30 p-2.5 space-y-1.5 text-xs">
                    <div className="font-black text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                      <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        Đối chiếu bẫy: {currentQuestion.trapComparison.trapType}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5 text-[11px]">
                      <div className="rounded-lg bg-rose-500/10 px-2.5 py-1.5 text-rose-800 dark:text-rose-200">
                        <strong>✗ Bẫy:</strong>{' '}
                        {currentQuestion.trapComparison.trapChoiceSummary}
                      </div>
                      <div className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-emerald-800 dark:text-emerald-200">
                        <strong>✓ Đúng:</strong>{' '}
                        {currentQuestion.trapComparison.correctLogicSummary}
                      </div>
                      <div className="rounded-lg bg-amber-500/10 px-2.5 py-1.5 text-amber-800 dark:text-amber-200 flex items-start gap-1">
                        <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>
                          <strong>Checklist:</strong>{' '}
                          {currentQuestion.trapComparison.checkStepVi}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                    🎯 {currentQuestion.trapTag}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                    {currentQuestion.errorCategory}
                  </span>
                </div>

                {/* 1-Click Save to Error Log + Vocab SRS */}
                <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-200/70 dark:border-slate-800">
                  {onSaveToErrorLog && (
                    <button
                      type="button"
                      onClick={handleSaveErrorClick}
                      className={`min-h-[34px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
                        savedErrorMap[currentQuestion.id]
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-600'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>
                        {savedErrorMap[currentQuestion.id]
                          ? 'Đã lưu vào Kho Lỗi ✓'
                          : 'Lưu vào Kho Lỗi'}
                      </span>
                    </button>
                  )}

                  {onSaveToVocabSrs && relatedVocab.length > 0 && (
                    <button
                      type="button"
                      onClick={handleSaveVocabClick}
                      className={`min-h-[34px] px-3 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
                        savedVocabMap[currentQuestion.id]
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-violet-600 hover:bg-violet-500 text-white border-violet-600'
                      }`}
                    >
                      <BookmarkCheck className="w-3.5 h-3.5" />
                      <span>
                        {savedVocabMap[currentQuestion.id]
                          ? 'Đã lưu Từ Vựng SRS ✓'
                          : `Lưu Từ Vựng SRS (${relatedVocab.length})`}
                      </span>
                    </button>
                  )}
                </div>

                {relatedVocab.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {relatedVocab.map((v) => (
                      <span
                        key={v.id}
                        className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
                      >
                        <Volume2 className="w-3 h-3 text-indigo-500" />
                        <strong>{v.word}</strong>
                        <span className="opacity-80">— {v.meaningVi}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PREV / NEXT CONTROLS */}
            <div className="flex items-center justify-between gap-2 pt-1">
              <button
                type="button"
                disabled={currentIdx <= 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              <button
                type="button"
                onClick={handleResetTest}
                title="Làm lại từ đầu"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {currentIdx < queue.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => i + 1)}
                  className="min-h-[40px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>Câu tiếp theo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitExam}
                  className="min-h-[40px] px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Hoàn thành & Xem điểm</span>
                </button>
              )}
            </div>
          </section>
        </div>

        {/* >=1440px DOCKED QUESTION PALETTE */}
        {isWideDesktop && paletteOpen && (
          <aside className="w-72 shrink-0 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3 sticky top-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wide">
                Bảng câu hỏi ({queue.length})
              </span>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Đóng bảng câu hỏi"
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderPaletteContent()}
          </aside>
        )}
      </div>

      {/* <1440px COLLAPSIBLE SLIDE-OVER DRAWER PALETTE */}
      {!isWideDesktop && paletteOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
          <div className="w-full max-w-sm h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-4 shadow-2xl flex flex-col gap-3 overflow-y-auto">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <span className="text-sm font-black text-slate-900 dark:text-white">
                Điều hướng câu hỏi ({queue.length} câu)
              </span>
              <button
                type="button"
                onClick={() => setPaletteOpen(false)}
                aria-label="Đóng bảng câu hỏi"
                className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderPaletteContent()}
          </div>
        </div>
      )}
    </div>
  );
};
