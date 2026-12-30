import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Brain,
  Calendar,
  Flame,
  FolderUp,
  LayoutDashboard,
  Monitor,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Play,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import {
  AppState,
  CbtAttemptRecord,
  CustomTestPackage,
  FSRSRating,
  NavTab,
  SprintConfig,
  ToeicQuestion,
} from './types/toeic';
import {
  clearActiveCbtDraft,
  createInitialState,
  deleteCustomQuestion,
  getDueCounts,
  importBackupBundle,
  importCustomQuestions,
  loadAppState,
  rateQuestionCard,
  recordAnswer,
  recordCbtAttempt,
  reviewVocab,
  saveAppState,
  saveVocabToPrioritySrs,
  saveWrongQuestionToErrorLog,
  setActiveCrashDay,
  toggleMissionBlock,
  toggleThemeState,
} from './engine/storage';
import {
  deleteCustomPackage,
  listCustomPackages,
  saveCustomPackage,
} from './engine/mediaDb';
import { generateSmartQueue } from './engine/interleave';
import {
  BUILT_IN_TEST_METAS,
  CORE_BUILT_IN_QUESTIONS,
  loadAllBuiltInQuestions,
} from './data/questionCatalog';
import { FULL_VOCAB_BANK } from './data/vocabCatalog';
import { DashboardView } from './components/DashboardView';
import { StudyPlan24View } from './components/StudyPlan24View';
import { PracticeRunner } from './components/PracticeRunner';
import { VocabFSRSView } from './components/VocabFSRSView';
import { ErrorGraveyardView } from './components/ErrorGraveyardView';
import { CustomTestLabView } from './components/CustomTestLabView';
import { CbtPdfStudioView } from './components/CbtPdfStudioView';
import { ScienceGuideModal } from './components/ScienceGuideModal';

const DEFAULT_SPRINT: SprintConfig = {
  mode: 'smart-interleaved',
  count: 10,
  instantFeedback: true,
  timed: true,
};

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [activeSprintConfig, setActiveSprintConfig] =
    useState<SprintConfig>(DEFAULT_SPRINT);
  const [activeQueue, setActiveQueue] = useState<ToeicQuestion[]>([]);
  const [sessionNonce, setSessionNonce] = useState(0);
  const [scienceOpen, setScienceOpen] = useState(false);

  // Expanded Question Catalog (171 core synchronously -> ~1,031 hydrated asynchronously)
  const [builtInBank, setBuiltInBank] = useState<ToeicQuestion[]>(
    CORE_BUILT_IN_QUESTIONS
  );
  const [customPackages, setCustomPackages] = useState<CustomTestPackage[]>([]);
  const [focusVocabIds, setFocusVocabIds] = useState<string[] | undefined>(
    undefined
  );
  const [pendingCbtLaunch, setPendingCbtLaunch] = useState<{
    testId: string;
    mode: 'practice' | 'exam';
  } | null>(null);

  // Desktop sidebar collapse state (auto-collapses during active PracticeRunner or BuiltInCbtRunner)
  const [cbtRunnerOpen, setCbtRunnerOpen] = useState(false);
  const [manualSidebarOverride, setManualSidebarOverride] = useState<
    boolean | null
  >(null);

  const isRunnerSessionActive =
    activeTab === 'practice' || (activeTab === 'cbt' && cbtRunnerOpen);

  useEffect(() => {
    setManualSidebarOverride(null);
  }, [isRunnerSessionActive]);

  const isSidebarCollapsed =
    manualSidebarOverride !== null
      ? manualSidebarOverride
      : isRunnerSessionActive;

  // Listen to BuiltInCbtRunner mount/unmount signal from CbtPdfStudioView
  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ active?: boolean }>).detail;
      setCbtRunnerOpen(Boolean(detail?.active));
    };
    window.addEventListener('toeic-cbt-runner-state', handler);
    return () => window.removeEventListener('toeic-cbt-runner-state', handler);
  }, []);

  // Hydrate all 4x200 + ETS Sample questions lazily in background without blocking boot
  useEffect(() => {
    let cancelled = false;
    loadAllBuiltInQuestions()
      .then((full) => {
        if (!cancelled && full.length >= CORE_BUILT_IN_QUESTIONS.length) {
          setBuiltInBank(full);
        }
      })
      .catch(() => {
        // Keep core bank on failure
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Hydrate IndexedDB Custom Packages on boot
  useEffect(() => {
    let cancelled = false;
    listCustomPackages()
      .then((pkgs) => {
        if (!cancelled) setCustomPackages(pkgs);
      })
      .catch(() => {
        // Ignore IndexedDB unavailability
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync Tailwind dark class + meta theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (state.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        state.theme === 'dark' ? '#0f172a' : '#f8fafc'
      );
    }
  }, [state.theme]);

  const allQuestions = useMemo<ToeicQuestion[]>(() => {
    const map = new Map<string, ToeicQuestion>();
    for (const q of builtInBank) map.set(q.id, q);
    for (const pkg of customPackages) {
      for (const q of pkg.questions) map.set(q.id, q);
    }
    for (const q of state.customQuestions) map.set(q.id, q);
    return Array.from(map.values());
  }, [builtInBank, customPackages, state.customQuestions]);

  const allVocabIds = useMemo(
    () => FULL_VOCAB_BANK.map((v) => v.id),
    []
  );

  const dueCounts = useMemo(
    () => getDueCounts(state, allVocabIds),
    [state, allVocabIds]
  );

  const handleStartSprint = useCallback(
    (config: SprintConfig) => {
      const queue = generateSmartQueue(allQuestions, state, config);
      setActiveSprintConfig(config);
      setActiveQueue(queue);
      setSessionNonce((n) => n + 1);
      setActiveTab('practice');
    },
    [allQuestions, state]
  );

  const handleNavigate = useCallback(
    (tab: NavTab) => {
      if (tab === 'practice' && activeQueue.length === 0) {
        const queue = generateSmartQueue(allQuestions, state, DEFAULT_SPRINT);
        setActiveSprintConfig(DEFAULT_SPRINT);
        setActiveQueue(queue);
        setSessionNonce((n) => n + 1);
      }
      setActiveTab(tab);
    },
    [activeQueue.length, allQuestions, state]
  );

  const handleRecordAnswer = useCallback(
    (
      question: ToeicQuestion,
      selectedIndex: number,
      timeSec: number,
      currentCombo: number
    ) => {
      setState((prev) =>
        recordAnswer(prev, { question, selectedIndex, timeSec, currentCombo })
      );
    },
    []
  );

  const handleRateQuestion = useCallback(
    (questionId: string, rating: FSRSRating) => {
      setState((prev) => rateQuestionCard(prev, questionId, rating));
    },
    []
  );

  const handleReviewVocab = useCallback(
    (vocabId: string, rating: FSRSRating) => {
      setState((prev) => reviewVocab(prev, vocabId, rating));
    },
    []
  );

  const handleToggleMission = useCallback((missionId: string) => {
    setState((prev) => toggleMissionBlock(prev, missionId));
  }, []);

  const handleSelectCrashDay = useCallback((day: number) => {
    setState((prev) => setActiveCrashDay(prev, day));
  }, []);

  const handleCompleteAttempt = useCallback((attempt: CbtAttemptRecord) => {
    setState((prev) => recordCbtAttempt(prev, attempt));
  }, []);

  const handleSaveWrongToErrorLog = useCallback(
    (question: ToeicQuestion, selectedIndex: number) => {
      setState((prev) =>
        saveWrongQuestionToErrorLog(prev, question, selectedIndex, question.targetSeconds)
      );
    },
    []
  );

  const handleSaveToVocabSrs = useCallback((vocabIds: string[]) => {
    setState((prev) => saveVocabToPrioritySrs(prev, vocabIds));
  }, []);

  const handleJumpToVocab = useCallback((vocabIds: string[]) => {
    setFocusVocabIds(vocabIds);
    setActiveTab('vocab');
  }, []);

  const handleStartFullTest = useCallback(
    (testId: string, mode: 'practice' | 'exam') => {
      setPendingCbtLaunch({ testId, mode });
      setActiveTab('cbt');
    },
    []
  );

  const handleImportCustom = useCallback(
    (questions: ToeicQuestion[], audioUrls?: Record<string, string>) => {
      setState((prev) => importCustomQuestions(prev, questions, audioUrls));
    },
    []
  );

  const handleSaveCustomPackage = useCallback(async (pkg: CustomTestPackage) => {
    await saveCustomPackage(pkg);
    setCustomPackages((prev) => {
      const filtered = prev.filter((p) => p.id !== pkg.id);
      return [pkg, ...filtered];
    });
  }, []);

  const handleDeleteCustomPackage = useCallback(async (packageId: string) => {
    await deleteCustomPackage(packageId);
    setCustomPackages((prev) => prev.filter((p) => p.id !== packageId));
  }, []);

  const handleLaunchPackageCbt = useCallback(
    (pkg: CustomTestPackage, mode: 'practice' | 'exam') => {
      setCustomPackages((prev) =>
        prev.some((p) => p.id === pkg.id) ? prev : [pkg, ...prev]
      );
      setPendingCbtLaunch({ testId: pkg.id, mode });
      setActiveTab('cbt');
    },
    []
  );

  const handleDeleteCustom = useCallback((questionId: string) => {
    setState((prev) => deleteCustomQuestion(prev, questionId));
  }, []);

  const handleImportBackup = useCallback((jsonText: string) => {
    const bundle = importBackupBundle(jsonText);
    setState(bundle.state);
    if (bundle.customPackages.length > 0) {
      setCustomPackages(bundle.customPackages);
    }
  }, []);

  const handleResetState = useCallback(() => {
    const fresh = createInitialState();
    saveAppState(fresh);
    clearActiveCbtDraft();
    setState(fresh);
    setActiveQueue([]);
    setActiveTab('dashboard');
  }, []);

  const handleToggleTheme = useCallback(() => {
    setState((prev) => toggleThemeState(prev));
  }, []);

  const navItems: {
    id: NavTab;
    label: string;
    shortLabel: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'dashboard', label: 'Tổng quan', shortLabel: 'Home', icon: LayoutDashboard },
    { id: 'plan24', label: 'Lộ trình 24 Ngày', shortLabel: '24 Ngày', icon: Calendar },
    { id: 'practice', label: 'Luyện ngay', shortLabel: 'Luyện', icon: Play },
    { id: 'cbt', label: 'Thi CBT 200Q', shortLabel: 'Thi CBT', icon: Monitor },
    {
      id: 'vocab',
      label: 'Từ vựng FSRS',
      shortLabel: 'Từ vựng',
      icon: BookOpen,
      badge: dueCounts.dueVocab > 0 ? dueCounts.dueVocab : undefined,
    },
    {
      id: 'errors',
      label: 'Kho Lỗi Sai',
      shortLabel: 'Lỗi sai',
      icon: AlertTriangle,
      badge: dueCounts.unresolvedErrors > 0 ? dueCounts.unresolvedErrors : undefined,
    },
    { id: 'custom', label: 'Tự nhập & Đồng bộ', shortLabel: 'Tự nhập', icon: FolderUp },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col lg:flex-row overflow-x-hidden">
      {/* Desktop Left Sidebar (hidden when collapsed during active runners) */}
      {!isSidebarCollapsed && (
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-900/95 z-30">
          <div className="p-4 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-xs shadow-lg shadow-indigo-500/25 shrink-0">
                  850+
                </div>
                <div className="min-w-0">
                  <h1 className="font-bold text-sm tracking-tight text-slate-900 dark:text-white leading-tight truncate">
                    TOEIC 850+ Sprint
                  </h1>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    FSRS • CBT 200Q
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setManualSidebarOverride(true)}
                title="Thu gọn thanh bên"
                aria-label="Thu gọn thanh bên"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 px-2.5 py-2 flex items-center gap-2">
                <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400 leading-none">
                    {state.streakDays} ngày
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Streak
                  </div>
                </div>
              </div>
              <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-500 shrink-0" />
                <div>
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 leading-none">
                    {state.xp} XP
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Kinh nghiệm
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : item.id === 'errors'
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                            : 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <button
              type="button"
              onClick={() => setScienceOpen(true)}
              className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold bg-violet-500/10 text-violet-700 dark:text-violet-300 border border-violet-500/20 hover:bg-violet-500/20 transition-colors"
            >
              <Brain className="w-4 h-4 shrink-0" />
              <span>5 Phương pháp khoa học</span>
            </button>

            <button
              type="button"
              onClick={handleToggleTheme}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <span className="flex items-center gap-2.5">
                {state.theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
                <span>
                  {state.theme === 'dark' ? 'Giao diện Sáng' : 'Giao diện Tối'}
                </span>
              </span>
              <Sparkles className="w-3.5 h-3.5 opacity-60" />
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Top Header */}
      <header className="lg:hidden sticky top-0 z-30 pt-safe glass-card border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveTab('dashboard')}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-xs shadow">
            850
          </div>
          <div className="text-left">
            <div className="font-bold text-sm leading-tight text-slate-900 dark:text-white">
              TOEIC 850+
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <span className="text-amber-500 font-semibold">
                🔥 {state.streakDays}d
              </span>
              <span>•</span>
              <span className="text-indigo-500 dark:text-indigo-400 font-semibold">
                ⚡ {state.xp} XP
              </span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setScienceOpen(true)}
            aria-label="5 Phương pháp khoa học"
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20"
          >
            <Brain className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label="Chuyển giao diện sáng tối"
            className="min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          >
            {state.theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-600" />
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main
        className={`flex-1 min-w-0 w-full ${
          isSidebarCollapsed ? '' : 'lg:pl-64'
        } pb-24 lg:pb-6 min-h-0 overflow-x-clip transition-all`}
      >
        {/* Slim Desktop Header Bar when Sidebar is collapsed (gives full 1280x720 headroom) */}
        {isSidebarCollapsed && (
          <div className="hidden lg:flex items-center justify-between px-4 py-2 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur sticky top-0 z-20">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setManualSidebarOverride(false)}
                aria-label="Mở thanh điều hướng"
                className="min-h-[34px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold inline-flex items-center gap-1.5"
              >
                <PanelLeftOpen className="w-4 h-4 text-indigo-500" />
                <span>Mở Menu</span>
              </button>
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                TOEIC 850+ Sprint • Chế độ tập trung toàn màn hình
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                🔥 {state.streakDays}d
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                ⚡ {state.xp} XP
              </span>
              <button
                type="button"
                onClick={handleToggleTheme}
                aria-label="Đổi giao diện"
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800"
              >
                {state.theme === 'dark' ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4 text-indigo-600" />
                )}
              </button>
            </div>
          </div>
        )}

        <div
          className={`${
            isSidebarCollapsed ? 'max-w-[1440px]' : 'max-w-6xl'
          } w-full min-w-0 mx-auto px-3 sm:px-5 py-3 sm:py-5 animate-fade-in`}
        >
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              allQuestions={allQuestions}
              vocabBank={FULL_VOCAB_BANK}
              onStartSprint={handleStartSprint}
              onNavigate={handleNavigate}
              onOpenScienceGuide={() => setScienceOpen(true)}
              onToggleMission={handleToggleMission}
              onStartFullTest={handleStartFullTest}
            />
          )}

          {activeTab === 'plan24' && (
            <StudyPlan24View
              state={state}
              onToggleMission={handleToggleMission}
              onSelectCrashDay={handleSelectCrashDay}
              onStartSprint={handleStartSprint}
              onStartFullTest={handleStartFullTest}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeRunner
              key={sessionNonce}
              questions={activeQueue}
              config={activeSprintConfig}
              state={state}
              vocabBank={FULL_VOCAB_BANK}
              onRecordAnswer={handleRecordAnswer}
              onRateQuestion={handleRateQuestion}
              onSaveToErrorLog={handleSaveWrongToErrorLog}
              onSaveToVocabSrs={handleSaveToVocabSrs}
              onExit={() => setActiveTab('dashboard')}
              onRestartSprint={handleStartSprint}
            />
          )}

          {activeTab === 'cbt' && (
            <CbtPdfStudioView
              allQuestions={allQuestions}
              builtInTestMetas={BUILT_IN_TEST_METAS}
              customPackages={customPackages}
              vocabBank={FULL_VOCAB_BANK}
              pendingLaunch={pendingCbtLaunch}
              onClearPendingLaunch={() => setPendingCbtLaunch(null)}
              onRecordAnswer={handleRecordAnswer}
              onCompleteAttempt={handleCompleteAttempt}
              onSaveWrongToFsrs={handleSaveWrongToErrorLog}
              onSaveToVocabSrs={handleSaveToVocabSrs}
            />
          )}

          {activeTab === 'vocab' && (
            <VocabFSRSView
              vocabBank={FULL_VOCAB_BANK}
              state={state}
              onReviewVocab={handleReviewVocab}
              focusVocabIds={focusVocabIds}
              onClearFocusVocab={() => setFocusVocabIds(undefined)}
            />
          )}

          {activeTab === 'errors' && (
            <ErrorGraveyardView
              state={state}
              allQuestions={allQuestions}
              onStartSprint={handleStartSprint}
              onJumpToVocab={handleJumpToVocab}
            />
          )}

          {activeTab === 'custom' && (
            <CustomTestLabView
              state={state}
              allQuestions={allQuestions}
              customPackages={customPackages}
              onImportCustom={handleImportCustom}
              onSaveCustomPackage={handleSaveCustomPackage}
              onDeleteCustom={handleDeleteCustom}
              onDeleteCustomPackage={handleDeleteCustomPackage}
              onLaunchPackageCbt={handleLaunchPackageCbt}
              onStartSprint={handleStartSprint}
              onImportBackup={handleImportBackup}
              onResetState={handleResetState}
            />
          )}
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass-card border-t border-slate-200 dark:border-slate-800 pb-safe px-1 pt-1.5">
        <div className="grid grid-cols-7 gap-0.5 max-w-xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`relative flex flex-col items-center justify-center min-h-[48px] rounded-xl transition-colors ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-4 h-4" />
                  {item.badge !== undefined && (
                    <span
                      className={`absolute -top-1.5 -right-2 min-w-[15px] h-3.5 px-1 rounded-full text-[9px] font-bold flex items-center justify-center text-white ${
                        item.id === 'errors' ? 'bg-rose-500' : 'bg-indigo-600'
                      }`}
                    >
                      {item.badge > 99 ? '99+' : item.badge}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-medium mt-0.5 leading-tight truncate max-w-full px-0.5">
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Cognitive Science Guide Modal */}
      <ScienceGuideModal
        isOpen={scienceOpen}
        onClose={() => setScienceOpen(false)}
      />
    </div>
  );
}

export default App;
