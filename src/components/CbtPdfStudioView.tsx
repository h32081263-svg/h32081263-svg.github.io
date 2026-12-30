import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCopy,
  Clock,
  ExternalLink,
  FileAudio,
  FileText,
  Flag,
  Flame,
  FolderOpen,
  Headphones,
  Info,
  Loader2,
  Monitor,
  Package,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  ALL_PARTS,
  BuiltInCbtTestMeta,
  BuiltInCbtTestSpec,
  CbtPdfStudioViewProps,
  CustomTestPackage,
  ErrorCategory,
  PartNumber,
  ToeicQuestion,
} from '../types/toeic';
import { BUILT_IN_TEST_METAS, loadBuiltInTestQuestions } from '../data/questionCatalog';
import { FULL_VOCAB_BANK } from '../data/vocabCatalog';
import { BuiltInCbtRunner } from './BuiltInCbtRunner';

interface CbtQuestionSlot {
  num: number;
  part: PartNumber;
  correctLetter: 'A' | 'B' | 'C' | 'D';
  userLetter: 'A' | 'B' | 'C' | 'D' | null;
  flagged: boolean;
  explanation: string;
  userNote: string;
  audioTimestampSec?: number;
  savedToFsrs?: boolean;
}

interface CbtSession {
  id: string;
  title: string;
  createdAt: string;
  instantMode: boolean;
  autoNextOnCorrect: boolean;
  submitted: boolean;
  slots: CbtQuestionSlot[];
}

interface LocalAudioTrack {
  id: string;
  name: string;
  url: string;
  qStart?: number;
  qEnd?: number;
}

function parseTrackQuestionRange(name: string): { qStart?: number; qEnd?: number } {
  const m = name.match(/Q(\d{1,3})\s*[-_]\s*Q?(\d{1,3})/i);
  if (m) {
    return { qStart: Number(m[1]), qEnd: Number(m[2]) };
  }
  const single = name.match(/Q(\d{1,3})/i);
  if (single) {
    const n = Number(single[1]);
    return { qStart: n, qEnd: n };
  }
  return {};
}

const CBT_STORAGE_KEY = 'toeic850_cbt_sessions_v1';

const PART_RANGES: { part: PartNumber; label: string; start: number; end: number }[] = [
  { part: 1, label: 'P1 (1–6)', start: 1, end: 6 },
  { part: 2, label: 'P2 (7–31)', start: 7, end: 31 },
  { part: 3, label: 'P3 (32–70)', start: 32, end: 70 },
  { part: 4, label: 'P4 (71–100)', start: 71, end: 100 },
  { part: 5, label: 'P5 (101–130)', start: 101, end: 130 },
  { part: 6, label: 'P6 (131–146)', start: 131, end: 146 },
  { part: 7, label: 'P7 (147–200)', start: 147, end: 200 },
];

const ETS_OFFICIAL_SAMPLE_KEY = `
1:A, 2:D, 7:A, 8:B, 9:A, 10:C,
32:B, 33:D, 34:A, 35:A, 36:C, 37:D, 38:A, 39:D, 40:C, 41:A, 42:B, 43:C,
71:B, 72:B, 73:D, 74:A, 75:B, 76:C, 77:D, 78:D, 79:B, 80:D, 81:B, 82:C,
101:D, 102:C, 103:D, 104:D, 105:B, 131:C, 132:A, 133:D, 134:B,
147:A, 148:D, 149:B, 150:A, 151:C, 152:C, 153:C, 161:A, 162:D, 163:B, 164:A,
176:A, 177:B, 178:D, 179:B, 180:D, 196:B, 197:D, 198:A, 199:C, 200:A
`.trim();

function inferPartFromNumber(num: number): PartNumber {
  if (num <= 6) return 1;
  if (num <= 31) return 2;
  if (num <= 70) return 3;
  if (num <= 100) return 4;
  if (num <= 130) return 5;
  if (num <= 146) return 6;
  return 7;
}

function parseUniversalAnswerKey(
  rawText: string,
  startNumFallback = 1
): { num: number; letter: 'A' | 'B' | 'C' | 'D' }[] {
  const results = new Map<number, 'A' | 'B' | 'C' | 'D'>();
  const pairRegex =
    /(?:^|[\s,;|])(?:Q|#)?(\d{1,3})\s*(?:[:.)\-–—]|\s+)\s*\(?([A-Da-d])\)?(?=$|[\s,;|])/g;
  let match: RegExpExecArray | null;
  while ((match = pairRegex.exec(rawText)) !== null) {
    const num = Number(match[1]);
    const letter = match[2].toUpperCase() as 'A' | 'B' | 'C' | 'D';
    if (num >= 1 && num <= 200) {
      results.set(num, letter);
    }
  }
  if (results.size === 0) {
    const cleaned = rawText.replace(/[^A-Da-d]/g, '').toUpperCase();
    for (let i = 0; i < cleaned.length && startNumFallback + i <= 200; i++) {
      results.set(startNumFallback + i, cleaned[i] as 'A' | 'B' | 'C' | 'D');
    }
  }
  return Array.from(results.entries())
    .sort((a, b) => a[0] - b[0])
    .map(([num, letter]) => ({ num, letter }));
}

function parseExplanationsMap(rawText: string): Record<number, string> {
  const map: Record<number, string> = {};
  if (!rawText.trim()) return map;
  const lines = rawText.split(/\r?\n/);
  let currentNum: number | null = null;
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    const m = line.match(/^(?:Câu\s*|Q|#)?(\d{1,3})\s*[:.)\-–]\s*(.+)$/i);
    if (m) {
      const n = Number(m[1]);
      if (n >= 1 && n <= 200) {
        currentNum = n;
        map[n] = m[2].trim();
        continue;
      }
    }
    if (currentNum !== null) {
      map[currentNum] = `${map[currentNum]} ${line}`.trim();
    }
  }
  return map;
}

function estimateSectionScore(correct: number, total: number, section: 'L' | 'R'): number {
  if (total <= 0) return 0;
  const ratio = correct / total;
  const scaled100 = Math.round(ratio * 100);
  let raw =
    section === 'L'
      ? Math.round(scaled100 * 5.2 - 15)
      : Math.round(scaled100 * 5.05 - 20);
  raw = Math.max(5, Math.min(495, raw));
  return Math.round(raw / 5) * 5;
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function playFeedbackTone(
  ctxRef: React.MutableRefObject<AudioContext | null>,
  isCorrect: boolean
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
    osc.type = isCorrect ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(isCorrect ? 660 : 185, now);
    if (isCorrect) osc.frequency.setValueAtTime(880, now + 0.08);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  } catch {
    // ignore audio errors
  }
}

function createOfficialSampleSession(): CbtSession {
  const parsed = parseUniversalAnswerKey(ETS_OFFICIAL_SAMPLE_KEY);
  return {
    id: 'ets-official-sample-60',
    title: 'ETS Official Sample Test (60 câu — 05_materials)',
    createdAt: new Date().toISOString(),
    instantMode: true,
    autoNextOnCorrect: false,
    submitted: false,
    slots: parsed.map((p) => ({
      num: p.num,
      part: inferPartFromNumber(p.num),
      correctLetter: p.letter,
      userLetter: null,
      flagged: false,
      explanation:
        p.num <= 100
          ? 'Xem Transcript chi tiết ở cuối file ETS_Official_Sample_Test.pdf (trang 27–31) hoặc mở đề 60Q tương tác!'
          : 'Đối chiếu câu dẫn & bằng chứng trong bài đọc PDF.',
      userNote: '',
    })),
  };
}

function loadSavedSessions(): CbtSession[] {
  if (typeof window === 'undefined') return [createOfficialSampleSession()];
  try {
    const raw = window.localStorage.getItem(CBT_STORAGE_KEY);
    if (!raw) return [createOfficialSampleSession()];
    const parsed = JSON.parse(raw) as CbtSession[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [createOfficialSampleSession()];
    }
    return parsed;
  } catch {
    return [createOfficialSampleSession()];
  }
}

function customPackageToSpec(pkg: CustomTestPackage): BuiltInCbtTestSpec {
  return {
    id: pkg.id,
    title: pkg.title,
    subtitle: `Bộ đề tự nhập (${pkg.sourceFormat.toUpperCase()}) • ${pkg.questions.length} câu`,
    badge: `Custom ${pkg.sourceFormat.toUpperCase()}`,
    questions: pkg.questions,
  };
}

export const CbtPdfStudioView: React.FC<CbtPdfStudioViewProps> = ({
  allQuestions: _allQuestions,
  builtInTestMetas = BUILT_IN_TEST_METAS,
  customPackages = [],
  vocabBank = FULL_VOCAB_BANK,
  pendingLaunch,
  onClearPendingLaunch,
  onRecordAnswer,
  onCompleteAttempt,
  onSaveWrongToFsrs,
  onSaveToVocabSrs,
}) => {
  const [studioMode, setStudioMode] = useState<'library' | 'builtin-run' | 'pdf-studio'>('library');
  const [configuringTestId, setConfiguringTestId] = useState<string | null>(null);
  const [runMode, setRunMode] = useState<'practice' | 'exam'>('practice');
  const [timerMode, setTimerMode] = useState<'unified-120' | 'split-45-75'>('split-45-75');
  const [selectedRunParts, setSelectedRunParts] = useState<PartNumber[]>([...ALL_PARTS]);
  const [activeBuiltInTest, setActiveBuiltInTest] = useState<BuiltInCbtTestSpec | null>(null);
  const [loadingTestId, setLoadingTestId] = useState<string | null>(null);
  const [localPdfFiles, setLocalPdfFiles] = useState<string[]>([]);

  // Notify App.tsx when BuiltInCbtRunner is active so desktop sidebar auto-collapses for 1280x720
  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.dispatchEvent(
      new CustomEvent('toeic-cbt-runner-state', {
        detail: { active: studioMode === 'builtin-run' && activeBuiltInTest !== null },
      })
    );
    return () => {
      window.dispatchEvent(
        new CustomEvent('toeic-cbt-runner-state', {
          detail: { active: false },
        })
      );
    };
  }, [studioMode, activeBuiltInTest]);

  // Launch helper supporting lazy built-in metas + IndexedDB custom packages
  const launchTestById = useCallback(
    async (
      testId: string,
      mode: 'practice' | 'exam',
      parts: PartNumber[] = [...ALL_PARTS],
      chosenTimer: 'unified-120' | 'split-45-75' = 'split-45-75'
    ) => {
      setLoadingTestId(testId);
      try {
        const customMatch = customPackages.find((p) => p.id === testId);
        if (customMatch) {
          setActiveBuiltInTest(customPackageToSpec(customMatch));
          setRunMode(mode);
          setTimerMode(chosenTimer);
          setSelectedRunParts(parts);
          setStudioMode('builtin-run');
          return;
        }

        const meta = builtInTestMetas.find((m) => m.id === testId);
        const questions = meta
          ? await meta.loader()
          : await loadBuiltInTestQuestions(testId);

        if (questions.length > 0) {
          setActiveBuiltInTest({
            id: meta?.id ?? testId,
            title: meta?.title ?? `Đề TOEIC (${testId})`,
            subtitle: meta?.subtitle ?? '',
            badge: meta?.badge ?? 'CBT',
            questions,
          });
          setRunMode(mode);
          setTimerMode(chosenTimer);
          setSelectedRunParts(parts);
          setStudioMode('builtin-run');
        }
      } finally {
        setLoadingTestId(null);
      }
    },
    [builtInTestMetas, customPackages]
  );

  // Respect pendingLaunch from Dashboard / 24-Day Plan / CustomTestLab
  useEffect(() => {
    if (!pendingLaunch) return;
    void launchTestById(
      pendingLaunch.testId,
      pendingLaunch.mode,
      [...ALL_PARTS],
      'split-45-75'
    ).finally(() => {
      onClearPendingLaunch?.();
    });
  }, [pendingLaunch, launchTestById, onClearPendingLaunch]);

  // ==================== PDF+MP3 STUDIO STATE ====================
  const [sessions, setSessions] = useState<CbtSession[]>(() => loadSavedSessions());
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const loaded = loadSavedSessions();
    return loaded[0]?.id ?? 'ets-official-sample-60';
  });
  const [partFilter, setPartFilter] = useState<'all' | 'wrong' | 'flagged' | PartNumber>('all');
  const [activeQuestionNum, setActiveQuestionNum] = useState<number>(1);
  const [showSetupModal, setShowSetupModal] = useState(false);
  const [showSourcesPanel, setShowSourcesPanel] = useState(false);

  const [examPdfUrl, setExamPdfUrl] = useState<string | null>(null);
  const [examPdfName, setExamPdfName] = useState<string>('');
  const [solutionPdfUrl, setSolutionPdfUrl] = useState<string | null>(null);
  const [solutionPdfName, setSolutionPdfName] = useState<string>('');
  const [leftTab, setLeftTab] = useState<'exam' | 'solution'>('exam');

  const [audioTracks, setAudioTracks] = useState<LocalAudioTrack[]>([]);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioSpeed, setAudioSpeed] = useState<0.85 | 1.0 | 1.15 | 1.25>(1.0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const [newTitle, setNewTitle] = useState('ETS 2024 - Test 1');
  const [newStartNum, setNewStartNum] = useState(1);
  const [newAnswerKeyText, setNewAnswerKeyText] = useState('');
  const [newExplanationsText, setNewExplanationsText] = useState('');
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = useCallback((type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => {
      setToast((cur) => (cur?.text === text ? null : cur));
    }, 4500);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CBT_STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore
    }
  }, [sessions]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => setElapsedSec((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = audioSpeed;
    }
  }, [audioSpeed, activeTrackId]);

  useEffect(() => {
    let cancelled = false;
    fetch('/local-materials/__index.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { files?: string[] } | null) => {
        if (cancelled || !data?.files) return;
        const files = data.files;
        const allPdfs = files.filter((f) => /\.pdf$/i.test(f));
        setLocalPdfFiles(allPdfs);

        const samplePdf =
          allPdfs.find((f) => f.endsWith('ETS_Official_Sample_Test.pdf')) ?? allPdfs[0];
        if (samplePdf) {
          setExamPdfUrl((prev) => prev ?? `/local-materials/${encodeURI(samplePdf)}`);
          setExamPdfName((prev) => prev || samplePdf.split('/').pop() || samplePdf);
        }

        const sampleAudios = files
          .filter(
            (f) =>
              f.startsWith('ETS_Sample_Audio/') &&
              /\.(wav|mp3|m4a|ogg)$/i.test(f)
          )
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

        if (sampleAudios.length > 0) {
          const tracks: LocalAudioTrack[] = sampleAudios.map((rel) => {
            const base = rel.split('/').pop() ?? rel;
            const range = parseTrackQuestionRange(base);
            return {
              id: `local-${rel}`,
              name: base,
              url: `/local-materials/${encodeURI(rel)}`,
              ...range,
            };
          });
          setAudioTracks((prev) => (prev.length > 0 ? prev : tracks));
          setActiveTrackId((prev) => prev ?? tracks[0].id);
        }
      })
      .catch(() => {
        // Offline / preview without local materials
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) ?? sessions[0],
    [sessions, activeSessionId]
  );

  const filteredSlots = useMemo(() => {
    if (!activeSession) return [];
    if (partFilter === 'all') return activeSession.slots;
    if (partFilter === 'flagged') return activeSession.slots.filter((s) => s.flagged);
    if (partFilter === 'wrong') {
      return activeSession.slots.filter(
        (s) => s.userLetter !== null && s.userLetter !== s.correctLetter
      );
    }
    return activeSession.slots.filter((s) => s.part === partFilter);
  }, [activeSession, partFilter]);

  useEffect(() => {
    if (!activeSession || activeSession.slots.length === 0) return;
    const exists = filteredSlots.some((s) => s.num === activeQuestionNum);
    if (!exists && filteredSlots.length > 0) {
      setActiveQuestionNum(filteredSlots[0].num);
    }
  }, [activeSession, filteredSlots, activeQuestionNum]);

  const currentSlot = useMemo(
    () =>
      activeSession?.slots.find((s) => s.num === activeQuestionNum) ??
      filteredSlots[0] ??
      null,
    [activeSession, filteredSlots, activeQuestionNum]
  );

  const currentFilteredIndex = useMemo(
    () => (currentSlot ? filteredSlots.findIndex((s) => s.num === currentSlot.num) : -1),
    [filteredSlots, currentSlot]
  );

  const activeTrack = useMemo(
    () => audioTracks.find((t) => t.id === activeTrackId) ?? audioTracks[0] ?? null,
    [audioTracks, activeTrackId]
  );

  useEffect(() => {
    if (!currentSlot || currentSlot.part > 4 || audioTracks.length === 0) return;
    const matched = audioTracks.find(
      (t) =>
        t.qStart !== undefined &&
        t.qEnd !== undefined &&
        currentSlot.num >= t.qStart &&
        currentSlot.num <= t.qEnd
    );
    if (matched && matched.id !== activeTrackId) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
      setAudioTime(0);
      setActiveTrackId(matched.id);
    }
  }, [currentSlot, audioTracks, activeTrackId]);

  const stats = useMemo(() => {
    if (!activeSession) {
      return {
        answered: 0,
        total: 0,
        correct: 0,
        wrong: 0,
        lCorrect: 0,
        lTotal: 0,
        rCorrect: 0,
        rTotal: 0,
        estL: 0,
        estR: 0,
      };
    }
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    let lCorrect = 0;
    let lTotal = 0;
    let rCorrect = 0;
    let rTotal = 0;

    for (const s of activeSession.slots) {
      const isL = s.part <= 4;
      if (isL) lTotal++;
      else rTotal++;

      if (s.userLetter !== null) {
        answered++;
        if (s.userLetter === s.correctLetter) {
          correct++;
          if (isL) lCorrect++;
          else rCorrect++;
        } else {
          wrong++;
        }
      }
    }

    return {
      answered,
      total: activeSession.slots.length,
      correct,
      wrong,
      lCorrect,
      lTotal,
      rCorrect,
      rTotal,
      estL: estimateSectionScore(lCorrect, lTotal, 'L'),
      estR: estimateSectionScore(rCorrect, rTotal, 'R'),
    };
  }, [activeSession]);

  const updateActiveSession = useCallback(
    (updater: (session: CbtSession) => CbtSession) => {
      setSessions((prev) =>
        prev.map((s) => (s.id === activeSession?.id ? updater(s) : s))
      );
    },
    [activeSession?.id]
  );

  const handleSelectOption = useCallback(
    (letter: 'A' | 'B' | 'C' | 'D') => {
      if (!activeSession || !currentSlot) return;
      const isRevealed = activeSession.instantMode || activeSession.submitted;
      const isRight = letter === currentSlot.correctLetter;

      updateActiveSession((sess) => ({
        ...sess,
        slots: sess.slots.map((slot) =>
          slot.num === currentSlot.num
            ? {
                ...slot,
                userLetter: letter,
                audioTimestampSec:
                  slot.audioTimestampSec ??
                  (audioRef.current && audioRef.current.currentTime > 1
                    ? Math.floor(audioRef.current.currentTime)
                    : undefined),
              }
            : slot
        ),
      }));

      if (isRevealed) {
        playFeedbackTone(audioCtxRef, isRight);
        if (
          isRight &&
          activeSession.autoNextOnCorrect &&
          currentFilteredIndex >= 0 &&
          currentFilteredIndex < filteredSlots.length - 1
        ) {
          window.setTimeout(() => {
            setActiveQuestionNum(filteredSlots[currentFilteredIndex + 1].num);
          }, 420);
        }
      }
    },
    [activeSession, currentSlot, updateActiveSession, currentFilteredIndex, filteredSlots]
  );

  const handleToggleFlag = useCallback(() => {
    if (!currentSlot) return;
    updateActiveSession((sess) => ({
      ...sess,
      slots: sess.slots.map((slot) =>
        slot.num === currentSlot.num ? { ...slot, flagged: !slot.flagged } : slot
      ),
    }));
  }, [currentSlot, updateActiveSession]);

  const handleUpdateNote = (note: string) => {
    if (!currentSlot) return;
    updateActiveSession((sess) => ({
      ...sess,
      slots: sess.slots.map((slot) =>
        slot.num === currentSlot.num ? { ...slot, userNote: note } : slot
      ),
    }));
  };

  const handleUpdateExplanation = (explanation: string) => {
    if (!currentSlot) return;
    updateActiveSession((sess) => ({
      ...sess,
      slots: sess.slots.map((slot) =>
        slot.num === currentSlot.num ? { ...slot, explanation } : slot
      ),
    }));
  };

  const handlePinAudioTimestamp = () => {
    if (!currentSlot || !audioRef.current) {
      showToast('error', 'Hãy nạp file MP3 trước khi gắn mốc thời gian audio.');
      return;
    }
    const sec = Math.max(0, Math.floor(audioRef.current.currentTime));
    updateActiveSession((sess) => ({
      ...sess,
      slots: sess.slots.map((slot) =>
        slot.num === currentSlot.num ? { ...slot, audioTimestampSec: sec } : slot
      ),
    }));
    showToast('success', `Đã gắn mốc audio ${formatClock(sec)} cho câu ${currentSlot.num}!`);
  };

  const handleSeekAudio = (deltaOrAbsolute: number, isAbsolute = false) => {
    if (!audioRef.current) return;
    const next = isAbsolute
      ? deltaOrAbsolute
      : Math.max(
          0,
          Math.min(audioDuration || 9999, audioRef.current.currentTime + deltaOrAbsolute)
        );
    audioRef.current.currentTime = next;
    setAudioTime(next);
    if (isAbsolute) {
      void audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTogglePlayAudio = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.playbackRate = audioSpeed;
      void audioRef.current.play();
      setIsPlaying(true);
    } else {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleUploadExamPdf = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (examPdfUrl) URL.revokeObjectURL(examPdfUrl);
    setExamPdfUrl(URL.createObjectURL(file));
    setExamPdfName(file.name);
    setLeftTab('exam');
    showToast('success', `Đã mở đề PDF "${file.name}" ở màn hình trái!`);
  };

  const handleUploadSolutionPdf = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (solutionPdfUrl) URL.revokeObjectURL(solutionPdfUrl);
    setSolutionPdfUrl(URL.createObjectURL(file));
    setSolutionPdfName(file.name);
    showToast('success', `Đã nạp PDF giải thích/transcript "${file.name}".`);
  };

  const handleUploadAudioFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const added: LocalAudioTrack[] = files
      .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }))
      .map((f, idx) => ({
        id: `${Date.now()}-${idx}-${f.name}`,
        name: f.name,
        url: URL.createObjectURL(f),
        ...parseTrackQuestionRange(f.name),
      }));
    setAudioTracks((prev) => [...prev, ...added]);
    setActiveTrackId(added[0].id);
    showToast('success', `Đã nạp ${added.length} file MP3 vào trình phát CBT!`);
  };

  const handleSaveSlotToFsrs = () => {
    if (!activeSession || !currentSlot) return;
    const letters = currentSlot.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];
    const correctIndex = Math.max(0, letters.indexOf(currentSlot.correctLetter));
    const selectedIndex =
      currentSlot.userLetter !== null
        ? Math.max(0, letters.indexOf(currentSlot.userLetter))
        : (correctIndex + 1) % letters.length;

    const slug =
      activeSession.title
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 18) || 'CBT';
    const qId = `CBT-${slug}-Q${currentSlot.num}`;

    const errorCategory: ErrorCategory =
      currentSlot.part <= 4
        ? 'Listening Comprehension'
        : currentSlot.part === 5
          ? 'Grammar'
          : currentSlot.part === 6
            ? 'Vocabulary'
            : 'Reading Speed';

    const customQuestion: ToeicQuestion = {
      id: qId,
      part: currentSlot.part,
      sourceType: 'User-Imported-ETS',
      subType: `${activeSession.title} • Câu ${currentSlot.num}`,
      difficulty: 2,
      passageTitle: activeSession.title,
      prompt:
        currentSlot.userNote.trim() ||
        `${activeSession.title} — Part ${currentSlot.part} • Câu ${currentSlot.num} (Mở PDF đề để xem lại câu này)`,
      options: letters.map((lt) => `Đáp án (${lt}) — Đề ${activeSession.title}`),
      correctIndex,
      explanationVi:
        currentSlot.explanation.trim() ||
        currentSlot.userNote.trim() ||
        `Đáp án đúng là (${currentSlot.correctLetter}). Bạn từng chọn (${currentSlot.userLetter ?? '?'}).`,
      optionReasonsVi: letters.map((lt) =>
        lt === currentSlot.correctLetter
          ? `Đáp án đúng (${lt}) theo Answer Key ${activeSession.title}.`
          : lt === currentSlot.userLetter
            ? `Bạn đã chọn nhầm phương án này (${lt}). Ghi chú: ${currentSlot.userNote || 'Xem lại bẫy trong đề.'}`
            : `Phương án nhiễu (${lt}).`
      ),
      trapTag: `CBT ${activeSession.title} • Q${currentSlot.num}`,
      errorCategory,
      targetSeconds: currentSlot.part === 5 ? 20 : currentSlot.part <= 2 ? 15 : 40,
    };

    onSaveWrongToFsrs(customQuestion, selectedIndex);
    updateActiveSession((sess) => ({
      ...sess,
      slots: sess.slots.map((s) =>
        s.num === currentSlot.num ? { ...s, savedToFsrs: true } : s
      ),
    }));
    showToast('success', `Đã lưu Câu ${currentSlot.num} vào Kho Lỗi Sai FSRS!`);
  };

  const handleCopyAiExplainPrompt = async () => {
    if (!activeSession || !currentSlot) return;
    const promptText = [
      `Giải thích CHI TIẾT, NGẮN GỌN, DỄ NHỚ giúp mình câu TOEIC sau (mục tiêu 850+):`,
      `- Đề: ${activeSession.title} | Part ${currentSlot.part} | Câu ${currentSlot.num}`,
      `- Đáp án mình chọn: (${currentSlot.userLetter ?? 'chưa chọn'})`,
      `- Đáp án đúng theo Key: (${currentSlot.correctLetter})`,
      currentSlot.userNote
        ? `- Ghi chú/Nội dung câu: ${currentSlot.userNote}`
        : `- (Dán thêm ảnh chụp hoặc nội dung câu hỏi/transcript vào đây)`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(promptText);
      showToast('success', `Đã copy Prompt giải thích Câu ${currentSlot.num}!`);
    } catch {
      showToast('error', 'Không copy được tự động.');
    }
  };

  const handleCreateSession = () => {
    const parsed = parseUniversalAnswerKey(newAnswerKeyText, newStartNum);
    if (parsed.length === 0) {
      showToast('error', 'Không đọc được Answer Key!');
      return;
    }

    const expMap = parseExplanationsMap(newExplanationsText);
    const created: CbtSession = {
      id: `cbt-${Date.now()}`,
      title: newTitle.trim() || `Đề ETS CBT (${parsed.length} câu)`,
      createdAt: new Date().toISOString(),
      instantMode: true,
      autoNextOnCorrect: false,
      submitted: false,
      slots: parsed.map((p) => ({
        num: p.num,
        part: inferPartFromNumber(p.num),
        correctLetter: p.letter,
        userLetter: null,
        flagged: false,
        explanation: expMap[p.num] ?? '',
        userNote: '',
      })),
    };

    setSessions((prev) => [created, ...prev]);
    setActiveSessionId(created.id);
    setPartFilter('all');
    setActiveQuestionNum(created.slots[0].num);
    setShowSetupModal(false);
    setNewAnswerKeyText('');
    setNewExplanationsText('');
    showToast('success', `Đã tạo bộ đề "${created.title}" (${created.slots.length} câu)!`);
  };

  const handleResetCurrentSession = () => {
    if (!activeSession) return;
    updateActiveSession((sess) => ({
      ...sess,
      submitted: false,
      slots: sess.slots.map((s) => ({ ...s, userLetter: null, flagged: false })),
    }));
    setElapsedSec(0);
    showToast('success', `Đã reset "${activeSession.title}"!`);
  };

  const handleDeleteSession = (id: string) => {
    if (sessions.length <= 1) return;
    const next = sessions.filter((s) => s.id !== id);
    setSessions(next);
    if (activeSessionId === id) setActiveSessionId(next[0].id);
  };

  useEffect(() => {
    if (studioMode !== 'pdf-studio') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (!currentSlot) return;

      const key = e.key.toUpperCase();
      if (key === 'A' || key === 'B' || key === 'C' || (key === 'D' && currentSlot.part !== 2)) {
        e.preventDefault();
        handleSelectOption(key as 'A' | 'B' | 'C' | 'D');
      } else if (e.key === 'ArrowRight') {
        if (currentFilteredIndex < filteredSlots.length - 1) {
          setActiveQuestionNum(filteredSlots[currentFilteredIndex + 1].num);
        }
      } else if (e.key === 'ArrowLeft') {
        if (currentFilteredIndex > 0) {
          setActiveQuestionNum(filteredSlots[currentFilteredIndex - 1].num);
        }
      } else if (e.key === '[') {
        handleSeekAudio(-3);
      } else if (e.key === ']') {
        handleSeekAudio(3);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [studioMode, currentSlot, currentFilteredIndex, filteredSlots, handleSelectOption]);

  const isCurrentRevealed = Boolean(
    activeSession &&
      currentSlot &&
      currentSlot.userLetter !== null &&
      (activeSession.instantMode || activeSession.submitted)
  );
  const isCurrentCorrect = Boolean(
    isCurrentRevealed && currentSlot?.userLetter === currentSlot?.correctLetter
  );
  const optionLetters: ('A' | 'B' | 'C' | 'D')[] =
    currentSlot?.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];

  const toggleRunPart = (p: PartNumber) => {
    setSelectedRunParts((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p].sort((a, b) => a - b)
    );
  };

  // ==================== ACTIVE BUILT-IN CBT TEST RUNNER ====================
  if (studioMode === 'builtin-run' && activeBuiltInTest) {
    return (
      <BuiltInCbtRunner
        test={activeBuiltInTest}
        initialMode={runMode}
        selectedParts={selectedRunParts.length > 0 ? selectedRunParts : [...ALL_PARTS]}
        timerMode={timerMode}
        vocabBank={vocabBank}
        onRecordAnswer={onRecordAnswer}
        onCompleteAttempt={onCompleteAttempt}
        onSaveToErrorLog={onSaveWrongToFsrs}
        onSaveToVocabSrs={onSaveToVocabSrs}
        onExit={() => setStudioMode('library')}
      />
    );
  }

  // ==================== EXAM LIBRARY HOME ====================
  if (studioMode === 'library') {
    const fullTests = builtInTestMetas.filter((m) => m.id.startsWith('full-test-'));
    const etsAndCoreMetas = builtInTestMetas.filter((m) => !m.id.startsWith('full-test-'));
    const configuringMeta: BuiltInCbtTestMeta | CustomTestPackage | null =
      builtInTestMetas.find((t) => t.id === configuringTestId) ??
      customPackages.find((p) => p.id === configuringTestId) ??
      null;

    return (
      <div className="space-y-5 animate-fade-in min-w-0">
        {/* Hero Header */}
        <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white p-5 sm:p-6 shadow-xl space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
                <Monitor className="w-3.5 h-3.5 text-amber-300" />
                <span>THƯ VIỆN ĐỀ THI TOEIC CBT • 4×200 FULL + ETS SAMPLE</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                Phòng Thi Máy Tính (CBT) & Giải Thích Tức Thì
              </h2>
              <p className="text-xs sm:text-sm text-indigo-100 max-w-2xl">
                Làm trọn bộ <strong>4 đề Full 200 câu chuẩn IIG</strong>, đề mẫu chính thức ETS (60 câu kèm WAV studio), hoặc đề tự nhập trên laptop. Chế độ <strong>⚡ Sửa tức thì</strong> mở giải thích & đối chiếu bẫy ngay sau từng câu!
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStudioMode('pdf-studio')}
              className="min-h-[44px] px-4 rounded-2xl bg-white text-indigo-700 hover:bg-indigo-50 text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 shadow-lg shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span>Mở PDF + MP3 Studio ({localPdfFiles.length} file)</span>
            </button>
          </div>
        </section>

        {/* Pre-Test Configurator */}
        {configuringMeta && (
          <section className="rounded-3xl border-2 border-indigo-500 bg-white dark:bg-slate-900 p-5 shadow-xl space-y-4 animate-slide-up">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-black uppercase text-indigo-600 dark:text-indigo-400">
                  Cấu hình làm bài CBT kiểu Parroto
                </span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white mt-0.5">
                  {configuringMeta.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfiguringTestId(null)}
                className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
              >
                Đóng
              </button>
            </div>

            {/* Mode Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRunMode('practice')}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                  runMode === 'practice'
                    ? 'border-emerald-500 bg-emerald-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                }`}
              >
                <div className="text-sm font-black text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" />
                  <span>Practice — Giải thích tức thì từng câu</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Chọn đáp án biết ngay đúng/sai, xem giải thích Vi/En, bảng Đối chiếu bẫy & 1-click lưu Kho Lỗi / Từ vựng SRS.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setRunMode('exam')}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all ${
                  runMode === 'exam'
                    ? 'border-indigo-500 bg-indigo-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                }`}
              >
                <div className="text-sm font-black text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>Exam — Thi thử CBT chuẩn 10–990</span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                  Tự do đổi đáp án, gắn cờ, lưu nháp qua reload, đồng hồ chuẩn IIG & bảng phân tích 7 Part sau khi nộp bài.
                </p>
              </button>
            </div>

            {/* Timer Mode when Exam */}
            {runMode === 'exam' && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  Chế độ đồng hồ:
                </span>
                <button
                  type="button"
                  onClick={() => setTimerMode('split-45-75')}
                  className={`px-3 py-1.5 rounded-xl font-bold border ${
                    timerMode === 'split-45-75'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  Chuẩn IIG: 45p Nghe + 75p Đọc (Khóa L khi hết)
                </button>
                <button
                  type="button"
                  onClick={() => setTimerMode('unified-120')}
                  className={`px-3 py-1.5 rounded-xl font-bold border ${
                    timerMode === 'unified-120'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  120 phút chung (Q1–Q200)
                </button>
              </div>
            )}

            {/* Part Checkboxes */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Chọn Part muốn làm:
                </span>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setSelectedRunParts([...ALL_PARTS])}
                    className="px-2.5 py-1 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300"
                  >
                    Full 7 Part
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRunParts([1, 2, 3, 4])}
                    className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300"
                  >
                    Chỉ Listening (P1–P4)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedRunParts([5, 6, 7])}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                  >
                    Chỉ Reading (P5–P7)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {ALL_PARTS.map((p) => {
                  const cnt =
                    'partCounts' in configuringMeta
                      ? configuringMeta.partCounts[p]
                      : configuringMeta.questions.filter((q) => q.part === p).length;
                  const checked = selectedRunParts.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleRunPart(p)}
                      className={`p-2 rounded-xl border text-center transition-all ${
                        checked
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      <div className="text-xs font-black">Part {p}</div>
                      <div className="text-[11px] opacity-85">{cnt} câu</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                disabled={selectedRunParts.length === 0 || loadingTestId !== null}
                onClick={() =>
                  void launchTestById(
                    configuringMeta.id,
                    runMode,
                    selectedRunParts,
                    timerMode
                  )
                }
                className="min-h-[44px] px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-sm font-black inline-flex items-center gap-2 shadow-lg shadow-indigo-600/25"
              >
                {loadingTestId === configuringMeta.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
                <span>Bắt đầu làm bài ngay</span>
              </button>
            </div>
          </section>
        )}

        {/* Section 1: 4x200 Full CBT Mock Exams (Lazy-loaded split chunks) */}
        <section className="space-y-3">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
              🎯 4 Bộ Đề Full 200 Câu Chuẩn Format L+R (Tách Chunk Nhẹ Máy)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Mỗi bộ gồm đúng 100 Listening (P1=6, P2=25, P3=39, P4=30) + 100 Reading (P5=30, P6=16, P7=54), kèm giải thích Vi/En & Đối chiếu bẫy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fullTests.map((meta) => {
              const lCount =
                meta.partCounts[1] +
                meta.partCounts[2] +
                meta.partCounts[3] +
                meta.partCounts[4];
              const rCount =
                meta.partCounts[5] + meta.partCounts[6] + meta.partCounts[7];
              const isLoading = loadingTestId === meta.id;

              return (
                <div
                  key={meta.id}
                  className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                        {meta.badge}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        🎧 {lCount} Nghe • 📖 {rCount} Đọc
                      </span>
                    </div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {meta.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {meta.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        void launchTestById(meta.id, 'practice', [...ALL_PARTS], 'split-45-75')
                      }
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Zap className="w-3.5 h-3.5" />
                      )}
                      <span>Giải thích tức thì</span>
                    </button>

                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        void launchTestById(meta.id, 'exam', [...ALL_PARTS], 'split-45-75')
                      }
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Thi CBT 200Q</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setConfiguringTestId(meta.id);
                        setRunMode('practice');
                        setSelectedRunParts([...ALL_PARTS]);
                      }}
                      className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 text-xs font-bold"
                    >
                      Chọn Part
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 2: ETS Official Sample Test (60Q + PDF/WAV) & Core Sprint */}
        <section className="space-y-3">
          <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
            📄 ETS Official Sample Test (60Q + WAV Studio) & Ngân Hàng Nền Tảng
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {etsAndCoreMetas.map((meta) => {
              const isEts = meta.id === 'ets-sample-60';
              const isLoading = loadingTestId === meta.id;
              return (
                <div
                  key={meta.id}
                  className={`rounded-3xl border p-5 shadow-sm flex flex-col justify-between gap-4 ${
                    isEts
                      ? 'border-emerald-500/40 bg-emerald-500/5 dark:bg-emerald-500/10'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                          isEts
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {meta.badge}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {meta.questionCount} câu
                      </span>
                    </div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {meta.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      {meta.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        void launchTestById(meta.id, 'practice', [...ALL_PARTS], 'unified-120')
                      }
                      className="flex-1 min-h-[42px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      {isLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Zap className="w-3.5 h-3.5" />
                      )}
                      <span>Giải thích tức thì</span>
                    </button>

                    <button
                      type="button"
                      disabled={isLoading}
                      onClick={() =>
                        void launchTestById(meta.id, 'exam', [...ALL_PARTS], 'unified-120')
                      }
                      className="min-h-[42px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Thi CBT</span>
                    </button>

                    {isEts && (
                      <button
                        type="button"
                        onClick={() => setStudioMode('pdf-studio')}
                        className="min-h-[42px] px-3.5 rounded-xl border border-emerald-600/40 bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF + WAV</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Custom Imported Packages from IndexedDB */}
        {customPackages.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-violet-500" />
              <span>Bộ Đề Tự Nhập Trên Laptop ({customPackages.length})</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {customPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="rounded-3xl border border-violet-500/30 bg-white dark:bg-slate-900 p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                        Custom {pkg.sourceFormat.toUpperCase()}
                      </span>
                      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                        {pkg.questions.length} câu
                      </span>
                    </div>
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {pkg.title}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        void launchTestById(pkg.id, 'practice', [...ALL_PARTS], 'unified-120')
                      }
                      className="flex-1 min-h-[40px] px-3.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>Giải thích tức thì</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void launchTestById(pkg.id, 'exam', [...ALL_PARTS], 'split-45-75')
                      }
                      className="flex-1 min-h-[40px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Thi CBT</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 4: Legal Online Platforms Reference */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <a
            href="https://parroto.app/vi/exams/toeic"
            target="_blank"
            rel="noreferrer"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 p-4 text-left space-y-1.5 transition-colors"
          >
            <div className="text-xs font-black text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1">
              <span>PARROTO.APP</span>
              <ExternalLink className="w-3 h-3" />
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              Kho đề TOEIC 2026 / 2024
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Tham khảo giao diện luyện từng Part & thi thử 200 câu.
            </p>
          </a>

          <a
            href="https://study4.com/tests/toeic/"
            target="_blank"
            rel="noreferrer"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 p-4 text-left space-y-1.5 transition-colors"
          >
            <div className="text-xs font-black text-sky-600 dark:text-sky-400 inline-flex items-center gap-1">
              <span>STUDY4.COM</span>
              <ExternalLink className="w-3 h-3" />
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              Full Bộ ETS 2020–2024
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Tải thêm PDF/MP3 hợp pháp để tự nhập vào máy của bạn.
            </p>
          </a>

          <a
            href="https://iigvietnam.com/"
            target="_blank"
            rel="noreferrer"
            className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 p-4 text-left space-y-1.5 transition-colors"
          >
            <div className="text-xs font-black text-violet-600 dark:text-violet-400 inline-flex items-center gap-1">
              <span>IIG VIỆT NAM</span>
              <ExternalLink className="w-3 h-3" />
            </div>
            <div className="text-sm font-black text-slate-900 dark:text-white">
              Chuẩn thi CBT TOEIC (IIG)
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Quy định phòng thi máy tính & thao tác làm bài chính thức.
            </p>
          </a>
        </section>
      </div>
    );
  }

  // ==================== SPLIT PDF + MP3 STUDIO ====================
  return (
    <div className="space-y-4 min-w-0">
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStudioMode('library')}
                className="min-h-[34px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Thư viện Đề</span>
              </button>
              <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Monitor className="w-5 h-5 text-indigo-500" />
                <span>Phòng Đề PDF + MP3 ETS — Chấm & Giải Thích Tức Thì</span>
              </h2>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Mở PDF đề ETS + MP3 bên trái • Click A/B/C/D bên phải →{' '}
              <strong>Biết ngay đúng/sai & giải thích từng câu</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={activeSession?.id ?? ''}
              onChange={(e) => {
                setActiveSessionId(e.target.value);
                setPartFilter('all');
              }}
              aria-label="Chọn bộ đề CBT"
              className="min-h-[40px] max-w-[260px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-800 dark:text-slate-100"
            >
              {sessions.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title} ({s.slots.length} câu)
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowSetupModal((v) => !v)}
              className="min-h-[40px] px-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Nạp Key ETS mới</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSourcesPanel((v) => !v)}
              className="min-h-[40px] px-3 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-bold inline-flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Nguồn đề ETS</span>
            </button>
          </div>
        </div>

        {/* Scoreboard & mode */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() =>
                updateActiveSession((s) => ({ ...s, instantMode: !s.instantMode }))
              }
              className={`min-h-[36px] px-3 rounded-xl font-bold inline-flex items-center gap-1.5 border ${
                activeSession?.instantMode
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                  : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>
                {activeSession?.instantMode
                  ? 'Chấm & Giải thích NGAY từng câu'
                  : 'Chế độ Thi Thật'}
              </span>
            </button>

            {!activeSession?.instantMode && !activeSession?.submitted && (
              <button
                type="button"
                onClick={() => {
                  updateActiveSession((s) => ({ ...s, submitted: true }));
                  setTimerRunning(false);
                }}
                className="min-h-[36px] px-3.5 rounded-xl bg-rose-600 text-white font-bold"
              >
                Nộp bài ngay
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold">
              Đã làm: {stats.answered}/{stats.total}
            </span>
            <span className="px-2.5 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold">
              ✓ {stats.correct}
            </span>
            <span className="px-2.5 py-1.5 rounded-xl bg-rose-500/10 text-rose-700 dark:text-rose-300 font-bold">
              ✕ {stats.wrong}
            </span>
            <span className="px-2.5 py-1.5 rounded-xl bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-bold">
              L {stats.estL} • R {stats.estR} ({stats.estL + stats.estR})
            </span>

            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-mono font-bold inline-flex items-center gap-1"
            >
              <Clock className="w-3.5 h-3.5 text-indigo-500" />
              <span>{formatClock(elapsedSec)}</span>
            </button>

            <button
              type="button"
              onClick={handleResetCurrentSession}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            {sessions.length > 1 && activeSession && (
              <button
                type="button"
                onClick={() => handleDeleteSession(activeSession.id)}
                className="p-2 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {toast && (
          <div
            className={`rounded-2xl px-4 py-2.5 text-xs font-semibold border flex items-center gap-2 ${
              toast.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toast.text}</span>
          </div>
        )}
      </section>

      {showSourcesPanel && (
        <section className="rounded-3xl border border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <strong className="text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Info className="w-4 h-4 text-amber-500" />
              <span>File chuẩn trong 05_materials/</span>
            </strong>
            <button
              type="button"
              onClick={() => setShowSourcesPanel(false)}
              className="font-bold px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800"
            >
              Đóng
            </button>
          </div>
          <p className="text-slate-600 dark:text-slate-300">
            Đã cấu hình sẵn <code>ETS_Official_Sample_Test.pdf</code> và thư mục <code>ETS_Sample_Audio/*.wav</code> phục vụ cục bộ tại <code>/local-materials/*</code>.
          </p>
        </section>
      )}

      {showSetupModal && (
        <section className="rounded-3xl border border-indigo-500/35 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-lg space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              📥 Tạo bộ đề CBT mới từ Answer Key
            </h3>
            <button
              type="button"
              onClick={() => setShowSetupModal(false)}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800"
            >
              Đóng
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Tên bộ đề..."
                className="w-full min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>
            <div>
              <input
                type="number"
                min={1}
                max={200}
                value={newStartNum}
                onChange={(e) =>
                  setNewStartNum(Math.max(1, Math.min(200, Number(e.target.value) || 1)))
                }
                className="w-full min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <textarea
              rows={5}
              value={newAnswerKeyText}
              onChange={(e) => setNewAnswerKeyText(e.target.value)}
              placeholder="Dán Answer Key: 1.A 2.B 3.C..."
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono"
            />
            <textarea
              rows={5}
              value={newExplanationsText}
              onChange={(e) => setNewExplanationsText(e.target.value)}
              placeholder="Lời giải tùy chọn (101: ...)"
              className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleCreateSession}
              className="min-h-[40px] px-5 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Tạo & Làm ngay</span>
            </button>
          </div>
        </section>
      )}

      {/* SPLIT-SCREEN PDF + MP3 WORKSPACE */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <section className="xl:col-span-7 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col min-w-0">
          <div className="p-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/60">
            <div className="inline-flex rounded-xl bg-slate-200/70 dark:bg-slate-800 p-1">
              <button
                type="button"
                onClick={() => setLeftTab('exam')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
                  leftTab === 'exam'
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>PDF Đề Thi</span>
              </button>
              <button
                type="button"
                onClick={() => setLeftTab('solution')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 ${
                  leftTab === 'solution'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>PDF Giải thích</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {localPdfFiles.length > 0 && (
                <select
                  value={examPdfName}
                  onChange={(e) => {
                    const rel = localPdfFiles.find(
                      (f) => (f.split('/').pop() ?? f) === e.target.value
                    );
                    if (rel) {
                      setExamPdfUrl(`/local-materials/${encodeURI(rel)}`);
                      setExamPdfName(e.target.value);
                      setLeftTab('exam');
                    }
                  }}
                  aria-label="Chọn PDF trong 05_materials"
                  className="min-h-[36px] max-w-[180px] px-2.5 rounded-xl border border-indigo-500/30 bg-white dark:bg-slate-900 text-[11px] font-bold"
                >
                  {localPdfFiles.map((rel) => {
                    const base = rel.split('/').pop() ?? rel;
                    return (
                      <option key={rel} value={base}>
                        📁 {base}
                      </option>
                    );
                  })}
                </select>
              )}

              <label className="cursor-pointer min-h-[36px] px-3 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5" />
                <span>Mở PDF Đề</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleUploadExamPdf}
                  className="hidden"
                />
              </label>

              <label className="cursor-pointer min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold inline-flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                <span>PDF Giải</span>
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleUploadSolutionPdf}
                  className="hidden"
                />
              </label>

              <label className="cursor-pointer min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold inline-flex items-center gap-1.5">
                <FileAudio className="w-3.5 h-3.5 text-amber-500" />
                <span>Nạp MP3</span>
                <input
                  type="file"
                  accept="audio/*,.mp3,.wav,.m4a"
                  multiple
                  onChange={handleUploadAudioFiles}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {activeTrack && (
            <div className="px-3 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-indigo-500/5 space-y-2">
              <audio
                ref={audioRef}
                src={activeTrack.url}
                onTimeUpdate={(e) => setAudioTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => {
                  setAudioDuration(e.currentTarget.duration || 0);
                  e.currentTarget.playbackRate = audioSpeed;
                }}
                onEnded={() => setIsPlaying(false)}
                className="hidden"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Headphones className="w-4 h-4 text-indigo-500 shrink-0" />
                  <select
                    value={activeTrack.id}
                    onChange={(e) => {
                      setActiveTrackId(e.target.value);
                      setIsPlaying(false);
                    }}
                    className="max-w-[200px] text-xs font-bold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1"
                  >
                    {audioTracks.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] font-mono text-slate-500">
                    {formatClock(audioTime)} / {formatClock(audioDuration)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleSeekAudio(-5)}
                    className="px-2 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-[11px] font-bold"
                  >
                    -5s
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekAudio(-3)}
                    className="px-2 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-[11px] font-bold inline-flex items-center gap-0.5"
                  >
                    <SkipBack className="w-3 h-3" />
                    <span>3s</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleTogglePlayAudio}
                    className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Dừng' : 'Nghe'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSeekAudio(3)}
                    className="px-2 py-1 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-[11px] font-bold inline-flex items-center gap-0.5"
                  >
                    <span>3s</span>
                    <SkipForward className="w-3 h-3" />
                  </button>

                  <div className="inline-flex rounded-lg bg-slate-200/70 dark:bg-slate-800 p-0.5">
                    {([0.85, 1.0, 1.15, 1.25] as const).map((sp) => (
                      <button
                        key={sp}
                        type="button"
                        onClick={() => setAudioSpeed(sp)}
                        className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                          audioSpeed === sp
                            ? 'bg-indigo-600 text-white'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {sp}x
                      </button>
                    ))}
                  </div>

                  {currentSlot && (
                    <button
                      type="button"
                      onClick={handlePinAudioTimestamp}
                      className="px-2 py-1 rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[11px] font-bold inline-flex items-center gap-1"
                    >
                      <Bookmark className="w-3 h-3" />
                      <span>Gắn Q{currentSlot.num}</span>
                    </button>
                  )}
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={Math.max(1, audioDuration)}
                step={0.5}
                value={audioTime}
                onChange={(e) => handleSeekAudio(Number(e.target.value), true)}
                className="w-full h-1.5 accent-indigo-600 cursor-pointer"
              />
            </div>
          )}

          <div className="h-[480px] xl:h-[620px] bg-slate-100 dark:bg-slate-950 relative">
            {leftTab === 'exam' ? (
              examPdfUrl ? (
                <iframe
                  title={examPdfName || 'TOEIC Exam PDF'}
                  src={examPdfUrl}
                  className="w-full h-full border-0"
                />
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <FileText className="w-10 h-10 text-indigo-500" />
                  <p className="text-xs text-slate-500">
                    Mở file PDF đề thi từ máy tính hoặc thư mục <code>05_materials</code>.
                  </p>
                </div>
              )
            ) : solutionPdfUrl ? (
              <iframe
                title={solutionPdfName || 'TOEIC Solution PDF'}
                src={solutionPdfUrl}
                className="w-full h-full border-0"
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-6 text-center space-y-2">
                <BookOpen className="w-10 h-10 text-emerald-500" />
                <p className="text-xs text-slate-500">Chưa nạp PDF Giải thích riêng.</p>
              </div>
            )}
          </div>
        </section>

        <section className="xl:col-span-5 space-y-4 min-w-0">
          {currentSlot ? (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-indigo-600 text-white text-sm font-black">
                    Câu {currentSlot.num}
                  </span>
                  <span className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                    Part {currentSlot.part}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleToggleFlag}
                  className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1 border ${
                    currentSlot.flagged
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{currentSlot.flagged ? 'Đã gắn cờ' : 'Gắn cờ'}</span>
                </button>
              </div>

              <div className={`grid gap-2.5 ${optionLetters.length === 3 ? 'grid-cols-3' : 'grid-cols-4'}`}>
                {optionLetters.map((letter) => {
                  const isSelected = currentSlot.userLetter === letter;
                  const isCorrectOpt = letter === currentSlot.correctLetter;
                  let style =
                    'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700';
                  if (isCurrentRevealed) {
                    if (isCorrectOpt) style = 'bg-emerald-500 text-white border-emerald-500';
                    else if (isSelected) style = 'bg-rose-500 text-white border-rose-500';
                    else style = 'opacity-60 border-slate-200 dark:border-slate-800';
                  } else if (isSelected) {
                    style = 'bg-indigo-600 text-white border-indigo-600';
                  }

                  return (
                    <button
                      key={letter}
                      type="button"
                      onClick={() => handleSelectOption(letter)}
                      className={`min-h-[52px] rounded-2xl border-2 font-black text-lg flex flex-col items-center justify-center ${style}`}
                    >
                      <span>{letter}</span>
                    </button>
                  );
                })}
              </div>

              {isCurrentRevealed && (
                <div
                  className={`rounded-2xl p-3.5 border space-y-2.5 ${
                    isCurrentCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/30'
                      : 'bg-rose-500/10 border-rose-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-black">
                    {isCurrentCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-500" />
                    )}
                    <span>
                      {isCurrentCorrect
                        ? `ĐÚNG! (${currentSlot.correctLetter})`
                        : `SAI! Bạn chọn (${currentSlot.userLetter}) → Đáp án (${currentSlot.correctLetter})`}
                    </span>
                  </div>

                  <textarea
                    rows={2}
                    value={currentSlot.explanation}
                    onChange={(e) => handleUpdateExplanation(e.target.value)}
                    placeholder="Giải thích..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  />

                  <input
                    type="text"
                    value={currentSlot.userNote}
                    onChange={(e) => handleUpdateNote(e.target.value)}
                    placeholder="Ghi chú bẫy / Từ vựng mới..."
                    className="w-full min-h-[36px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs"
                  />

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyAiExplainPrompt}
                      className="min-h-[36px] px-3 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
                    >
                      <ClipboardCopy className="w-3.5 h-3.5" />
                      <span>Copy Prompt AI</span>
                    </button>

                    {!isCurrentCorrect && (
                      <button
                        type="button"
                        onClick={handleSaveSlotToFsrs}
                        className="min-h-[36px] px-3 rounded-xl bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5"
                      >
                        <Flame className="w-3.5 h-3.5" />
                        <span>
                          {currentSlot.savedToFsrs ? 'Đã lưu FSRS ✓' : 'Lưu vào Kho Lỗi'}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={currentFilteredIndex <= 0}
                  onClick={() => {
                    if (currentFilteredIndex > 0) {
                      setActiveQuestionNum(filteredSlots[currentFilteredIndex - 1].num);
                    }
                  }}
                  className="min-h-[40px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Trước</span>
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  {currentFilteredIndex + 1} / {filteredSlots.length}
                </span>
                <button
                  type="button"
                  disabled={currentFilteredIndex >= filteredSlots.length - 1}
                  onClick={() => {
                    if (currentFilteredIndex < filteredSlots.length - 1) {
                      setActiveQuestionNum(filteredSlots[currentFilteredIndex + 1].num);
                    }
                  }}
                  className="min-h-[40px] px-3.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 inline-flex items-center gap-1"
                >
                  <span>Tiếp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center">
              <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto" />
              <div className="text-sm font-bold mt-2">Không có câu hỏi khớp bộ lọc</div>
            </div>
          )}

          {/* Question Navigator */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setPartFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                  partFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-100 dark:bg-slate-800'
                }`}
              >
                Tất cả ({activeSession?.slots.length ?? 0})
              </button>
              {PART_RANGES.map((pr) => {
                const cnt =
                  activeSession?.slots.filter((s) => s.part === pr.part).length ?? 0;
                if (cnt === 0) return null;
                return (
                  <button
                    key={pr.part}
                    type="button"
                    onClick={() => setPartFilter(pr.part)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${
                      partFilter === pr.part
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800'
                    }`}
                  >
                    P{pr.part} ({cnt})
                  </button>
                );
              })}
            </div>

            <div className="max-h-[240px] overflow-y-auto pr-1">
              <div className="grid grid-cols-6 sm:grid-cols-8 xl:grid-cols-7 gap-1.5">
                {filteredSlots.map((slot) => {
                  const isActive = currentSlot?.num === slot.num;
                  const revealed =
                    slot.userLetter !== null &&
                    (activeSession?.instantMode || activeSession?.submitted);
                  const right = revealed && slot.userLetter === slot.correctLetter;
                  const wrong = revealed && slot.userLetter !== slot.correctLetter;

                  let cellClass = 'bg-slate-100 dark:bg-slate-800 border-transparent';
                  if (right)
                    cellClass = 'bg-emerald-500/20 text-emerald-700 border-emerald-500/40';
                  else if (wrong)
                    cellClass = 'bg-rose-500/20 text-rose-700 border-rose-500/40';
                  else if (slot.userLetter !== null)
                    cellClass = 'bg-indigo-500/20 text-indigo-700 border-indigo-500/40';

                  return (
                    <button
                      key={slot.num}
                      type="button"
                      onClick={() => setActiveQuestionNum(slot.num)}
                      className={`h-9 rounded-lg text-xs font-bold border ${cellClass} ${
                        isActive ? 'ring-2 ring-indigo-500' : ''
                      }`}
                    >
                      {slot.num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
