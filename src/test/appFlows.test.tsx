import React from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { BuiltInCbtRunner } from '../components/BuiltInCbtRunner';
import { VocabFSRSView } from '../components/VocabFSRSView';
import { StudyPlan24View } from '../components/StudyPlan24View';
import { ErrorGraveyardView } from '../components/ErrorGraveyardView';
import { CustomTestLabView } from '../components/CustomTestLabView';
import { FULL_VOCAB_BANK } from '../data/vocabCatalog';
import {
  ACTIVE_CBT_DRAFT_KEY,
  createInitialState,
  loadActiveCbtDraft,
} from '../engine/storage';
import { getMediaBlob, listCustomPackages } from '../engine/mediaDb';
import type { BuiltInCbtTestSpec, ToeicQuestion } from '../types/toeic';

function makeSampleTest(): BuiltInCbtTestSpec {
  const q1: ToeicQuestion = {
    id: 'TEST-Q001',
    questionNumber: 1,
    testId: 'test-sample-flow',
    part: 1,
    sourceType: 'AI-Generated',
    subType: 'One Person',
    difficulty: 2,
    svgVisual: '<svg viewBox="0 0 100 60"><rect width="100" height="60"/></svg>',
    prompt: 'Look at the picture and select the best statement.',
    transcript: '(A) A man is sitting. (B) A man is inspecting a rack. (C) Boxes are being stacked. (D) Doors are closed.',
    options: [
      'A man is sitting at a desk.',
      'A man is inspecting a server rack.',
      'Boxes are being stacked.',
      'Doors are closed.',
    ],
    correctIndex: 1,
    explanationVi: 'Người đàn ông đang đứng kiểm tra tủ máy chủ.',
    explanationEn: 'The man is inspecting a server rack.',
    optionReasonsVi: ['Sai tư thế', 'Đúng', 'Sai bị động being + V3', 'Sai chi tiết'],
    trapTag: 'Being + V3 Trap',
    errorCategory: 'Listening Comprehension',
    relatedVocabIds: ['V001', 'V002'],
    targetSeconds: 18,
    trapComparison: {
      trapType: 'Bẫy being + V3',
      trapChoiceSummary: 'Chọn (C) khi không có người đang xếp hộp.',
      correctLogicSummary: 'Chọn (B) mô tả đúng hành động đang kiểm tra thiết bị.',
      checkStepVi: 'Kiểm tra có người thực hiện hành động hay không.',
    },
  };

  const q2: ToeicQuestion = {
    id: 'TEST-Q101',
    questionNumber: 101,
    testId: 'test-sample-flow',
    part: 5,
    sourceType: 'AI-Generated',
    subType: 'Word Form',
    difficulty: 2,
    prompt: 'The newly installed assembly line operates much more _______ than before.',
    options: ['reliable', 'reliably', 'reliability', 'rely'],
    correctIndex: 1,
    explanationVi: 'Sau động từ thường "operates" cần trạng từ "reliably".',
    explanationEn: 'An adverb ("reliably") is required to modify the action verb "operates".',
    optionReasonsVi: ['Tính từ sai', 'Đúng - trạng từ', 'Danh từ sai', 'Động từ sai'],
    trapTag: 'Action Verb + Adverb',
    errorCategory: 'Grammar',
    relatedVocabIds: ['V014'],
    targetSeconds: 20,
    trapComparison: {
      trapType: 'Action Verb vs Linking Verb',
      trapChoiceSummary: 'Dễ chọn nhầm tính từ "reliable" sau "more".',
      correctLogicSummary: '"operates" là động từ thường nên chọn trạng từ "reliably".',
      checkStepVi: 'Soi động từ trước chỗ trống trước khi chốt từ loại.',
    },
  };

  const q3: ToeicQuestion = {
    id: 'TEST-Q147',
    questionNumber: 147,
    testId: 'test-sample-flow',
    part: 7,
    sourceType: 'AI-Generated',
    subType: 'Single Passage',
    difficulty: 2,
    passageTitle: 'Staff Memo — Office Relocation',
    passageTexts: [
      {
        label: 'Memo',
        content: 'All finance employees will relocate to the fourth floor on May 12.',
      },
    ],
    prompt: 'When will finance staff move to the fourth floor?',
    options: ['May 10', 'May 12', 'May 15', 'May 20'],
    correctIndex: 1,
    explanationVi: 'Thông báo ghi rõ ngày chuyển là May 12.',
    explanationEn: 'The memo explicitly states May 12 as the relocation date.',
    optionReasonsVi: ['Sai ngày', 'Đúng theo thông báo', 'Sai ngày', 'Sai ngày'],
    trapTag: 'Detail Scan',
    errorCategory: 'Reading Speed',
    relatedVocabIds: ['V015'],
    targetSeconds: 45,
    passageEvidence: 'All finance employees will relocate to the fourth floor on May 12.',
    trapComparison: {
      trapType: 'Bẫy ngày tháng nhiễu',
      trapChoiceSummary: 'Nhớ nhầm ngày không đối chiếu văn bản.',
      correctLogicSummary: 'Đối chiếu câu chứa "relocate to the fourth floor" -> May 12.',
      checkStepVi: 'Luôn kiểm tra đúng cụm ngày tháng trong đoạn.',
    },
  };

  return {
    id: 'test-sample-flow',
    title: 'Sample Flow CBT Test',
    subtitle: '3-question representative L+R flow',
    badge: 'Flow Test',
    questions: [q1, q2, q3],
  };
}

describe('TOEIC 850+ App UI Integration Flows', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('supports Instant-Explain Practice Mode in BuiltInCbtRunner (immediate explanation, Vi/En, TrapComparison, Save Error & Vocab SRS)', () => {
    const test = makeSampleTest();
    const onRecordAnswer = vi.fn();
    const onSaveToErrorLog = vi.fn();
    const onSaveToVocabSrs = vi.fn();

    render(
      <BuiltInCbtRunner
        test={test}
        initialMode="practice"
        selectedParts={[1, 5, 7]}
        vocabBank={FULL_VOCAB_BANK}
        onRecordAnswer={onRecordAnswer}
        onSaveToErrorLog={onSaveToErrorLog}
        onSaveToVocabSrs={onSaveToVocabSrs}
        onExit={vi.fn()}
      />
    );

    // Move to Part 5 question (Q101)
    fireEvent.click(screen.getByRole('button', { name: /Câu tiếp theo/i }));
    expect(screen.getByText(/operates much more/i)).toBeInTheDocument();

    // Select wrong option A ("reliable") -> immediately reveals Incorrect + Vi/En + TrapComparison without submitting
    fireEvent.click(screen.getByRole('button', { name: /^A\s*reliable$/i }));

    expect(onRecordAnswer).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/CHƯA ĐÚNG! Đáp án chuẩn là \(B\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Sau động từ thường "operates" cần trạng từ "reliably"/i)).toBeInTheDocument();
    expect(screen.getByText(/EN: An adverb \("reliably"\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Đối chiếu bẫy: Action Verb vs Linking Verb/i)).toBeInTheDocument();

    // 1-click Save to Error Log & Vocab SRS
    fireEvent.click(screen.getByRole('button', { name: /Lưu vào Kho Lỗi/i }));
    expect(onSaveToErrorLog).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'TEST-Q101' }),
      0
    );
    expect(screen.getByText(/Đã lưu vào Kho Lỗi ✓/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Lưu Từ Vựng SRS/i }));
    expect(onSaveToVocabSrs).toHaveBeenCalledWith(['V014']);
    expect(screen.getByText(/Đã lưu Từ Vựng SRS ✓/i)).toBeInTheDocument();
  });

  it('supports Full CBT Exam Mode (split-45-75 & unified-120, Flag, free edit, draft save/restore across remount, Submit scaled 10-990 breakdown)', () => {
    const test = makeSampleTest();
    const onCompleteAttempt = vi.fn();
    const onRecordAnswer = vi.fn();

    const { unmount } = render(
      <BuiltInCbtRunner
        test={test}
        initialMode="exam"
        selectedParts={[1, 5, 7]}
        timerMode="split-45-75"
        vocabBank={FULL_VOCAB_BANK}
        onRecordAnswer={onRecordAnswer}
        onCompleteAttempt={onCompleteAttempt}
        onExit={vi.fn()}
      />
    );

    // Flag Q1 and pick option A, then freely change to option B (allowed before submit in exam mode)
    fireEvent.click(screen.getByRole('button', { name: /Gắn cờ/i }));
    expect(screen.getByText(/Đã gắn cờ/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Nghe phương án \(A\)/i }));
    fireEvent.click(screen.getByRole('button', { name: /Nghe phương án \(B\)/i }));

    // Explanations must stay hidden before Submit in Exam mode
    expect(screen.queryByText(/CHÍNH XÁC!/i)).not.toBeInTheDocument();

    // Draft should be persisted in localStorage under toeic850_active_cbt_session_v1
    const rawDraft = window.localStorage.getItem(ACTIVE_CBT_DRAFT_KEY);
    expect(rawDraft).not.toBeNull();
    const loadedDraft = loadActiveCbtDraft(test.id);
    expect(loadedDraft?.answers['TEST-Q001']).toBe(1);
    expect(loadedDraft?.flaggedIds['TEST-Q001']).toBe(true);

    // Simulate reload by unmounting and remounting
    unmount();

    render(
      <BuiltInCbtRunner
        test={test}
        initialMode="exam"
        selectedParts={[1, 5, 7]}
        timerMode="split-45-75"
        vocabBank={FULL_VOCAB_BANK}
        onRecordAnswer={onRecordAnswer}
        onCompleteAttempt={onCompleteAttempt}
        onExit={vi.fn()}
      />
    );

    expect(screen.getByText(/Đã khôi phục phiên làm bài đang dở/i)).toBeInTheDocument();
    expect(screen.getByText(/Đã gắn cờ/i)).toBeInTheDocument();

    // Switch timerMode to unified-120 and back to split-45-75
    const timerBtn = screen.getByRole('button', { name: /45p L \/ 75p R/i });
    fireEvent.click(timerBtn);
    expect(screen.getByRole('button', { name: /120p Chung/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /120p Chung/i }));
    expect(screen.getByRole('button', { name: /45p L \/ 75p R/i })).toBeInTheDocument();

    // Advance from Listening to Reading in split-45-75 mode -> jumps to Q101 & locks Listening
    fireEvent.click(screen.getByRole('button', { name: /Chuyển sang Reading/i }));
    expect(screen.getByText(/operates much more/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^B\s*reliably$/i }));

    // Go back to Q1 and verify Listening is locked after advancing to Reading
    fireEvent.click(screen.getByRole('button', { name: /Câu trước/i }));
    expect(screen.getByText(/Listening đã khóa/i)).toBeInTheDocument();

    // Submit exam -> shows scaled 10-990 score report and Part breakdown
    fireEvent.click(screen.getByRole('button', { name: /^Nộp bài$/i }));

    expect(screen.getByText(/KẾT QUẢ BÀI THI CBT • THANG ĐIỂM 10–990/i)).toBeInTheDocument();
    expect(screen.getByText(/Phân tích độ chính xác 7 Part/i)).toBeInTheDocument();
    expect(screen.getByText(/Listening \(P1–P4\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Reading \(P5–P7\)/i)).toBeInTheDocument();
    expect(onCompleteAttempt).toHaveBeenCalledTimes(1);
    const attempt = onCompleteAttempt.mock.calls[0][0];
    expect(attempt.scaledTotal).toBeGreaterThanOrEqual(10);
    expect(attempt.scaledTotal).toBeLessThanOrEqual(990);
    expect(attempt.scaledTotal % 5).toBe(0);
    expect(loadActiveCbtDraft(test.id)).toBeNull();
  });

  it('supports VocabFSRSView Flashcards FSRS rating, Quick Context Cloze, Audio Listening Match, Confusable Trap Quiz, and focusVocabIds filter', () => {
    const state = createInitialState();
    const onReviewVocab = vi.fn();
    const onClearFocusVocab = vi.fn();

    const { rerender } = render(
      <VocabFSRSView
        vocabBank={FULL_VOCAB_BANK}
        state={state}
        onReviewVocab={onReviewVocab}
        focusVocabIds={['V001', 'V002']}
        onClearFocusVocab={onClearFocusVocab}
      />
    );

    // focusVocabIds banner + clear button
    expect(screen.getByText(/Đang lọc 2 từ vựng từ Kho Lỗi Sai/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Xóa lọc từ câu sai/i }));
    expect(onClearFocusVocab).toHaveBeenCalledTimes(1);

    // Re-render without focusVocabIds so full bank is available for Fast-Learn modes
    rerender(
      <VocabFSRSView
        vocabBank={FULL_VOCAB_BANK}
        state={state}
        onReviewVocab={onReviewVocab}
      />
    );

    // 1. Flashcards FSRS rating
    fireEvent.click(
      screen.getByRole('button', { name: /Lật thẻ xem nghĩa, bẫy từ vựng & chấm FSRS-4\.5/i })
    );
    fireEvent.click(screen.getByRole('button', { name: /Good • Tốt/i }));
    expect(onReviewVocab).toHaveBeenCalledTimes(1);

    // 2. Quick Context Cloze
    fireEvent.click(screen.getByRole('button', { name: /Quick Context Cloze/i }));
    expect(screen.getByText(/Quick Context Cloze • Chọn từ phù hợp/i)).toBeInTheDocument();
    const clozeChoices = screen.getAllByRole('button', { name: /^[A-D]\./i });
    expect(clozeChoices.length).toBe(4);
    fireEvent.click(clozeChoices[0]);
    expect(onReviewVocab).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('button', { name: /Câu tiếp theo/i })).toBeInTheDocument();

    // 3. Audio Listening Match
    fireEvent.click(screen.getByRole('button', { name: /Audio Listening Match/i }));
    expect(screen.getByText(/Nghe phát âm & chọn nghĩa \+ cụm từ đúng/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Nghe từ$/i }));
    const audioChoices = screen.getAllByRole('button', { name: /^[A-D]\./i });
    expect(audioChoices.length).toBe(4);
    fireEvent.click(audioChoices[0]);
    expect(onReviewVocab).toHaveBeenCalledTimes(3);

    // 4. Confusable Trap Quiz
    fireEvent.click(screen.getByRole('button', { name: /Confusable Trap Quiz/i }));
    expect(screen.getByText(/Đối chiếu cặp từ dễ nhầm/i)).toBeInTheDocument();
    const trapChoices = screen.getAllByRole('button', { name: /^[A-D]\./i });
    expect(trapChoices.length).toBe(4);
    fireEvent.click(trapChoices[0]);
    expect(screen.getByText(/So sánh cặp từ:/i)).toBeInTheDocument();
  });

  it('supports StudyPlan24View (24-day switcher, mission toggle, Trap Comparison deck) and ErrorGraveyardView Jump to Vocab', () => {
    const state = createInitialState();
    const onToggleMission = vi.fn();
    const onSelectCrashDay = vi.fn();
    const onJumpToVocab = vi.fn();

    const { rerender } = render(
      <StudyPlan24View
        state={state}
        onToggleMission={onToggleMission}
        onSelectCrashDay={onSelectCrashDay}
        onStartSprint={vi.fn()}
        onStartFullTest={vi.fn()}
      />
    );

    // Switch to Day 2
    fireEvent.click(screen.getByRole('button', { name: /^D2\b/i }));
    expect(onSelectCrashDay).toHaveBeenCalledWith(2);

    // Toggle first mission block
    const toggleBtn = screen.getAllByRole('button', {
      name: /Đánh dấu hoàn thành/i,
    })[0];
    fireEvent.click(toggleBtn);
    expect(onToggleMission).toHaveBeenCalledWith('d01-b1');

    // Interactive Trap Comparison deck
    const firstTrapOpt = screen.getAllByRole('button', { name: /^A\./i })[0];
    fireEvent.click(firstTrapOpt);
    expect(screen.getByText(/Quy tắc phòng thi:/i)).toBeInTheDocument();

    // ErrorGraveyardView -> Jump to Vocab
    rerender(
      <ErrorGraveyardView
        state={state}
        allQuestions={[makeSampleTest().questions[0], makeSampleTest().questions[1]]}
        onStartSprint={vi.fn()}
        onJumpToVocab={onJumpToVocab}
      />
    );

    const jumpBtn = screen.getAllByRole('button', { name: /Ôn Từ Vựng Liên Quan/i })[0];
    fireEvent.click(jumpBtn);
    expect(onJumpToVocab).toHaveBeenCalledTimes(1);
    expect(onJumpToVocab.mock.calls[0][0].length).toBeGreaterThan(0);
  });

  it('supports CustomTestLabView JSON/CSV import + audio upload stored in mediaDb and rendered persistently', async () => {
    const state = createInitialState();
    const onImportCustom = vi.fn();

    const { container, unmount } = render(
      <CustomTestLabView
        state={state}
        allQuestions={[]}
        onImportCustom={onImportCustom}
        onDeleteCustom={vi.fn()}
        onStartSprint={vi.fn()}
        onImportBackup={vi.fn()}
      />
    );

    // Upload a mock MP3 file matching CUST-CSV-01.mp3
    const audioInput = container.querySelector(
      'input[type="file"][accept*="audio"]'
    ) as HTMLInputElement;
    expect(audioInput).not.toBeNull();
    const audioFile = new File([new Uint8Array([0xff, 0xfb, 0x90, 0x00])], 'CUST-CSV-01.mp3', {
      type: 'audio/mpeg',
    });
    fireEvent.change(audioInput, { target: { files: [audioFile] } });

    await waitFor(() => {
      expect(screen.getByText('CUST-CSV-01.mp3')).toBeInTheDocument();
    });

    // Load sample CSV and save package into IndexedDB (mediaDb)
    fireEvent.click(screen.getByRole('button', { name: /Nạp thử mẫu CSV/i }));
    fireEvent.click(screen.getByRole('button', { name: /Lưu Bộ Đề vào IndexedDB/i }));

    await waitFor(() => {
      expect(
        screen.getByText(/Kho Bộ Đề Đã Lưu Trong IndexedDB \(1\)/i)
      ).toBeInTheDocument();
    });

    expect(onImportCustom).toHaveBeenCalledTimes(1);
    const savedPkgs = await listCustomPackages();
    expect(savedPkgs).toHaveLength(1);
    expect(savedPkgs[0].questions).toHaveLength(3);
    const q1AudioBlobId = savedPkgs[0].questions[0].audioBlobId;
    expect(q1AudioBlobId).toBeDefined();
    const storedBlob = await getMediaBlob(q1AudioBlobId!);
    expect(storedBlob?.name).toBe('CUST-CSV-01.mp3');

    // Re-mount without propPackages -> CustomTestLabView hydrates persistently from mediaDb
    unmount();
    render(
      <CustomTestLabView
        state={state}
        allQuestions={[]}
        onImportCustom={onImportCustom}
        onDeleteCustom={vi.fn()}
        onStartSprint={vi.fn()}
        onImportBackup={vi.fn()}
      />
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Kho Bộ Đề Đã Lưu Trong IndexedDB \(1\)/i)
      ).toBeInTheDocument();
    });
    expect(screen.getByText(/Bộ Đề Mẫu CSV \(3 câu\)/i)).toBeInTheDocument();
    expect(screen.getByText(/1 audio/i)).toBeInTheDocument();
  });
});
