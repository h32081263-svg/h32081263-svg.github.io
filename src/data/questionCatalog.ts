import type {
  BuiltInCbtTestMeta,
  BuiltInCbtTestSpec,
  PartNumber,
  ToeicQuestion,
} from '../types/toeic';
import { LISTENING_BANK } from './listeningBank';
import { READING_BANK } from './readingBank';

export const CORE_BUILT_IN_QUESTIONS: ToeicQuestion[] = [
  ...LISTENING_BANK,
  ...READING_BANK,
];

function countParts(questions: ToeicQuestion[]): Record<PartNumber, number> {
  const counts: Record<PartNumber, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
    6: 0,
    7: 0,
  };
  for (const q of questions) {
    counts[q.part] = (counts[q.part] ?? 0) + 1;
  }
  return counts;
}

const FULL_200_PART_COUNTS: Record<PartNumber, number> = {
  1: 6,
  2: 25,
  3: 39,
  4: 30,
  5: 30,
  6: 16,
  7: 54,
};

export interface TrapFocusSet {
  id: string;
  labelVi: string;
  part: PartNumber;
  trapKeywords: string[];
  descriptionVi: string;
}

export const TRAP_FOCUS_SETS: TrapFocusSet[] = [
  {
    id: 'trap-p1-state-being',
    labelVi: 'Part 1: Bẫy being + V3 & Wearing vs Putting on',
    part: 1,
    trapKeywords: ['being', 'wearing', 'putting on', 'object', 'posture', 'state'],
    descriptionVi: 'Khắc phục lỗi 2/6 Part 1: phân biệt tranh không người, hành động vs trạng thái.',
  },
  {
    id: 'trap-p2-indirect',
    labelVi: 'Part 2: Câu gián tiếp, Statement & Đồng âm Q26–31',
    part: 2,
    trapKeywords: ['gián tiếp', 'indirect', 'statement', 'homophone', 'repeat', 'negative', 'tag'],
    descriptionVi: 'Chặn sập 6 câu cuối Part 2 do bẫy lặp âm và câu trả lời gián tiếp.',
  },
  {
    id: 'trap-p4-fatigue',
    labelVi: 'Part 4: Paraphrase & Biểu đồ nửa sau Q82–100',
    part: 4,
    trapKeywords: ['graphic', 'paraphrase', 'intended', 'timeline', 'offer', 'hàm ý'],
    descriptionVi: 'Giữ phong độ Part 4, đối chiếu biểu đồ và đổi từ đồng nghĩa.',
  },
  {
    id: 'trap-p5-wordform',
    labelVi: 'Part 5: Action vs Linking Verb, Word Form & Danh từ ghép',
    part: 5,
    trapKeywords: ['word form', 'linking', 'action verb', 'compound', 'preposition', 'clause'],
    descriptionVi: 'Giải quyết 5 câu sai gốc Part 5 (P5-4..P5-11) và chặn lỗi khoanh vội <8s.',
  },
  {
    id: 'trap-p6-insertion',
    labelVi: 'Part 6: Câu Chèn Câu (Sentence Insertion) & Liên từ',
    part: 6,
    trapKeywords: ['chèn câu', 'insertion', 'connector', 'liên từ', 'tense'],
    descriptionVi: 'Đọc câu trước + câu sau chỗ trống để bắt mạch đại từ & logic.',
  },
  {
    id: 'trap-p7-triple',
    labelVi: 'Part 7: Triple Passage, NOT/TRUE & Suy luận chéo',
    part: 7,
    trapKeywords: ['triple', 'cross', 'not', 'inference', 'paraphrase', 'evidence'],
    descriptionVi: 'Nâng cụm Triple Passage từ 5/15 lên ≥11/15 bằng đối chiếu bằng chứng.',
  },
];

const testCache = new Map<string, ToeicQuestion[]>();
let allQuestionsPromise: Promise<ToeicQuestion[]> | null = null;

async function cachedLoad(
  testId: string,
  loader: () => Promise<ToeicQuestion[]>
): Promise<ToeicQuestion[]> {
  const existing = testCache.get(testId);
  if (existing) return existing;
  const loaded = await loader();
  testCache.set(testId, loaded);
  return loaded;
}

export const BUILT_IN_TEST_METAS: BuiltInCbtTestMeta[] = [
  {
    id: 'full-test-1',
    title: 'Full Test #1 — TOEIC L+R Chuẩn 200 Câu (Công Sở & Vận Hành)',
    subtitle: '200 câu chuẩn IIG (100L + 100R) • P1–P7 đầy đủ • Giải thích & Đối chiếu bẫy chi tiết',
    badge: 'Full 200Q • Test 1',
    questionCount: 200,
    partCounts: { ...FULL_200_PART_COUNTS },
    loader: () =>
      cachedLoad('full-test-1', async () => {
        const mod = await import('./tests/test1');
        return mod.TEST_1_QUESTIONS;
      }),
  },
  {
    id: 'full-test-2',
    title: 'Full Test #2 — TOEIC L+R Chuẩn 200 Câu (Tài Chính & Thương Mại)',
    subtitle: '200 câu chuẩn IIG (100L + 100R) • Trọng tâm Part 4 Biểu đồ & Part 7 Triple',
    badge: 'Full 200Q • Test 2',
    questionCount: 200,
    partCounts: { ...FULL_200_PART_COUNTS },
    loader: () =>
      cachedLoad('full-test-2', async () => {
        const mod = await import('./tests/test2');
        return mod.TEST_2_QUESTIONS;
      }),
  },
  {
    id: 'full-test-3',
    title: 'Full Test #3 — TOEIC L+R Chuẩn 200 Câu (Công Nghệ & Dự Án)',
    subtitle: '200 câu chuẩn IIG (100L + 100R) • Tăng tốc bẫy Word Form & Intended Meaning',
    badge: 'Full 200Q • Test 3',
    questionCount: 200,
    partCounts: { ...FULL_200_PART_COUNTS },
    loader: () =>
      cachedLoad('full-test-3', async () => {
        const mod = await import('./tests/test3');
        return mod.TEST_3_QUESTIONS;
      }),
  },
  {
    id: 'full-test-4',
    title: 'Full Test #4 — TOEIC L+R Chuẩn 200 Câu (Tổng Hợp Chốt Điểm 850+)',
    subtitle: '200 câu chuẩn IIG (100L + 100R) • Tổng hợp bẫy 850+ sát phòng thi CBT',
    badge: 'Full 200Q • Test 4',
    questionCount: 200,
    partCounts: { ...FULL_200_PART_COUNTS },
    loader: () =>
      cachedLoad('full-test-4', async () => {
        const mod = await import('./tests/test4');
        return mod.TEST_4_QUESTIONS;
      }),
  },
  {
    id: 'ets-sample-60',
    title: 'ETS Official Sample Test (60 Câu Chuẩn)',
    subtitle:
      'Đề mẫu chính thức miễn phí từ ETS Form ST-05 kèm 10 file WAV studio gốc (/local-materials/ETS_Sample_Audio)',
    badge: 'ETS Official Free Sample • WAV Studio',
    questionCount: 60,
    partCounts: {
      1: 2,
      2: 4,
      3: 12,
      4: 12,
      5: 5,
      6: 4,
      7: 21,
    },
    loader: () =>
      cachedLoad('ets-sample-60', async () => {
        const mod = await import('./tests/etsOfficialSample');
        return mod.ETS_OFFICIAL_SAMPLE_QUESTIONS;
      }),
  },
  {
    id: 'core-bank-171',
    title: 'Core Mixed Sprint Pack (171 Câu Nền Tảng)',
    subtitle: 'Bộ câu hỏi nền tảng P1–P7 (81 Nghe + 90 Đọc) gắn 8 lỗi gốc Error Log 26/12',
    badge: 'Core Sprint • 171Q',
    questionCount: CORE_BUILT_IN_QUESTIONS.length,
    partCounts: countParts(CORE_BUILT_IN_QUESTIONS),
    loader: () => Promise.resolve(CORE_BUILT_IN_QUESTIONS),
  },
];

export async function loadBuiltInTestQuestions(testId: string): Promise<ToeicQuestion[]> {
  const meta = BUILT_IN_TEST_METAS.find((m) => m.id === testId);
  if (!meta) return [];
  return meta.loader();
}

export async function loadBuiltInTestSpec(testId: string): Promise<BuiltInCbtTestSpec | null> {
  const meta = BUILT_IN_TEST_METAS.find((m) => m.id === testId);
  if (!meta) return null;
  const questions = await meta.loader();
  return {
    id: meta.id,
    title: meta.title,
    subtitle: meta.subtitle,
    badge: meta.badge,
    questions,
  };
}

export async function loadAllBuiltInQuestions(): Promise<ToeicQuestion[]> {
  if (allQuestionsPromise) return allQuestionsPromise;

  allQuestionsPromise = (async () => {
    const chunks = await Promise.all([
      loadBuiltInTestQuestions('full-test-1'),
      loadBuiltInTestQuestions('full-test-2'),
      loadBuiltInTestQuestions('full-test-3'),
      loadBuiltInTestQuestions('full-test-4'),
      loadBuiltInTestQuestions('ets-sample-60'),
    ]);

    const seen = new Map<string, ToeicQuestion>();
    for (const q of CORE_BUILT_IN_QUESTIONS) {
      seen.set(q.id, q);
    }
    for (const list of chunks) {
      for (const q of list) {
        if (!seen.has(q.id)) {
          seen.set(q.id, q);
        }
      }
    }
    return Array.from(seen.values());
  })();

  return allQuestionsPromise;
}

export const loadAllCoreQuestions = (): ToeicQuestion[] => CORE_BUILT_IN_QUESTIONS;
