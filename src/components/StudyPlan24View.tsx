import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Crosshair,
  Flame,
  Monitor,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  CRASH_PLAN_24_DAYS,
  TRAP_COMPARISON_DRILLS,
  TrapComparisonDrillItem,
} from '../data/studyPlan24Days';
import { PartNumber, StudyPlan24ViewProps } from '../types/toeic';

const PHASES: {
  name: string;
  range: string;
  days: number[];
  color: string;
}[] = [
  {
    name: 'Phase 1: Vá Lỗ Hổng',
    range: 'Day 1–6 (29/12–03/01)',
    days: [1, 2, 3, 4, 5, 6],
    color: 'rose',
  },
  {
    name: 'Phase 2: Bứt Phá P3-P4-P7',
    range: 'Day 7–13 (04/01–10/01)',
    days: [7, 8, 9, 10, 11, 12, 13],
    color: 'amber',
  },
  {
    name: 'Phase 3: Tăng Tốc 850+',
    range: 'Day 14–20 (11/01–17/01)',
    days: [14, 15, 16, 17, 18, 19, 20],
    color: 'indigo',
  },
  {
    name: 'Phase 4: Chốt Phong Độ',
    range: 'Day 21–24 (18/01–21/01)',
    days: [21, 22, 23, 24],
    color: 'emerald',
  },
];

function formatShortDate(iso: string): string {
  const [, m, d] = iso.split('-');
  return m && d ? `${d}/${m}` : iso;
}

function resolveCbtTargetFromBlock(title: string, day: number): {
  testId: string;
  mode: 'practice' | 'exam';
} {
  const lower = title.toLowerCase();
  if (lower.includes('ets')) {
    return { testId: 'ets-sample-60', mode: 'practice' };
  }
  if (lower.includes('mock #2') || lower.includes('test #2')) {
    return { testId: 'full-test-2', mode: 'exam' };
  }
  if (lower.includes('mock #3') || lower.includes('test #3')) {
    return { testId: 'full-test-3', mode: 'exam' };
  }
  if (lower.includes('mock #4') || lower.includes('test #4')) {
    return { testId: 'full-test-4', mode: 'exam' };
  }
  if (lower.includes('mock #1') || lower.includes('test #1')) {
    return { testId: 'full-test-1', mode: 'exam' };
  }
  if (day >= 18) return { testId: 'full-test-4', mode: 'practice' };
  if (day >= 14) return { testId: 'full-test-3', mode: 'practice' };
  return { testId: 'full-test-1', mode: 'practice' };
}

export const StudyPlan24View: React.FC<StudyPlan24ViewProps> = ({
  state,
  onToggleMission,
  onSelectCrashDay,
  onStartSprint,
  onStartFullTest,
}) => {
  const activeDayNumber = Math.min(24, Math.max(1, state.activeCrashDay ?? 1));
  const completedSet = useMemo(
    () => new Set(state.completedMissionIds ?? []),
    [state.completedMissionIds]
  );

  const selectedDayPlan = useMemo(
    () => CRASH_PLAN_24_DAYS.find((d) => d.day === activeDayNumber) ?? CRASH_PLAN_24_DAYS[0],
    [activeDayNumber]
  );

  const overallStats = useMemo(() => {
    const totalBlocks = CRASH_PLAN_24_DAYS.reduce((acc, d) => acc + d.blocks.length, 0);
    const doneBlocks = CRASH_PLAN_24_DAYS.reduce(
      (acc, d) => acc + d.blocks.filter((b) => completedSet.has(b.id)).length,
      0
    );
    const doneDays = CRASH_PLAN_24_DAYS.filter((d) =>
      d.blocks.every((b) => completedSet.has(b.id))
    ).length;
    return {
      totalBlocks,
      doneBlocks,
      doneDays,
      pct: totalBlocks > 0 ? Math.round((doneBlocks / totalBlocks) * 100) : 0,
    };
  }, [completedSet]);

  // Interactive Trap Comparison ("Đối chiếu bẫy") Deck State
  const trapSectionRef = useRef<HTMLElement | null>(null);
  const [trapPartFilter, setTrapPartFilter] = useState<PartNumber | 'ALL'>('ALL');
  const [trapAnswers, setTrapAnswers] = useState<Record<string, number>>({});
  const [revealedTrapIds, setRevealedTrapIds] = useState<Record<string, boolean>>({});

  const filteredTraps = useMemo<TrapComparisonDrillItem[]>(() => {
    if (trapPartFilter === 'ALL') return TRAP_COMPARISON_DRILLS;
    return TRAP_COMPARISON_DRILLS.filter((t) => t.part === trapPartFilter);
  }, [trapPartFilter]);

  const trapScore = useMemo(() => {
    const answered = Object.keys(trapAnswers).length;
    const correct = TRAP_COMPARISON_DRILLS.filter(
      (d) => trapAnswers[d.id] === d.correctIndex
    ).length;
    return { answered, correct, total: TRAP_COMPARISON_DRILLS.length };
  }, [trapAnswers]);

  const dayDoneCount = selectedDayPlan.blocks.filter((b) => completedSet.has(b.id)).length;
  const dayDoneMinutes = selectedDayPlan.blocks
    .filter((b) => completedSet.has(b.id))
    .reduce((acc, b) => acc + b.minutes, 0);

  const handleChooseTrapOption = (drill: TrapComparisonDrillItem, idx: number) => {
    setTrapAnswers((prev) => ({ ...prev, [drill.id]: idx }));
    setRevealedTrapIds((prev) => ({ ...prev, [drill.id]: true }));
  };

  const scrollToTraps = () => {
    trapSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-5 min-w-0">
      {/* Header Banner */}
      <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 text-white p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/20">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>Lộ trình Cấp tốc 24 Ngày Chinh Phục 850+</span>
              <span className="opacity-60">•</span>
              <span>4 giờ/ngày (chia phiên ngắn 15–45p)</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              Bản Đồ Nước Rút 850+ & Đối Chiếu Bẫy
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100 max-w-2xl">
              Mỗi ngày 4 giờ được chia nhỏ thành các phiên tương tác chống chán: đánh thẳng điểm yếu{' '}
              <strong>Part 1 (33%) • Part 4 (57%) • Part 5 (53%) • Part 7 Triple (33%)</strong> và sửa lỗi đọc ẩu.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-center">
              <div className="text-lg font-black">{overallStats.doneBlocks}/{overallStats.totalBlocks}</div>
              <div className="text-[11px] text-indigo-100">Phiên xong</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-center">
              <div className="text-lg font-black">{overallStats.doneDays}/24</div>
              <div className="text-[11px] text-indigo-100">Ngày trọn</div>
            </div>
            <div className="rounded-2xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-center">
              <div className="text-lg font-black text-amber-300">{overallStats.pct}%</div>
              <div className="text-[11px] text-indigo-100">Tiến độ</div>
            </div>
          </div>
        </div>

        {/* 4 Phases Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 mt-4">
          {PHASES.map((ph) => {
            const isCurrent = ph.days.includes(activeDayNumber);
            const firstDay = ph.days[0];
            return (
              <button
                key={ph.name}
                type="button"
                onClick={() => onSelectCrashDay(firstDay)}
                className={`rounded-2xl p-3 text-left border transition-all ${
                  isCurrent
                    ? 'bg-white text-slate-900 border-white shadow-md'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                }`}
              >
                <div className="text-xs font-black truncate">{ph.name}</div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    isCurrent ? 'text-indigo-600 font-semibold' : 'text-indigo-100/80'
                  }`}
                >
                  {ph.range}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 24-Day Selector Grid + Active Day Detail Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: 24-Day Timeline Selector */}
        <section className="xl:col-span-5 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-500" />
              <span>Chọn Ngày Học (Day 1 – Day 24)</span>
            </h3>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Đang xem: Day {activeDayNumber}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-4 gap-2">
            {CRASH_PLAN_24_DAYS.map((dayPlan) => {
              const isSelected = dayPlan.day === activeDayNumber;
              const doneInDay = dayPlan.blocks.filter((b) => completedSet.has(b.id)).length;
              const isAllDone = doneInDay === dayPlan.blocks.length;
              const isMockDay = dayPlan.blocks.some((b) =>
                b.title.toUpperCase().includes('MOCK TEST')
              );

              return (
                <button
                  key={dayPlan.day}
                  type="button"
                  onClick={() => onSelectCrashDay(dayPlan.day)}
                  className={`rounded-2xl p-2.5 text-left border transition-all flex flex-col justify-between gap-1 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/25'
                      : isAllDone
                        ? 'bg-emerald-500/10 border-emerald-500/35 text-slate-900 dark:text-white hover:border-emerald-500'
                        : 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-black">D{dayPlan.day}</span>
                    {isAllDone ? (
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-emerald-500'}`}
                      />
                    ) : isMockDay ? (
                      <Award
                        className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-200' : 'text-amber-500'}`}
                      />
                    ) : null}
                  </div>
                  <div
                    className={`text-[10px] font-medium ${
                      isSelected ? 'text-indigo-100' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {formatShortDate(dayPlan.dateIso)}
                  </div>
                  <div
                    className={`text-[10px] font-bold ${
                      isSelected
                        ? 'text-white'
                        : doneInDay > 0
                          ? 'text-indigo-600 dark:text-indigo-400'
                          : 'text-slate-400'
                    }`}
                  >
                    {doneInDay}/{dayPlan.blocks.length}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Active Day 4h Mission Splitter */}
        <section className="xl:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4 min-w-0">
          <div className="space-y-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-black px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/25">
                  Day {selectedDayPlan.day} • {formatShortDate(selectedDayPlan.dateIso)}
                </span>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {selectedDayPlan.phase}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {dayDoneMinutes}/{selectedDayPlan.totalMinutes} phút ({dayDoneCount}/
                  {selectedDayPlan.blocks.length} phiên)
                </span>
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              {selectedDayPlan.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-start gap-2">
              <Target className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <span>{selectedDayPlan.targetGoalVi}</span>
            </p>
          </div>

          {/* Micro-Sessions List */}
          <div className="space-y-2.5">
            {selectedDayPlan.blocks.map((block, idx) => {
              const isDone = completedSet.has(block.id);
              const isCbt = block.focusPart === 'cbt';
              const isTrap = block.focusPart === 'traps';
              const isVocab = block.focusPart === 'vocab';

              return (
                <div
                  key={block.id}
                  className={`rounded-2xl border p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                    isDone
                      ? 'bg-emerald-500/5 border-emerald-500/30'
                      : 'bg-slate-50/70 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onToggleMission(block.id)}
                      aria-label={`Đánh dấu hoàn thành ${block.title}`}
                      className={`mt-0.5 w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500'
                      }`}
                    >
                      {isDone && <CheckCircle2 className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-black text-slate-500 dark:text-slate-400">
                          #{idx + 1}
                        </span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                          {block.minutes} phút
                        </span>
                        {typeof block.focusPart === 'number' && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300">
                            Part {block.focusPart}
                          </span>
                        )}
                        {isCbt && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                            CBT Mock
                          </span>
                        )}
                        {isTrap && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300">
                            Đối chiếu bẫy
                          </span>
                        )}
                        {isVocab && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-700 dark:text-violet-300">
                            Vocab SRS
                          </span>
                        )}
                      </div>

                      <div
                        className={`text-sm font-bold ${
                          isDone
                            ? 'line-through text-slate-500 dark:text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {block.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {block.descriptionVi}
                      </p>
                    </div>
                  </div>

                  {/* 1-Click Action Button */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    {block.sprintConfig ? (
                      <button
                        type="button"
                        onClick={() => onStartSprint(block.sprintConfig!)}
                        className="min-h-[40px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Luyện ngay</span>
                      </button>
                    ) : isCbt ? (
                      <button
                        type="button"
                        onClick={() => {
                          const target = resolveCbtTargetFromBlock(block.title, selectedDayPlan.day);
                          onStartFullTest(target.testId, target.mode);
                        }}
                        className="min-h-[40px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span>Mở Đề CBT</span>
                      </button>
                    ) : isTrap ? (
                      <button
                        type="button"
                        onClick={scrollToTraps}
                        className="min-h-[40px] px-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition-colors"
                      >
                        <Crosshair className="w-3.5 h-3.5" />
                        <span>Luyện Bẫy</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onStartSprint({
                            mode: 'smart-interleaved',
                            count: 5,
                            instantFeedback: true,
                            timed: false,
                          })
                        }
                        className="min-h-[40px] px-3.5 rounded-xl border border-violet-500/30 bg-violet-500/10 hover:bg-violet-600 hover:text-white text-violet-700 dark:text-violet-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Sprint nhanh</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* INTERACTIVE TRAP COMPARISON ("Đối chiếu bẫy") PRACTICE DECK */}
      <section
        ref={trapSectionRef}
        className="rounded-3xl border border-amber-500/30 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/25">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Rèn thói quen Đối Chiếu Bẫy (Khắc phục lỗi dư 9 phút đọc ẩu)</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white">
              Bộ Thẻ Thực Hành Đối Chiếu Bẫy 7 Part ({trapScore.correct}/{trapScore.total} đạt)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Thử chọn đáp án trên các tình huống bẫy kinh điển — hệ thống sẽ mở ngay so sánh giữa{' '}
              <strong>Đáp án bẫy</strong> vs <strong>Logic đúng</strong> & quy tắc kiểm tra 1 giây.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setTrapPartFilter('ALL')}
                className={`min-h-[34px] px-3 rounded-full text-xs font-bold border transition-colors ${
                  trapPartFilter === 'ALL'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent'
                    : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                Tất cả ({TRAP_COMPARISON_DRILLS.length})
              </button>
              {([1, 2, 4, 5, 6, 7] as PartNumber[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setTrapPartFilter(p)}
                  className={`min-h-[34px] px-3 rounded-full text-xs font-bold border transition-colors ${
                    trapPartFilter === p
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  Part {p}
                </button>
              ))}
            </div>

            {Object.keys(trapAnswers).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setTrapAnswers({});
                  setRevealedTrapIds({});
                }}
                className="min-h-[34px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Làm lại deck</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredTraps.map((drill) => {
            const chosen = trapAnswers[drill.id];
            const isRevealed = Boolean(revealedTrapIds[drill.id]);
            const isCorrect = chosen === drill.correctIndex;

            return (
              <div
                key={drill.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black px-2.5 py-0.5 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
                      {drill.trapComparison.trapType}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedTrapIds((prev) => ({ ...prev, [drill.id]: !prev[drill.id] }))
                      }
                      className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1"
                    >
                      <span>{isRevealed ? 'Ẩn đối chiếu' : 'Xem đối chiếu ngay'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <h4 className="text-sm font-black text-slate-900 dark:text-white">
                    {drill.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-white dark:bg-slate-900 rounded-xl p-3 border border-slate-200/80 dark:border-slate-800">
                    {drill.scenarioPrompt}
                  </p>

                  {/* Mini-Trap Options */}
                  <div className="space-y-1.5">
                    {drill.options.map((opt, oIdx) => {
                      const isSelected = chosen === oIdx;
                      const isTrueOpt = oIdx === drill.correctIndex;
                      let optClass =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-indigo-500';
                      if (isRevealed) {
                        if (isTrueOpt) {
                          optClass =
                            'bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold';
                        } else if (isSelected && !isTrueOpt) {
                          optClass =
                            'bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleChooseTrapOption(drill, oIdx)}
                          className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all flex items-center justify-between gap-2 ${optClass}`}
                        >
                          <span>
                            <strong className="mr-1.5">{['A', 'B', 'C'][oIdx]}.</strong>
                            {opt}
                          </span>
                          {isRevealed && isTrueOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          )}
                          {isRevealed && isSelected && !isTrueOpt && (
                            <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Trap Comparison Panel */}
                {isRevealed && (
                  <div className="rounded-xl border border-indigo-500/25 bg-white dark:bg-slate-900 p-3 space-y-2 animate-fade-in">
                    {chosen !== undefined && (
                      <div
                        className={`text-xs font-black flex items-center gap-1.5 ${
                          isCorrect
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : 'text-rose-600 dark:text-rose-400'
                        }`}
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>
                          {isCorrect
                            ? 'Chính xác! Bạn đã né thành công bẫy này.'
                            : 'Dính bẫy rồi! Hãy soi kỹ bảng đối chiếu bên dưới:'}
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-rose-500/10 border border-rose-500/20 p-2.5 space-y-1">
                        <div className="font-bold text-rose-700 dark:text-rose-300">
                          ✗ Bẫy thường mắc
                        </div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {drill.temptingOption}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {drill.trapComparison.trapChoiceSummary}
                        </p>
                      </div>

                      <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-2.5 space-y-1">
                        <div className="font-bold text-emerald-700 dark:text-emerald-300">
                          ✓ Logic đúng
                        </div>
                        <div className="font-semibold text-slate-900 dark:text-slate-100">
                          {drill.correctOption}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                          {drill.trapComparison.correctLogicSummary}
                        </p>
                      </div>
                    </div>

                    <div className="rounded-lg bg-amber-500/10 border border-amber-500/25 px-2.5 py-2 text-xs text-amber-800 dark:text-amber-200 flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>
                        <strong>Quy tắc phòng thi:</strong> {drill.trapComparison.checkStepVi}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
