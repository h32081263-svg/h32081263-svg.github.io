import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Brain,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Crosshair,
  Flame,
  Layers,
  MapPin,
  Monitor,
  Play,
  ShieldAlert,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { ALL_PARTS, DashboardViewProps, PartNumber } from '../types/toeic';
import { computeLivePartStats } from '../engine/interleave';
import { computePredictedScore } from '../engine/scoring';
import { getDueCounts, getTodayKey } from '../engine/storage';
import { CRASH_PLAN_24_DAYS } from '../data/studyPlan24Days';

const PART_SHORT_DESC: Record<PartNumber, string> = {
  1: 'Mô tả tranh • Blind Audio + SVG',
  2: 'Hỏi - Đáp 3 lựa chọn (A/B/C)',
  3: 'Hội thoại + Biểu đồ + Shadowing',
  4: 'Bài nói thông báo + Shadowing',
  5: 'Ngữ pháp & Từ loại • Neo câu',
  6: 'Điền đoạn văn & Chèn câu',
  7: 'Đọc hiểu Single / Double / Triple',
};

const CRITICAL_WEAK_PARTS = new Set<PartNumber>([1, 4, 5, 7]);

const BADGE_LABELS: Record<string, { label: string; tone: string }> = {
  'baseline-diagnostic': {
    label: 'Diagnostic 26/12',
    tone: 'bg-slate-500/20 text-slate-100 border-white/20',
  },
  'first-mission': {
    label: 'Khởi Động 4h',
    tone: 'bg-emerald-400/25 text-emerald-100 border-emerald-300/30',
  },
  'mission-5': {
    label: '5 Phiên Hoàn Tất',
    tone: 'bg-sky-400/25 text-sky-100 border-sky-300/30',
  },
  'mission-20': {
    label: 'Chiến Binh 20 Phiên',
    tone: 'bg-indigo-400/25 text-indigo-100 border-indigo-300/30',
  },
  'streak-3': {
    label: 'Streak 3 Ngày',
    tone: 'bg-amber-400/25 text-amber-100 border-amber-300/30',
  },
  'streak-7': {
    label: 'Streak 7 Ngày',
    tone: 'bg-orange-400/25 text-orange-100 border-orange-300/30',
  },
  'combo-10': {
    label: 'Combo 10x',
    tone: 'bg-violet-400/25 text-violet-100 border-violet-300/30',
  },
  'first-cbt': {
    label: 'Hoàn Thành CBT',
    tone: 'bg-teal-400/25 text-teal-100 border-teal-300/30',
  },
  'score-700': {
    label: 'Vượt Mốc 700+',
    tone: 'bg-amber-400/30 text-amber-100 border-amber-300/40',
  },
  'score-850': {
    label: 'Chạm Đích 850+',
    tone: 'bg-emerald-400/35 text-white border-emerald-300/50',
  },
};

function computeDaysLeft(examDateStr: string): number {
  const today = new Date();
  const todayMid = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const [y, m, d] = examDateStr.split('-').map(Number);
  const examMid = new Date(y, (m || 1) - 1, d || 1);
  const diff = Math.ceil((examMid.getTime() - todayMid.getTime()) / (24 * 60 * 60 * 1000));
  return Math.max(0, diff);
}

function formatDateVi(isoDate: string): string {
  const [y, m, d] = isoDate.split('-');
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
}

function formatDurationMin(seconds: number): string {
  const mins = Math.max(1, Math.round(seconds / 60));
  return `${mins} phút`;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  allQuestions,
  vocabBank,
  onStartSprint,
  onNavigate,
  onOpenScienceGuide,
  onToggleMission,
  onStartFullTest,
}) => {
  const [selectedCount, setSelectedCount] = useState<5 | 10 | 15>(10);
  const [instantFeedback, setInstantFeedback] = useState<boolean>(true);
  const [timedMode, setTimedMode] = useState<boolean>(true);

  const daysLeft = useMemo(
    () => computeDaysLeft(state.baseline.examDate),
    [state.baseline.examDate]
  );

  const livePartStats = useMemo(() => computeLivePartStats(state), [state]);

  const predicted = useMemo(() => computePredictedScore(state), [state]);

  const dueCounts = useMemo(
    () => getDueCounts(state, vocabBank.map((v) => v.id)),
    [state, vocabBank]
  );

  const questionCountByPart = useMemo(() => {
    const counts: Record<PartNumber, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0 };
    for (const q of allQuestions) {
      counts[q.part] = (counts[q.part] ?? 0) + 1;
    }
    return counts;
  }, [allQuestions]);

  // Active 24-day Crash Plan day & mission progress
  const activeDayNumber = Math.min(24, Math.max(1, state.activeCrashDay ?? 1));
  const activeDayPlan = useMemo(
    () => CRASH_PLAN_24_DAYS.find((d) => d.day === activeDayNumber) ?? CRASH_PLAN_24_DAYS[0],
    [activeDayNumber]
  );
  const completedMissionSet = useMemo(
    () => new Set(state.completedMissionIds ?? []),
    [state.completedMissionIds]
  );
  const todayMissionDoneCount = activeDayPlan.blocks.filter((b) =>
    completedMissionSet.has(b.id)
  ).length;
  const todayMissionDoneMinutes = activeDayPlan.blocks
    .filter((b) => completedMissionSet.has(b.id))
    .reduce((acc, b) => acc + b.minutes, 0);

  const todayKey = getTodayKey();
  const todayLoggedMinutes = Math.round(state.dailyMinutes[todayKey] ?? 0);
  const effectiveTodayMinutes = Math.max(todayLoggedMinutes, todayMissionDoneMinutes);
  const dailyGoalMinutes = 240;
  const dailyTargetPct = Math.min(100, Math.round((effectiveTodayMinutes / dailyGoalMinutes) * 100));

  const scoreGap = Math.max(0, state.baseline.targetScore - predicted.scaledTotal);
  const gaugePct = Math.min(100, Math.max(5, Math.round((predicted.scaledTotal / 990) * 100)));
  const gaugeCircumference = 2 * Math.PI * 46;
  const gaugeDashOffset = gaugeCircumference * (1 - gaugePct / 100);

  const baselinePct = Math.round(
    (state.baseline.totalCorrect / state.baseline.totalQuestions) * 100
  );
  const projectedPct = Math.round(
    (predicted.projectedCorrect / state.baseline.totalQuestions) * 100
  );
  const targetPct = Math.round(
    (state.baseline.targetCorrect / state.baseline.totalQuestions) * 100
  );
  const totalFsrsDue = dueCounts.dueQuestions + dueCounts.dueVocab;

  const recentAttempts = useMemo(
    () => [...(state.cbtAttempts ?? [])].reverse().slice(0, 5),
    [state.cbtAttempts]
  );

  const launchCbtTarget = (testId: string, mode: 'practice' | 'exam') => {
    if (onStartFullTest) {
      onStartFullTest(testId, mode);
    } else {
      onNavigate('cbt');
    }
  };

  return (
    <div className="space-y-5 sm:space-y-6 min-w-0">
      {/* HERO: ToeicExamStore Score Prediction Gauge (10-990) + Countdown + Badges */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-5 sm:p-6 shadow-xl shadow-indigo-950/20">
        <div
          className="pointer-events-none absolute -top-20 -right-16 w-64 h-64 rounded-full bg-white/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-12 w-56 h-56 rounded-full bg-violet-400/20 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left 8 cols: Countdown, Progress, Metrics & Badges */}
          <div className="lg:col-span-8 space-y-4 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex flex-wrap items-center gap-2 text-xs font-semibold bg-white/15 backdrop-blur px-3 py-1 rounded-full border border-white/20">
                  <Calendar className="w-3.5 h-3.5 text-amber-300" />
                  <span>Thi ngày {formatDateVi(state.baseline.examDate)}</span>
                  <span className="opacity-60">•</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-300" />
                    {state.baseline.examLocation}
                  </span>
                </div>

                <div className="flex items-baseline gap-3 flex-wrap pt-1">
                  <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                    Còn {daysLeft} ngày nước rút
                  </h2>
                  <span className="text-xs sm:text-sm font-semibold text-indigo-100 bg-white/10 px-2.5 py-1 rounded-lg">
                    Mục tiêu {state.baseline.targetScore}+ ({state.baseline.targetCorrect}/200)
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenScienceGuide}
                className="min-h-[42px] px-3.5 py-2 rounded-2xl bg-white/15 hover:bg-white/25 active:scale-[0.98] border border-white/25 backdrop-blur text-xs font-bold text-white flex items-center justify-center gap-2 transition-all shrink-0"
              >
                <Brain className="w-4 h-4 text-amber-300" />
                <span>5 Phương pháp khoa học</span>
              </button>
            </div>

            {/* Score Trajectory + Daily 4h Target */}
            <div className="rounded-2xl bg-slate-950/25 border border-white/15 p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-emerald-300 shrink-0" />
                  <span className="font-semibold">
                    Baseline 26/12: <strong>{state.baseline.totalCorrect}/200</strong> (~{state.baseline.estimatedScore}đ)
                  </span>
                </div>
                <div className="font-bold text-amber-300">
                  Dự phóng: {predicted.projectedCorrect}/200 ({projectedPct}%) → Đích {state.baseline.targetCorrect}/200
                </div>
              </div>

              <div className="relative h-3 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-white/35 rounded-full transition-all duration-500"
                  style={{ width: `${baselinePct}%` }}
                />
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-400 to-amber-300 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, projectedPct)}%` }}
                />
                <div
                  className="absolute inset-y-0 w-1 bg-white shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                  style={{ left: `${targetPct}%` }}
                  title={`Mục tiêu 850+ (${state.baseline.targetCorrect}/200)`}
                />
              </div>

              {/* Daily 4h Goal Bar */}
              <div className="pt-1 border-t border-white/10 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-indigo-100">
                    <Clock className="w-3.5 h-3.5 text-emerald-300" />
                    <span>
                      Mục tiêu 4h hôm nay (Day {activeDayNumber}): <strong>{effectiveTodayMinutes}</strong> / {dailyGoalMinutes} phút ({dailyTargetPct}%)
                    </span>
                  </span>
                  <span className="text-amber-200 font-medium">{state.baseline.fastReaderNote}</span>
                </div>
                <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-300 to-emerald-400 transition-all duration-500"
                    style={{ width: `${dailyTargetPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 4 Gamification Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-400/25 flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-black leading-none">{state.xp}</div>
                  <div className="text-xs text-indigo-100/80 mt-0.5">Tổng XP</div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-400/25 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 text-amber-300" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-black leading-none">
                    {state.streakDays} ngày
                  </div>
                  <div className="text-xs text-indigo-100/80 mt-0.5">Chuỗi Streak</div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/25 flex items-center justify-center shrink-0">
                  <Trophy className="w-4 h-4 text-emerald-300" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-black leading-none">
                    {state.bestCombo}x
                  </div>
                  <div className="text-xs text-indigo-100/80 mt-0.5">Combo cao nhất</div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate(dueCounts.unresolvedErrors > 0 ? 'errors' : 'vocab')
                }
                className="rounded-2xl bg-white/15 hover:bg-white/25 border border-white/25 px-3.5 py-2.5 flex items-center gap-3 text-left transition-colors"
              >
                <div className="w-9 h-9 rounded-xl bg-rose-400/30 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-rose-200" />
                </div>
                <div>
                  <div className="text-base sm:text-lg font-black leading-none">
                    {totalFsrsDue} thẻ
                  </div>
                  <div className="text-xs text-indigo-100/90 mt-0.5">FSRS Đến hạn</div>
                </div>
              </button>
            </div>

            {/* Unlocked Badges Strip */}
            {(state.unlockedBadges?.length ?? 0) > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-indigo-100/80 inline-flex items-center gap-1 mr-1">
                  <Award className="w-3.5 h-3.5 text-amber-300" />
                  Huy hiệu:
                </span>
                {(state.unlockedBadges ?? []).map((badgeId) => {
                  const meta = BADGE_LABELS[badgeId] ?? {
                    label: badgeId,
                    tone: 'bg-white/15 text-white border-white/20',
                  };
                  return (
                    <span
                      key={badgeId}
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${meta.tone}`}
                    >
                      {meta.label}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 4 cols: TOEIC Score Prediction Gauge (10-990) */}
          <div className="lg:col-span-4 rounded-2xl bg-slate-950/30 border border-white/15 p-4 flex flex-col items-center justify-center text-center space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-200">
              Dự Báo Điểm TOEIC (10–990)
            </div>

            <div className="relative w-32 h-32 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 110 110">
                <circle
                  cx="55"
                  cy="55"
                  r="46"
                  fill="none"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="10"
                />
                <circle
                  cx="55"
                  cy="55"
                  r="46"
                  fill="none"
                  stroke="url(#toeicGaugeGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={gaugeCircumference}
                  strokeDashoffset={gaugeDashOffset}
                />
                <defs>
                  <linearGradient id="toeicGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-3xl font-black leading-none">{predicted.scaledTotal}</div>
                <div className="text-[11px] font-semibold text-indigo-200 mt-1">/ 990</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 w-full">
              <div className="rounded-xl bg-white/10 px-2.5 py-1.5">
                <div className="text-[10px] text-indigo-200">Listening</div>
                <div className="text-sm font-black text-sky-200">{predicted.scaledL}/495</div>
              </div>
              <div className="rounded-xl bg-white/10 px-2.5 py-1.5">
                <div className="text-[10px] text-indigo-200">Reading</div>
                <div className="text-sm font-black text-emerald-200">{predicted.scaledR}/495</div>
              </div>
            </div>

            <div className="text-xs font-semibold text-amber-200">
              {scoreGap === 0
                ? 'Đã đạt ngưỡng mục tiêu 850+!'
                : `Còn thiếu ${scoreGap} điểm để đạt ${state.baseline.targetScore}+`}
            </div>
          </div>
        </div>
      </section>

      {/* TODAY'S 4H CRASH MISSION SPLITTER + WEAKNESS SNIPER */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left 7 cols: Today's 4h Mission Splitter */}
        <section className="xl:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                  Day {activeDayPlan.day}/24 • {formatDateVi(activeDayPlan.dateIso)}
                </span>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  {todayMissionDoneCount}/{activeDayPlan.blocks.length} phiên xong ({todayMissionDoneMinutes}/{activeDayPlan.totalMinutes}p)
                </span>
              </div>
              <h3 className="text-base font-black text-slate-900 dark:text-white mt-1 flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className="truncate">{activeDayPlan.title}</span>
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('plan24')}
              className="min-h-[38px] px-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors shrink-0"
            >
              <span>Lộ trình 24 ngày</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
            {activeDayPlan.blocks.map((block) => {
              const isDone = completedMissionSet.has(block.id);
              const isCbt = block.focusPart === 'cbt';
              const isTrap = block.focusPart === 'traps';
              const isVocab = block.focusPart === 'vocab';

              return (
                <div
                  key={block.id}
                  className={`rounded-2xl border px-3.5 py-2.5 flex items-center justify-between gap-3 transition-colors ${
                    isDone
                      ? 'bg-emerald-500/5 border-emerald-500/30'
                      : 'bg-slate-50/80 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleMission?.(block.id)}
                      aria-label={`Hoàn thành ${block.title}`}
                      className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </button>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                          {block.minutes}p
                        </span>
                        <span
                          className={`text-xs font-bold truncate ${
                            isDone
                              ? 'line-through text-slate-500 dark:text-slate-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {block.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                        {block.descriptionVi}
                      </p>
                    </div>
                  </div>

                  {block.sprintConfig ? (
                    <button
                      type="button"
                      onClick={() => onStartSprint(block.sprintConfig!)}
                      className="min-h-[34px] px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Vào</span>
                    </button>
                  ) : isCbt ? (
                    <button
                      type="button"
                      onClick={() =>
                        launchCbtTarget(
                          block.title.toLowerCase().includes('ets')
                            ? 'ets-sample-60'
                            : 'full-test-1',
                          block.title.toUpperCase().includes('MOCK TEST')
                            ? 'exam'
                            : 'practice'
                        )
                      }
                      className="min-h-[34px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <Monitor className="w-3 h-3" />
                      <span>CBT</span>
                    </button>
                  ) : isTrap ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('plan24')}
                      className="min-h-[34px] px-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <ShieldAlert className="w-3 h-3" />
                      <span>Bẫy</span>
                    </button>
                  ) : isVocab ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('vocab')}
                      className="min-h-[34px] px-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold inline-flex items-center gap-1 shrink-0"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>Từ vựng</span>
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>

        {/* Right 5 cols: Parroto CBT Quick Launch + Trap Shortcut + Recent CBT History */}
        <div className="xl:col-span-5 space-y-4 min-w-0">
          {/* CBT Instant-Explain & Full 200Q Launcher */}
          <section className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-indigo-500/10 p-4 sm:p-5 space-y-3.5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-emerald-600/25">
                <Monitor className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  Phòng Thi CBT 200 Câu & Giải Thích Tức Thì
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                  Chuẩn giao diện máy tính IIG (45p Nghe + 75p Đọc) hoặc chọn chế độ Sửa bài từng câu ngay lập tức.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => launchCbtTarget('full-test-1', 'practice')}
                className="min-h-[42px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Test #1 (Sửa tức thì)</span>
              </button>
              <button
                type="button"
                onClick={() => launchCbtTarget('full-test-1', 'exam')}
                className="min-h-[42px] px-3 rounded-xl border border-emerald-600/40 bg-white dark:bg-slate-900 hover:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center justify-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                <span>Thi Thử 120p</span>
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1 border-t border-emerald-500/20">
              <button
                type="button"
                onClick={() => onNavigate('plan24')}
                className="text-xs font-bold text-amber-700 dark:text-amber-300 hover:underline inline-flex items-center gap-1"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Thực hành Đối chiếu bẫy (P1/P4/P5/P7)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cbt')}
                className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline inline-flex items-center gap-1"
              >
                <span>Thư viện đề</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>

          {/* Recent CBT Attempt History */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>Lịch sử Thi CBT Gần Đây</span>
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('cbt')}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Làm đề mới
              </button>
            </div>

            {recentAttempts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-4 text-center space-y-1">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Chưa có lượt nộp bài CBT nào
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Hoàn thành Full Test #1–#4 hoặc ETS Sample Test để lưu bảng điểm L/R tại đây.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {recentAttempts.map((att) => (
                  <div
                    key={att.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {att.testTitle}
                        </span>
                        <span
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                            att.mode === 'exam'
                              ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          }`}
                        >
                          {att.mode === 'exam' ? 'Exam' : 'Practice'}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        {formatDateVi(att.completedAt.slice(0, 10))} • {att.correctCount}/
                        {att.totalQuestions} câu • {formatDurationMin(att.durationSec)}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-black text-indigo-600 dark:text-indigo-400 leading-none">
                        {att.scaledTotal}
                      </div>
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                        L{att.scaledListening} • R{att.scaledReading}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>

      {/* QUICK LAUNCH: Smart Interleaved & Weakness Sniper (P1, P4, P5, P7) */}
      <section className="space-y-3">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Zap className="w-5 h-5 text-indigo-500" />
            <span>Học Nhanh Chống Chán & Bắn Tỉa Điểm Yếu</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Chạm 1 lần vào phiên ngắn 3–15 phút với phản hồi đúng/sai & giải thích ngay lập tức!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Card 1: Smart Interleaved */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  <Layers className="w-3.5 h-3.5" />
                  FSRS + Interleaving
                </span>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  ✓ 1 câu ra đáp án liền
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Smart Interleaved Sprint
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Tự động trộn câu đến hạn FSRS và xen kẽ đa Part (giữ nguyên nhóm Part 3/4/6/7) để giữ nhịp tỉnh táo.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: '3 phút', count: 5, sub: '5 câu nhanh' },
                { label: '7 phút', count: 10, sub: '10 câu chuẩn' },
                { label: '15 phút', count: 20, sub: '20 câu sâu' },
              ].map((opt) => (
                <button
                  key={opt.count}
                  type="button"
                  onClick={() =>
                    onStartSprint({
                      mode: 'smart-interleaved',
                      count: opt.count,
                      instantFeedback: true,
                      timed: true,
                    })
                  }
                  className="min-h-[60px] rounded-2xl border border-indigo-500/25 bg-indigo-500/5 hover:bg-indigo-600 hover:text-white dark:bg-indigo-500/10 dark:hover:bg-indigo-600 text-slate-900 dark:text-white p-2.5 flex flex-col items-center justify-center transition-all group active:scale-[0.98]"
                >
                  <span className="text-sm font-black leading-tight">{opt.label}</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-indigo-100 mt-0.5">
                    {opt.sub}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Card 2: Weakness Sniper */}
          <div className="rounded-3xl border border-rose-500/25 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                  <Crosshair className="w-3.5 h-3.5" />
                  Đánh thẳng P1 • P4 • P5 • P7
                </span>
                <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  ROI cao nhất
                </span>
              </div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Bắn Tỉa Điểm Yếu (Weakness Sniper)
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Tập trung vào các vùng mất điểm nặng: <strong className="text-slate-900 dark:text-slate-200">Part 1 (33%)</strong>,{' '}
                <strong className="text-slate-900 dark:text-slate-200">Part 4 (57%)</strong>,{' '}
                <strong className="text-slate-900 dark:text-slate-200">Part 5 (53%)</strong> &{' '}
                <strong className="text-slate-900 dark:text-slate-200">Part 7 Triple (33%)</strong>.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[5, 10, 15].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() =>
                    onStartSprint({
                      mode: 'weakness-sniper',
                      count: cnt,
                      instantFeedback: true,
                      timed: true,
                    })
                  }
                  className="min-h-[60px] rounded-2xl border border-rose-500/25 bg-rose-500/5 hover:bg-rose-600 hover:text-white dark:bg-rose-500/10 dark:hover:bg-rose-600 text-slate-900 dark:text-white p-2.5 flex flex-col items-center justify-center transition-all group active:scale-[0.98]"
                >
                  <span className="text-sm font-black leading-tight">{cnt} câu</span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 group-hover:text-rose-100 mt-0.5">
                    Bắn tỉa ngay
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fast Shortcuts Row: Error Graveyard + Vocab FSRS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() =>
              dueCounts.unresolvedErrors > 0 || dueCounts.dueQuestions > 0
                ? onStartSprint({
                    mode: 'error-graveyard',
                    count: 10,
                    instantFeedback: true,
                    timed: false,
                  })
                : onNavigate('errors')
            }
            className="min-h-[64px] rounded-2xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/15 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  Cày Sạch Lỗi Đến Hạn ({dueCounts.unresolvedErrors} lỗi mở)
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                  FSRS Kho Lỗi Sai • Gồm 8 lỗi nền S2 ngày 26/12
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('vocab')}
            className="min-h-[64px] rounded-2xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                  Từ vựng FSRS ({dueCounts.dueVocab}/{vocabBank.length} đến hạn)
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                  Flashcard + Cloze + Audio Match + Confusable Traps
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
          </button>
        </div>
      </section>

      {/* PART-BY-PART DRILL: Luyện Riêng Từng Part (Part 1 - Part 7) */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Luyện Riêng Từng Part (Part 1 – Part 7)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Chọn số câu rồi chạm 1 chạm vào bất kỳ Part nào để luyện ngay
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
              {([5, 10, 15] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setSelectedCount(cnt)}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-bold transition-colors ${
                    selectedCount === cnt
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {cnt} câu
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setInstantFeedback((v) => !v)}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                instantFeedback
                  ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Đáp án liền: {instantFeedback ? 'BẬT' : 'TẮT'}</span>
            </button>

            <button
              type="button"
              onClick={() => setTimedMode((v) => !v)}
              className={`min-h-[42px] px-3 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                timedMode
                  ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              <Clock className="w-4 h-4 shrink-0" />
              <span>Bấm giờ: {timedMode ? 'BẬT' : 'TẮT'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {ALL_PARTS.map((part) => {
            const base = state.baseline.parts[part];
            const basePct = Math.round((base.correct / base.total) * 100);
            const bankCount = questionCountByPart[part] ?? 0;
            const isCritical = CRITICAL_WEAK_PARTS.has(part) || basePct < 55;
            const isListening = part <= 4;

            return (
              <button
                key={part}
                type="button"
                onClick={() =>
                  onStartSprint({
                    mode: 'part-drill',
                    part,
                    count: selectedCount,
                    instantFeedback,
                    timed: timedMode,
                  })
                }
                className={`group rounded-2xl border hover:border-indigo-500/50 p-3.5 text-left transition-all flex flex-col justify-between gap-2.5 active:scale-[0.98] ${
                  isCritical
                    ? 'border-rose-500/30 bg-rose-500/5 dark:bg-rose-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                          isListening
                            ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                            : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                        }`}
                      >
                        {isListening ? 'Nghe' : 'Đọc'}
                      </span>
                      {isCritical && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-600 dark:text-rose-400">
                          Điểm yếu
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-1.5">
                      {base.label}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                      {PART_SHORT_DESC[part]}
                    </div>
                  </div>

                  <div className="w-9 h-9 rounded-xl bg-indigo-600/10 group-hover:bg-indigo-600 text-indigo-600 dark:text-indigo-400 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-200/80 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">
                    Kho: <strong className="text-slate-900 dark:text-slate-200">{bankCount} câu</strong>
                  </span>
                  <span
                    className={`font-bold ${
                      isCritical
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    Nền {basePct}% → {Math.round((base.targetCorrect / base.total) * 100)}%
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* VISUAL ACCURACY BARS: Baseline 26/12 vs Live App vs 850+ Target */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-indigo-500" />
              <span>Bản đồ Độ chính xác 7 Part (Baseline vs Live vs Target)</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Làm nổi bật các Part cần kéo điểm gấp: Part 1, Part 4, Part 5, Part 7
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-sm bg-slate-400 dark:bg-slate-600 inline-block" />
              Baseline 26/12
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />
              Live trong App
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
              <span className="w-1 h-3.5 bg-emerald-500 inline-block rounded-full" />
              Đích 850+
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
          {ALL_PARTS.map((part) => {
            const base = state.baseline.parts[part];
            const live = livePartStats[part];
            const basePct = Math.round((base.correct / base.total) * 100);
            const targetPartPct = Math.round((base.targetCorrect / base.total) * 100);
            const livePct = live.accuracyPct;
            const isWeakHighlight = CRITICAL_WEAK_PARTS.has(part);

            return (
              <div
                key={part}
                className={`rounded-2xl border p-3.5 space-y-2 ${
                  isWeakHighlight
                    ? 'border-rose-500/30 bg-rose-500/5 dark:bg-rose-500/10'
                    : 'border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {base.label}
                    </span>
                    {isWeakHighlight && (
                      <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300">
                        Trọng tâm
                      </span>
                    )}
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Nền: {base.correct}/{base.total} ({basePct}%)
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs">
                    {livePct !== null ? (
                      <span
                        className={`font-bold px-2 py-0.5 rounded-full ${
                          livePct >= targetPartPct
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : livePct >= basePct
                              ? 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                              : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        App: {live.correct}/{live.answered} ({livePct}%)
                      </span>
                    ) : (
                      <span className="text-slate-500 dark:text-slate-400 italic">
                        Chưa luyện
                      </span>
                    )}
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      Đích: {targetPartPct}%
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="relative h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-slate-400 dark:bg-slate-600 transition-all duration-500"
                      style={{ width: `${basePct}%` }}
                    />
                    <div
                      className="absolute inset-y-0 w-0.5 bg-emerald-500"
                      style={{ left: `${targetPartPct}%` }}
                    />
                  </div>

                  {livePct !== null && (
                    <div className="relative h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          livePct >= targetPartPct
                            ? 'bg-emerald-500'
                            : livePct >= basePct
                              ? 'bg-indigo-500'
                              : 'bg-rose-500'
                        }`}
                        style={{ width: `${livePct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 w-0.5 bg-emerald-500"
                        style={{ left: `${targetPartPct}%` }}
                      />
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {base.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
