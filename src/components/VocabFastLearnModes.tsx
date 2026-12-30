import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  Flame,
  Headphones,
  Lightbulb,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import { FSRSRating, VocabItem } from '../types/toeic';
import { generateOfflineCueWavBlob } from '../engine/audioEngine';

export interface FastLearnModeProps {
  vocabPool: VocabItem[];
  allVocab: VocabItem[];
  onReviewVocab: (vocabId: string, rating: FSRSRating) => void;
}

export function hasSystemSpeechVoices(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    return (window.speechSynthesis.getVoices() ?? []).length > 0;
  } catch {
    return false;
  }
}

let activeCueAudio: HTMLAudioElement | null = null;
let activeCueBlobUrl: string | null = null;

export function stopVocabOfflineAudio(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  if (activeCueAudio) {
    try {
      activeCueAudio.pause();
      activeCueAudio = null;
    } catch {
      // ignore
    }
  }
  if (activeCueBlobUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
    try {
      URL.revokeObjectURL(activeCueBlobUrl);
    } catch {
      // ignore
    }
    activeCueBlobUrl = null;
  }
}

/**
 * Offline-safe English pronunciation:
 * 1) Uses Web Speech API when system voices are available.
 * 2) Automatically falls back to generated PCM WAV cue (generateOfflineCueWavBlob)
 *    so headless/offline browsers never throw or hang.
 */
export function speakVocabOffline(
  text: string,
  rate = 0.95,
  onDone?: () => void
): 'speech-tts' | 'cue-wav' {
  stopVocabOfflineAudio();

  if (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    hasSystemSpeechVoices()
  ) {
    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = rate;
      const enVoice = voices.find((v) =>
        /zira|david|hazel|aria|guy|jenny|en-US|en-GB/i.test(`${v.name} ${v.lang}`)
      );
      if (enVoice) utter.voice = enVoice;
      if (onDone) {
        utter.onend = onDone;
        utter.onerror = onDone;
      }
      synth.speak(utter);
      if (synth.paused) synth.resume();
      return 'speech-tts';
    } catch {
      // Fall through to cue-wav fallback
    }
  }

  // Tier-3 Offline Cue-WAV fallback
  try {
    const wordCount = Math.max(1, text.trim().split(/\s+/).length);
    const estDuration = Math.min(8, Math.max(1.2, wordCount * 0.42));
    const blob = generateOfflineCueWavBlob(estDuration, text);
    if (
      typeof URL !== 'undefined' &&
      typeof URL.createObjectURL === 'function' &&
      typeof Audio !== 'undefined'
    ) {
      const url = URL.createObjectURL(blob);
      activeCueBlobUrl = url;
      const audio = new Audio(url);
      audio.playbackRate = rate;
      activeCueAudio = audio;
      audio.onended = () => {
        onDone?.();
      };
      audio.onerror = () => {
        onDone?.();
      };
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          onDone?.();
        });
      }
    } else {
      onDone?.();
    }
  } catch {
    onDone?.();
  }
  return 'cue-wav';
}

function shuffleItems<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskTargetInSentence(sentence: string, word: string): {
  masked: string;
  matchedExact: boolean;
} {
  const cleanWord = word.replace(/\s*\([^)]*\)\s*/g, '').trim();
  if (!cleanWord) return { masked: sentence, matchedExact: false };

  // Try exact word/phrase match first
  const exactRegex = new RegExp(`\\b${escapeRegExp(cleanWord)}(?:s|es|ed|ing|d)?\\b`, 'i');
  if (exactRegex.test(sentence)) {
    return {
      masked: sentence.replace(exactRegex, '________'),
      matchedExact: true,
    };
  }

  // Try root stem match (strip trailing e or y)
  const base = cleanWord.split(' ')[0];
  if (base.length >= 4) {
    const stem = base.replace(/(e|y)$/i, '');
    const stemRegex = new RegExp(`\\b${escapeRegExp(stem)}[a-z]{0,5}\\b`, 'i');
    if (stemRegex.test(sentence)) {
      return {
        masked: sentence.replace(stemRegex, '________'),
        matchedExact: true,
      };
    }
  }

  return { masked: `${sentence} [Từ cần điền: ________]`, matchedExact: false };
}

function buildClozeChoices(target: VocabItem, pool: VocabItem[]): VocabItem[] {
  const targetPos = target.pos.split('/')[0].trim().toLowerCase();
  const samePos = pool.filter(
    (v) =>
      v.id !== target.id &&
      v.word.toLowerCase() !== target.word.toLowerCase() &&
      v.pos.toLowerCase().includes(targetPos)
  );
  const fallbackOthers = pool.filter(
    (v) => v.id !== target.id && v.word.toLowerCase() !== target.word.toLowerCase()
  );
  const picked: VocabItem[] = [];
  for (const candidate of shuffleItems(samePos)) {
    if (picked.length >= 3) break;
    picked.push(candidate);
  }
  if (picked.length < 3) {
    for (const candidate of shuffleItems(fallbackOthers)) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => p.id === candidate.id)) {
        picked.push(candidate);
      }
    }
  }
  return shuffleItems([target, ...picked]);
}

// ============================================================================
// MODE 1: QUICK CONTEXT CLOZE (ĐIỀN TỪ VÀO CÂU NGỮ CẢNH)
// ============================================================================
const CLOZE_ROUND_SIZE = 10;

export const QuickContextClozeMode: React.FC<FastLearnModeProps> = ({
  vocabPool,
  allVocab,
  onReviewVocab,
}) => {
  const effectivePool = vocabPool.length > 0 ? vocabPool : allVocab;

  const buildRound = useCallback(() => {
    // Prefer items whose example cleanly matches the word for natural cloze blanks
    const cleanMatch = effectivePool.filter(
      (v) => maskTargetInSentence(v.example, v.word).matchedExact
    );
    const source = cleanMatch.length > 0 ? cleanMatch : effectivePool;
    return shuffleItems(source).slice(0, Math.min(CLOZE_ROUND_SIZE, source.length));
  }, [effectivePool]);

  const [roundItems, setRoundItems] = useState<VocabItem[]>(buildRound);
  const [idx, setIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showViHint, setShowViHint] = useState(false);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [missedItems, setMissedItems] = useState<VocabItem[]>([]);
  const [finished, setFinished] = useState(false);

  const currentItem = roundItems[idx];

  const choices = useMemo(() => {
    if (!currentItem) return [];
    return buildClozeChoices(currentItem, allVocab.length >= 4 ? allVocab : effectivePool);
  }, [currentItem, allVocab, effectivePool]);

  const maskedSentence = useMemo(() => {
    if (!currentItem) return '';
    return maskTargetInSentence(currentItem.example, currentItem.word).masked;
  }, [currentItem]);

  useEffect(() => {
    return () => stopVocabOfflineAudio();
  }, []);

  const restartRound = useCallback(() => {
    setRoundItems(buildRound());
    setIdx(0);
    setSelectedId(null);
    setShowViHint(false);
    setCombo(0);
    setCorrectCount(0);
    setXpEarned(0);
    setMissedItems([]);
    setFinished(false);
  }, [buildRound]);

  const handleChoose = (choice: VocabItem) => {
    if (!currentItem || selectedId !== null) return;
    setSelectedId(choice.id);
    const isCorrect = choice.id === currentItem.id;

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setXpEarned((xp) => xp + 12 + Math.min(10, nextCombo * 2));
      onReviewVocab(currentItem.id, nextCombo >= 3 ? 4 : 3);
      speakVocabOffline(currentItem.example, 0.96);
    } else {
      setCombo(0);
      setMissedItems((prev) =>
        prev.some((x) => x.id === currentItem.id) ? prev : [...prev, currentItem]
      );
      onReviewVocab(currentItem.id, 1);
    }
  };

  const handleNext = () => {
    stopVocabOfflineAudio();
    if (idx + 1 >= roundItems.length) {
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setSelectedId(null);
    setShowViHint(false);
  };

  if (finished || !currentItem) {
    return (
      <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Hoàn thành Quick Context Cloze
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
              Kết quả: {correctCount}/{roundItems.length} câu chính xác
            </h3>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-sm font-black flex items-center gap-1.5">
            <Zap className="w-4 h-4" />
            <span>+{xpEarned} XP</span>
          </div>
        </div>

        {missedItems.length > 0 && (
          <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-4 space-y-2">
            <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
              Các từ vừa đưa lại vào hàng đợi FSRS ưu tiên ({missedItems.length}):
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {missedItems.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl bg-white dark:bg-slate-950 border border-rose-500/20 px-3 py-2 text-xs"
                >
                  <strong className="text-slate-900 dark:text-white">{m.word}</strong>{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">— {m.meaningVi}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={restartRound}
          className="min-h-[46px] px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold inline-flex items-center gap-2 shadow-md shadow-indigo-600/20"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Luyện tiếp 10 câu ngữ cảnh mới</span>
        </button>
      </section>
    );
  }

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === currentItem.id;

  return (
    <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
      {/* Header status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-500/20">
            Câu {idx + 1} / {roundItems.length}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
            {currentItem.topicPart}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          {combo > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-300 inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              {combo}x Combo
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            +{xpEarned} XP
          </span>
        </div>
      </div>

      {/* Sentence Prompt */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Quick Context Cloze • Chọn từ phù hợp điền vào chỗ trống ({currentItem.pos})
          </span>
          <button
            type="button"
            onClick={() => setShowViHint((h) => !h)}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showViHint ? 'Ẩn gợi ý nghĩa' : 'Gợi ý nghĩa Việt'}</span>
          </button>
        </div>

        <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
          {isAnswered ? currentItem.example : maskedSentence}
        </p>

        {showViHint && !isAnswered && (
          <div className="text-xs font-semibold text-amber-700 dark:text-amber-300 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3 py-2">
            Gợi ý: {currentItem.meaningVi} ({currentItem.pos})
          </div>
        )}
      </div>

      {/* 4 Choices */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {choices.map((choice, cIdx) => {
          const isPicked = selectedId === choice.id;
          const isRightOption = choice.id === currentItem.id;
          let btnStyle =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-indigo-400 text-slate-900 dark:text-white';
          if (isAnswered) {
            if (isRightOption) {
              btnStyle =
                'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
            } else if (isPicked) {
              btnStyle =
                'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
            } else {
              btnStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 opacity-60 text-slate-500';
            }
          }

          return (
            <button
              key={choice.id}
              type="button"
              disabled={isAnswered}
              onClick={() => handleChoose(choice)}
              className={`min-h-[58px] px-4 py-3 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-3 ${btnStyle}`}
            >
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-black truncate">
                  {String.fromCharCode(65 + cIdx)}. {choice.word}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {choice.ipa} • {choice.pos}
                </div>
              </div>
              {isAnswered && isRightOption && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswered && isPicked && !isRightOption && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Instant Trap Tip & Explanation */}
      {isAnswered && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">
                  ✓ Chính xác! Đã cập nhật lịch ôn FSRS
                </span>
              ) : (
                <span className="text-xs font-black text-rose-600 dark:text-rose-400">
                  ✗ Chưa đúng — Đáp án chuẩn là “{currentItem.word}” (đã đưa về ôn lại sớm)
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakVocabOffline(currentItem.example, 0.94)}
              className="min-h-[36px] px-3 rounded-xl bg-indigo-600/15 text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe câu mẫu</span>
            </button>
          </div>

          <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            <strong className="text-emerald-700 dark:text-emerald-400">Nghĩa:</strong>{' '}
            {currentItem.meaningVi}
            {currentItem.definitionEn ? ` — ${currentItem.definitionEn}` : ''}
          </div>

          <div className="text-xs text-slate-600 dark:text-slate-400">
            <strong>Collocations:</strong> {currentItem.collocations} •{' '}
            <strong>Đồng nghĩa:</strong> {currentItem.synonyms}
          </div>

          {currentItem.confusableTrap && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-3 py-2 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Mẹo tránh bẫy:</strong> {currentItem.confusableTrap}
              </span>
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              <span>{idx + 1 >= roundItems.length ? 'Xem tổng kết' : 'Câu tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

// ============================================================================
// MODE 2: AUDIO LISTENING MATCH (NGHE PHÁT ÂM KHỚP NGHĨA & COLLOCATION)
// ============================================================================
const AUDIO_MATCH_ROUND_SIZE = 10;

export const AudioListeningMatchMode: React.FC<FastLearnModeProps> = ({
  vocabPool,
  allVocab,
  onReviewVocab,
}) => {
  const effectivePool = vocabPool.length > 0 ? vocabPool : allVocab;

  const [roundItems, setRoundItems] = useState<VocabItem[]>(() =>
    shuffleItems(effectivePool).slice(0, Math.min(AUDIO_MATCH_ROUND_SIZE, effectivePool.length))
  );
  const [idx, setIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [revealWord, setRevealWord] = useState(false);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [audioKind, setAudioKind] = useState<'speech-tts' | 'cue-wav'>(() =>
    hasSystemSpeechVoices() ? 'speech-tts' : 'cue-wav'
  );
  const [finished, setFinished] = useState(false);

  const currentItem = roundItems[idx];

  const choices = useMemo(() => {
    if (!currentItem) return [];
    const pool = allVocab.length >= 4 ? allVocab : effectivePool;
    const others = shuffleItems(
      pool.filter((v) => v.id !== currentItem.id && v.word !== currentItem.word)
    ).slice(0, 3);
    return shuffleItems([currentItem, ...others]);
  }, [currentItem, allVocab, effectivePool]);

  const playTargetAudio = useCallback(
    (speakSentence = false) => {
      if (!currentItem) return;
      const mode = speakVocabOffline(
        speakSentence ? currentItem.example : currentItem.word,
        speakSentence ? 0.95 : 0.88
      );
      setAudioKind(mode);
    },
    [currentItem]
  );

  useEffect(() => {
    return () => stopVocabOfflineAudio();
  }, []);

  const restartRound = () => {
    setRoundItems(
      shuffleItems(effectivePool).slice(0, Math.min(AUDIO_MATCH_ROUND_SIZE, effectivePool.length))
    );
    setIdx(0);
    setSelectedId(null);
    setRevealWord(false);
    setCombo(0);
    setCorrectCount(0);
    setXpEarned(0);
    setFinished(false);
  };

  const handleChoose = (choice: VocabItem) => {
    if (!currentItem || selectedId !== null) return;
    setSelectedId(choice.id);
    const isCorrect = choice.id === currentItem.id;
    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setXpEarned((xp) => xp + 14 + Math.min(10, nextCombo * 2));
      onReviewVocab(currentItem.id, nextCombo >= 3 ? 4 : 3);
    } else {
      setCombo(0);
      onReviewVocab(currentItem.id, 1);
    }
  };

  const handleNext = () => {
    stopVocabOfflineAudio();
    if (idx + 1 >= roundItems.length) {
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setSelectedId(null);
    setRevealWord(false);
  };

  if (finished || !currentItem) {
    return (
      <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              Hoàn thành Audio Listening Match
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
              Khớp chính xác {correctCount}/{roundItems.length} từ qua âm thanh & cụm từ
            </h3>
          </div>
          <span className="px-4 py-2 rounded-2xl bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 text-sm font-black">
            +{xpEarned} XP
          </span>
        </div>

        <button
          type="button"
          onClick={restartRound}
          className="min-h-[46px] px-5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Nghe lượt 10 từ tiếp theo</span>
        </button>
      </section>
    );
  }

  const isAnswered = selectedId !== null;
  const firstColloc = (v: VocabItem) => v.collocations.split(';')[0]?.trim() || v.collocations;

  return (
    <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 text-xs font-bold border border-sky-500/20">
            Audio {idx + 1} / {roundItems.length}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold">
            {currentItem.topicPart}
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold">
          {combo > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-300">
              🔥 {combo}x
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            +{xpEarned} XP
          </span>
        </div>
      </div>

      {/* Audio Control Panel */}
      <div className="rounded-2xl border border-sky-500/25 bg-sky-500/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="space-y-1.5">
          <div className="text-xs font-bold uppercase tracking-wide text-sky-700 dark:text-sky-300 flex items-center gap-1.5">
            <Headphones className="w-4 h-4" />
            <span>Nghe phát âm & chọn nghĩa + cụm từ đúng</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <span className="font-mono px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
              {currentItem.ipa}
            </span>
            <span className="italic font-semibold">({currentItem.pos})</span>
            {(revealWord || isAnswered || audioKind === 'cue-wav') && (
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-bold">
                {currentItem.word}
              </span>
            )}
          </div>
          {audioKind === 'cue-wav' && (
            <p className="text-[11px] text-amber-700 dark:text-amber-300">
              Máy đang chạy offline không có giọng TTS hệ thống — phát âm nhịp Cue-WAV và tự mở từ gốc để bạn luyện đọc & ghép nghĩa.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => playTargetAudio(false)}
            className="min-h-[44px] px-4 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow"
          >
            <Volume2 className="w-4 h-4" />
            <span>Nghe từ</span>
          </button>
          <button
            type="button"
            onClick={() => playTargetAudio(true)}
            className="min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold"
          >
            Nghe cả câu
          </button>
          {!isAnswered && (
            <button
              type="button"
              onClick={() => setRevealWord((r) => !r)}
              aria-label="Hiện hoặc ẩn từ gốc"
              className="min-h-[44px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{revealWord ? 'Ẩn từ' : 'Hiện từ'}</span>
            </button>
          )}
        </div>
      </div>

      {/* 4 Vietnamese meaning + collocation cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {choices.map((choice, cIdx) => {
          const isPicked = selectedId === choice.id;
          const isRight = choice.id === currentItem.id;
          let style =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-sky-400';
          if (isAnswered) {
            if (isRight) style = 'border-emerald-500 bg-emerald-500/15';
            else if (isPicked) style = 'border-rose-500 bg-rose-500/15';
            else style = 'border-slate-200 dark:border-slate-800 opacity-60';
          }

          return (
            <button
              key={choice.id}
              type="button"
              disabled={isAnswered}
              onClick={() => handleChoose(choice)}
              className={`min-h-[72px] p-3.5 rounded-2xl border-2 text-left transition-all flex items-start justify-between gap-2 ${style}`}
            >
              <div className="space-y-1 min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {String.fromCharCode(65 + cIdx)}. {choice.meaningVi}
                </div>
                <div className="text-xs text-indigo-600 dark:text-indigo-400 font-medium truncate">
                  Cụm: {firstColloc(choice)}
                </div>
              </div>
              {isAnswered && isRight && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswered && isPicked && !isRight && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2">
          <div className="text-sm font-black text-slate-900 dark:text-white">
            {currentItem.word}{' '}
            <span className="font-mono text-xs font-normal text-slate-500">
              {currentItem.ipa}
            </span>{' '}
            — <span className="text-emerald-600 dark:text-emerald-400">{currentItem.meaningVi}</span>
          </div>
          {currentItem.definitionEn && (
            <div className="text-xs text-slate-600 dark:text-slate-300">
              {currentItem.definitionEn}
            </div>
          )}
          <div className="text-xs text-slate-700 dark:text-slate-300 italic">
            “{currentItem.example}”
          </div>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              <span>{idx + 1 >= roundItems.length ? 'Xem tổng kết' : 'Từ tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

// ============================================================================
// MODE 3: CONFUSABLE PAIR TRAP QUIZ (ĐẤU TRƯỜNG CẶP TỪ DỄ NHẦM TOEIC 850+)
// ============================================================================
interface ConfusableDrill {
  id: string;
  pairLabel: string;
  sentence: string;
  options: string[];
  correctIndex: number;
  trapTipVi: string;
  contrastVi: string;
}

const CONFUSABLE_DRILLS: ConfusableDrill[] = [
  {
    id: 'CT01',
    pairLabel: 'economic vs economical',
    sentence: 'Switching to hybrid delivery vans proved far more ________ on urban routes.',
    options: ['economical', 'economic', 'economy', 'economize'],
    correctIndex: 0,
    trapTipVi: 'Cần tính từ mang nghĩa "tiết kiệm chi phí / ít hao nhiên liệu".',
    contrastVi: 'economical = tiết kiệm chi phí/nhiên liệu | economic = thuộc về nền kinh tế vĩ mô.',
  },
  {
    id: 'CT02',
    pairLabel: 'economic vs economical',
    sentence: 'Rising export orders signaled steady regional ________ growth in the third quarter.',
    options: ['economic', 'economical', 'economically', 'economist'],
    correctIndex: 0,
    trapTipVi: 'Cụm cố định "economic growth" (tăng trưởng kinh tế).',
    contrastVi: 'economic = thuộc về kinh tế | economical = tiết kiệm, ít tốn kém.',
  },
  {
    id: 'CT03',
    pairLabel: 'complement vs compliment',
    sentence: 'Our analytics plugin is designed to ________ your existing accounting software.',
    options: ['complement', 'compliment', 'complimentary', 'compliance'],
    correctIndex: 0,
    trapTipVi: 'Nghĩa câu: "bổ trợ hoàn thiện cho phần mềm kế toán hiện có".',
    contrastVi: 'complEment (E = Extra) = bổ sung hoàn thiện | complIment (I = I praise) = khen ngợi.',
  },
  {
    id: 'CT04',
    pairLabel: 'complement vs compliment',
    sentence: 'Several conference delegates ________ the chef on the vegetarian lunch buffet.',
    options: ['complimented', 'complemented', 'completed', 'complied'],
    correctIndex: 0,
    trapTipVi: 'Cấu trúc "compliment someone on something" (khen ai về điều gì).',
    contrastVi: 'compliment = khen ngợi | complement = bổ sung cho hợp cặp.',
  },
  {
    id: 'CT05',
    pairLabel: 'ensure vs insure vs assure',
    sentence: 'The logistics director ________ the client that the shipment would arrive before Friday.',
    options: ['assured', 'ensured', 'insured', 'assumed'],
    correctIndex: 0,
    trapTipVi: 'Sau chỗ trống có tân ngữ chỉ NGƯỜI ("the client") + "that..." -> dùng ASSURE.',
    contrastVi: 'assure + NGƯỜI + that (trấn an ai) | ensure + SỰ VIỆC (đảm bảo) | insure (mua bảo hiểm).',
  },
  {
    id: 'CT06',
    pairLabel: 'ensure vs insure vs assure',
    sentence: 'Double-check every shipping label to ________ accurate overnight delivery.',
    options: ['ensure', 'assure', 'insure', 'endure'],
    correctIndex: 0,
    trapTipVi: 'Sau chỗ trống là cụm danh từ chỉ SỰ VIỆC ("accurate overnight delivery").',
    contrastVi: 'ensure = đảm bảo điều gì xảy ra | insure = bảo hiểm tài sản | assure + người = cam đoan.',
  },
  {
    id: 'CT07',
    pairLabel: 'ensure vs insure vs assure',
    sentence: 'We recommend ________ fragile laboratory glassware against transit damage.',
    options: ['insuring', 'assuring', 'ensuring', 'issuing'],
    correctIndex: 0,
    trapTipVi: 'Cụm "insure [item] against damage" (mua bảo hiểm đề phòng hư hại).',
    contrastVi: 'insure = mua/cấp bảo hiểm | ensure = đảm bảo | assure = trấn an ai đó.',
  },
  {
    id: 'CT08',
    pairLabel: 'eligible vs illegible',
    sentence: 'Expense receipts were rejected because the printed vendor totals were completely ________.',
    options: ['illegible', 'eligible', 'ineligible', 'legibly'],
    correctIndex: 0,
    trapTipVi: 'Hóa đơn bị mờ nhòe không đọc được chữ số.',
    contrastVi: 'illegible = mờ nhòe không đọc được | eligible / ineligible = đủ / không đủ điều kiện.',
  },
  {
    id: 'CT09',
    pairLabel: 'eligible vs illegible',
    sentence: 'Full-time staff with one year of tenure are ________ for tuition reimbursement.',
    options: ['eligible', 'illegible', 'negligible', 'negligent'],
    correctIndex: 0,
    trapTipVi: 'Cụm cố định TOEIC: "be eligible for + benefit/refund".',
    contrastVi: 'eligible for = đủ điều kiện hưởng | illegible = khó đọc, mờ chữ.',
  },
  {
    id: 'CT10',
    pairLabel: 'considerable vs considerate',
    sentence: 'Switching to LED warehouse lighting produced ________ savings on utility bills.',
    options: ['considerable', 'considerate', 'considering', 'consider'],
    correctIndex: 0,
    trapTipVi: 'Đi với danh từ "savings" -> cần nghĩa "đáng kể, lớn".',
    contrastVi: 'considerable = đáng kể, lớn | considerate = chu đáo, biết nghĩ cho người khác.',
  },
  {
    id: 'CT11',
    pairLabel: 'considerable vs considerate',
    sentence: 'Please be ________ of colleagues in nearby cubicles when taking speakerphone calls.',
    options: ['considerate', 'considerable', 'considerably', 'consideration'],
    correctIndex: 0,
    trapTipVi: 'Cấu trúc "be considerate of someone" (ân cần, ý tứ với ai).',
    contrastVi: 'considerate = chu đáo, lịch sự | considerable = đáng kể về số lượng/mức độ.',
  },
  {
    id: 'CT12',
    pairLabel: 'negligible vs negligent',
    sentence: 'The brief midnight server restart had a ________ impact on daytime customer orders.',
    options: ['negligible', 'negligent', 'neglect', 'neglected'],
    correctIndex: 0,
    trapTipVi: 'Đi với "impact" mang nghĩa "nhỏ không đáng kể".',
    contrastVi: 'negligible = không đáng kể, rất nhỏ | negligent = cẩu thả, lơ là trách nhiệm.',
  },
  {
    id: 'CT13',
    pairLabel: 'negligible vs negligent',
    sentence: 'Leaving the laboratory vault unlocked overnight was ruled grossly ________.',
    options: ['negligent', 'negligible', 'neglectful', 'negotiable'],
    correctIndex: 0,
    trapTipVi: 'Hành vi bất cẩn vi phạm an ninh -> negligent.',
    contrastVi: 'negligent = cẩu thả, bất cẩn | negligible = nhỏ nhặt không đáng kể.',
  },
  {
    id: 'CT14',
    pairLabel: 'stationary vs stationery',
    sentence: 'Order official envelopes and letterheads through the office ________ portal.',
    options: ['stationery', 'stationary', 'station', 'stationed'],
    correctIndex: 0,
    trapTipVi: 'Mẹo nhớ: E = Envelope -> stationEry = văn phòng phẩm!',
    contrastVi: 'stationery (E) = văn phòng phẩm | stationary (A = At rest) = đứng yên cố định.',
  },
  {
    id: 'CT15',
    pairLabel: 'stationary vs stationery',
    sentence: 'Passengers must stay seated until the airport shuttle comes to a ________ stop.',
    options: ['stationary', 'stationery', 'stationed', 'state'],
    correctIndex: 0,
    trapTipVi: 'Mẹo nhớ: A = At rest -> stationAry = đứng yên không di chuyển.',
    contrastVi: 'stationary = đứng yên | stationery = giấy bút văn phòng phẩm.',
  },
  {
    id: 'CT16',
    pairLabel: 'personal vs personnel',
    sentence: 'Only authorized ________ wearing security badges may enter the server room.',
    options: ['personnel', 'personal', 'personally', 'personality'],
    correctIndex: 0,
    trapTipVi: 'Sau tính từ "authorized" cần DANH TỪ chỉ "nhân sự/cán bộ".',
    contrastVi: 'personnel (nhấn âm 3, Danh từ) = nhân sự | personal (Tính từ) = mang tính cá nhân.',
  },
  {
    id: 'CT17',
    pairLabel: 'principal vs principle',
    sentence: 'Early loan repayments go directly toward reducing the remaining ________.',
    options: ['principal', 'principle', 'principally', 'principals'],
    correctIndex: 0,
    trapTipVi: 'Trong tài chính, "loan principal" là tiền nợ gốc (hoặc hiệu trưởng / chính yếu).',
    contrastVi: 'principal = tiền gốc / người đứng đầu / chính yếu | principle = nguyên tắc đạo đức/quy luật.',
  },
  {
    id: 'CT18',
    pairLabel: 'proceed vs precede',
    sentence: 'A short safety orientation will ________ the guided tour of the assembly floor.',
    options: ['precede', 'proceed', 'process', 'succeed'],
    correctIndex: 0,
    trapTipVi: 'Buổi định hướng an toàn diễn ra TRƯỚC chuyến tham quan (pre = before).',
    contrastVi: 'precede = xảy ra trước | proceed = tiếp tục tiến hành.',
  },
  {
    id: 'CT19',
    pairLabel: 'adapt vs adopt',
    sentence: 'The clinic voted to ________ a fully paperless patient intake policy in May.',
    options: ['adopt', 'adapt', 'adept', 'adorn'],
    correctIndex: 0,
    trapTipVi: 'Cụm "adopt a policy / system" (chọn áp dụng chính sách/hệ thống mới).',
    contrastVi: 'adopt (O = Option) = áp dụng, nhận nuôi | adapt (A = Adjust) = thích nghi, điều chỉnh.',
  },
  {
    id: 'CT20',
    pairLabel: 'discrete vs discreet',
    sentence: 'HR conducted ________ background inquiries so the candidate’s current firm was not alerted.',
    options: ['discreet', 'discrete', 'discretion', 'discreetly'],
    correctIndex: 0,
    trapTipVi: 'Cần tính từ nghĩa "kín đáo, thận trọng giữ bí mật".',
    contrastVi: 'discreet = kín đáo, khéo léo | discrete = tách rời, riêng biệt.',
  },
  {
    id: 'CT21',
    pairLabel: 'appraise vs apprise',
    sentence: 'Please keep regional managers ________ of any customs delays at the port.',
    options: ['apprised', 'appraised', 'approved', 'applied'],
    correctIndex: 0,
    trapTipVi: 'Cấu trúc "keep someone apprised of..." = thông báo cập nhật cho ai biết.',
    contrastVi: 'apprIse (inform) = thông báo cho ai | apprAise (assess) = đánh giá / định giá.',
  },
  {
    id: 'CT22',
    pairLabel: 'perspective vs prospective',
    sentence: 'Tour guides welcomed thirty ________ homebuyers to the newly finished apartments.',
    options: ['prospective', 'perspective', 'perspectively', 'prospects'],
    correctIndex: 0,
    trapTipVi: 'Cần tính từ đứng trước "homebuyers" mang nghĩa "tiềm năng / sắp mua".',
    contrastVi: 'prospective = tiềm năng trong tương lai | perspective = góc nhìn, quan điểm.',
  },
  {
    id: 'CT23',
    pairLabel: 'sensitive vs sensible',
    sentence: 'Leasing extra vans during December is a ________ alternative to buying idle vehicles.',
    options: ['sensible', 'sensitive', 'sensibly', 'sensitivity'],
    correctIndex: 0,
    trapTipVi: 'Biện pháp "hợp lý, khôn ngoan, thiết thực" -> sensible.',
    contrastVi: 'sensible = hợp lý, khôn ngoan | sensitive = nhạy cảm, dễ bị ảnh hưởng / bảo mật.',
  },
  {
    id: 'CT24',
    pairLabel: 'respective vs respectful vs respectable',
    sentence: 'After the morning briefing, new interns returned to their ________ departments.',
    options: ['respective', 'respectful', 'respectable', 'respectively'],
    correctIndex: 0,
    trapTipVi: 'Nghĩa "phòng ban tương ứng riêng của từng người".',
    contrastVi: 'respective = tương ứng từng bên | respectful = lễ phép | respectable = đáng kính / khá ổn.',
  },
  {
    id: 'CT25',
    pairLabel: 'beside vs besides',
    sentence: '________ offering complimentary breakfast, the hotel runs a free airport shuttle.',
    options: ['Besides', 'Beside', 'Aside', 'Except'],
    correctIndex: 0,
    trapTipVi: 'Đứng đầu câu + V-ing mang nghĩa "Ngoài ra / Bên cạnh việc...".',
    contrastVi: 'besides (+ N/V-ing) = ngoài ra | beside = ở ngay bên cạnh về vị trí.',
  },
  {
    id: 'CT26',
    pairLabel: 'rise vs raise',
    sentence: 'Raw lumber prices ________ sharply during the spring housing boom.',
    options: ['rose', 'raised', 'risen', 'raising'],
    correctIndex: 0,
    trapTipVi: 'Không có tân ngữ phía sau -> dùng nội động từ RISE (quá khứ: rose).',
    contrastVi: 'rise/rose/risen (nội động từ, tự tăng) ≠ raise/raised (+ Tân ngữ, làm tăng cái gì).',
  },
  {
    id: 'CT27',
    pairLabel: 'comprehensive vs comprehensible',
    sentence: 'Rewrite the technical safety guide in plain, ________ language for new hires.',
    options: ['comprehensible', 'comprehensive', 'comprehend', 'comprehensively'],
    correctIndex: 0,
    trapTipVi: 'Ngôn ngữ đơn giản, "dễ hiểu" -> comprehensible.',
    contrastVi: 'comprehensible = dễ hiểu | comprehensive = toàn diện, bao quát đầy đủ.',
  },
  {
    id: 'CT28',
    pairLabel: 'continual vs continuous',
    sentence: 'Backup batteries guarantee ________ power supply during hospital surgeries.',
    options: ['continuous', 'continual', 'continually', 'continue'],
    correctIndex: 0,
    trapTipVi: 'Nguồn điện "liên tục không ngắt quãng dù 1 giây" -> continuous.',
    contrastVi: 'continuous = liên tục liền mạch không ngắt | continual = lặp lại nhiều lần có ngắt.',
  },
  {
    id: 'CT29',
    pairLabel: 'invaluable vs valueless',
    sentence: 'The retiring comptroller provided ________ advice during the accounting software transition.',
    options: ['invaluable', 'valueless', 'invalid', 'invariable'],
    correctIndex: 0,
    trapTipVi: 'Đừng mắc bẫy tiền tố in-! invaluable = vô cùng quý giá (≠ valueless = vô dụng).',
    contrastVi: 'invaluable = cực kỳ quý giá không đo đếm được | valueless = không có giá trị.',
  },
  {
    id: 'CT30',
    pairLabel: 'counsel vs council',
    sentence: 'Corporate legal ________ reviewed the non-disclosure terms before signing.',
    options: ['counsel', 'council', 'councilor', 'counseled'],
    correctIndex: 0,
    trapTipVi: 'Cụm "legal counsel" = luật sư cố vấn pháp lý.',
    contrastVi: 'counsel = luật sư cố vấn / lời khuyên | council = hội đồng (thành phố / quản trị).',
  },
];

export const ConfusableTrapQuizMode: React.FC<FastLearnModeProps> = ({
  allVocab,
  onReviewVocab,
}) => {
  const [drills, setDrills] = useState<ConfusableDrill[]>(() =>
    shuffleItems(CONFUSABLE_DRILLS).slice(0, 12)
  );
  const [idx, setIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentDrill = drills[idx];

  const vocabByWordMap = useMemo(() => {
    const map = new Map<string, VocabItem>();
    for (const v of allVocab) {
      map.set(v.word.toLowerCase().trim(), v);
    }
    return map;
  }, [allVocab]);

  const resolveLinkedVocab = useCallback(
    (drill: ConfusableDrill): VocabItem | undefined => {
      const targetWord = drill.options[drill.correctIndex].toLowerCase().trim();
      const normalizedCandidates = [
        targetWord,
        targetWord.replace(/(ed|ing|s)$/, ''),
        targetWord === 'rose' ? 'rise' : '',
        targetWord === 'assured' ? 'assure' : '',
        targetWord === 'insuring' ? 'insure' : '',
        targetWord === 'complimented' ? 'compliment' : '',
        targetWord === 'apprised' ? 'apprise' : '',
      ].filter(Boolean);

      for (const candidate of normalizedCandidates) {
        const hit = vocabByWordMap.get(candidate);
        if (hit) return hit;
      }
      return undefined;
    },
    [vocabByWordMap]
  );

  const restartDrills = () => {
    setDrills(shuffleItems(CONFUSABLE_DRILLS).slice(0, 12));
    setIdx(0);
    setSelectedIdx(null);
    setCombo(0);
    setCorrectCount(0);
    setXpEarned(0);
    setFinished(false);
  };

  const handleSelectOption = (optIdx: number) => {
    if (!currentDrill || selectedIdx !== null) return;
    setSelectedIdx(optIdx);
    const isCorrect = optIdx === currentDrill.correctIndex;
    const linked = resolveLinkedVocab(currentDrill);

    if (isCorrect) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      setXpEarned((xp) => xp + 15 + Math.min(12, nextCombo * 2));
      if (linked) onReviewVocab(linked.id, nextCombo >= 3 ? 4 : 3);
    } else {
      setCombo(0);
      if (linked) onReviewVocab(linked.id, 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= drills.length) {
      setFinished(true);
      return;
    }
    setIdx((i) => i + 1);
    setSelectedIdx(null);
  };

  if (finished || !currentDrill) {
    return (
      <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              Hoàn thành Confusable Pair Trap Quiz
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
              Vượt bẫy {correctCount}/{drills.length} cặp từ dễ nhầm TOEIC 850+
            </h3>
          </div>
          <span className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-sm font-black">
            +{xpEarned} XP
          </span>
        </div>

        <button
          type="button"
          onClick={restartDrills}
          className="min-h-[46px] px-5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white text-sm font-bold inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Thử thách 12 cặp bẫy tiếp theo</span>
        </button>
      </section>
    );
  }

  const isAnswered = selectedIdx !== null;
  const isCorrect = selectedIdx === currentDrill.correctIndex;
  const completedSentence = currentDrill.sentence.replace(
    '________',
    currentDrill.options[currentDrill.correctIndex]
  );

  return (
    <section className="max-w-3xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-500/25 inline-flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Bẫy {idx + 1} / {drills.length}</span>
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold">
            {currentDrill.pairLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold">
          {combo > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-600 dark:text-orange-300">
              🔥 {combo}x
            </span>
          )}
          <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            +{xpEarned} XP
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 sm:p-5 space-y-2">
        <div className="text-xs font-bold uppercase tracking-wide text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Đối chiếu cặp từ dễ nhầm — Chọn đáp án không dính bẫy</span>
        </div>
        <p className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
          {isAnswered ? completedSentence : currentDrill.sentence}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {currentDrill.options.map((opt, optIdx) => {
          const isPicked = selectedIdx === optIdx;
          const isRight = optIdx === currentDrill.correctIndex;
          let style =
            'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 hover:border-amber-400 text-slate-900 dark:text-white';
          if (isAnswered) {
            if (isRight) {
              style =
                'border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-200';
            } else if (isPicked) {
              style =
                'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200';
            } else {
              style =
                'border-slate-200 dark:border-slate-800 opacity-55 text-slate-500';
            }
          }

          return (
            <button
              key={opt}
              type="button"
              disabled={isAnswered}
              onClick={() => handleSelectOption(optIdx)}
              className={`min-h-[54px] px-4 py-3 rounded-2xl border-2 text-left text-sm sm:text-base font-black flex items-center justify-between gap-2 transition-all ${style}`}
            >
              <span>
                {String.fromCharCode(65 + optIdx)}. {opt}
              </span>
              {isAnswered && isRight && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
              {isAnswered && isPicked && !isRight && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`text-xs font-black ${
                isCorrect
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {isCorrect
                ? '✓ Tránh bẫy chuẩn xác!'
                : `✗ Đã sập bẫy — Đáp án đúng là "${currentDrill.options[currentDrill.correctIndex]}"`}
            </span>
            <button
              type="button"
              onClick={() => speakVocabOffline(completedSentence, 0.95)}
              className="min-h-[36px] px-3 rounded-xl bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe câu chuẩn</span>
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200">
            <strong>Phân tích nhanh:</strong> {currentDrill.trapTipVi}
          </p>
          <div className="rounded-xl bg-white dark:bg-slate-900 border border-amber-500/25 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-amber-100">
            ⚖️ <strong>So sánh cặp từ:</strong> {currentDrill.contrastVi}
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] px-5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
            >
              <span>{idx + 1 >= drills.length ? 'Xem tổng kết' : 'Cặp bẫy tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
