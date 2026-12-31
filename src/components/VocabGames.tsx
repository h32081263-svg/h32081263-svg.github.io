import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  Headphones,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import { FSRSRating, VocabItem } from '../types/toeic';
import { VOCAB_VISUALS, VocabVisual } from '../data/vocabVisuals';
import { VOCAB_BY_ID } from '../data/vocabCatalog';
import { buildSemanticVocabVisual } from '../data/vocabVisualEngine';

export interface VocabGameProps {
  vocabPool: VocabItem[];
  allVocab: VocabItem[];
  onReviewVocab: (vocabId: string, rating: FSRSRating) => void;
}

const FALLBACK_VISUAL: VocabVisual = {
  svg: `<svg viewBox="0 0 320 180" class="w-full h-full" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" rx="16" fill="#eef2ff"/><circle cx="48" cy="36" r="46" fill="#818cf8" opacity="0.22"/><rect x="88" y="34" width="144" height="112" rx="12" fill="#ffffff" stroke="#4f46e5" stroke-width="3.5"/><line x1="112" y1="68" x2="208" y2="68" stroke="#4f46e5" stroke-width="6" stroke-linecap="round"/><line x1="112" y1="94" x2="196" y2="94" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/><line x1="112" y1="118" x2="176" y2="118" stroke="#10b981" stroke-width="5" stroke-linecap="round"/></svg>`,
  memoryHookVi: 'Gắn từ vựng với tình huống công sở thực tế để nhớ sâu hơn.',
  visualCue: 'Tình huống công sở TOEIC',
  accentColor: '#4f46e5',
};

export function getVisualForWord(id: string): VocabVisual {
  const direct = VOCAB_VISUALS[id];
  if (direct) return direct;
  const item = VOCAB_BY_ID[id];
  if (item) return buildSemanticVocabVisual(item);
  return FALLBACK_VISUAL;
}

function speakWord(text: string, rate = 0.95, onStart?: () => void, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate;
    const enVoice = synth
      .getVoices()
      .find((v) => /zira|david|hazel|en-US|en-GB/i.test(`${v.name} ${v.lang}`));
    if (enVoice) utter.voice = enVoice;
    if (onStart) utter.onstart = onStart;
    if (onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    synth.speak(utter);
    if (synth.paused) synth.resume();
  } catch {
    onEnd?.();
  }
}

function playGameFx(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  kind: 'correct' | 'combo' | 'wrong' | 'match' | 'win',
  step = 0
) {
  if (typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') void ctx.resume();
    const now = ctx.currentTime;

    const note = (
      freq: number,
      offset: number,
      dur: number,
      vol = 0.08,
      type: OscillatorType = 'sine'
    ) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(vol, now + offset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    };

    if (kind === 'correct') {
      note(587.33, 0, 0.12, 0.08);
      note(880, 0.08, 0.2, 0.09);
    } else if (kind === 'combo') {
      note(523.25, 0, 0.1, 0.08, 'triangle');
      note(659.25, 0.07, 0.1, 0.08, 'triangle');
      note(783.99, 0.14, 0.12, 0.09, 'triangle');
      note(1046.5, 0.21, 0.22, 0.1, 'sine');
    } else if (kind === 'match') {
      const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
      const base = scale[Math.min(scale.length - 1, step)];
      note(base, 0, 0.11, 0.08, 'triangle');
      note(base * 1.25, 0.07, 0.18, 0.09, 'sine');
    } else if (kind === 'win') {
      note(523.25, 0, 0.12, 0.09, 'triangle');
      note(659.25, 0.1, 0.12, 0.09, 'triangle');
      note(783.99, 0.2, 0.14, 0.1, 'triangle');
      note(1046.5, 0.3, 0.35, 0.11, 'sine');
    } else {
      note(196, 0, 0.16, 0.07, 'triangle');
      note(146.83, 0.08, 0.18, 0.06, 'sine');
    }
  } catch {
    // Ignore audio errors
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildFourChoices(target: VocabItem, pool: VocabItem[]): VocabItem[] {
  const others = shuffleArray(pool.filter((v) => v.id !== target.id)).slice(0, 3);
  return shuffleArray([target, ...others]);
}

const SHAKE_STYLE = `
@keyframes vocabShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-7px); }
  40% { transform: translateX(7px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
}
.vocab-shake {
  animation: vocabShake 0.38s ease-in-out;
}
`;

// ============================================================================
// GAME 1: 🖼️ NHÌN HÌNH BẮT CHỮ (PICTURE CATCH BLITZ)
// ============================================================================
const CATCH_TIME_LIMIT = 12;

export const PictureCatchGame: React.FC<VocabGameProps> = ({
  vocabPool,
  allVocab,
  onReviewVocab,
}) => {
  const sourcePool = vocabPool.length >= 4 ? vocabPool : allVocab;
  const [roundNonce, setRoundNonce] = useState(0);
  const [roundItems, setRoundItems] = useState<VocabItem[]>(() =>
    shuffleArray(sourcePool).slice(0, Math.min(10, sourcePool.length))
  );
  const [idx, setIdx] = useState(0);
  const [choices, setChoices] = useState<VocabItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [timedOut, setTimedOut] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(CATCH_TIME_LIMIT);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [missedWords, setMissedWords] = useState<VocabItem[]>([]);
  const [shaking, setShaking] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [finished, setFinished] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);

  const startNewRound = useCallback(() => {
    const fresh = shuffleArray(sourcePool).slice(0, Math.min(10, sourcePool.length));
    setRoundItems(fresh);
    setIdx(0);
    setSelectedId(null);
    setTimedOut(false);
    setTimeLeft(CATCH_TIME_LIMIT);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setXpEarned(0);
    setMissedWords([]);
    setFinished(false);
    setRoundNonce((n) => n + 1);
  }, [sourcePool]);

  const currentItem = roundItems[idx];

  // Build 4 English choices whenever question changes
  useEffect(() => {
    if (!currentItem) return;
    setChoices(buildFourChoices(currentItem, allVocab));
    setSelectedId(null);
    setTimedOut(false);
    setTimeLeft(CATCH_TIME_LIMIT);
    setShaking(false);
  }, [currentItem, allVocab, roundNonce]);

  const isAnswered = selectedId !== null || timedOut;

  // 12s countdown timer
  useEffect(() => {
    if (finished || isAnswered || !currentItem) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Number((prev - 0.1).toFixed(1));
        if (next <= 0) {
          window.clearInterval(timer);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [finished, isAnswered, currentItem]);

  // Handle timeout
  useEffect(() => {
    if (timeLeft <= 0 && !isAnswered && currentItem && !finished) {
      setTimedOut(true);
      setCombo(0);
      setShaking(true);
      setMissedWords((prev) => [...prev, currentItem]);
      if (soundOn) playGameFx(audioCtxRef, 'wrong');
      onReviewVocab(currentItem.id, 1);
      speakWord(currentItem.word);
    }
  }, [timeLeft, isAnswered, currentItem, finished, soundOn, onReviewVocab]);

  const handleChoose = useCallback(
    (choice: VocabItem) => {
      if (!currentItem || isAnswered) return;
      setSelectedId(choice.id);
      const isRight = choice.id === currentItem.id;
      if (isRight) {
        const nextCombo = combo + 1;
        setCombo(nextCombo);
        setMaxCombo((m) => Math.max(m, nextCombo));
        setCorrectCount((c) => c + 1);
        setXpEarned((x) => x + 12 + Math.min(18, nextCombo * 2));
        if (soundOn) playGameFx(audioCtxRef, nextCombo >= 3 ? 'combo' : 'correct');
        onReviewVocab(currentItem.id, 3);
      } else {
        setCombo(0);
        setShaking(true);
        setMissedWords((prev) => [...prev, currentItem]);
        if (soundOn) playGameFx(audioCtxRef, 'wrong');
        onReviewVocab(currentItem.id, 1);
      }
      speakWord(currentItem.word);
    },
    [currentItem, isAnswered, combo, soundOn, onReviewVocab]
  );

  const handleNext = useCallback(() => {
    if (idx + 1 >= roundItems.length) {
      setFinished(true);
      if (soundOn) playGameFx(audioCtxRef, 'win');
    } else {
      setIdx((i) => i + 1);
    }
  }, [idx, roundItems.length, soundOn]);

  // Keyboard support (1-4 / A-D / Enter)
  useEffect(() => {
    if (finished || !currentItem) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (!isAnswered) {
        const map: Record<string, number> = { a: 0, '1': 0, b: 1, '2': 1, c: 2, '3': 2, d: 3, '4': 3 };
        if (k in map && choices[map[k]]) {
          e.preventDefault();
          handleChoose(choices[map[k]]);
        }
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [finished, currentItem, isAnswered, choices, handleChoose, handleNext]);

  if (finished) {
    const pct = roundItems.length > 0 ? Math.round((correctCount / roundItems.length) * 100) : 0;
    return (
      <section className="max-w-2xl mx-auto space-y-4 animate-fade-in">
        <div className="rounded-3xl border border-indigo-500/30 bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 text-white p-6 text-center space-y-4 shadow-xl">
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur mx-auto flex items-center justify-center">
            <Trophy className="w-8 h-8 text-amber-300" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-100">
              Hoàn thành • Nhìn Hình Bắt Chữ
            </div>
            <div className="text-4xl font-black mt-1">{pct}%</div>
            <p className="text-sm text-indigo-100 mt-1">
              Đúng <strong>{correctCount}/{roundItems.length}</strong> hình • Đã tự đồng bộ lịch FSRS!
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-lg font-black text-amber-300">+{xpEarned} XP</div>
              <div className="text-xs text-indigo-100">Điểm thưởng</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-lg font-black text-emerald-300">{maxCombo}x</div>
              <div className="text-xs text-indigo-100">Combo tối đa</div>
            </div>
            <div className="rounded-2xl bg-white/15 p-3">
              <div className="text-lg font-black text-rose-200">{missedWords.length}</div>
              <div className="text-xs text-indigo-100">Cần ôn lại</div>
            </div>
          </div>
          <button
            type="button"
            onClick={startNewRound}
            className="min-h-[50px] px-6 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 text-sm font-black shadow-lg inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Chơi ván mới (10 hình)</span>
          </button>
        </div>

        {missedWords.length > 0 && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>Ôn nhanh {missedWords.length} hình vừa nhầm (đã xếp FSRS Again)</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {missedWords.map((w) => {
                const vis = getVisualForWord(w.id);
                return (
                  <div
                    key={w.id}
                    className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-3 flex items-start gap-3"
                  >
                    <div
                      className="w-20 h-14 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-white shrink-0 [&_svg]:w-full [&_svg]:h-full"
                      dangerouslySetInnerHTML={{ __html: vis.svg }}
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-black text-slate-900 dark:text-white">
                        {w.word}
                      </div>
                      <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                        {w.meaningVi}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        {vis.memoryHookVi}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
    );
  }

  if (!currentItem) return null;
  const visual = getVisualForWord(currentItem.id);
  const timePct = Math.max(0, Math.min(100, (timeLeft / CATCH_TIME_LIMIT) * 100));
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <section className="max-w-2xl mx-auto space-y-4">
      <style>{SHAKE_STYLE}</style>

      {/* HUD Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 space-y-2.5 shadow-sm">
        <div className="flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-slate-800 dark:text-slate-200">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
              Hình {idx + 1}/{roundItems.length}
            </span>
            {combo >= 2 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-black animate-pulse">
                <Flame className="w-3.5 h-3.5" />
                {combo}x Combo
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 font-bold text-indigo-600 dark:text-indigo-400">
              <Zap className="w-3.5 h-3.5" />+{xpEarned} XP
            </span>
            <span
              className={`inline-flex items-center gap-1 font-mono font-bold px-2 py-0.5 rounded-lg ${
                timeLeft <= 3.5
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {timeLeft.toFixed(1)}s
            </span>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label="Bật tắt âm thanh"
              className="min-w-[36px] min-h-[36px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
            </button>
          </div>
        </div>

        {/* 12s Speed Bar */}
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-100 ${
              timePct > 50 ? 'bg-emerald-500' : timePct > 25 ? 'bg-amber-500' : 'bg-rose-500'
            }`}
            style={{ width: `${timePct}%` }}
          />
        </div>
      </div>

      {/* Picture Stage (NO English text shown!) */}
      <div
        className={`rounded-3xl border-2 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-md space-y-3 ${
          shaking ? 'vocab-shake border-rose-500/60' : 'border-slate-200 dark:border-slate-800'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full border"
            style={{
              backgroundColor: `${visual.accentColor}18`,
              borderColor: `${visual.accentColor}45`,
              color: visual.accentColor,
            }}
          >
            💡 Gợi ý hình: {visual.visualCue}
          </span>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {currentItem.topicPart}
          </span>
        </div>

        <div className="w-full max-w-md mx-auto aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 shadow-inner [&_svg]:w-full [&_svg]:h-full [&_svg]:block">
          <div
            className="w-full h-full"
            dangerouslySetInnerHTML={{ __html: visual.svg }}
          />
        </div>

        <p className="text-center text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
          Hình ảnh này minh họa cho từ TOEIC nào?
        </p>

        {/* 4 English Choices */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
          {choices.map((opt, i) => {
            const isCorrectOpt = opt.id === currentItem.id;
            const isPicked = selectedId === opt.id;

            let cls =
              'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 hover:border-indigo-500 hover:bg-indigo-500/5 text-slate-900 dark:text-white';
            if (isAnswered) {
              if (isCorrectOpt) {
                cls =
                  'border-emerald-500 bg-emerald-500/15 text-emerald-950 dark:text-emerald-100';
              } else if (isPicked) {
                cls = 'border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100';
              } else {
                cls =
                  'border-slate-200 dark:border-slate-800 opacity-55 text-slate-500 dark:text-slate-400';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleChoose(opt)}
                className={`min-h-[56px] rounded-2xl border-2 px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-all active:scale-[0.98] ${cls}`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-slate-200/90 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-black flex items-center justify-center shrink-0">
                    {letters[i]}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm sm:text-base font-extrabold truncate">
                      {opt.word}
                    </span>
                    <span className="block text-xs text-slate-500 dark:text-slate-400 font-mono">
                      ({opt.pos})
                    </span>
                  </span>
                </span>
                {isAnswered && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                )}
                {isAnswered && isPicked && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Instant Visual Memory Hook Reveal */}
      {isAnswered && (
        <div className="rounded-3xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3 shadow-md animate-slide-up">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className={`text-sm font-black ${
                  selectedId === currentItem.id
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {selectedId === currentItem.id
                  ? '✓ Quá nhạy! Đã ghi nhớ qua hình ảnh (+FSRS Good)'
                  : timedOut
                    ? '⏰ Hết 12 giây! Đã đưa vào FSRS ôn lại'
                    : '✕ Chưa chuẩn! Xem mẹo hình ảnh để khóa chặt từ này'}
              </div>
              <div className="text-base font-black text-slate-900 dark:text-white mt-1">
                {currentItem.word}{' '}
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {currentItem.ipa}
                </span>{' '}
                — <span className="text-emerald-600 dark:text-emerald-400">{currentItem.meaningVi}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakWord(currentItem.word)}
              aria-label="Nghe lại từ"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0"
            >
              <Volume2 className="w-5 h-5" />
            </button>
          </div>

          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              <strong>Mẹo nhớ hình ảnh:</strong> {visual.memoryHookVi}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[50px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black flex items-center justify-center gap-2 shadow-md"
          >
            <span>{idx + 1 >= roundItems.length ? 'Xem tổng kết' : 'Hình tiếp theo'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};

// ============================================================================
// GAME 2: ⚡ GHÉP CẶP THẦN TỐC (MATCH DASH)
// ============================================================================
const MATCH_BEST_KEY = 'toeic850_match_dash_best_v1';

interface MatchTile {
  uid: string;
  vocabId: string;
  kind: 'word' | 'meaning';
  item: VocabItem;
}

export const MatchDashGame: React.FC<VocabGameProps> = ({
  vocabPool,
  allVocab,
  onReviewVocab,
}) => {
  const sourcePool = vocabPool.length >= 6 ? vocabPool : allVocab;

  const createDeck = useCallback(() => {
    const picked = shuffleArray(sourcePool).slice(0, Math.min(6, sourcePool.length));
    const tiles: MatchTile[] = [];
    for (const item of picked) {
      tiles.push({ uid: `w-${item.id}`, vocabId: item.id, kind: 'word', item });
      tiles.push({ uid: `m-${item.id}`, vocabId: item.id, kind: 'meaning', item });
    }
    return { picked, tiles: shuffleArray(tiles) };
  }, [sourcePool]);

  const initialDeck = useMemo(() => createDeck(), [createDeck]);
  const [dashNonce, setDashNonce] = useState(0);
  const [roundPairs, setRoundPairs] = useState<VocabItem[]>(initialDeck.picked);
  const [tiles, setTiles] = useState<MatchTile[]>(initialDeck.tiles);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchUids, setMismatchUids] = useState<string[]>([]);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [penaltySec, setPenaltySec] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [showPenaltyBadge, setShowPenaltyBadge] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [bestSec, setBestSec] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(MATCH_BEST_KEY);
    const num = raw ? Number(raw) : NaN;
    return Number.isFinite(num) && num > 0 ? num : null;
  });

  const audioCtxRef = useRef<AudioContext | null>(null);
  const isFinished = roundPairs.length > 0 && matchedIds.length >= roundPairs.length;

  // Live 0.1s stopwatch
  useEffect(() => {
    if (isFinished) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - started);
    }, 100);
    return () => window.clearInterval(id);
  }, [isFinished, dashNonce]);

  const totalSec = Number((elapsedMs / 1000 + penaltySec).toFixed(1));

  // Save personal best on finish
  useEffect(() => {
    if (!isFinished) return;
    if (soundOn) playGameFx(audioCtxRef, 'win');
    if (bestSec === null || totalSec < bestSec) {
      setBestSec(totalSec);
      setIsNewRecord(true);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(MATCH_BEST_KEY, String(totalSec));
        } catch {
          // Ignore storage error
        }
      }
    }
  }, [isFinished]);

  const restartDash = () => {
    const fresh = createDeck();
    setRoundPairs(fresh.picked);
    setTiles(fresh.tiles);
    setSelectedUid(null);
    setMatchedIds([]);
    setMismatchUids([]);
    setElapsedMs(0);
    setPenaltySec(0);
    setMistakes(0);
    setIsNewRecord(false);
    setDashNonce((n) => n + 1);
  };

  const handleTileClick = (tile: MatchTile) => {
    if (isFinished || matchedIds.includes(tile.vocabId) || mismatchUids.length > 0) return;

    if (tile.kind === 'word') {
      speakWord(tile.item.word);
    }

    if (!selectedUid) {
      setSelectedUid(tile.uid);
      return;
    }

    if (selectedUid === tile.uid) {
      setSelectedUid(null);
      return;
    }

    const first = tiles.find((t) => t.uid === selectedUid);
    if (!first) {
      setSelectedUid(tile.uid);
      return;
    }

    // If tapping same category (word+word or meaning+meaning), smoothly switch selection
    if (first.kind === tile.kind) {
      setSelectedUid(tile.uid);
      return;
    }

    if (first.vocabId === tile.vocabId) {
      // Match!
      const nextStep = matchedIds.length;
      setMatchedIds((prev) => [...prev, tile.vocabId]);
      setSelectedUid(null);
      if (soundOn) playGameFx(audioCtxRef, 'match', nextStep);
      onReviewVocab(tile.vocabId, 3);
    } else {
      // Mismatch (+1.5s penalty)
      setMismatchUids([first.uid, tile.uid]);
      setSelectedUid(null);
      setMistakes((m) => m + 1);
      setPenaltySec((p) => Number((p + 1.5).toFixed(1)));
      setShowPenaltyBadge(true);
      if (soundOn) playGameFx(audioCtxRef, 'wrong');
      window.setTimeout(() => {
        setMismatchUids([]);
      }, 450);
      window.setTimeout(() => {
        setShowPenaltyBadge(false);
      }, 900);
    }
  };

  return (
    <section className="max-w-4xl mx-auto space-y-4">
      <style>{SHAKE_STYLE}</style>

      {/* Top Dash Stopwatch HUD */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-mono text-sm font-black">
            <Timer className="w-4 h-4" />
            <span>{totalSec.toFixed(1)}s</span>
          </div>
          {showPenaltyBadge && (
            <span className="text-xs font-black px-2 py-1 rounded-lg bg-rose-500/15 text-rose-600 dark:text-rose-400 animate-bounce">
              +1.5s phạt!
            </span>
          )}
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
            Đã ghép: <strong className="text-emerald-600 dark:text-emerald-400">{matchedIds.length}/{roundPairs.length}</strong> cặp
          </span>
        </div>

        <div className="flex items-center gap-2">
          {bestSec !== null && (
            <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-xl bg-amber-500/15 text-amber-700 dark:text-amber-300">
              <Trophy className="w-3.5 h-3.5" />
              Kỷ lục: {bestSec.toFixed(1)}s
            </span>
          )}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            aria-label="Bật tắt âm thanh"
            className="min-w-[38px] min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
          </button>
          <button
            type="button"
            onClick={restartDash}
            className="min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Đổi bộ mới</span>
          </button>
        </div>
      </div>

      {/* Completion Trophy */}
      {isFinished ? (
        <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 text-white p-6 text-center space-y-4 shadow-xl animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>{isNewRecord ? '🎉 PHÁ KỶ LỤC CÁ NHÂN!' : 'Hoàn thành Ghép Cặp Thần Tốc!'}</span>
          </div>
          <div className="text-4xl sm:text-5xl font-black font-mono">{totalSec.toFixed(1)}s</div>
          <p className="text-sm text-emerald-100">
            6/6 cặp đã lưu FSRS Good • Sai {mistakes} lần (+{penaltySec.toFixed(1)}s) • +{roundPairs.length * 10} XP!
          </p>
          <button
            type="button"
            onClick={restartDash}
            className="min-h-[50px] px-6 rounded-2xl bg-white text-emerald-700 hover:bg-emerald-50 text-sm font-black shadow-lg inline-flex items-center gap-2"
          >
            <Zap className="w-4 h-4" />
            <span>Chiến ván mới (6 cặp khác)</span>
          </button>

          {/* Mini review strip of the 6 pairs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-left pt-2">
            {roundPairs.map((item) => {
              const vis = getVisualForWord(item.id);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white/15 backdrop-blur border border-white/20 p-2.5 flex items-center gap-2.5"
                >
                  <div
                    className="w-14 h-10 rounded-lg overflow-hidden bg-white shrink-0 [&_svg]:w-full [&_svg]:h-full"
                    dangerouslySetInnerHTML={{ __html: vis.svg }}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-black truncate">{item.word}</div>
                    <div className="text-xs text-emerald-100 truncate">{item.meaningVi}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* 12-Tile Interactive Board */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5 sm:gap-3">
          {tiles.map((tile) => {
            const isMatched = matchedIds.includes(tile.vocabId);
            const isSelected = selectedUid === tile.uid;
            const isWrong = mismatchUids.includes(tile.uid);
            const vis = getVisualForWord(tile.vocabId);

            if (isMatched) {
              return (
                <div
                  key={tile.uid}
                  className="min-h-[118px] sm:min-h-[128px] rounded-2xl border-2 border-dashed border-emerald-500/30 bg-emerald-500/5 flex flex-col items-center justify-center gap-1 opacity-45 scale-95 transition-all duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    Đã ghép!
                  </span>
                </div>
              );
            }

            return (
              <button
                key={tile.uid}
                type="button"
                onClick={() => handleTileClick(tile)}
                className={`min-h-[118px] sm:min-h-[128px] rounded-2xl border-2 p-2.5 sm:p-3 text-left flex flex-col justify-between transition-all active:scale-[0.97] shadow-sm ${
                  isWrong
                    ? 'vocab-shake border-rose-500 bg-rose-500/15 text-rose-950 dark:text-rose-100'
                    : isSelected
                      ? 'border-indigo-600 bg-indigo-500/10 ring-2 ring-indigo-500/35 text-slate-900 dark:text-white'
                      : tile.kind === 'word'
                        ? 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 text-slate-900 dark:text-white'
                        : 'border-amber-200 dark:border-slate-700 bg-amber-50/70 dark:bg-slate-900/90 hover:border-amber-500 text-slate-900 dark:text-white'
                }`}
              >
                {tile.kind === 'word' ? (
                  <>
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                        Hình + Từ
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    </div>
                    <div className="w-full h-14 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 my-1.5 [&_svg]:w-full [&_svg]:h-full">
                      <div
                        className="w-full h-full"
                        dangerouslySetInnerHTML={{ __html: vis.svg }}
                      />
                    </div>
                    <div className="text-xs sm:text-sm font-black text-center leading-tight truncate">
                      {tile.item.word}
                    </div>
                  </>
                ) : (
                  <>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 self-start">
                      Nghĩa / Synonym
                    </span>
                    <div className="my-auto py-1 space-y-1">
                      <div className="text-xs sm:text-sm font-bold leading-snug text-slate-900 dark:text-white">
                        {tile.item.meaningVi}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1">
                        ≈ {tile.item.synonyms.split(',')[0]}
                      </div>
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

// ============================================================================
// GAME 3: 🎧 NGHE & SĂN HÌNH (AUDIO PICTURE SNIPER)
// ============================================================================
export const AudioPictureSniperGame: React.FC<VocabGameProps> = ({
  vocabPool,
  allVocab,
  onReviewVocab,
}) => {
  const sourcePool = vocabPool.length >= 4 ? vocabPool : allVocab;
  const [roundNonce, setRoundNonce] = useState(0);
  const [roundItems, setRoundItems] = useState<VocabItem[]>(() =>
    shuffleArray(sourcePool).slice(0, Math.min(10, sourcePool.length))
  );
  const [idx, setIdx] = useState(0);
  const [choices, setChoices] = useState<VocabItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [soundOn, setSoundOn] = useState(true);
  const [finished, setFinished] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const currentItem = roundItems[idx];
  const isAnswered = selectedId !== null;

  const startNewRound = useCallback(() => {
    const fresh = shuffleArray(sourcePool).slice(0, Math.min(10, sourcePool.length));
    setRoundItems(fresh);
    setIdx(0);
    setSelectedId(null);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setXpEarned(0);
    setFinished(false);
    setRoundNonce((n) => n + 1);
  }, [sourcePool]);

  const triggerSpeak = useCallback((word: string, rate = 0.95) => {
    speakWord(
      word,
      rate,
      () => setSpeaking(true),
      () => setSpeaking(false)
    );
  }, []);

  // Build 4 picture options and auto-play English audio on new question
  useEffect(() => {
    if (!currentItem || finished) return;
    setChoices(buildFourChoices(currentItem, allVocab));
    setSelectedId(null);
    setShakingId(null);
    const t = window.setTimeout(() => {
      triggerSpeak(currentItem.word, 0.95);
    }, 180);
    return () => window.clearTimeout(t);
  }, [currentItem, allVocab, finished, roundNonce, triggerSpeak]);

  const handlePickPicture = (choice: VocabItem) => {
    if (!currentItem || isAnswered) return;
    setSelectedId(choice.id);
    const isRight = choice.id === currentItem.id;
    if (isRight) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setMaxCombo((m) => Math.max(m, nextCombo));
      setCorrectCount((c) => c + 1);
      setXpEarned((x) => x + 14 + Math.min(18, nextCombo * 2));
      if (soundOn) playGameFx(audioCtxRef, nextCombo >= 3 ? 'combo' : 'correct');
      onReviewVocab(currentItem.id, 3);
    } else {
      setCombo(0);
      setShakingId(choice.id);
      if (soundOn) playGameFx(audioCtxRef, 'wrong');
      onReviewVocab(currentItem.id, 1);
      window.setTimeout(() => triggerSpeak(currentItem.word, 0.85), 350);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= roundItems.length) {
      setFinished(true);
      if (soundOn) playGameFx(audioCtxRef, 'win');
    } else {
      setIdx((i) => i + 1);
    }
  };

  if (finished) {
    const pct = roundItems.length > 0 ? Math.round((correctCount / roundItems.length) * 100) : 0;
    return (
      <section className="max-w-2xl mx-auto rounded-3xl border border-sky-500/30 bg-gradient-to-br from-sky-600 via-indigo-600 to-violet-700 text-white p-6 text-center space-y-4 shadow-xl animate-fade-in">
        <div className="w-14 h-14 rounded-2xl bg-white/20 mx-auto flex items-center justify-center">
          <Headphones className="w-8 h-8 text-amber-300" />
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-sky-100">
            Hoàn thành • Nghe & Săn Hình (Tai → Ảnh)
          </div>
          <div className="text-4xl font-black mt-1">{pct}%</div>
          <p className="text-sm text-sky-100 mt-1">
            Bắn trúng <strong>{correctCount}/{roundItems.length}</strong> bức ảnh chỉ bằng âm thanh!
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 max-w-sm mx-auto">
          <div className="rounded-2xl bg-white/15 p-3">
            <div className="text-lg font-black text-amber-300">+{xpEarned} XP</div>
            <div className="text-xs text-sky-100">Thưởng XP</div>
          </div>
          <div className="rounded-2xl bg-white/15 p-3">
            <div className="text-lg font-black text-emerald-300">{maxCombo}x</div>
            <div className="text-xs text-sky-100">Chuỗi bắn trúng</div>
          </div>
        </div>
        <button
          type="button"
          onClick={startNewRound}
          className="min-h-[50px] px-6 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 text-sm font-black shadow-lg inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Săn ván mới (10 từ)</span>
        </button>
      </section>
    );
  }

  if (!currentItem) return null;
  const targetVisual = getVisualForWord(currentItem.id);
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <section className="max-w-3xl mx-auto space-y-4">
      <style>{SHAKE_STYLE}</style>

      {/* Audio Sniper Header */}
      <div className="rounded-3xl border border-sky-500/25 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-black px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300">
              🎧 Nghe & Săn Hình • {idx + 1}/{roundItems.length}
            </span>
            {combo >= 2 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 font-black">
                <Flame className="w-3.5 h-3.5" />
                {combo}x
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-indigo-600 dark:text-indigo-400">+{xpEarned} XP</span>
            <button
              type="button"
              onClick={() => setSoundOn((s) => !s)}
              aria-label="Bật tắt hiệu ứng âm thanh"
              className="min-w-[36px] min-h-[36px] rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 opacity-50" />}
            </button>
          </div>
        </div>

        {/* Pure Audio Radar Box (Zero text spoiler!) */}
        <div className="rounded-2xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-violet-500/10 border border-indigo-500/20 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-md shrink-0 ${
                speaking ? 'animate-pulse ring-4 ring-indigo-400/40' : ''
              }`}
            >
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-900 dark:text-white">
                {isAnswered
                  ? `${currentItem.word} ${currentItem.ipa}`
                  : 'Nghe âm thanh & chạm vào ĐÚNG 1 hình ảnh!'}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">
                {isAnswered
                  ? `${currentItem.meaningVi} • (${currentItem.pos})`
                  : 'Phản xạ trực tiếp Tai → Hình ảnh (không dịch trung gian)'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => triggerSpeak(currentItem.word, 0.95)}
              className="min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
            >
              <Volume2 className="w-4 h-4" />
              <span>Nghe lại</span>
            </button>
            <button
              type="button"
              onClick={() => triggerSpeak(currentItem.word, 0.75)}
              className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold"
            >
              🐢 0.75x
            </button>
          </div>
        </div>
      </div>

      {/* 2x2 Illustrated Picture Cards Grid */}
      <div className="grid grid-cols-2 gap-3">
        {choices.map((opt, i) => {
          const vis = getVisualForWord(opt.id);
          const isRightOpt = opt.id === currentItem.id;
          const isPicked = selectedId === opt.id;
          const isShaking = shakingId === opt.id;

          let frameCls =
            'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-500 hover:shadow-md';
          if (isAnswered) {
            if (isRightOpt) {
              frameCls =
                'border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500/30 shadow-md';
            } else if (isPicked) {
              frameCls = 'border-rose-500 bg-rose-500/10';
            } else {
              frameCls = 'border-slate-200 dark:border-slate-800 opacity-50';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isAnswered}
              onClick={() => handlePickPicture(opt)}
              className={`relative rounded-3xl border-2 p-2.5 sm:p-3 text-left transition-all active:scale-[0.98] flex flex-col gap-2 ${frameCls} ${
                isShaking ? 'vocab-shake' : ''
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="w-7 h-7 rounded-lg bg-slate-900/80 dark:bg-slate-800 text-white text-xs font-black flex items-center justify-center">
                  {letters[i]}
                </span>
                {isAnswered && isRightOpt && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                )}
                {isAnswered && isPicked && !isRightOpt && (
                  <XCircle className="w-5 h-5 text-rose-500" />
                )}
              </div>

              <div className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 [&_svg]:w-full [&_svg]:h-full [&_svg]:block">
                <div
                  className="w-full h-full"
                  dangerouslySetInnerHTML={{ __html: vis.svg }}
                />
              </div>

              {isAnswered && (
                <div className="px-1 text-center animate-fade-in">
                  <div className="text-xs sm:text-sm font-black text-slate-900 dark:text-white truncate">
                    {opt.word}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                    {opt.meaningVi}
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Post-answer Feedback Bar */}
      {isAnswered && (
        <div className="rounded-3xl border-2 border-indigo-500/30 bg-white dark:bg-slate-900 p-4 space-y-3 shadow-md animate-slide-up">
          <div className="rounded-2xl bg-amber-500/10 border border-amber-500/30 px-3.5 py-2.5 flex items-start gap-2.5">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
              <strong>Mẹo hình ảnh ({currentItem.word}):</strong> {targetVisual.memoryHookVi}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="w-full min-h-[50px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black flex items-center justify-center gap-2 shadow-md"
          >
            <span>{idx + 1 >= roundItems.length ? 'Xem kết quả săn hình' : 'Âm thanh tiếp theo'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
};
