import { CrashDayPlan, DailyMissionBlock, PartNumber, TrapComparison } from '../types/toeic';

export interface TrapComparisonDrillItem {
  id: string;
  part: PartNumber;
  title: string;
  scenarioPrompt: string;
  temptingOption: string;
  correctOption: string;
  options: [string, string, string];
  correctIndex: 0 | 1 | 2;
  trapComparison: TrapComparison;
}

function addDaysIso(startIso: string, offsetDays: number): string {
  const [y, m, d] = startIso.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + offsetDays));
  const yy = dt.getUTCFullYear();
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

interface DaySeed {
  day: number;
  phase: CrashDayPlan['phase'];
  title: string;
  targetGoalVi: string;
  blocks: Omit<DailyMissionBlock, 'id'>[];
}

const DAY_SEEDS: DaySeed[] = [
  // ==================== PHASE 1: VÁ LỖ HỔNG (Day 1..6) ====================
  {
    day: 1,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Khởi Động Cấp Tốc: Vá Sạch Part 1 (2/6) & Word Form Part 5',
    targetGoalVi: 'Nâng Part 1 lên ≥ 5/6 và nắm quy tắc Action Verb vs Linking Verb ở Part 5.',
    blocks: [
      {
        title: 'Khởi động SRS Từ vựng Part 1 (Tranh vật & ngoài trời)',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Ôn 25 từ ưu tiên V001–V025 bằng Flashcard + Audio phát âm.',
      },
      {
        title: 'Bắn tỉa Part 1: Bẫy being + V3 & Putting on vs Wearing',
        minutes: 35,
        focusPart: 1,
        sprintConfig: { mode: 'part-drill', part: 1, count: 10, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện 10 câu Part 1 có tranh SVG, kiểm tra kỹ người vs không người.',
      },
      {
        title: 'Đối chiếu bẫy Part 1 & Part 5 (Chậm lại 5s soi đáp án)',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Thực hành 4 cặp bẫy kinh điển từ Error Log 26/12.',
      },
      {
        title: 'Part 5 Word Form & Bổ ngữ (Action vs Linking Verb)',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giải 15 câu Part 5 tức thì, chặn lỗi khoanh vội dưới 8 giây.',
      },
      {
        title: 'Dọn Kho Lỗi Sai S2 (8 lỗi gốc 03_ERROR_LOG)',
        minutes: 30,
        focusPart: 1,
        sprintConfig: { mode: 'error-graveyard', count: 8, instantFeedback: true, timed: false },
        descriptionVi: 'Giải quyết 8 lỗi đỏ gốc P1-1..P1-3 và P5-4..P5-11.',
      },
      {
        title: 'ETS Official Sample Listening (Chế độ giải thích tức thì)',
        minutes: 45,
        focusPart: 'cbt',
        descriptionVi: 'Nghe audio phòng thu WAV thật + Shadowing câu sai.',
      },
      {
        title: 'Mini-Sprint Xen Kẽ Chống Chán (10 câu đa Part)',
        minutes: 25,
        focusPart: 5,
        sprintConfig: { mode: 'smart-interleaved', count: 10, instantFeedback: true, timed: true },
        descriptionVi: 'Trộn Part 1–5–6–7 giữ nhịp phản xạ linh hoạt.',
      },
      {
        title: 'Chốt sổ & Ôn nhanh 20 từ sai trong ngày',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Chơi 2 vòng Confusable Trap Quiz + Context Cloze.',
      },
    ],
  },
  {
    day: 2,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Khóa Chặt Part 2 Nửa Sau (Q18–31) & Thì / Bị Động Part 5',
    targetGoalVi: 'Đạt ≥ 22/25 Part 2 (không sập 6 câu cuối) & ≥ 80% câu thì/bị động Part 5.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng (Office & Rescheduling)',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Ôn cụm từ hay xuất hiện trong câu trả lời gián tiếp Part 2.',
      },
      {
        title: 'Part 2 Indirect & Statement Sniper',
        minutes: 40,
        focusPart: 2,
        sprintConfig: { mode: 'part-drill', part: 2, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Tập trung loại bẫy lặp âm, câu hỏi đuôi và câu trần thuật.',
      },
      {
        title: 'Part 5 Thì, Hòa Hợp S-V & Bị Động',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Soi dấu hiệu thời gian (prior to, currently) & chủ ngữ giả.',
      },
      {
        title: 'Đối chiếu bẫy Sound-alike & Word Family',
        minutes: 20,
        focusPart: 'traps',
        descriptionVi: 'Phân biệt nhanh cặp từ gần âm và danh từ ghép.',
      },
      {
        title: 'Listening Shadowing Part 2 + Part 1 ôn lại',
        minutes: 35,
        focusPart: 1,
        sprintConfig: { mode: 'weakness-sniper', count: 12, instantFeedback: true, timed: true },
        descriptionVi: 'Nhắc lại chuẩn ngữ điệu câu hỏi Wh- và Yes/No.',
      },
      {
        title: 'Part 6 Cơ Bản: Liên Kết Ngữ Cảnh & Từ Nối',
        minutes: 40,
        focusPart: 6,
        sprintConfig: { mode: 'part-drill', part: 6, count: 8, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện 2 đoạn văn Part 6 chú trọng thì và liên từ.',
      },
      {
        title: 'Ôn từ vựng qua Audio Listening Match + Cloze',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Nghe audio từ vựng, chọn nhanh nghĩa và điền vào ngữ cảnh.',
      },
      {
        title: 'Phục thù lỗi sai trong ngày',
        minutes: 20,
        focusPart: 5,
        sprintConfig: { mode: 'error-graveyard', count: 10, instantFeedback: true, timed: false },
        descriptionVi: 'Xử lý triệt để câu vừa làm sai trước khi nghỉ.',
      },
    ],
  },
  {
    day: 3,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Part 6 Chèn Câu (Sentence Insertion) & Liên Từ / Giới Từ Part 5',
    targetGoalVi: 'Giải quyết dứt điểm dạng Sentence Insertion ở Part 6 (mục tiêu ≥ 13/16).',
    blocks: [
      {
        title: 'Khởi động SRS Từ vựng (Connectors & Contracts)',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Ôn kỹ cặp liên từ vs giới từ (although vs despite, while vs during).',
      },
      {
        title: 'Part 6 Chuyên Sâu: 4 Đoạn Có Câu Chèn Câu',
        minutes: 45,
        focusPart: 6,
        sprintConfig: { mode: 'part-drill', part: 6, count: 16, instantFeedback: true, timed: true },
        descriptionVi: 'Đọc câu trước + câu sau chỗ trống để bắt mạch đại từ & logic.',
      },
      {
        title: 'Part 5 Liên Từ, Giới Từ & Mệnh Đề Quan Hệ',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Phân biệt mệnh đề (+ V) và cụm danh từ (+ NP).',
      },
      {
        title: 'Đối chiếu bẫy Part 6 & Part 5',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Kiểm tra bẫy câu chèn câu lạc chủ đề và rút gọn phân từ.',
      },
      {
        title: 'Part 3 Khởi Động: Đọc Trước 3 Câu Hỏi Trong 8 Giây',
        minutes: 40,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 12, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện bắt từ khóa ai nói, ở đâu, yêu cầu làm gì.',
      },
      {
        title: 'Smart Interleaved 15 câu tổng hợp',
        minutes: 35,
        focusPart: 1,
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Đan xen P1–P2–P5–P6 chống nhàm chán.',
      },
      {
        title: 'Củng cố từ vựng yếu + Graveyard',
        minutes: 35,
        focusPart: 'vocab',
        descriptionVi: 'Dọn thẻ SRS đến hạn và chơi Confusable Pair Quiz.',
      },
    ],
  },
  {
    day: 4,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Chặn Domino Part 3 (Q52–66) & Bứt Phá Part 4 (Q82–99)',
    targetGoalVi: 'Giữ vững tập trung chuỗi hội thoại/bài nói dài, bỏ ngay câu hụt để cứu 2 câu sau.',
    blocks: [
      {
        title: 'SRS Từ vựng Logistics & Operations',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Nạp từ vựng thông báo sân bay, nhà máy, lịch bảo trì.',
      },
      {
        title: 'Part 3 Chiến Thuật Bỏ Câu Hụt (Chống Domino)',
        minutes: 45,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Nghe 5 hội thoại liên tiếp, chuyển câu ngay khi sang đoạn mới.',
      },
      {
        title: 'Part 4 Bài Nói Dài & Biểu Đồ Graphic',
        minutes: 45,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Đọc bảng/lịch trước khi nghe; đối chiếu nhãn cột và con số.',
      },
      {
        title: 'Đối chiếu bẫy Paraphrase P3–P4',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Nhận diện cách đổi từ đồng nghĩa giữa audio và đáp án.',
      },
      {
        title: 'Part 7 Single Passage: Email & Notice',
        minutes: 45,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 12, instantFeedback: true, timed: true },
        descriptionVi: 'Áp dụng thói quen đọc kỹ bằng chứng thay vì lướt ẩu.',
      },
      {
        title: 'Weakness Sniper P1 + P4 + P5',
        minutes: 35,
        focusPart: 4,
        sprintConfig: { mode: 'weakness-sniper', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Tấn công trực diện 3 Part đỏ trên hồ sơ.',
      },
      {
        title: 'Error Graveyard + SRS cuối ngày',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn 100% lỗi sai mới phát sinh.',
      },
    ],
  },
  {
    day: 5,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Part 7 Single + Paraphrase & Tốc Độ Chuẩn Part 5–6',
    targetGoalVi: 'Hoàn thành 15 câu Part 5 dưới 6 phút mà vẫn đúng ≥ 80%.',
    blocks: [
      {
        title: 'SRS Từ vựng Finance & HR',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Từ vựng hợp đồng, hóa đơn, hoàn tiền, tuyển dụng.',
      },
      {
        title: 'Part 5 Bẫy Nâng Cao (Q120–130)',
        minutes: 35,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Rèn phân biệt giới từ, đại từ phản thân, từ vựng cận nghĩa.',
      },
      {
        title: 'Part 7 Single: Article, Chat & Web Page',
        minutes: 45,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện câu suy luận (Implied) và câu hỏi NOT/TRUE.',
      },
      {
        title: 'Listening P1 + P2 Tốc Độ Cao',
        minutes: 35,
        focusPart: 2,
        sprintConfig: { mode: 'part-drill', part: 2, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ tai nhạy với câu hỏi gián tiếp & câu phủ định.',
      },
      {
        title: 'Đối chiếu bẫy Part 7 & Part 5',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Soi kỹ bẫy cực đoan (always/never/only) trong Part 7.',
      },
      {
        title: 'Smart Interleaved 15 câu',
        minutes: 40,
        focusPart: 7,
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ nhịp chuyển đổi nhanh giữa Nghe và Đọc.',
      },
      {
        title: 'Vocab Fast-Learn (Cloze + Confusable Pairs)',
        minutes: 40,
        focusPart: 'vocab',
        descriptionVi: 'Củng cố 40 thẻ từ vựng trọng tâm Tuần 1.',
      },
    ],
  },
  {
    day: 6,
    phase: 'Phase 1: Vá Lỗ Hổng',
    title: 'Tổng Ôn Giai Đoạn 1 & Chuẩn Bị Thi Thử Full Test #1',
    targetGoalVi: 'Sạch toàn bộ Error Graveyard & sẵn sàng bứt phá ≥ 680+ ở Mock #1.',
    blocks: [
      {
        title: 'Tổng ôn SRS Từ vựng Giai đoạn 1',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Dọn toàn bộ từ vựng đến hạn trong Tuần 1.',
      },
      {
        title: 'Dọn sạch Kho Lỗi Sai (Error Graveyard)',
        minutes: 40,
        focusPart: 1,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Làm lại toàn bộ câu sai tích lũy từ Day 1–5.',
      },
      {
        title: 'Mini-Test Listening P1–P4 (40 câu)',
        minutes: 45,
        focusPart: 4,
        sprintConfig: { mode: 'weakness-sniper', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện sức bền nghe liên tục trước Mock Test #1.',
      },
      {
        title: 'Mini-Test Reading P5–P7 (40 câu)',
        minutes: 45,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Rèn kỹ năng đánh dấu bằng chứng đoạn văn.',
      },
      {
        title: 'Tổng ôn toàn bộ bẫy Đối Chiếu Bẫy',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Đọc lại checklist 7 Part trước ngày thi thử #1.',
      },
      {
        title: 'Chế độ giải thích tức thì ETS Sample (Reading)',
        minutes: 50,
        focusPart: 'cbt',
        descriptionVi: 'Làm quen thao tác giao diện CBT trước kỳ thi thử 200 câu.',
      },
    ],
  },

  // ==================== PHASE 2: BỨT PHÁ P3-P4-P7 (Day 7..13) ====================
  {
    day: 7,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'MOCK TEST #1 — Full 200 Câu CBT (120 Phút Nghiêm Ngặt)',
    targetGoalVi: 'Hoàn thành Full Test #1 (45p L + 75p R), mục tiêu chạm mốc 680–730/990.',
    blocks: [
      {
        title: 'Làm nóng tai 10 phút với Part 1 & Part 2',
        minutes: 15,
        focusPart: 1,
        sprintConfig: { mode: 'part-drill', part: 1, count: 6, instantFeedback: true, timed: false },
        descriptionVi: 'Kích hoạt phản xạ nghe trước khi bấm giờ Full Test.',
      },
      {
        title: 'THI THỬ FULL CBT TEST #1 (200 câu — 120 phút)',
        minutes: 120,
        focusPart: 'cbt',
        descriptionVi: 'Chạy chế độ Exam Mode (Split 45m/75m), dùng đủ 75 phút Reading để soi bẫy.',
      },
      {
        title: 'Nghỉ & Soát tổng kết điểm 7 Part sau thi',
        minutes: 25,
        focusPart: 'cbt',
        descriptionVi: 'Xem bảng phân tích đúng/sai từng Part và lưu câu sai vào Error Log.',
      },
      {
        title: 'Chữa nóng Part 1 + Part 5 sai trong Mock #1',
        minutes: 45,
        focusPart: 5,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Giải thích ngay các câu mất điểm oan ở P1 và P5.',
      },
      {
        title: 'Lưu & Ôn SRS Từ vựng mới rút ra từ Mock #1',
        minutes: 35,
        focusPart: 'vocab',
        descriptionVi: 'Đưa từ vựng gây sai vào Priority SRS.',
      },
    ],
  },
  {
    day: 8,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'Chữa Sâu Mock #1 + Shadowing Part 3–4 Khó',
    targetGoalVi: 'Hiểu 100% nguyên nhân sai của Mock #1 và khóa chặt từ đồng nghĩa paraphrase.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn các từ vừa lưu từ Mock #1.',
      },
      {
        title: 'Chữa sâu Listening Mock #1 + Shadowing Transcript',
        minutes: 60,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Nghe lại từng đoạn Part 3–4 sai, đọc nhại theo tốc độ gốc.',
      },
      {
        title: 'Chữa sâu Reading Mock #1 (P6 & P7)',
        minutes: 60,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Gạch chân chính xác câu bằng chứng trong bài đọc.',
      },
      {
        title: 'Đối chiếu bẫy từ lỗi Mock #1',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Tổng hợp mẫu bẫy lặp lại nhiều nhất.',
      },
      {
        title: 'Weakness Sniper 15 câu',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'weakness-sniper', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Kiểm chứng khả năng tránh lặp lại lỗi cũ.',
      },
      {
        title: 'Fast-Learn Vocab (Context Cloze & Audio Match)',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Ghi nhớ sâu từ vựng trong ngữ cảnh kinh doanh.',
      },
    ],
  },
  {
    day: 9,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'Part 3 Hội Thoại 3 Người & Intended Meaning + Part 5 Siêu Tốc',
    targetGoalVi: 'Làm chủ câu hỏi hàm ý ("What does the woman mean when she says...") ở Part 3.',
    blocks: [
      {
        title: 'SRS Từ vựng Marketing & Client Care',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Ôn cụm từ phản hồi dịch vụ và khuyến mãi.',
      },
      {
        title: 'Part 3 Intended Meaning & 3-Speaker Drills',
        minutes: 50,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 18, instantFeedback: true, timed: true },
        descriptionVi: 'Đọc câu trích dẫn và đoán ý định thực sự của người nói.',
      },
      {
        title: 'Part 5 Tốc Độ Chuẩn (≤ 20s/câu nhưng không ẩu)',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Rèn nhịp ổn định 15–20 giây/câu để giữ thời gian cho Part 7.',
      },
      {
        title: 'Part 6 Chuẩn Xác 16 Câu (8 phút)',
        minutes: 35,
        focusPart: 6,
        sprintConfig: { mode: 'part-drill', part: 6, count: 16, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ độ chính xác ≥ 80% cả câu từ vựng và chèn câu.',
      },
      {
        title: 'Đối chiếu bẫy Intended Meaning & Word Form',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Phân biệt nghĩa đen vs hàm ý trong văn nói công sở.',
      },
      {
        title: 'Smart Interleaved 15 câu + Vocab Quiz',
        minutes: 70,
        focusPart: 7,
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện kết hợp đa kỹ năng + chơi Match/Cloze.',
      },
    ],
  },
  {
    day: 10,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'Part 7 Double Passages & Sức Bền Part 4 (30 Câu Liên Tục)',
    targetGoalVi: 'Đạt ≥ 8/10 Double Passages & giữ phong độ nửa sau Part 4 (Q82–100).',
    blocks: [
      {
        title: 'SRS Từ vựng Procurement & Shipping',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Từ vựng đơn hàng, hóa đơn, đổi trả, thông báo giao nhận.',
      },
      {
        title: 'Part 4 Sức Bền 30 Câu Liên Tục (Chặn tụt pin Q82–100)',
        minutes: 50,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 18, instantFeedback: true, timed: true },
        descriptionVi: 'Tập trung tối đa vào bảng biểu và câu hỏi tiếp theo làm gì.',
      },
      {
        title: 'Part 7 Double Passages: Đối Chiếu 2 Văn Bản',
        minutes: 55,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Tìm điểm giao nhau (ngày, mã đơn, tên người) giữa Email và Hóa đơn/Bảng.',
      },
      {
        title: 'Đối chiếu bẫy Double Passage & Part 4',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Tránh bẫy lấy thông tin đúng ở văn bản A nhưng sai điều kiện ở văn bản B.',
      },
      {
        title: 'Error Graveyard + Part 1 Kiểm Tra Lại',
        minutes: 45,
        focusPart: 1,
        sprintConfig: { mode: 'error-graveyard', count: 12, instantFeedback: true, timed: false },
        descriptionVi: 'Đảm bảo Part 1 luôn giữ mức 5–6/6.',
      },
      {
        title: 'Vocab Audio Match & Confusable Pairs',
        minutes: 45,
        focusPart: 'vocab',
        descriptionVi: 'Ôn 50 từ vựng hay xuất hiện trong Email/Invoice.',
      },
    ],
  },
  {
    day: 11,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'Đột Phá Part 7 Triple Passages (Cụm 186–200)',
    targetGoalVi: 'Giải quyết nỗi sợ Triple Passage (từ 5/15 baseline lên ≥ 10/15).',
    blocks: [
      {
        title: 'SRS Từ vựng Paraphrase Part 7',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Cặp đồng nghĩa học thuật/thương mại thường gặp ở cụm 186–200.',
      },
      {
        title: 'Part 7 Triple Passages: Chiến Lược Quét 3 Văn Bản',
        minutes: 65,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Đọc câu hỏi trước -> định vị văn bản chứa đáp án -> nối chéo 2 văn bản còn lại.',
      },
      {
        title: 'Đối chiếu bẫy Triple Cross-Reference & NOT/TRUE',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Xử lý bẫy thông tin bị phủ định hoặc chỉ áp dụng cho chi nhánh khác.',
      },
      {
        title: 'Listening P2 + P3 Tốc Độ Cao',
        minutes: 45,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện tai bắt kịp tốc độ hội thoại nhanh.',
      },
      {
        title: 'Weakness Sniper Đa Part (P1–P4–P5–P7)',
        minutes: 40,
        focusPart: 7,
        sprintConfig: { mode: 'weakness-sniper', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Bắn tỉa đúng nhóm lỗi yếu nhất hiện tại.',
      },
      {
        title: 'Ôn SRS cuối ngày',
        minutes: 35,
        focusPart: 'vocab',
        descriptionVi: 'Củng cố từ vựng qua Context Cloze.',
      },
    ],
  },
  {
    day: 12,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'MOCK TEST #2 — Full 200 Câu CBT (Tối Ưu Thời Gian Reading)',
    targetGoalVi: 'Chạm ngưỡng 750+/990; Reading sử dụng hợp lý thời gian để soi bằng chứng Part 7.',
    blocks: [
      {
        title: 'Khởi động nhẹ 10 từ vựng + 5 câu Part 5',
        minutes: 15,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 5, instantFeedback: true, timed: false },
        descriptionVi: 'Làm nóng não trước khi thi thử #2.',
      },
      {
        title: 'THI THỬ FULL CBT TEST #2 (200 câu — 120 phút)',
        minutes: 120,
        focusPart: 'cbt',
        descriptionVi: 'Áp dụng chiến thuật bỏ câu hụt ở P3–P4 và đối chiếu bằng chứng P7.',
      },
      {
        title: 'Đọc bảng phân tích kết quả Mock #2',
        minutes: 25,
        focusPart: 'cbt',
        descriptionVi: 'So sánh điểm với Mock #1 và hồ sơ gốc 574/990.',
      },
      {
        title: 'Sửa ngay cụm câu sai P4 & P7 Triple',
        minutes: 50,
        focusPart: 7,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Lưu toàn bộ câu sai quan trọng vào Error Log.',
      },
      {
        title: 'Ôn SRS từ vựng từ Mock #2',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Đưa từ chưa thuộc vào Priority SRS.',
      },
    ],
  },
  {
    day: 13,
    phase: 'Phase 2: Bứt Phá P3-P4-P7',
    title: 'Chữa Sâu Mock #2 & Tổng Rà Soát Lỗi Giai Đoạn 2',
    targetGoalVi: 'Giải tỏa toàn bộ thẻ lỗi tồn đọng; xác định rõ 2 Part cần kéo lên 850+.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn từ vựng đến hạn trong ngày.',
      },
      {
        title: 'Chữa sâu Listening Mock #2 (P2 câu cuối + P3 + P4)',
        minutes: 60,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Nghe lại đoạn sai, ghi nhận bẫy paraphrase.',
      },
      {
        title: 'Chữa sâu Reading Mock #2 (P5–P6–P7)',
        minutes: 60,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Kiểm tra lại lý do loại trừ từng đáp án A/B/C/D.',
      },
      {
        title: 'Đối chiếu bẫy nâng cao',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Ôn lại toàn bộ 7 nhóm bẫy TOEIC 850+.',
      },
      {
        title: 'Smart Interleaved 15 câu',
        minutes: 35,
        focusPart: 5,
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ độ nhạy chuyển mạch giữa các Part.',
      },
      {
        title: 'Vocab Fast-Learn Tổng Ôn Tuần 2',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Luyện Cloze + Confusable Pairs.',
      },
    ],
  },

  // ==================== PHASE 3: TĂNG TỐC 850+ (Day 14..20) ====================
  {
    day: 14,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'Full Listening 100 Câu Liên Tục & Chiến Thuật Giữ Nhịp 45 Phút',
    targetGoalVi: 'Đạt ≥ 85/100 Listening trong điều kiện chạy 1 mạch 45 phút không ngắt quãng.',
    blocks: [
      {
        title: 'SRS Từ vựng chuyên ngành IT, Hội Nghị & Du Lịch',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Bổ sung nhóm từ vựng 850+ ít gặp nhưng hay quyết định câu khó.',
      },
      {
        title: 'Chạy Full Listening Section (100 câu — 45 phút)',
        minutes: 50,
        focusPart: 'cbt',
        descriptionVi: 'Mở CBT chọn riêng Part 1–2–3–4 thi liên tục 45 phút.',
      },
      {
        title: 'Phân tích & Shadowing các cụm sai Q52–66 & Q82–100',
        minutes: 55,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Khắc phục triệt để điểm rơi thể lực nửa sau Listening.',
      },
      {
        title: 'Part 5 + Part 6 Tốc Độ (46 câu — 17 phút)',
        minutes: 45,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ nhịp P5–P6 gọn trong 17 phút, độ chính xác ≥ 85%.',
      },
      {
        title: 'Đối chiếu bẫy Part 1 & Part 4',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Kiểm tra bẫy trạng thái vs hành động & bẫy thông tin phủ định.',
      },
      {
        title: 'Error Graveyard + Vocab Cloze',
        minutes: 40,
        focusPart: 'vocab',
        descriptionVi: 'Dọn thẻ sai và ôn từ vựng.',
      },
    ],
  },
  {
    day: 15,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'Full Reading 100 Câu (75 Phút) & Chuyển Hóa 9 Phút Dư Thành Điểm',
    targetGoalVi: 'Đạt ≥ 78–82/100 Reading bằng cách tận dụng thời gian để kiểm tra câu bẫy.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn các từ vựng Part 7 hay gặp.',
      },
      {
        title: 'Chạy Full Reading Section (100 câu — 75 phút)',
        minutes: 75,
        focusPart: 'cbt',
        descriptionVi: 'Phân bổ: P5 (10p) + P6 (8p) + P7 Single (26p) + P7 Double/Triple (28p) + Check (3p).',
      },
      {
        title: 'Soi kỹ câu sai dưới ngưỡng thời gian (Pacing Guardrail)',
        minutes: 45,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Rà lại toàn bộ câu khoanh nhanh bị dính bẫy.',
      },
      {
        title: 'Part 1 + Part 2 Giữ Cảm Giác Tai',
        minutes: 35,
        focusPart: 1,
        sprintConfig: { mode: 'part-drill', part: 1, count: 10, instantFeedback: true, timed: true },
        descriptionVi: 'Duy trì độ chính xác 90–100% ở Part 1–2.',
      },
      {
        title: 'Đối chiếu bẫy Part 7 Inference & NOT',
        minutes: 25,
        focusPart: 'traps',
        descriptionVi: 'Khóa quy tắc loại trừ 3 đáp án sai bằng chứng.',
      },
      {
        title: 'Confusable Trap Quiz + Graveyard',
        minutes: 35,
        focusPart: 'vocab',
        descriptionVi: 'Chốt từ vựng dễ nhầm trong ngày.',
      },
    ],
  },
  {
    day: 16,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'MOCK TEST #3 — Full 200 Câu CBT (Mục Tiêu ≥ 800/990)',
    targetGoalVi: 'Vượt mốc 800/990, Listening ≥ 430 & Reading ≥ 370.',
    blocks: [
      {
        title: 'Warm-up nhẹ 5 phút (Part 1 + Vocab)',
        minutes: 15,
        focusPart: 1,
        sprintConfig: { mode: 'part-drill', part: 1, count: 6, instantFeedback: true, timed: false },
        descriptionVi: 'Mở tai trước giờ thi thử.',
      },
      {
        title: 'THI THỬ FULL CBT TEST #3 (200 câu — 120 phút)',
        minutes: 120,
        focusPart: 'cbt',
        descriptionVi: 'Thi thử mô phỏng áp lực phòng thi CBT thực tế.',
      },
      {
        title: 'Phân tích bản đồ điểm 7 Part Mock #3',
        minutes: 25,
        focusPart: 'cbt',
        descriptionVi: 'Kiểm tra tiến độ so với ngưỡng 850+ (L ≥ 88/100, R ≥ 82/100).',
      },
      {
        title: 'Chữa câu sai Part 5–6–7 Triple Mock #3',
        minutes: 50,
        focusPart: 7,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Lưu ngay câu sai vào Kho Lỗi Sai.',
      },
      {
        title: 'SRS Từ vựng từ Mock #3',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Ôn các từ mới và cặp từ gây nhầm lẫn.',
      },
    ],
  },
  {
    day: 17,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'Chữa Sâu Mock #3 & Bắn Tỉa Câu Khó 850+ (P2–P4–P5–P7)',
    targetGoalVi: 'Giải quyết triệt để các câu phân loại 850+ (câu 26–31, 125–130, 186–200).',
    blocks: [
      {
        title: 'SRS Từ vựng nâng cao 850+',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn bộ từ vựng mục tiêu 850+ trong kho 920+ từ.',
      },
      {
        title: 'Chữa sâu Listening Mock #3 + Shadowing',
        minutes: 55,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Tập trung đoạn bài nói có bẫy chuyển ý ("Actually...", "However...").',
      },
      {
        title: 'Part 5 Câu Khó (Collocations & Word Choice)',
        minutes: 45,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện 20 câu từ vựng/ngữ pháp khó nhất.',
      },
      {
        title: 'Part 7 Triple & Inference Nâng Cao',
        minutes: 55,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Rèn tốc độ nối thông tin giữa 3 văn bản khác định dạng.',
      },
      {
        title: 'Đối chiếu bẫy 850+ & Smart Interleaved',
        minutes: 35,
        focusPart: 'traps',
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Kiểm tra lại tốc độ phản xạ tổng hợp.',
      },
      {
        title: 'Fast-Learn Vocab Match & Cloze',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Củng cố từ vựng cuối ngày.',
      },
    ],
  },
  {
    day: 18,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'Nước Rút Tuần 3: Vá Điểm Yếu Còn Lại & Cày Sạch Error Graveyard',
    targetGoalVi: 'Đưa số lỗi Open trong Error Graveyard về dưới 5 câu.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Xử lý toàn bộ thẻ từ vựng đến hạn.',
      },
      {
        title: 'Phục thù toàn bộ Error Graveyard',
        minutes: 50,
        focusPart: 1,
        sprintConfig: { mode: 'error-graveyard', count: 20, instantFeedback: true, timed: false },
        descriptionVi: 'Làm lại đến khi thẻ lỗi chuyển sang Resolved.',
      },
      {
        title: 'Weakness Sniper: P1 + P4 + P5 + P7',
        minutes: 50,
        focusPart: 4,
        sprintConfig: { mode: 'weakness-sniper', count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ độ chính xác ≥ 85% trên các Part từng yếu.',
      },
      {
        title: 'Part 6 & Part 7 Double Passages Timed',
        minutes: 50,
        focusPart: 6,
        sprintConfig: { mode: 'part-drill', part: 6, count: 16, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ tốc độ đọc mượt không vấp.',
      },
      {
        title: 'Listening P2 + P3 Chống Mất Tập Trung',
        minutes: 40,
        focusPart: 2,
        sprintConfig: { mode: 'part-drill', part: 2, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Nghe dứt khoát 1 lần duy nhất.',
      },
      {
        title: 'Chơi Vocab Fast-Learn ôn sâu',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Audio Listening Match + Confusable Pairs.',
      },
    ],
  },
  {
    day: 19,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'MOCK TEST #4 — Full 200 Câu CBT (Mô Phỏng Ca Thi Thật)',
    targetGoalVi: 'Chạm mốc ≥ 840–860/990 trong bài thi thử 200 câu chuẩn format.',
    blocks: [
      {
        title: 'Làm nóng tai 10 phút',
        minutes: 15,
        focusPart: 1,
        sprintConfig: { mode: 'part-drill', part: 1, count: 6, instantFeedback: true, timed: false },
        descriptionVi: 'Khởi động nhẹ nhàng không gây mỏi.',
      },
      {
        title: 'THI THỬ FULL CBT TEST #4 (200 câu — 120 phút)',
        minutes: 120,
        focusPart: 'cbt',
        descriptionVi: 'Chạy đúng nhịp 45p Listening + 75p Reading trên màn hình laptop.',
      },
      {
        title: 'Đánh giá chỉ số sẵn sàng 850+',
        minutes: 25,
        focusPart: 'cbt',
        descriptionVi: 'Kiểm tra từng Part xem còn Part nào dưới ngưỡng mục tiêu.',
      },
      {
        title: 'Chữa câu sai Mock #4',
        minutes: 50,
        focusPart: 7,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Phân tích nguyên nhân sai để tránh lặp lại ở giai đoạn chốt.',
      },
      {
        title: 'SRS Từ vựng từ Mock #4',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Lưu từ mới/từ quên vào Priority SRS.',
      },
    ],
  },
  {
    day: 20,
    phase: 'Phase 3: Tăng Tốc 850+',
    title: 'Chữa Sâu Mock #4 & Tinh Chỉnh Chiến Thuật Reading 75 Phút',
    targetGoalVi: 'Ổn định nhịp độ 75 phút Reading & 100% Part 1–2–5 vững vàng.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Duy trì retention > 90% cho bộ từ trọng tâm.',
      },
      {
        title: 'Chữa sâu Listening Mock #4 + Shadowing',
        minutes: 55,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Khóa kỹ các câu suy luận và biểu đồ.',
      },
      {
        title: 'Chữa sâu Reading Mock #4 (Triple & Sentence Insertion)',
        minutes: 60,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Rà kỹ 15 câu cuối đề.',
      },
      {
        title: 'Đối chiếu bẫy tổng hợp',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Thực hành lại toàn bộ tình huống bẫy.',
      },
      {
        title: 'Smart Interleaved 20 câu',
        minutes: 40,
        focusPart: 5,
        sprintConfig: { mode: 'smart-interleaved', count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Ôn tổng hợp 7 Part giữ cảm giác sắc bén.',
      },
      {
        title: 'Vocab Fast-Learn ôn nhanh',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Context Cloze + Confusable Trap Quiz.',
      },
    ],
  },

  // ==================== PHASE 4: CHỐT PHONG ĐỘ (Day 21..24) ====================
  {
    day: 21,
    phase: 'Phase 4: Chốt Phong Độ',
    title: 'Đề Mẫu Chính Thức ETS (60 Câu) + Audio Phòng Thu & Vá Lỗ Cuối',
    targetGoalVi: 'Đạt ≥ 90% trên đề mẫu ETS chính thức và xử lý hết các lỗi còn lại.',
    blocks: [
      {
        title: 'SRS Từ vựng buổi sáng',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Ôn toàn bộ thẻ từ vựng ưu tiên.',
      },
      {
        title: 'Làm ETS Official Sample Test (60 câu + Audio WAV thật)',
        minutes: 65,
        focusPart: 'cbt',
        descriptionVi: 'Làm quen chuẩn giọng đọc, tốc độ ngắt nghỉ chính thức của ETS.',
      },
      {
        title: 'Phân tích câu sai & Shadowing ETS Audio',
        minutes: 45,
        focusPart: 3,
        sprintConfig: { mode: 'part-drill', part: 3, count: 12, instantFeedback: true, timed: false },
        descriptionVi: 'Nhại theo giọng đọc chuẩn ETS để tai bắt nhịp thi thật.',
      },
      {
        title: 'Weakness Sniper: Part 1 & Part 5',
        minutes: 45,
        focusPart: 1,
        sprintConfig: { mode: 'weakness-sniper', count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ chắc điểm số dễ ăn nhất đề.',
      },
      {
        title: 'Dọn sạch Error Graveyard',
        minutes: 35,
        focusPart: 7,
        sprintConfig: { mode: 'error-graveyard', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Đảm bảo không còn câu lỗi nào chưa ôn.',
      },
      {
        title: 'Confusable Trap Quiz tổng ôn',
        minutes: 25,
        focusPart: 'vocab',
        descriptionVi: 'Chốt các cặp từ dễ nhầm nhất.',
      },
    ],
  },
  {
    day: 22,
    phase: 'Phase 4: Chốt Phong Độ',
    title: 'Tổng Ôn Trọng Tâm Part 1–4–5–7 & Bộ Đề Tự Nhập (Nếu Có)',
    targetGoalVi: 'Củng cố tự tin trên mọi dạng bài, ổn định tốc độ & tâm lý.',
    blocks: [
      {
        title: 'SRS Từ vựng (chỉ ôn từ Learning/Relearning)',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Lọc đúng các từ còn dễ quên để chốt nhớ.',
      },
      {
        title: 'Part 1 + Part 2 Sắc Bén (20 câu)',
        minutes: 35,
        focusPart: 2,
        sprintConfig: { mode: 'part-drill', part: 2, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Giữ phản xạ nghe ngay từ giây đầu.',
      },
      {
        title: 'Part 3 + Part 4 Biểu Đồ & Paraphrase',
        minutes: 50,
        focusPart: 4,
        sprintConfig: { mode: 'part-drill', part: 4, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Luyện sức bền nghe 1 lần chọn ngay.',
      },
      {
        title: 'Part 5 + Part 6 Giữ Tốc Độ & Chính Xác',
        minutes: 45,
        focusPart: 5,
        sprintConfig: { mode: 'part-drill', part: 5, count: 20, instantFeedback: true, timed: true },
        descriptionVi: 'Không để mất điểm ngữ pháp cơ bản.',
      },
      {
        title: 'Part 7 Double & Triple (Đối chiếu bằng chứng)',
        minutes: 50,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 15, instantFeedback: true, timed: true },
        descriptionVi: 'Thực hành thói quen kiểm chứng bằng chứng trước khi bấm câu tiếp.',
      },
      {
        title: 'Chốt Cheat-Sheet Đối Chiếu Bẫy Cá Nhân',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Đọc lại toàn bộ 7 quy tắc vàng phòng thi.',
      },
    ],
  },
  {
    day: 23,
    phase: 'Phase 4: Chốt Phong Độ',
    title: 'Giữ Nhịp Thi Đấu Nhẹ Nhàng (50% Tải) & Tổng Ôn Từ Vựng',
    targetGoalVi: 'Giữ cảm giác tay và tai sắc bén mà không gây quá tải não bộ.',
    blocks: [
      {
        title: 'Ôn nhẹ SRS Từ vựng đến hạn',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Không nhồi từ mới; chỉ củng cố từ đã học.',
      },
      {
        title: 'Mini-Listening 20 câu (P1–P2–P3–P4)',
        minutes: 35,
        focusPart: 1,
        sprintConfig: { mode: 'smart-interleaved', count: 15, instantFeedback: true, timed: false },
        descriptionVi: 'Nghe giữ nhịp tự nhiên, không căng thẳng.',
      },
      {
        title: 'Mini-Reading 20 câu (P5–P6–P7)',
        minutes: 40,
        focusPart: 7,
        sprintConfig: { mode: 'part-drill', part: 7, count: 10, instantFeedback: true, timed: true },
        descriptionVi: 'Đọc vừa sức, kiểm tra kỹ bằng chứng.',
      },
      {
        title: 'Dọn nốt Error Graveyard về 0 lỗi Open',
        minutes: 35,
        focusPart: 5,
        sprintConfig: { mode: 'error-graveyard', count: 10, instantFeedback: true, timed: false },
        descriptionVi: 'Hoàn tất 100% lỗi sai tích lũy.',
      },
      {
        title: 'Đọc lại Đối Chiếu Bẫy + Chiến Thuật 120 Phút',
        minutes: 30,
        focusPart: 'traps',
        descriptionVi: 'Nhắc lại phân bổ thời gian: L 45p, R: P5 10p / P6 8p / P7 54p / Check 3p.',
      },
      {
        title: 'Audio Match thư giãn & Xuất Backup tiến độ',
        minutes: 30,
        focusPart: 'vocab',
        descriptionVi: 'Chơi nhẹ Audio Match + xuất file backup an toàn.',
      },
    ],
  },
  {
    day: 24,
    phase: 'Phase 4: Chốt Phong Độ',
    title: 'Trước Ngày Thi: Khởi Động Tai 15 Phút & Nghỉ Sớm',
    targetGoalVi: 'Giữ đầu óc tỉnh táo, tự tin bước vào phòng thi TOEIC CBT chính thức.',
    blocks: [
      {
        title: 'Nghe làm quen tai 15 phút (ETS Official Audio)',
        minutes: 20,
        focusPart: 'cbt',
        descriptionVi: 'Chỉ nghe nhẹ cho tai quen âm lượng và nhịp nói tiếng Anh.',
      },
      {
        title: 'Đọc nhanh 1 trang Cheat-Sheet Đối Chiếu Bẫy',
        minutes: 20,
        focusPart: 'traps',
        descriptionVi: 'Nhớ quy tắc: Part 1 không người loại being; Part 5 soi Verb trước; Part 7 kiểm chứng bằng chứng.',
      },
      {
        title: 'Ôn nhẹ 15 thẻ từ vựng quen thuộc lấy tự tin',
        minutes: 20,
        focusPart: 'vocab',
        descriptionVi: 'Không học từ mới trong ngày cuối cùng.',
      },
      {
        title: 'Làm 10 câu Smart Interleaved nhẹ giữ cảm giác',
        minutes: 25,
        focusPart: 1,
        sprintConfig: { mode: 'smart-interleaved', count: 10, instantFeedback: true, timed: false },
        descriptionVi: 'Duy trì sự tự tin và bình tĩnh.',
      },
      {
        title: 'Kiểm tra CCCD/Phiếu dự thi & ngủ trước 22:30',
        minutes: 35,
        focusPart: 'traps',
        descriptionVi: 'Chuẩn bị giấy tờ, nước uống, nghỉ ngơi đầy đủ trước ngày thi chính thức.',
      },
    ],
  },
];

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const PLAN_START_ISO = getLocalTodayIso();

export const CRASH_PLAN_24_DAYS: CrashDayPlan[] = DAY_SEEDS.map((seed) => {
  const dateIso = addDaysIso(PLAN_START_ISO, seed.day - 1);
  const dayPrefix = `d${String(seed.day).padStart(2, '0')}`;
  const blocks: DailyMissionBlock[] = seed.blocks.map((b, idx) => ({
    ...b,
    id: `${dayPrefix}-b${idx + 1}`,
  }));
  const totalMinutes = blocks.reduce((acc, b) => acc + b.minutes, 0);

  return {
    day: seed.day,
    dateIso,
    phase: seed.phase,
    title: seed.title,
    targetGoalVi: seed.targetGoalVi,
    totalMinutes,
    blocks,
  };
});

export const TRAP_COMPARISON_DRILLS: TrapComparisonDrillItem[] = [
  {
    id: 'TRAP-P1-01',
    part: 1,
    title: 'Part 1 • Tranh Không Người: Bẫy "are being + V3"',
    scenarioPrompt:
      'Ảnh chụp một nhà kho yên tĩnh, KHÔNG có nhân viên nào, các thùng carton đã được xếp gọn trên kệ gỗ.',
    temptingOption: 'Cardboard boxes are being stacked on wooden shelves.',
    correctOption: 'Cardboard boxes have been stacked on wooden shelves.',
    options: [
      'Cardboard boxes are being stacked on wooden shelves.',
      'Cardboard boxes have been stacked on wooden shelves.',
      'A worker is sealing a cardboard box with tape.',
    ],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Bẫy being + V3 (Tranh không người)',
      trapChoiceSummary:
        '"are being stacked" nghe rất giống cảnh hộp xếp trên kệ, nhưng "being + V3" bắt buộc phải có NGƯỜI đang thực hiện hành động ngay lúc chụp.',
      correctLogicSummary:
        'Tranh không có người phải dùng thì hoàn thành bị động ("have been stacked") hoặc bị động trạng thái ("are stacked") để tả kết quả đã hoàn tất.',
      checkStepVi:
        'Quy tắc 1 giây: Thấy tranh KHÔNG CÓ NGƯỜI + nghe thấy "being" → Gạch bỏ ngay lập tức!',
    },
  },
  {
    id: 'TRAP-P1-02',
    part: 1,
    title: 'Part 1 • Tranh 1 Người: Hành Động (Putting on) vs Trạng Thái (Wearing)',
    scenarioPrompt:
      'Ảnh chụp người phụ nữ đang ngồi gõ laptop, trên mặt đã đeo sẵn kính và bên cạnh có cốc cà phê.',
    temptingOption: 'The woman is putting on a pair of glasses.',
    correctOption: 'The woman is wearing glasses while working at a desk.',
    options: [
      'The woman is putting on a pair of glasses.',
      'The woman is wearing glasses while working at a desk.',
      'The woman is pouring coffee into a ceramic mug.',
    ],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Action vs State (Đeo vào vs Đang đeo sẵn)',
      trapChoiceSummary:
        'Thí sinh nghe thấy từ khóa "glasses" đúng với vật trong ảnh nên chọn vội, bỏ qua động từ "putting on" (hành động đưa tay đeo lên).',
      correctLogicSummary:
        'Kính đã nằm cố định trên mặt và tay đang đặt trên bàn phím → dùng động từ trạng thái "is wearing".',
      checkStepVi:
        'Kiểm tra bàn tay trước khi chọn: tay không chạm vào kính/áo/nón → loại "putting on", chọn "wearing".',
    },
  },
  {
    id: 'TRAP-P2-01',
    part: 2,
    title: 'Part 2 • Câu Hỏi Gián Tiếp & Bẫy Lặp Âm (Sound-alike)',
    scenarioPrompt: 'Audio: "Where can I pick up the revised conference schedule?"',
    temptingOption: 'Yes, the conference room was reserved yesterday.',
    correctOption: 'Check with the receptionist on the ground floor.',
    options: [
      'Yes, the conference room was reserved yesterday.',
      'Check with the receptionist on the ground floor.',
      'At three thirty this afternoon.',
    ],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Indirect Answer + Repeat/Sound Trap',
      trapChoiceSummary:
        'Đáp án bẫy lặp lại từ "conference" và gần âm "revised / reserved", đồng thời câu Yes/No sai hoàn toàn với câu hỏi Where.',
      correctLogicSummary:
        'Part 2 nửa sau (Q18–31) thường trả lời gián tiếp bằng cách chỉ sang người khác hoặc địa điểm thay thế ("Check with...").',
      checkStepVi:
        'Câu hỏi Wh- (Where/When/Who) tuyệt đối loại Yes/No và cảnh giác đáp án lặp nguyên từ khóa.',
    },
  },
  {
    id: 'TRAP-P4-01',
    part: 4,
    title: 'Part 4 • Bẫy Đổi Ý (Self-Correction / Contrast) Nửa Sau Bài Nói',
    scenarioPrompt:
      'Audio: "Originally, the shuttle was scheduled to depart from Gate B at 9:00, but due to pavement repairs, please board at Gate D instead." — Question: Where should listeners wait for the shuttle?',
    temptingOption: 'At Gate B',
    correctOption: 'At Gate D',
    options: ['At Gate B', 'At Gate D', 'Inside the repair office'],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Bẫy Thông Tin Cũ Bị Sửa (But / Instead / Actually)',
      trapChoiceSummary:
        'Gate B được đọc to rõ ngay đầu câu nên người nghe mệt (Q82–99) dễ chốt luôn và bỏ lỡ vế đổi ý phía sau.',
      correctLogicSummary:
        'Thông tin sau các từ chuyển hướng "but", "however", "actually", "instead", "until further notice" mới là đáp án đúng.',
      checkStepVi:
        'Khi nghe thấy địa điểm/giờ đầu tiên ở Part 3–4, luôn giữ tai thêm 2 giây đề phòng cụm "but... instead".',
    },
  },
  {
    id: 'TRAP-P5-01',
    part: 5,
    title: 'Part 5 • Action Verb vs Linking Verb (Động Từ Thường vs Động Từ Nối)',
    scenarioPrompt:
      'The upgraded assembly line operates much more _______ than the previous model.',
    temptingOption: 'reliable (Adjective)',
    correctOption: 'reliably (Adverb)',
    options: ['reliable', 'reliably', 'reliability'],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Action Verb + Adverb vs Linking Verb + Adj',
      trapChoiceSummary:
        'Thấy "more ___" nhiều bạn quen tay chọn tính từ "reliable" vì hay gặp "more reliable than...".',
      correctLogicSummary:
        'Phải soi động từ chính TRƯỚC chỗ trống: "operates" là động từ chỉ hành động (không phải be/seem/remain/look/become) → bắt buộc dùng Trạng từ "reliably".',
      checkStepVi:
        'Soi động từ đứng trước "more ___": Action verb → chọn -ly (Adv); Linking verb → chọn Adj.',
    },
  },
  {
    id: 'TRAP-P5-02',
    part: 5,
    title: 'Part 5 • Cấu Trúc "find / make / keep + O + Adj" & Danh Từ Ghép',
    scenarioPrompt:
      'All traveling staff must adhere strictly to the updated _______ guidelines.',
    temptingOption: 'reimbursable (Adjective)',
    correctOption: 'reimbursement (Noun modifier)',
    options: ['reimbursable', 'reimbursement', 'reimburse'],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Compound Noun vs Misleading Adjective',
      trapChoiceSummary:
        'Thấy trước danh từ "guidelines" liền chọn tính từ "reimbursable" theo phản xạ máy móc "Adj + Noun".',
      correctLogicSummary:
        'Kiểm tra nghĩa ghép: "guidelines" (hướng dẫn) không thể "có thể được hoàn tiền" (reimbursable chỉ đi với expenses/costs). Cần danh từ "reimbursement" tạo thành cụm danh từ ghép "hướng dẫn hoàn chi phí".',
      checkStepVi:
        'Trước danh từ số nhiều/trừu tượng (policy, guidelines, procedures), luôn kiểm tra xem có phải Cụm Danh Từ Ghép không.',
    },
  },
  {
    id: 'TRAP-P6-01',
    part: 6,
    title: 'Part 6 • Câu Chèn Câu (Sentence Insertion): Mạch Đại Từ & Chủ Đề',
    scenarioPrompt:
      'Đoạn trước: "Our downtown branch will close for flooring upgrades from May 4 to May 8." [Chỗ trống] Đoạn sau: "During this period, customers may use our Westside office at no extra fee."',
    temptingOption: 'The Westside office was recently painted last summer.',
    correctOption: 'We apologize for any inconvenience this temporary closure may cause.',
    options: [
      'The Westside office was recently painted last summer.',
      'We apologize for any inconvenience this temporary closure may cause.',
      'Staff members must submit vacation forms by Friday.',
    ],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Sentence Insertion Logic Bridge',
      trapChoiceSummary:
        'Đáp án bẫy lặp lại từ "Westside office" ở câu sau nên đánh lừa thị giác rất mạnh.',
      correctLogicSummary:
        'Câu chèn đúng phải nối liền ý "đóng cửa từ 4–8/5" (temporary closure) sang "trong thời gian đó" (During this period) của câu sau.',
      checkStepVi:
        'Với câu Chèn Câu Part 6: Đọc kỹ 1 câu TRƯỚC + 1 câu SAU, kiểm tra đại từ nối (this/these/such/however) thay vì soi trùng từ khóa.',
    },
  },
  {
    id: 'TRAP-P7-01',
    part: 7,
    title: 'Part 7 • Triple Passage Cross-Reference & Bẫy Dư 9 Phút Đọc Ẩu',
    scenarioPrompt:
      'Email báo: "Giảm 15% cho đơn đặt hàng từ $500 trở lên." Hóa đơn: "Khách A đặt 4 hộp giấy ($90/hộp = $360) + phí ship $25." Câu hỏi: Khách A có được giảm 15% không?',
    temptingOption: 'Có, vì đơn hàng nằm trong tuần khuyến mãi.',
    correctOption: 'Không, vì tổng giá trị hàng ($360) chưa đạt ngưỡng $500.',
    options: [
      'Có, vì đơn hàng nằm trong tuần khuyến mãi.',
      'Không, vì tổng giá trị hàng ($360) chưa đạt ngưỡng $500.',
      'Có, nếu thanh toán bằng thẻ doanh nghiệp.',
    ],
    correctIndex: 1,
    trapComparison: {
      trapType: 'Cross-Document Condition Mismatch (Triple/Double)',
      trapChoiceSummary:
        'Đọc lướt thấy tên khách A và tuần khuyến mãi khớp nhau nên chọn ngay "Có", quên đối chiếu điều kiện số tiền tối thiểu ở văn bản 1.',
      correctLogicSummary:
        'Bạn đang dư 9 phút Reading! Hãy dùng 10 giây đối chiếu chéo đủ 2 điều kiện: (1) Thời gian hợp lệ + (2) Giá trị đơn ≥ $500.',
      checkStepVi:
        'Câu hỏi liên kết Double/Triple luôn kiểm tra ít nhất 2 văn bản — đừng bao giờ chốt đáp án chỉ từ 1 đoạn!',
    },
  },
];
