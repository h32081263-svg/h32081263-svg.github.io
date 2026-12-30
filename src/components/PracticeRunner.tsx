import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  FSRSRating,
  PracticeRunnerProps,
  ToeicQuestion,
  VocabItem,
} from '../types/toeic';
import { getAllIntervalPreviews } from '../engine/fsrs';
import { evaluatePacingGuardrail } from '../engine/scoring';
import { getMediaBlobUrl } from '../engine/mediaDb';
import { AudioDeck } from './AudioDeck';

interface SessionResultItem {
  question: ToeicQuestion;
  selectedIndex: number;
  isCorrect: boolean;
  timeSec: number;
}

const MODE_LABELS: Record<PracticeRunnerProps['config']['mode'], string> = {
  'smart-interleaved': '⚡ Smart Interleaved',
  'weakness-sniper': '🎯 Bắn Tỉa Điểm Yếu',
  'part-drill': '🗂️ Luyện Riêng Part',
  'error-graveyard': '🔥 Phục Thù Lỗi Sai',
  'custom-ets': '📥 Đề Thực Chiến ETS',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

/** Subtle Web Audio API Sound FX (correct chime, combo arpeggio, soft wrong thud). */
function playSoundFx(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  kind: 'correct' | 'combo' | 'wrong'
) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;

    const tone = (
      freq: number,
      startOffset: number,
      dur: number,
      vol = 0.08,
      type: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(vol, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.02);
    };

    if (kind === 'correct') {
      tone(587.33, 0, 0.14, 0.08, 'sine');
      tone(880, 0.09, 0.22, 0.09, 'sine');
    } else if (kind === 'combo') {
      tone(523.25, 0, 0.12, 0.08, 'triangle');
      tone(659.25, 0.08, 0.12, 0.08, 'triangle');
      tone(783.99, 0.16, 0.14, 0.09, 'triangle');
      tone(1046.5, 0.24, 0.24, 0.1, 'sine');
    } else {
      tone(196, 0, 0.18, 0.07, 'triangle');
      tone(146.83, 0.08, 0.2, 0.06, 'sine');
    }
  } catch {
    // Ignore audio errors gracefully
  }
}

function matchRelatedVocab(
  q: ToeicQuestion | undefined,
  vocabBank: VocabItem[]
): VocabItem[] {
  if (!q) return [];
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
    if (hay.includes(item.word.toLowerCase())) {
      matches.push(item);
      if (matches.length >= 4) break;
    }
  }
  return matches;
}

export const PracticeRunner: React.FC<PracticeRunnerProps> = ({
  questions,
  config,
  state,
  vocabBank,
  onRecordAnswer,
  onRateQuestion,
  onSaveToErrorLog,
  onSaveToVocabSrs,
  onExit,
  onRestartSprint,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestSessionCombo, setBestSessionCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [results, setResults] = useState<SessionResultItem[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const [soundFxOn, setSoundFxOn] = useState(true);
  const [blindMode, setBlindMode] = useState(true);
  const [activeDocTab, setActiveDocTab] = useState(0);
  const [ratedOverride, setRatedOverride] = useState<FSRSRating | null>(null);
  const [savedErrorMap, setSavedErrorMap] = useState<Record<string, boolean>>({});
  const [savedVocabMap, setSavedVocabMap] = useState<Record<string, boolean>>({});
  const [resolvedImageUrl, setResolvedImageUrl] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const currentQuestion = questions[currentIdx];
  const isAnswered = selectedIdx !== null;
  const isCorrect =
    isAnswered && currentQuestion && selectedIdx === currentQuestion.correctIndex;
  const isListeningPart = currentQuestion ? currentQuestion.part <= 4 : false;
  const hasPassage = Boolean(
    currentQuestion?.passageTexts && currentQuestion.passageTexts.length > 0
  );

  // Resolve IndexedDB imageBlobId when present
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

  // Reset per-question state when navigating
  useEffect(() => {
    setSelectedIdx(null);
    setElapsedSec(0);
    setRatedOverride(null);
    setActiveDocTab(0);
  }, [currentIdx]);

  // Per-question timer
  useEffect(() => {
    if (isCompleted || isAnswered || !currentQuestion) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isCompleted, isAnswered, currentQuestion]);

  // Grouped question metadata (Part 3, 4, 6, 7)
  const groupInfo = useMemo(() => {
    if (!currentQuestion?.groupId) return null;
    const indices: number[] = [];
    questions.forEach((q, idx) => {
      if (q.groupId === currentQuestion.groupId) indices.push(idx);
    });
    if (indices.length <= 1) return null;
    return {
      indices,
      positionInGroup: indices.indexOf(currentIdx) + 1,
      totalInGroup: indices.length,
    };
  }, [questions, currentQuestion, currentIdx]);

  const relatedVocab = useMemo<VocabItem[]>(
    () => matchRelatedVocab(currentQuestion, vocabBank),
    [currentQuestion, vocabBank]
  );

  const fsrsIntervals = useMemo(
    () =>
      currentQuestion
        ? getAllIntervalPreviews(state.questionCards[currentQuestion.id])
        : { 1: '10 phút', 2: '12 giờ', 3: '2 ngày', 4: '5 ngày' },
    [currentQuestion, state.questionCards]
  );

  const handleNext = useCallback(() => {
    if (currentIdx + 1 >= questions.length) {
      setIsCompleted(true);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  }, [currentIdx, questions.length]);

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (!currentQuestion || isAnswered) return;
      if (optIdx < 0 || optIdx >= currentQuestion.options.length) return;

      const timeSpent = Math.max(1, elapsedSec);
      const correct = optIdx === currentQuestion.correctIndex;
      const nextCombo = correct ? combo + 1 : 0;
      const gainedXp = correct ? 15 + Math.min(20, nextCombo * 2) : 5;

      setSelectedIdx(optIdx);
      setCombo(nextCombo);
      setBestSessionCombo((prev) => Math.max(prev, nextCombo));
      setSessionXp((prev) => prev + gainedXp);
      setResults((prev) => [
        ...prev,
        {
          question: currentQuestion,
          selectedIndex: optIdx,
          isCorrect: correct,
          timeSec: timeSpent,
        },
      ]);

      if (soundFxOn) {
        playSoundFx(
          audioCtxRef,
          correct ? (nextCombo >= 3 ? 'combo' : 'correct') : 'wrong'
        );
      }

      onRecordAnswer(currentQuestion, optIdx, timeSpent, nextCombo);

      if (!config.instantFeedback) {
        window.setTimeout(() => {
          if (currentIdx + 1 >= questions.length) {
            setIsCompleted(true);
          } else {
            setCurrentIdx((i) => i + 1);
          }
        }, 280);
      }
    },
    [
      currentQuestion,
      isAnswered,
      elapsedSec,
      combo,
      soundFxOn,
      onRecordAnswer,
      config.instantFeedback,
      currentIdx,
      questions.length,
    ]
  );

  // Keyboard shortcuts
  useEffect(() => {
    if (isCompleted || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const key = e.key.toLowerCase();
      if (!isAnswered) {
        const keyMap: Record<string, number> = {
          a: 0,
          '1': 0,
          b: 1,
          '2': 1,
          c: 2,
          '3': 2,
          d: 3,
          '4': 3,
        };
        if (key in keyMap) {
          const idx = keyMap[key];
          if (idx < currentQuestion.options.length) {
            e.preventDefault();
            handleSelectOption(idx);
          }
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCompleted, currentQuestion, isAnswered, handleSelectOption, handleNext]);

  // Empty queue state
  if (!questions || questions.length === 0) {
    return (
      <div className="max-w-xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center space-y-4">
        <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto" />
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Chưa có câu hỏi nào trong hàng đợi này
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Hãy thử khởi chạy Smart Interleaved Sprint hoặc nạp thêm đề ETS cá nhân.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              onRestartSprint({
                mode: 'smart-interleaved',
                count: 10,
                instantFeedback: true,
                timed: true,
              })
            }
            className="min-h-[44px] px-5 rounded-xl bg-indigo-600 text-white text-xs font-bold"
          >
            ⚡ Mở Smart Sprint 10 câu
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-[44px] px-5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold"
          >
            Về Tổng quan
          </button>
        </div>
      </div>
    );
  }

  // SESSION SUMMARY SCREEN
  if (isCompleted) {
    const correctCount = results.filter((r) => r.isCorrect).length;
    const accuracyPct =
      results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;
    const avgTime =
      results.length > 0
        ? Math.round(
            results.reduce((sum, r) => sum + r.timeSec, 0) / results.length
          )
        : 0;
    const missedItems = results.filter((r) => !r.isCorrect);

    return (
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-in">
        <section className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-6 shadow-xl text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/20">
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Hoàn thành phiên • {MODE_LABELS[config.mode]}</span>
          </div>

          <div className="text-4xl sm:text-5xl font-black tracking-tight">
            {accuracyPct}%
          </div>
          <p className="text-sm text-indigo-100">
            Đúng <strong>{correctCount}/{results.length}</strong> câu •{' '}
            {accuracyPct >= 85
              ? 'Phong độ chuẩn 850+!'
              : accuracyPct >= 65
                ? 'Tiến bộ vững chắc — xử lý nốt các bẫy vừa sai nhé!'
                : 'Phát hiện trúng điểm yếu! Các câu sai đã tự động vào FSRS Kho Lỗi Sai.'}
          </p>

          <div className="grid grid-cols-3 gap-2.5 pt-1">
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
              <div className="text-lg font-black text-amber-300">+{sessionXp} XP</div>
              <div className="text-xs text-indigo-100 mt-0.5">Thưởng phiên</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
              <div className="text-lg font-black text-emerald-300">
                {bestSessionCombo}x
              </div>
              <div className="text-xs text-indigo-100 mt-0.5">Combo cao nhất</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
              <div className="text-lg font-black text-sky-200">{avgTime}s</div>
              <div className="text-xs text-indigo-100 mt-0.5">TB / câu</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {missedItems.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onRestartSprint({
                    mode: 'error-graveyard',
                    count: missedItems.length,
                    questionIds: missedItems.map((m) => m.question.id),
                    instantFeedback: true,
                    timed: false,
                  })
                }
                className="min-h-[48px] px-5 rounded-2xl bg-rose-500 hover:bg-rose-400 text-white text-sm font-black shadow-lg inline-flex items-center gap-2"
              >
                <Flame className="w-4 h-4" />
                <span>Ôn lại ngay {missedItems.length} câu sai</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onRestartSprint(config)}
              className="min-h-[48px] px-5 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 text-sm font-black shadow-lg inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Chiến tiếp phiên mới</span>
            </button>

            <button
              type="button"
              onClick={onExit}
              className="min-h-[48px] px-5 rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 text-white text-sm font-bold"
            >
              ← Về Tổng quan
            </button>
          </div>
        </section>

        {missedItems.length > 0 && (
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3.5 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-rose-500" />
              <span>Tổng hợp {missedItems.length} câu cần rút kinh nghiệm</span>
            </h3>

            <div className="space-y-3">
              {missedItems.map((item) => {
                const q = item.question;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-black text-rose-600 dark:text-rose-400">
                        Part {q.part} • {q.subType} • {q.trapTag}
                      </span>
                      <span className="font-semibold text-slate-600 dark:text-slate-400">
                        Bạn chọn ({OPTION_LETTERS[item.selectedIndex]}) → Đúng:{' '}
                        <strong className="text-emerald-600 dark:text-emerald-400">
                          ({OPTION_LETTERS[q.correctIndex]})
                        </strong>
                      </span>
                    </div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      {q.prompt}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {q.explanationVi}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    );
  }

  const customAudioUrl =
    state.customAudioUrls[currentQuestion.id] ||
    (currentQuestion.groupId
      ? state.customAudioUrls[currentQuestion.groupId]
      : undefined);

  const pacingGuardrail = isAnswered
    ? evaluatePacingGuardrail(
        currentQuestion.part,
        elapsedSec,
        Boolean(isCorrect)
      )
    : { triggered: false, messageVi: '' };

  const isBlindHidden = isListeningPart && blindMode && !isAnswered;

  const renderMediaAndPassage = () => (
    <div className="space-y-3.5 min-w-0">
      {/* Unified 3-Tier Offline AudioDeck */}
      {(isListeningPart || customAudioUrl || currentQuestion.audioUrl || currentQuestion.audioBlobId) && (
        <AudioDeck
          question={currentQuestion}
          audioUrlOverride={customAudioUrl}
          blindMode={isAnswered ? false : blindMode}
          onToggleBlindMode={() => setBlindMode((b) => !b)}
          isRevealed={isAnswered}
          compact={hasPassage}
        />
      )}

      {/* SVG Visual */}
      {currentQuestion.svgVisual && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 sm:p-3 shadow-sm">
          <div
            className="w-full max-w-xl mx-auto rounded-xl overflow-hidden [&_svg]:w-full [&_svg]:max-h-[250px] [&_svg]:block"
            dangerouslySetInnerHTML={{ __html: currentQuestion.svgVisual }}
          />
        </div>
      )}

      {/* IndexedDB Uploaded Image */}
      {resolvedImageUrl && !currentQuestion.svgVisual && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-2 sm:p-3 shadow-sm flex justify-center">
          <img
            src={resolvedImageUrl}
            alt="Question visual"
            className="max-h-[250px] w-auto rounded-xl object-contain"
          />
        </div>
      )}

      {/* Part 6 & Part 7 Passage Viewer with Document Tabs */}
      {hasPassage && currentQuestion.passageTexts && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 space-y-2">
            {currentQuestion.passageTitle && (
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-500 shrink-0" />
                <span>{currentQuestion.passageTitle}</span>
              </div>
            )}

            {currentQuestion.passageTexts.length > 1 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {currentQuestion.passageTexts.map((doc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveDocTab(idx)}
                    className={`min-h-[36px] px-3 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors ${
                      activeDocTab === idx
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                    }`}
                  >
                    {doc.label || `Doc ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 max-h-[42vh] lg:max-h-[calc(100vh-235px)] overflow-y-auto">
            {(() => {
              const doc =
                currentQuestion.passageTexts[activeDocTab] ??
                currentQuestion.passageTexts[0];
              return (
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                    {doc.label}
                  </div>
                  <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line font-normal">
                    {doc.content}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );

  const renderQuestionAndFeedback = () => (
    <div className="space-y-3.5 min-w-0">
      {/* Question Prompt Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-indigo-600 text-white">
              Part {currentQuestion.part}
            </span>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              {currentQuestion.subType}
            </span>
            <span className="text-xs font-medium px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800/70 text-slate-500 dark:text-slate-400">
              {currentQuestion.sourceType === 'AI-Generated'
                ? 'AI-TOEIC'
                : 'ETS Cá nhân'}
            </span>
          </div>

          {config.timed && (
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-lg ${
                elapsedSec > currentQuestion.targetSeconds
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>
                {elapsedSec}s / {currentQuestion.targetSeconds}s
              </span>
            </span>
          )}
        </div>

        {/* Grouped Stepper */}
        {groupInfo && (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-indigo-500/5 border border-indigo-500/20 px-3 py-2">
            <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
              Nhóm chung bài • Câu {groupInfo.positionInGroup}/
              {groupInfo.totalInGroup}
            </span>
            <div className="flex items-center gap-1.5">
              {groupInfo.indices.map((qIdx, pos) => {
                const res = results.find(
                  (r) => r.question.id === questions[qIdx].id
                );
                const isCur = qIdx === currentIdx;
                return (
                  <span
                    key={qIdx}
                    className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center ${
                      isCur
                        ? 'bg-indigo-600 text-white ring-2 ring-indigo-400/50'
                        : res
                          ? res.isCorrect
                            ? 'bg-emerald-500 text-white'
                            : 'bg-rose-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {pos + 1}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Prompt Display */}
        {currentQuestion.part === 2 && isBlindHidden ? (
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-dashed border-indigo-500/35 p-4 text-center space-y-1">
            <div className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
              🎧 Nghe câu hỏi & chọn 1 trong 3 đáp án (A / B / C)
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Transcript câu hỏi sẽ mở khóa ngay lập tức sau khi bạn chọn!
            </div>
          </div>
        ) : isAnswered && currentQuestion.signalHtml ? (
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Cụm neo ngữ pháp / tín hiệu quyết định đáp án:</span>
            </div>
            <div
              className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed"
              dangerouslySetInnerHTML={{ __html: currentQuestion.signalHtml }}
            />
          </div>
        ) : (
          <div className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
            {currentQuestion.prompt}
          </div>
        )}

        {/* Options Buttons */}
        <div className="space-y-2">
          {currentQuestion.options.map((opt, idx) => {
            const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
            const isCorrectOpt = idx === currentQuestion.correctIndex;
            const isChosen = selectedIdx === idx;

            let btnStyle =
              'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 hover:border-indigo-500 hover:bg-indigo-500/5 text-slate-900 dark:text-slate-100';

            if (isAnswered && config.instantFeedback) {
              if (isCorrectOpt) {
                btnStyle =
                  'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100';
              } else if (isChosen) {
                btnStyle =
                  'border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100';
              } else {
                btnStyle =
                  'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 opacity-65 text-slate-700 dark:text-slate-400';
              }
            }

            const hideOptionText =
              (currentQuestion.part === 1 || currentQuestion.part === 2) &&
              isBlindHidden;

            return (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full min-h-[50px] rounded-2xl border-2 px-3.5 py-2.5 text-left flex items-center justify-between gap-3 transition-all active:scale-[0.99] ${btnStyle}`}
              >
                <span className="flex items-start gap-3 text-sm font-medium leading-snug">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      isAnswered && config.instantFeedback && isCorrectOpt
                        ? 'bg-emerald-500 text-white'
                        : isAnswered && config.instantFeedback && isChosen
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="pt-0.5">
                    {hideOptionText
                      ? `Nghe phương án (${letter}) — Blind Mode`
                      : opt}
                  </span>
                </span>

                {isAnswered && config.instantFeedback && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
                {isAnswered &&
                  config.instantFeedback &&
                  isChosen &&
                  !isCorrectOpt && (
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  )}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
          <span>
            Phím nhanh:{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">
              A–{currentQuestion.part === 2 ? 'C' : 'D'}
            </kbd>{' '}
            chọn •{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">
              Enter
            </kbd>{' '}
            câu tiếp
          </span>
        </div>
      </div>

      {/* PACING GUARDRAIL BANNER (P5 <8s or P7 <18s wrong) */}
      {pacingGuardrail.triggered && (
        <div
          role="alert"
          className="rounded-2xl border border-amber-500/45 bg-amber-500/15 p-3.5 flex items-start gap-3 animate-slide-up"
        >
          <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
            <strong>Pacing Guardrail ({elapsedSec}s):</strong>{' '}
            {pacingGuardrail.messageVi}
          </div>
        </div>
      )}

      {/* INSTANT FEEDBACK & TRAP COMPARISON PANEL */}
      {isAnswered && config.instantFeedback && (
        <div className="rounded-3xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-md space-y-3.5 animate-slide-up">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              {isCorrect ? (
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                  <XCircle className="w-5 h-5" />
                </div>
              )}
              <div>
                <div
                  className={`text-sm sm:text-base font-black ${
                    isCorrect
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {isCorrect
                    ? `Chính xác! Đáp án (${OPTION_LETTERS[currentQuestion.correctIndex]})`
                    : `Chưa chuẩn! Đáp án đúng là (${OPTION_LETTERS[currentQuestion.correctIndex]})`}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400">
                  {isCorrect
                    ? `+${15 + Math.min(20, combo * 2)} XP • Thời gian ${elapsedSec}s`
                    : 'Đã tự động lưu vào Kho Lỗi Sai FSRS để ôn lặp lại!'}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                🎯 {currentQuestion.trapTag}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {currentQuestion.errorCategory}
              </span>
            </div>
          </div>

          {/* Core Explanation Vi + En */}
          <div className="rounded-2xl bg-indigo-500/5 border border-indigo-500/20 p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
              Giải thích trọng tâm
            </div>
            <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {currentQuestion.explanationVi}
            </p>
            {currentQuestion.explanationEn && (
              <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                EN: {currentQuestion.explanationEn}
              </p>
            )}
            {currentQuestion.passageEvidence && (
              <div className="text-xs text-indigo-700 dark:text-indigo-300 pt-1">
                <strong>📌 Bằng chứng:</strong> “{currentQuestion.passageEvidence}”
              </div>
            )}
          </div>

          {/* Structured TrapComparison Card */}
          {currentQuestion.trapComparison && (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-2 text-xs">
              <div className="font-black text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  Đối chiếu bẫy: {currentQuestion.trapComparison.trapType}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-rose-500/25 p-2.5 text-rose-800 dark:text-rose-200">
                  <div className="font-bold mb-0.5">✗ Vì sao bẫy hấp dẫn</div>
                  <p>{currentQuestion.trapComparison.trapChoiceSummary}</p>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-950/70 border border-emerald-500/25 p-2.5 text-emerald-800 dark:text-emerald-200">
                  <div className="font-bold mb-0.5">✓ Logic chốt nhanh</div>
                  <p>{currentQuestion.trapComparison.correctLogicSummary}</p>
                </div>
              </div>
              <div className="rounded-xl bg-white/80 dark:bg-slate-950/70 border border-amber-500/25 px-3 py-2 text-amber-800 dark:text-amber-200 flex items-start gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  <strong>Checklist phòng thi:</strong>{' '}
                  {currentQuestion.trapComparison.checkStepVi}
                </span>
              </div>
            </div>
          )}

          {/* 1-Click Save to Error Log + Save to Vocab SRS */}
          <div className="flex flex-wrap gap-2">
            {onSaveToErrorLog && (
              <button
                type="button"
                onClick={() => {
                  onSaveToErrorLog(currentQuestion, selectedIdx ?? 0);
                  setSavedErrorMap((prev) => ({
                    ...prev,
                    [currentQuestion.id]: true,
                  }));
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
                  savedErrorMap[currentQuestion.id]
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 hover:bg-rose-500 text-white border-rose-600'
                }`}
              >
                <Flame className="w-3.5 h-3.5" />
                <span>
                  {savedErrorMap[currentQuestion.id]
                    ? 'Đã lưu vào Kho Lỗi ✓'
                    : 'Lưu Kho Lỗi'}
                </span>
              </button>
            )}

            {onSaveToVocabSrs && relatedVocab.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onSaveToVocabSrs(relatedVocab.map((v) => v.id));
                  setSavedVocabMap((prev) => ({
                    ...prev,
                    [currentQuestion.id]: true,
                  }));
                }}
                className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border transition-colors ${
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

          {/* All-Options Detailed Breakdown */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Phân tích chi tiết từng phương án
            </div>
            <div className="space-y-1.5">
              {currentQuestion.options.map((opt, idx) => {
                const isRight = idx === currentQuestion.correctIndex;
                const isPickedWrong = idx === selectedIdx && !isRight;
                const reason = currentQuestion.optionReasonsVi[idx] ?? '';
                return (
                  <div
                    key={idx}
                    className={`rounded-xl p-2.5 border text-xs ${
                      isRight
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-950 dark:text-emerald-100'
                        : isPickedWrong
                          ? 'border-rose-500/35 bg-rose-500/10 text-rose-950 dark:text-rose-100'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1.5">
                      <span>({OPTION_LETTERS[idx]})</span>
                      <span>{opt}</span>
                      {isRight && (
                        <span className="ml-auto text-xs font-black text-emerald-600 dark:text-emerald-400">
                          ✓ ĐÚNG
                        </span>
                      )}
                      {isPickedWrong && (
                        <span className="ml-auto text-xs font-black text-rose-600 dark:text-rose-400">
                          ✕ BẠN CHỌN
                        </span>
                      )}
                    </div>
                    {reason && (
                      <p className="mt-1 text-xs opacity-90 leading-relaxed">
                        {reason}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Related Vocabulary Chips */}
          {relatedVocab.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                Từ vựng cốt lõi liên quan
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedVocab.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      if (
                        typeof window !== 'undefined' &&
                        'speechSynthesis' in window
                      ) {
                        window.speechSynthesis.cancel();
                        const u = new SpeechSynthesisUtterance(v.word);
                        u.lang = 'en-US';
                        window.speechSynthesis.speak(u);
                      }
                    }}
                    className="min-h-[34px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-500/15 border border-slate-200 dark:border-slate-700 text-xs flex items-center gap-1.5 text-slate-800 dark:text-slate-200"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-indigo-500" />
                    <strong>{v.word}</strong>
                    <span className="text-slate-500 dark:text-slate-400">
                      — {v.meaningVi}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* FSRS Override Rating Bar */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Đánh giá độ nhớ FSRS cho câu này:</span>
              {ratedOverride && (
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  ✓ Đã cập nhật lịch ôn!
                </span>
              )}
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  {
                    r: 1 as FSRSRating,
                    label: 'Quên',
                    cls: 'border-rose-500/35 text-rose-600 dark:text-rose-400 bg-rose-500/10',
                  },
                  {
                    r: 2 as FSRSRating,
                    label: 'Khó',
                    cls: 'border-amber-500/35 text-amber-700 dark:text-amber-300 bg-amber-500/10',
                  },
                  {
                    r: 3 as FSRSRating,
                    label: 'Tốt',
                    cls: 'border-emerald-500/35 text-emerald-700 dark:text-emerald-300 bg-emerald-500/10',
                  },
                  {
                    r: 4 as FSRSRating,
                    label: 'Dễ',
                    cls: 'border-sky-500/35 text-sky-700 dark:text-sky-300 bg-sky-500/10',
                  },
                ] as const
              ).map((item) => (
                <button
                  key={item.r}
                  type="button"
                  onClick={() => {
                    onRateQuestion(currentQuestion.id, item.r);
                    setRatedOverride(item.r);
                  }}
                  className={`min-h-[44px] rounded-xl border px-2 py-1 flex flex-col items-center justify-center text-xs transition-all ${item.cls} ${
                    ratedOverride === item.r
                      ? 'ring-2 ring-indigo-500 font-black'
                      : 'font-bold'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-[11px] opacity-85">
                    {fsrsIntervals[item.r]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[48px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white font-black text-sm sm:text-base shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all"
          >
            <span>
              {currentIdx + 1 >= questions.length
                ? 'Xem Tổng kết phiên'
                : 'Câu tiếp theo'}
            </span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-3.5 min-w-0">
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExit}
            className="min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thoát</span>
          </button>

          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
            {MODE_LABELS[config.mode]}{' '}
            <span className="text-indigo-600 dark:text-indigo-400">
              • Câu {currentIdx + 1}/{questions.length}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {combo >= 2 && (
            <span className="inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 animate-pulse">
              <Flame className="w-3.5 h-3.5" />
              {combo}x Combo
            </span>
          )}

          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Zap className="w-3.5 h-3.5" />+{sessionXp} XP
          </span>

          <button
            type="button"
            onClick={() => setSoundFxOn((v) => !v)}
            aria-label={
              soundFxOn ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'
            }
            className="min-w-[38px] min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center"
          >
            {soundFxOn ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 opacity-50" />
            )}
          </button>
        </div>

        <div className="w-full flex items-center gap-1 pt-1">
          {questions.map((q, idx) => {
            const res = results.find((r) => r.question.id === q.id);
            const isCur = idx === currentIdx;
            return (
              <div
                key={q.id}
                className={`h-2 flex-1 rounded-full transition-all ${
                  isCur
                    ? 'bg-indigo-500'
                    : res
                      ? res.isCorrect
                        ? 'bg-emerald-500'
                        : 'bg-rose-500'
                      : 'bg-slate-200 dark:bg-slate-800'
                }`}
              />
            );
          })}
        </div>
      </header>

      {hasPassage ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:items-start">
          <div className="lg:col-span-7 lg:sticky lg:top-4 min-w-0">
            {renderMediaAndPassage()}
          </div>
          <div className="lg:col-span-5 min-w-0">{renderQuestionAndFeedback()}</div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          {renderMediaAndPassage()}
          {renderQuestionAndFeedback()}
        </div>
      )}
    </div>
  );
};
