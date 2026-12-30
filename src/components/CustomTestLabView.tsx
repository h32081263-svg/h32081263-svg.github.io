import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ClipboardCopy,
  Database,
  Download,
  FileAudio,
  FileJson,
  FileSpreadsheet,
  FileText,
  FolderUp,
  Image as ImageIcon,
  Layers,
  Monitor,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ALL_PARTS,
  CustomTestLabViewProps,
  CustomTestPackage,
  ErrorCategory,
  PartNumber,
  ToeicQuestion,
} from '../types/toeic';
import {
  exportBackupJson,
  exportErrorLogCsv,
  exportStudyLogCsv,
} from '../engine/storage';
import {
  deleteCustomPackage as dbDeleteCustomPackage,
  listCustomPackages as dbListCustomPackages,
  saveCustomPackage as dbSaveCustomPackage,
  saveMediaBlob,
} from '../engine/mediaDb';

interface AudioBookmark {
  id: string;
  timeSec: number;
  label: string;
}

interface StagedMediaFile {
  blobId: string;
  kind: 'audio' | 'image';
  name: string;
  sizeBytes: number;
}

const SAMPLE_ETS_JSON = {
  title: 'Custom Practice Pack #1',
  questions: [
    {
      id: 'CUST-P1-01',
      part: 1,
      questionNumber: 1,
      sourceType: 'User-Imported-ETS',
      subType: 'Photo Description',
      difficulty: 2,
      prompt: 'Look at the picture and listen to the four statements.',
      transcript:
        '(A) A technician is inspecting a printer.\n(B) Boxes are being stacked near a door.\n(C) A woman is wearing a safety helmet.\n(D) Chairs are arranged around a conference table.',
      options: [
        'A technician is inspecting a printer.',
        'Boxes are being stacked near a door.',
        'A woman is wearing a safety helmet.',
        'Chairs are arranged around a conference table.',
      ],
      correctIndex: 0,
      explanationVi: 'Kỹ thuật viên đang kiểm tra máy in trong văn phòng.',
      optionReasonsVi: [
        'Đúng — mô tả chính xác người đang kiểm tra máy in.',
        'Sai — bẫy being + V3 khi không có người xếp hộp.',
        'Sai — không có người đội mũ bảo hộ.',
        'Sai — không phải phòng họp.',
      ],
      trapTag: 'Bẫy being + V3',
      errorCategory: 'Listening Comprehension',
      targetSeconds: 18,
    },
    {
      id: 'CUST-P5-101',
      part: 5,
      questionNumber: 101,
      sourceType: 'User-Imported-ETS',
      subType: 'Word Form',
      difficulty: 2,
      prompt: 'The revised budget must be submitted _______ by Friday afternoon.',
      options: ['prompt', 'promptly', 'promptness', 'prompted'],
      correctIndex: 1,
      explanationVi: 'Cần trạng từ (promptly) bổ nghĩa cho động từ bị động "be submitted".',
      optionReasonsVi: [
        'Tính từ/động từ — không bổ nghĩa cho động từ submitted.',
        'Đúng! Trạng từ "promptly" (kịp thời) bổ nghĩa cho "be submitted".',
        'Danh từ — sai từ loại.',
        'V-ed — không phù hợp vị trí bổ nghĩa cách thức.',
      ],
      trapTag: 'Action Verb + Adverb',
      errorCategory: 'Grammar',
      targetSeconds: 20,
    },
  ],
};

const SAMPLE_CSV_TEMPLATE = [
  'id,part,questionNumber,prompt,optionA,optionB,optionC,optionD,correctAnswer,explanationVi,transcript,passageTitle,passageText,audioFile,imageFile,trapTag,errorCategory',
  'CUST-CSV-01,1,1,"Look at the picture and choose the best description.","A man is reading a blueprint.","A table is being wiped.","Tools are stored in a cabinet.","Passengers are boarding a train.",A,"Người đàn ông đang đọc bản vẽ kỹ thuật.","(A) A man is reading a blueprint. (B) A table is being wiped. (C) Tools are stored in a cabinet. (D) Passengers are boarding a train.",,,CUST-CSV-01.mp3,CUST-CSV-01.png,"Action vs State","Listening Comprehension"',
  'CUST-CSV-02,2,7,"Where can I pick up the conference badge?","Check at the registration desk.","Yes, the badge is blue.","At four o\'clock tomorrow.",,"A","Câu trả lời gián tiếp Part 2: chỉ ra quầy đăng ký.","Where can I pick up the conference badge?",,,CUST-CSV-02.wav,,"Indirect Answer","Listening Comprehension"',
  'CUST-CSV-03,5,101,"All staff must adhere to the updated _______ guidelines.","reimburse","reimbursable","reimbursement","reimbursing",C,"Cụm danh từ ghép chuẩn TOEIC: reimbursement guidelines.",,, , ,"Compound Noun","Grammar"',
].join('\n');

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function stripExt(name: string): string {
  return name.replace(/\.[^/.]+$/, '').trim().toLowerCase();
}

function normalizeKey(str: string): string {
  return str.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
}

/**
 * Parse RFC-4180 CSV text into rows of string cells.
 */
function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const cleanText = csvText.replace(/^\uFEFF/, '');

  for (let i = 0; i < cleanText.length; i++) {
    const ch = cleanText[i];
    const next = cleanText[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentCell += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentCell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentCell);
      currentCell = '';
    } else if (ch === '\r' && next === '\n') {
      currentRow.push(currentCell);
      if (currentRow.some((c) => c.trim().length > 0)) rows.push(currentRow);
      currentRow = [];
      currentCell = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      currentRow.push(currentCell);
      if (currentRow.some((c) => c.trim().length > 0)) rows.push(currentRow);
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += ch;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell);
    if (currentRow.some((c) => c.trim().length > 0)) rows.push(currentRow);
  }

  return rows;
}

function parseCorrectIndexFromValue(raw: unknown, optionsLength: number): number {
  if (typeof raw === 'number' && Number.isFinite(raw)) {
    return Math.min(Math.max(0, optionsLength - 1), Math.max(0, Math.round(raw)));
  }
  const str = String(raw ?? '').trim().toUpperCase();
  const letterIdx = ['A', 'B', 'C', 'D'].indexOf(str);
  if (letterIdx >= 0 && letterIdx < optionsLength) return letterIdx;
  const num = Number(str);
  if (Number.isFinite(num)) {
    return Math.min(Math.max(0, optionsLength - 1), Math.max(0, Math.round(num)));
  }
  return 0;
}

function matchMediaToQuestion(
  q: ToeicQuestion,
  explicitHint: string | undefined,
  mediaList: StagedMediaFile[],
  kind: 'audio' | 'image'
): StagedMediaFile | undefined {
  const candidates = mediaList.filter((m) => m.kind === kind);
  if (candidates.length === 0) return undefined;

  if (explicitHint && explicitHint.trim()) {
    const hintLower = explicitHint.trim().toLowerCase();
    const hintBase = stripExt(hintLower);
    const hintNorm = normalizeKey(hintBase);
    const direct = candidates.find(
      (m) =>
        m.name.toLowerCase() === hintLower ||
        stripExt(m.name) === hintBase ||
        normalizeKey(stripExt(m.name)) === hintNorm
    );
    if (direct) return direct;
  }

  // Match by Question ID (exact or substring)
  const qIdLower = q.id.toLowerCase();
  const qIdNorm = normalizeKey(q.id);
  const byId = candidates.find((m) => {
    const base = stripExt(m.name);
    const baseNorm = normalizeKey(base);
    return base === qIdLower || baseNorm === qIdNorm || baseNorm.includes(qIdNorm);
  });
  if (byId) return byId;

  // Match by questionNumber (e.g. Q1, q01, _1.)
  if (q.questionNumber !== undefined) {
    const qNum = String(q.questionNumber);
    const qPad = qNum.padStart(2, '0');
    const qPad3 = qNum.padStart(3, '0');
    const re = new RegExp(`(^|[^0-9])q?0*(${qNum}|${qPad}|${qPad3})([^0-9]|$)`, 'i');
    const byNum = candidates.find((m) => re.test(stripExt(m.name)));
    if (byNum) return byNum;
  }

  return undefined;
}

export const CustomTestLabView: React.FC<CustomTestLabViewProps> = ({
  state,
  allQuestions,
  customPackages: propPackages,
  onImportCustom,
  onSaveCustomPackage,
  onDeleteCustom,
  onDeleteCustomPackage,
  onLaunchPackageCbt,
  onStartSprint,
  onImportBackup,
  onResetState,
}) => {
  const [activeTab, setActiveTab] = useState<'packages' | 'ets' | 'sync'>('packages');

  // Local fallback package list if parent hasn't hydrated propPackages yet
  const [localPackages, setLocalPackages] = useState<CustomTestPackage[]>([]);
  useEffect(() => {
    if (propPackages !== undefined) return;
    dbListCustomPackages()
      .then((list) => setLocalPackages(list))
      .catch(() => setLocalPackages([]));
  }, [propPackages]);

  const effectivePackages = propPackages ?? localPackages;

  // Package Importer State (JSON / CSV + Multi-file Audio & Images in IndexedDB)
  const [pkgTitle, setPkgTitle] = useState('Bộ Đề Tự Nhập #1');
  const [pkgText, setPkgText] = useState('');
  const [pkgFormat, setPkgFormat] = useState<'auto' | 'json' | 'csv'>('auto');
  const [stagedMedia, setStagedMedia] = useState<StagedMediaFile[]>([]);
  const [isSavingPkg, setIsSavingPkg] = useState(false);

  // Quick Answer Key importer state
  const [testTitle, setTestTitle] = useState('ETS 2024 - Test 1');
  const [selectedPart, setSelectedPart] = useState<PartNumber>(5);
  const [answerKeyText, setAnswerKeyText] = useState('1:B, 2:A, 3:C, 4:D, 5:B');
  const [notesText, setNotesText] = useState('');
  const [audioFileName, setAudioFileName] = useState('');
  const [audioBlobId, setAudioBlobId] = useState<string | null>(null);
  const [audioObjectUrl, setAudioObjectUrl] = useState<string | null>(null);
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0);
  const [bookmarks, setBookmarks] = useState<AudioBookmark[]>([]);
  const [bookmarkLabel, setBookmarkLabel] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [imageBlobId, setImageBlobId] = useState<string | null>(null);
  const [imageFileName, setImageFileName] = useState('');
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Sync / Backup state
  const [backupPaste, setBackupPaste] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = audioSpeed;
    }
  }, [audioSpeed]);

  const showToast = (type: 'success' | 'error', text: string) => {
    setFeedbackBanner({ type, text });
    window.setTimeout(() => {
      setFeedbackBanner((cur) => (cur?.text === text ? null : cur));
    }, 5500);
  };

  // Multi-file media staging into IndexedDB
  const handleStageMediaFiles = async (
    e: React.ChangeEvent<HTMLInputElement>,
    kind: 'audio' | 'image'
  ) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const added: StagedMediaFile[] = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const id = `media-${kind}-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`;
      await saveMediaBlob(
        id,
        kind,
        file.name,
        file.type || (kind === 'audio' ? 'audio/mpeg' : 'image/png'),
        file
      );
      added.push({
        blobId: id,
        kind,
        name: file.name,
        sizeBytes: file.size,
      });
    }

    setStagedMedia((prev) => {
      const byName = new Map(prev.map((item) => [`${item.kind}:${item.name}`, item]));
      for (const item of added) {
        byName.set(`${item.kind}:${item.name}`, item);
      }
      return Array.from(byName.values());
    });

    showToast(
      'success',
      `Đã lưu ${added.length} file ${kind === 'audio' ? 'âm thanh' : 'hình ảnh'} vào IndexedDB (tự khớp theo tên file hoặc ID câu hỏi).`
    );
    e.target.value = '';
  };

  const handlePackageDataFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isCsv = file.name.toLowerCase().endsWith('.csv');
    if (isCsv) setPkgFormat('csv');
    else if (file.name.toLowerCase().endsWith('.json')) setPkgFormat('json');

    if (!pkgTitle.trim() || pkgTitle === 'Bộ Đề Tự Nhập #1') {
      setPkgTitle(file.name.replace(/\.[^/.]+$/, ''));
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPkgText(reader.result);
        showToast(
          'success',
          `Đã nạp nội dung "${file.name}" (${isCsv ? 'CSV' : 'JSON'}). Bấm "Lưu Bộ Đề vào IndexedDB" để hoàn tất.`
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const parsePackageQuestions = (
    rawText: string,
    formatHint: 'auto' | 'json' | 'csv',
    mediaFiles: StagedMediaFile[]
  ): { questions: ToeicQuestion[]; sourceFormat: 'json' | 'csv'; parsedTitle?: string; matchedMedia: Record<string, string> } => {
    const trimmed = rawText.trim();
    if (!trimmed) {
      throw new Error('Vui lòng dán hoặc chọn file JSON / CSV trước khi nạp bộ đề.');
    }

    const detectedFormat: 'json' | 'csv' =
      formatHint !== 'auto'
        ? formatHint
        : trimmed.startsWith('[') || trimmed.startsWith('{')
          ? 'json'
          : 'csv';

    const matchedMedia: Record<string, string> = {};
    const parsedQuestions: ToeicQuestion[] = [];
    let parsedTitle: string | undefined;

    if (detectedFormat === 'json') {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && typeof parsed.title === 'string') {
        parsedTitle = parsed.title;
      }
      const arr = Array.isArray(parsed) ? parsed : parsed?.questions;
      if (!Array.isArray(arr) || arr.length === 0) {
        throw new Error('JSON phải là một mảng câu hỏi hoặc object chứa trường "questions".');
      }

      arr.forEach((rawItem: Record<string, unknown>, idx: number) => {
        const partNum = ([1, 2, 3, 4, 5, 6, 7].includes(Number(rawItem.part))
          ? Number(rawItem.part)
          : 5) as PartNumber;
        const options =
          Array.isArray(rawItem.options) && rawItem.options.length >= 2
            ? rawItem.options.map(String)
            : partNum === 2
              ? ['Option A', 'Option B', 'Option C']
              : ['Option A', 'Option B', 'Option C', 'Option D'];
        const correctIndex = parseCorrectIndexFromValue(
          rawItem.correctIndex ?? rawItem.correctAnswer,
          options.length
        );
        const qId = rawItem.id ? String(rawItem.id) : `CUST-JSON-${Date.now()}-${idx + 1}`;
        const qNumber =
          rawItem.questionNumber !== undefined ? Number(rawItem.questionNumber) : idx + 1;

        const baseQ: ToeicQuestion = {
          id: qId,
          part: partNum,
          questionNumber: Number.isFinite(qNumber) ? qNumber : idx + 1,
          sourceType: 'User-Imported-ETS',
          subType: rawItem.subType ? String(rawItem.subType) : `Part ${partNum} Custom`,
          difficulty: ([1, 2, 3].includes(Number(rawItem.difficulty))
            ? Number(rawItem.difficulty)
            : 2) as 1 | 2 | 3,
          groupId: rawItem.groupId ? String(rawItem.groupId) : undefined,
          passageTitle: rawItem.passageTitle ? String(rawItem.passageTitle) : undefined,
          passageTexts: Array.isArray(rawItem.passageTexts)
            ? (rawItem.passageTexts as ToeicQuestion['passageTexts'])
            : undefined,
          transcript: rawItem.transcript ? String(rawItem.transcript) : undefined,
          transcriptLines: Array.isArray(rawItem.transcriptLines)
            ? (rawItem.transcriptLines as ToeicQuestion['transcriptLines'])
            : undefined,
          svgVisual: rawItem.svgVisual ? String(rawItem.svgVisual) : undefined,
          prompt: rawItem.prompt ? String(rawItem.prompt) : `Custom Question #${idx + 1}`,
          signalHtml: rawItem.signalHtml ? String(rawItem.signalHtml) : undefined,
          options,
          correctIndex,
          explanationVi: rawItem.explanationVi
            ? String(rawItem.explanationVi)
            : 'Xem đối chiếu đáp án chuẩn từ bộ đề tự nhập.',
          optionReasonsVi:
            Array.isArray(rawItem.optionReasonsVi) && rawItem.optionReasonsVi.length === options.length
              ? rawItem.optionReasonsVi.map(String)
              : options.map((_, oIdx) =>
                  oIdx === correctIndex ? 'Đáp án đúng.' : 'Phương án nhiễu.'
                ),
          trapTag: rawItem.trapTag ? String(rawItem.trapTag) : 'Custom Package',
          errorCategory: (rawItem.errorCategory as ErrorCategory) || 'Vocabulary',
          targetSeconds: Number(rawItem.targetSeconds ?? (partNum <= 2 ? 15 : 25)),
          audioUrl: rawItem.audioUrl ? String(rawItem.audioUrl) : undefined,
          audioBlobId: rawItem.audioBlobId ? String(rawItem.audioBlobId) : undefined,
          imageBlobId: rawItem.imageBlobId ? String(rawItem.imageBlobId) : undefined,
          trapComparison: rawItem.trapComparison as ToeicQuestion['trapComparison'],
        };

        const matchedAudio = matchMediaToQuestion(
          baseQ,
          (rawItem.audioFile as string | undefined) ?? (rawItem.audioUrl as string | undefined),
          mediaFiles,
          'audio'
        );
        if (matchedAudio) {
          baseQ.audioBlobId = matchedAudio.blobId;
          matchedMedia[matchedAudio.name] = matchedAudio.blobId;
          matchedMedia[baseQ.id] = matchedAudio.blobId;
        }

        const matchedImage = matchMediaToQuestion(
          baseQ,
          (rawItem.imageFile as string | undefined) ?? (rawItem.imageUrl as string | undefined),
          mediaFiles,
          'image'
        );
        if (matchedImage) {
          baseQ.imageBlobId = matchedImage.blobId;
          matchedMedia[matchedImage.name] = matchedImage.blobId;
        }

        parsedQuestions.push(baseQ);
      });
    } else {
      // CSV parsing
      const rows = parseCsvRows(trimmed);
      if (rows.length < 2) {
        throw new Error('File CSV cần có dòng tiêu đề và ít nhất 1 dòng câu hỏi.');
      }

      const headers = rows[0].map((h) => h.trim().toLowerCase());
      const colIdx = (aliases: string[]): number => {
        for (const a of aliases) {
          const i = headers.indexOf(a.toLowerCase());
          if (i >= 0) return i;
        }
        return -1;
      };

      const iId = colIdx(['id', 'questionid']);
      const iPart = colIdx(['part']);
      const iQNum = colIdx(['questionnumber', 'qnum', 'number']);
      const iPrompt = colIdx(['prompt', 'question']);
      const iOptA = colIdx(['optiona', 'a']);
      const iOptB = colIdx(['optionb', 'b']);
      const iOptC = colIdx(['optionc', 'c']);
      const iOptD = colIdx(['optiond', 'd']);
      const iCorrect = colIdx(['correctanswer', 'correctindex', 'answer', 'key']);
      const iExp = colIdx(['explanationvi', 'explanation']);
      const iTrans = colIdx(['transcript']);
      const iPassTitle = colIdx(['passagetitle']);
      const iPassText = colIdx(['passagetext', 'passage']);
      const iAudio = colIdx(['audiofile', 'audiourl', 'audio']);
      const iImage = colIdx(['imagefile', 'imageurl', 'image']);
      const iTrap = colIdx(['traptag', 'trap']);
      const iCat = colIdx(['errorcategory', 'category']);

      for (let r = 1; r < rows.length; r++) {
        const row = rows[r];
        const cell = (idx: number) => (idx >= 0 ? (row[idx] ?? '').trim() : '');
        const rawPart = Number(cell(iPart) || 5);
        const partNum = ([1, 2, 3, 4, 5, 6, 7].includes(rawPart) ? rawPart : 5) as PartNumber;

        const opts = [cell(iOptA), cell(iOptB), cell(iOptC), cell(iOptD)].filter(Boolean);
        const options =
          opts.length >= 2
            ? opts
            : partNum === 2
              ? ['Option A', 'Option B', 'Option C']
              : ['Option A', 'Option B', 'Option C', 'Option D'];

        const correctIndex = parseCorrectIndexFromValue(cell(iCorrect), options.length);
        const qId = cell(iId) || `CUST-CSV-${Date.now()}-${r}`;
        const qNumberRaw = Number(cell(iQNum));
        const qNumber = Number.isFinite(qNumberRaw) && qNumberRaw > 0 ? qNumberRaw : r;
        const passageTitle = cell(iPassTitle) || undefined;
        const passageText = cell(iPassText);

        const baseQ: ToeicQuestion = {
          id: qId,
          part: partNum,
          questionNumber: qNumber,
          sourceType: 'User-Imported-ETS',
          subType: `CSV Part ${partNum}`,
          difficulty: 2,
          passageTitle,
          passageTexts: passageText
            ? [{ label: passageTitle || `Đoạn văn #${r}`, content: passageText }]
            : undefined,
          transcript: cell(iTrans) || undefined,
          prompt: cell(iPrompt) || `Câu hỏi CSV #${qNumber}`,
          options,
          correctIndex,
          explanationVi:
            cell(iExp) || `Đáp án đúng là (${['A', 'B', 'C', 'D'][correctIndex]}).`,
          optionReasonsVi: options.map((_, oIdx) =>
            oIdx === correctIndex ? 'Đáp án đúng theo file CSV.' : 'Phương án nhiễu.'
          ),
          trapTag: cell(iTrap) || 'CSV Imported',
          errorCategory: (cell(iCat) as ErrorCategory) || (partNum <= 4 ? 'Listening Comprehension' : 'Reading Speed'),
          targetSeconds: partNum <= 2 ? 15 : partNum <= 5 ? 22 : 40,
        };

        const matchedAudio = matchMediaToQuestion(baseQ, cell(iAudio), mediaFiles, 'audio');
        if (matchedAudio) {
          baseQ.audioBlobId = matchedAudio.blobId;
          matchedMedia[matchedAudio.name] = matchedAudio.blobId;
          matchedMedia[baseQ.id] = matchedAudio.blobId;
        }

        const matchedImage = matchMediaToQuestion(baseQ, cell(iImage), mediaFiles, 'image');
        if (matchedImage) {
          baseQ.imageBlobId = matchedImage.blobId;
          matchedMedia[matchedImage.name] = matchedImage.blobId;
        }

        parsedQuestions.push(baseQ);
      }
    }

    return { questions: parsedQuestions, sourceFormat: detectedFormat, parsedTitle, matchedMedia };
  };

  const handleSavePackage = async () => {
    setIsSavingPkg(true);
    try {
      const { questions, sourceFormat, parsedTitle, matchedMedia } = parsePackageQuestions(
        pkgText,
        pkgFormat,
        stagedMedia
      );

      const pkgId = `pkg-${Date.now()}`;
      const taggedQuestions = questions.map((q) => ({ ...q, testId: pkgId }));
      const pkg: CustomTestPackage = {
        id: pkgId,
        title: pkgTitle.trim() || parsedTitle || `Bộ đề ${sourceFormat.toUpperCase()} (${taggedQuestions.length} câu)`,
        sourceFormat,
        createdAt: new Date().toISOString(),
        questions: taggedQuestions,
        mediaMap: matchedMedia,
      };

      if (onSaveCustomPackage) {
        await onSaveCustomPackage(pkg);
      } else {
        await dbSaveCustomPackage(pkg);
        setLocalPackages((prev) => [pkg, ...prev]);
      }

      onImportCustom(taggedQuestions);
      setPkgText('');
      setStagedMedia([]);

      const matchedAudioCount = taggedQuestions.filter((q) => Boolean(q.audioBlobId)).length;
      const matchedImgCount = taggedQuestions.filter((q) => Boolean(q.imageBlobId)).length;
      showToast(
        'success',
        `Đã lưu bộ đề "${pkg.title}" (${taggedQuestions.length} câu, khớp ${matchedAudioCount} audio & ${matchedImgCount} ảnh) vào IndexedDB!`
      );
    } catch (err) {
      showToast(
        'error',
        `Lỗi nhập bộ đề: ${err instanceof Error ? err.message : 'Định dạng không hợp lệ.'}`
      );
    } finally {
      setIsSavingPkg(false);
    }
  };

  const handleDeletePackage = async (pkgId: string) => {
    if (onDeleteCustomPackage) {
      await onDeleteCustomPackage(pkgId);
    } else {
      await dbDeleteCustomPackage(pkgId);
      setLocalPackages((prev) => prev.filter((p) => p.id !== pkgId));
    }
    showToast('success', 'Đã xóa bộ đề và dọn dẹp file media liên quan trong IndexedDB.');
  };

  const handleLaunchPackage = (pkg: CustomTestPackage, mode: 'practice' | 'exam') => {
    if (onLaunchPackageCbt) {
      onLaunchPackageCbt(pkg, mode);
    } else {
      onImportCustom(pkg.questions);
      onStartSprint({
        mode: 'custom-ets',
        count: pkg.questions.length,
        instantFeedback: mode === 'practice',
        timed: mode === 'exam',
      });
    }
  };

  // Legacy Quick Answer Key + Single Local Audio handlers (now also backed by IndexedDB!)
  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (audioObjectUrl) URL.revokeObjectURL(audioObjectUrl);
    const url = URL.createObjectURL(file);
    const bId = `ets-quick-audio-${Date.now()}`;
    await saveMediaBlob(bId, 'audio', file.name, file.type || 'audio/mpeg', file);
    setAudioBlobId(bId);
    setAudioObjectUrl(url);
    setAudioFileName(file.name);
    showToast(
      'success',
      `Đã lưu audio "${file.name}" vào IndexedDB. Bạn có thể gắn bookmark & chỉnh tốc độ!`
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const bId = `ets-quick-img-${Date.now()}`;
    await saveMediaBlob(bId, 'image', file.name, file.type || 'image/png', file);
    setImageBlobId(bId);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImagePreviewUrl(reader.result);
        setImageFileName(file.name);
        showToast('success', `Đã lưu ảnh/tài liệu "${file.name}" vào IndexedDB.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddBookmark = () => {
    const curSec = audioRef.current?.currentTime ?? 0;
    const label = bookmarkLabel.trim() || `Mốc ${formatClock(curSec)}`;
    setBookmarks((prev) => [...prev, { id: `${Date.now()}`, timeSec: curSec, label }]);
    setBookmarkLabel('');
  };

  const handleSeekBookmark = (timeSec: number) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = timeSec;
    audioRef.current.playbackRate = audioSpeed;
    void audioRef.current.play();
  };

  const handleParseAnswerKey = () => {
    const tokens = answerKeyText
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const parsed: { num: string; letter: string }[] = [];
    for (const token of tokens) {
      const m = token.match(/^(\d+)\s*[:.\-\s)]\s*([A-Da-d])$/);
      if (m) {
        parsed.push({ num: m[1], letter: m[2].toUpperCase() });
      }
    }

    if (parsed.length === 0) {
      showToast(
        'error',
        'Không đọc được Answer Key. Hãy dùng định dạng như: 1:B, 2:A, 3:C, 4:D (hoặc mỗi dòng 1 câu).'
      );
      return;
    }

    const noteLines = notesText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const safeSlug =
      testTitle
        .trim()
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 18) || 'ETS';

    const letters = selectedPart === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];

    const generated: ToeicQuestion[] = parsed.map((entry, idx) => {
      let correctIndex = letters.indexOf(entry.letter);
      if (correctIndex === -1) correctIndex = 0;

      const qId = `ETS-${safeSlug}-P${selectedPart}-Q${entry.num}`;
      const customNote = noteLines[idx] ?? '';
      const options = letters.map((lt) =>
        selectedPart <= 2
          ? `Phương án (${lt}) — Đối chiếu sách/audio ETS`
          : `Đáp án (${lt}) trong đề ${testTitle}`
      );

      return {
        id: qId,
        part: selectedPart,
        questionNumber: Number(entry.num) || idx + 1,
        sourceType: 'User-Imported-ETS',
        subType: `${testTitle} • Câu ${entry.num}`,
        difficulty: 2,
        passageTitle: testTitle,
        passageTexts: notesText.trim()
          ? [{ label: 'Ghi chú / Đề PDF dán kèm', content: notesText.trim() }]
          : undefined,
        audioBlobId: audioBlobId ?? undefined,
        imageBlobId: imageBlobId ?? undefined,
        svgVisual: imagePreviewUrl
          ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><image href="${imagePreviewUrl}" width="400" height="220" preserveAspectRatio="xMidYMid meet"/></svg>`
          : undefined,
        prompt:
          customNote ||
          `${testTitle} — Part ${selectedPart} • Câu ${entry.num} (Mở sách/PDF và chọn đáp án của bạn)`,
        options,
        correctIndex,
        explanationVi: `Đáp án chuẩn từ Answer Key bạn nạp là (${letters[correctIndex]}). Hãy mở lại lời giải hoặc nghe lặp audio tại mốc câu ${entry.num} để ghi nhớ bẫy!`,
        optionReasonsVi: letters.map((lt, oIdx) =>
          oIdx === correctIndex
            ? `Đáp án đúng (${lt}) theo Answer Key đề ${testTitle}.`
            : `Không khớp Answer Key (đáp án đúng là ${letters[correctIndex]}).`
        ),
        trapTag: `Đề thực chiến ${testTitle}`,
        errorCategory: selectedPart <= 4 ? 'Listening Comprehension' : 'Reading Speed',
        targetSeconds: selectedPart === 5 ? 20 : selectedPart <= 2 ? 15 : 40,
      };
    });

    onImportCustom(generated);
    showToast(
      'success',
      `Đã nạp thành công ${generated.length} câu từ "${testTitle}" (Part ${selectedPart})!`
    );
  };

  const handleCopyBackup = async () => {
    try {
      const json = exportBackupJson(state, effectivePackages);
      await navigator.clipboard.writeText(json);
      showToast('success', 'Đã sao chép toàn bộ dữ liệu Backup JSON vào bộ nhớ tạm!');
    } catch {
      showToast('error', 'Trình duyệt không hỗ trợ copy tự động. Hãy dùng nút Tải file Backup.');
    }
  };

  const handleRestoreBackupText = () => {
    if (!backupPaste.trim()) {
      showToast('error', 'Vui lòng dán chuỗi JSON Backup trước khi khôi phục.');
      return;
    }
    try {
      onImportBackup(backupPaste);
      setBackupPaste('');
      showToast(
        'success',
        'Khôi phục dữ liệu thành công! Toàn bộ XP, Streak, FSRS & Bộ đề đã đồng bộ.'
      );
    } catch (err) {
      showToast(
        'error',
        err instanceof Error ? err.message : 'Chuỗi JSON backup không hợp lệ.'
      );
    }
  };

  const handleRestoreBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        try {
          onImportBackup(reader.result);
          showToast('success', `Đã đồng bộ thành công từ file "${file.name}"!`);
        } catch (err) {
          showToast(
            'error',
            err instanceof Error ? err.message : 'File backup không đúng định dạng.'
          );
        }
      }
    };
    reader.readAsText(file);
  };

  const stagedAudioCount = useMemo(
    () => stagedMedia.filter((m) => m.kind === 'audio').length,
    [stagedMedia]
  );
  const stagedImageCount = useMemo(
    () => stagedMedia.filter((m) => m.kind === 'image').length,
    [stagedMedia]
  );

  return (
    <div className="space-y-5 min-w-0">
      {/* Header + Sub-tabs */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <FolderUp className="w-5 h-5 text-indigo-500" />
              <span>Kho Tự Nhập (JSON / CSV + MP3/WAV + Ảnh) & Đồng Bộ</span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Nạp bộ đề của riêng bạn từ laptop — lưu bền vững cả file Audio & Hình ảnh trong{' '}
              <strong>IndexedDB</strong> để thi thử CBT hoàn toàn ngoại tuyến.
            </p>
          </div>

          <div className="inline-flex flex-wrap rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'packages'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Bộ Đề Tự Nhập ({effectivePackages.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('ets')}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'ets'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <FileAudio className="w-3.5 h-3.5" />
              <span>Answer Key Nhanh ({state.customQuestions.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('sync')}
              className={`min-h-[38px] px-3.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'sync'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Backup & CSV</span>
            </button>
          </div>
        </div>

        {feedbackBanner && (
          <div
            className={`rounded-2xl px-4 py-3 text-xs sm:text-sm font-semibold border flex items-center gap-2 animate-slide-up ${
              feedbackBanner.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
            }`}
          >
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{feedbackBanner.text}</span>
          </div>
        )}
      </section>

      {/* TAB 1: STRUCTURED PACKAGE IMPORTER (JSON & CSV + MULTI-FILE AUDIO/IMAGE IN INDEXEDDB) */}
      {activeTab === 'packages' && (
        <div className="space-y-5">
          {/* Import Card */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-500" />
                  <span>Nhập Bộ Đề JSON / CSV + File Audio & Hình Ảnh Local</span>
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  Đặt tên file audio/ảnh trùng ID câu hỏi (VD: <code className="font-mono">CUST-CSV-01.mp3</code> hoặc <code className="font-mono">Q1.wav</code>) để hệ thống tự động ghép vào từng câu!
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(
                      'toeic_custom_template.json',
                      JSON.stringify(SAMPLE_ETS_JSON, null, 2),
                      'application/json'
                    )
                  }
                  className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-indigo-500"
                >
                  <FileJson className="w-3.5 h-3.5 text-violet-500" />
                  <span>Tải mẫu JSON</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerDownload(
                      'toeic_custom_template.csv',
                      SAMPLE_CSV_TEMPLATE,
                      'text/csv;charset=utf-8'
                    )
                  }
                  className="min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-emerald-500"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Tải mẫu CSV</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tên bộ đề
                </label>
                <input
                  type="text"
                  value={pkgTitle}
                  onChange={(e) => setPkgTitle(e.target.value)}
                  placeholder="VD: Đề Tự Luyện Cá Nhân #1"
                  className="w-full min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Định dạng dữ liệu
                </label>
                <select
                  value={pkgFormat}
                  onChange={(e) => setPkgFormat(e.target.value as 'auto' | 'json' | 'csv')}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-bold text-slate-900 dark:text-white"
                >
                  <option value="auto">Tự nhận diện (JSON / CSV)</option>
                  <option value="json">JSON</option>
                  <option value="csv">CSV</option>
                </select>
              </div>
            </div>

            {/* Multi-file Audio & Image Uploaders */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="min-h-[58px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 flex items-center gap-3 cursor-pointer transition-colors">
                <FileText className="w-5 h-5 text-indigo-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    Chọn file .json hoặc .csv
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Nạp danh sách câu hỏi từ máy
                  </div>
                </div>
                <input
                  type="file"
                  accept=".json,.csv,application/json,text/csv"
                  onChange={handlePackageDataFileUpload}
                  className="hidden"
                />
              </label>

              <label className="min-h-[58px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-sky-500 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 flex items-center gap-3 cursor-pointer transition-colors">
                <FileAudio className="w-5 h-5 text-sky-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    Nạp nhiều file Audio ({stagedAudioCount})
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    MP3 / WAV / OGG / M4A (IndexedDB)
                  </div>
                </div>
                <input
                  type="file"
                  multiple
                  accept=".mp3,.wav,.ogg,.m4a,audio/*"
                  onChange={(e) => void handleStageMediaFiles(e, 'audio')}
                  className="hidden"
                />
              </label>

              <label className="min-h-[58px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-violet-500 bg-slate-50/70 dark:bg-slate-950/60 px-3.5 py-2.5 flex items-center gap-3 cursor-pointer transition-colors">
                <ImageIcon className="w-5 h-5 text-violet-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    Nạp nhiều file Ảnh ({stagedImageCount})
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    PNG / JPG / WEBP / SVG (IndexedDB)
                  </div>
                </div>
                <input
                  type="file"
                  multiple
                  accept=".png,.jpg,.jpeg,.webp,.svg,image/*"
                  onChange={(e) => void handleStageMediaFiles(e, 'image')}
                  className="hidden"
                />
              </label>
            </div>

            {/* Staged Media Chips */}
            {stagedMedia.length > 0 && (
              <div className="rounded-2xl border border-sky-500/25 bg-sky-500/5 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-sky-700 dark:text-sky-300">
                  <span>
                    Media đang chờ ghép vào bộ đề ({stagedMedia.length} file đã lưu trong IndexedDB):
                  </span>
                  <button
                    type="button"
                    onClick={() => setStagedMedia([])}
                    className="text-[11px] text-rose-600 dark:text-rose-400 hover:underline"
                  >
                    Xóa danh sách chờ
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stagedMedia.map((m) => (
                    <span
                      key={m.blobId}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                    >
                      {m.kind === 'audio' ? (
                        <FileAudio className="w-3 h-3 text-sky-500" />
                      ) : (
                        <ImageIcon className="w-3 h-3 text-violet-500" />
                      )}
                      <span>{m.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Dán nội dung JSON hoặc CSV tại đây
              </label>
              <textarea
                rows={5}
                value={pkgText}
                onChange={(e) => setPkgText(e.target.value)}
                placeholder='Dán JSON hoặc CSV... (hoặc bấm nút "Tải mẫu JSON" / "Tải mẫu CSV" ở trên để xem cấu trúc chuẩn)'
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={isSavingPkg}
                onClick={() => void handleSavePackage()}
                className="min-h-[44px] px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 shadow-md shadow-indigo-600/20"
              >
                <Upload className="w-4 h-4" />
                <span>{isSavingPkg ? 'Đang lưu...' : 'Lưu Bộ Đề vào IndexedDB'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPkgText(SAMPLE_CSV_TEMPLATE);
                  setPkgFormat('csv');
                  setPkgTitle('Bộ Đề Mẫu CSV (3 câu)');
                }}
                className="min-h-[44px] px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-500"
              >
                Nạp thử mẫu CSV
              </button>
            </div>
          </section>

          {/* Saved Custom Packages Manager */}
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-500" />
                <span>Kho Bộ Đề Đã Lưu Trong IndexedDB ({effectivePackages.length})</span>
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Tồn tại qua các lần tải lại trình duyệt
              </span>
            </div>

            {effectivePackages.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-6 text-center space-y-1.5">
                <div className="text-sm font-bold text-slate-700 dark:text-slate-300">
                  Chưa có bộ đề tự nhập nào được lưu
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hãy chọn file JSON/CSV kèm file âm thanh MP3/WAV ở khung trên để tạo bộ đề đầu tiên và thi ngay trên giao diện CBT!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                {effectivePackages.map((pkg) => {
                  const audioCount = pkg.questions.filter(
                    (q) => Boolean(q.audioBlobId || q.audioUrl)
                  ).length;
                  const imageCount = pkg.questions.filter((q) => Boolean(q.imageBlobId)).length;
                  const partSummary = ALL_PARTS.map((p) => ({
                    part: p,
                    cnt: pkg.questions.filter((q) => q.part === p).length,
                  })).filter((x) => x.cnt > 0);

                  return (
                    <div
                      key={pkg.id}
                      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-4 flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="text-[11px] font-black px-2 py-0.5 rounded-md bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 uppercase">
                                {pkg.sourceFormat}
                              </span>
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                                {pkg.questions.length} câu
                              </span>
                              {audioCount > 0 && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-sky-500/15 text-sky-700 dark:text-sky-300">
                                  {audioCount} audio
                                </span>
                              )}
                              {imageCount > 0 && (
                                <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-violet-500/15 text-violet-700 dark:text-violet-300">
                                  {imageCount} ảnh
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm font-black text-slate-900 dark:text-white mt-1.5 truncate">
                              {pkg.title}
                            </h4>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Tạo ngày: {pkg.createdAt.slice(0, 10)}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => void handleDeletePackage(pkg.id)}
                            aria-label={`Xóa bộ đề ${pkg.title}`}
                            className="min-w-[36px] min-h-[36px] rounded-xl text-rose-500 hover:bg-rose-500/10 flex items-center justify-center shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {partSummary.map((ps) => (
                            <span
                              key={ps.part}
                              className="text-[10px] font-bold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                            >
                              P{ps.part}: {ps.cnt}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleLaunchPackage(pkg, 'practice')}
                          className="min-h-[40px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Sửa Tức Thì</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleLaunchPackage(pkg, 'exam')}
                          className="min-h-[40px] px-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white text-indigo-700 dark:text-indigo-300 text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Monitor className="w-3.5 h-3.5" />
                          <span>Thi Thử CBT</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: QUICK ANSWER KEY + MP3 SHADOWING */}
      {activeTab === 'ets' && (
        <div className="space-y-5">
          {state.customQuestions.length > 0 && (
            <section className="rounded-3xl border border-indigo-500/30 bg-indigo-500/10 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                  Kho câu hỏi tự nhập lẻ: {state.customQuestions.length} câu sẵn sàng!
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Luyện từng cụm 5–10 câu với phản hồi tức thì, câu sai tự động đưa vào Kho Lỗi Sai FSRS.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {[5, 10].map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() =>
                      onStartSprint({
                        mode: 'custom-ets',
                        count: Math.min(cnt, state.customQuestions.length),
                        instantFeedback: true,
                        timed: true,
                      })
                    }
                    className="min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-md"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Luyện {Math.min(cnt, state.customQuestions.length)} câu</span>
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Nạp siêu tốc bằng Answer Key + File MP3/Ảnh cá nhân
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Dán đáp án đề bạn đang có (VD: <code className="font-mono">1:B, 2:A, 3:C</code>) + đính kèm MP3 (lưu IndexedDB) để chấm liền từng câu!
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Tên bộ đề
                </label>
                <input
                  type="text"
                  value={testTitle}
                  onChange={(e) => setTestTitle(e.target.value)}
                  placeholder="VD: ETS 2024 - Test 1"
                  className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Thuộc Part nào?
                </label>
                <div className="grid grid-cols-7 gap-1">
                  {ALL_PARTS.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setSelectedPart(p)}
                      className={`min-h-[44px] rounded-xl text-xs font-bold border transition-colors ${
                        selectedPart === p
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      P{p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Dán Answer Key (VD: 1:B, 2:A, 3:C, 4:D hoặc 101. C)
              </label>
              <textarea
                rows={3}
                value={answerKeyText}
                onChange={(e) => setAnswerKeyText(e.target.value)}
                placeholder="1:B, 2:A, 3:C, 4:D, 5:A..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Ghi chú câu hỏi / Text PDF dán kèm (tùy chọn — mỗi dòng tương ứng 1 câu)
              </label>
              <textarea
                rows={2}
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Tùy chọn: dán nội dung câu hỏi hoặc đoạn văn từ PDF..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="min-h-[52px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-950/60 px-4 py-2.5 flex items-center gap-3 cursor-pointer transition-colors">
                <FileAudio className="w-5 h-5 text-indigo-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {audioFileName || 'Chọn file Audio MP3/WAV (IndexedDB)'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Lưu bền vững + chỉnh tốc độ & bookmark
                  </div>
                </div>
                <input
                  type="file"
                  accept="audio/*"
                  onChange={(e) => void handleAudioUpload(e)}
                  className="hidden"
                />
              </label>

              <label className="min-h-[52px] rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-950/60 px-4 py-2.5 flex items-center gap-3 cursor-pointer transition-colors">
                <ImageIcon className="w-5 h-5 text-violet-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                    {imageFileName || 'Đính kèm ảnh đề / tranh Part 1 (tùy chọn)'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    PNG / JPG / WEBP (IndexedDB)
                  </div>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => void handleImageUpload(e)}
                  className="hidden"
                />
              </label>
            </div>

            {audioObjectUrl && (
              <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-bold text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5">
                    <FileAudio className="w-4 h-4" />
                    <span>Trình phát Audio Shadowing: {audioFileName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[0.75, 0.85, 1.0, 1.15, 1.25].map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setAudioSpeed(spd)}
                        className={`min-h-[32px] px-2 rounded-lg text-xs font-bold ${
                          audioSpeed === spd
                            ? 'bg-indigo-600 text-white'
                            : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        {spd}x
                      </button>
                    ))}
                  </div>
                </div>

                <audio ref={audioRef} src={audioObjectUrl} controls className="w-full" />

                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={bookmarkLabel}
                    onChange={(e) => setBookmarkLabel(e.target.value)}
                    placeholder="Tên mốc (VD: Part 2 Q18, Hội thoại 3)..."
                    className="flex-1 min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-white"
                  />
                  <button
                    type="button"
                    onClick={handleAddBookmark}
                    className="min-h-[40px] px-3.5 rounded-xl bg-indigo-600 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>Ghim mốc hiện tại</span>
                  </button>
                </div>

                {bookmarks.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {bookmarks.map((bm) => (
                      <button
                        key={bm.id}
                        type="button"
                        onClick={() => handleSeekBookmark(bm.timeSec)}
                        className="min-h-[36px] px-3 rounded-full bg-white dark:bg-slate-900 border border-indigo-500/30 text-xs font-semibold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors"
                      >
                        ⏱ {formatClock(bm.timeSec)} — {bm.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              type="button"
              onClick={handleParseAnswerKey}
              className="w-full sm:w-auto min-h-[48px] px-6 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20"
            >
              <Plus className="w-4 h-4" />
              <span>Tạo bộ câu hỏi từ Answer Key</span>
            </button>
          </section>

          {state.customQuestions.length > 0 && (
            <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
              <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Danh sách câu hỏi tự nhập ({state.customQuestions.length})
                </h3>
              </div>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 max-h-80 overflow-y-auto">
                {state.customQuestions.map((q) => (
                  <div
                    key={q.id}
                    className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-bold px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                          Part {q.part}
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400 truncate">
                          {q.id}
                        </span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">
                          Đáp án: {['A', 'B', 'C', 'D'][q.correctIndex]}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate mt-1">
                        {q.prompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteCustom(q.id)}
                      aria-label={`Xóa ${q.id}`}
                      className="min-w-[40px] min-h-[40px] rounded-xl text-rose-500 hover:bg-rose-500/10 flex items-center justify-center shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* TAB 3: SYNC + BACKUP + CSV EXPORTS */}
      {activeTab === 'sync' && (
        <div className="space-y-5">
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Sao lưu & Đồng bộ Tiến Độ (1-Click JSON Backup)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Dữ liệu học tập lưu hoàn toàn offline trên máy. Xuất file Backup JSON để lưu dự phòng XP, Streak, FSRS, lịch sử thi CBT và metadata các bộ đề tự nhập.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  const today = new Date().toISOString().slice(0, 10);
                  triggerDownload(
                    `toeic850_backup_${today}.json`,
                    exportBackupJson(state, effectivePackages),
                    'application/json'
                  );
                  showToast('success', 'Đã tải file backup JSON về máy!');
                }}
                className="min-h-[52px] px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Tải file Backup (.json)</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyBackup()}
                className="min-h-[52px] px-4 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-sm font-bold flex items-center justify-center gap-2"
              >
                <ClipboardCopy className="w-4 h-4" />
                <span>Copy JSON để gửi nhanh</span>
              </button>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                Khôi phục / Nhận dữ liệu từ file Backup:
              </div>
              <textarea
                rows={3}
                value={backupPaste}
                onChange={(e) => setBackupPaste(e.target.value)}
                placeholder="Dán nội dung Backup JSON vào đây..."
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs font-mono text-slate-900 dark:text-white"
              />
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleRestoreBackupText}
                  className="min-h-[44px] px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Khôi phục từ JSON dán</span>
                </button>
                <label className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>Chọn file Backup (.json)</span>
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleRestoreBackupFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm space-y-3.5">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                <span>Xuất báo cáo CSV về thư mục d:\Learn TOEIC\</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Chuẩn cấu trúc cột của <code className="font-mono">02_DAILY_STUDY_LOG.csv</code> và{' '}
                <code className="font-mono">03_ERROR_LOG.csv</code> để lưu hồ sơ học tập.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  triggerDownload(
                    '02_DAILY_STUDY_LOG.csv',
                    exportStudyLogCsv(state),
                    'text/csv;charset=utf-8'
                  );
                  showToast('success', 'Đã xuất 02_DAILY_STUDY_LOG.csv thành công!');
                }}
                className="min-h-[52px] px-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Xuất 02_DAILY_STUDY_LOG.csv</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerDownload(
                    '03_ERROR_LOG.csv',
                    exportErrorLogCsv(state, allQuestions),
                    'text/csv;charset=utf-8'
                  );
                  showToast('success', 'Đã xuất 03_ERROR_LOG.csv thành công!');
                }}
                className="min-h-[52px] px-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20 text-amber-700 dark:text-amber-300 text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Xuất 03_ERROR_LOG.csv</span>
              </button>
            </div>
          </section>

          {onResetState && (
            <section className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-rose-700 dark:text-rose-300">
                  Đặt lại dữ liệu về mốc Baseline 26/12/2026
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Chỉ dùng khi bạn muốn xóa sạch tiến trình thử nghiệm và bắt đầu lại từ đầu.
                </p>
              </div>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="min-h-[44px] px-4 rounded-xl border border-rose-500/40 text-rose-600 dark:text-rose-400 text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset tiến trình</span>
                </button>
              ) : (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[44px] px-3 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetState();
                    }}
                    className="min-h-[44px] px-4 rounded-xl bg-rose-600 text-white text-xs font-bold"
                  >
                    Xác nhận xóa
                  </button>
                </div>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
