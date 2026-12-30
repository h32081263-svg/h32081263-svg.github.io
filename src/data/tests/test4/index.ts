import type { ToeicQuestion } from '../../../types/toeic';
import { TEST_4_LISTENING } from './listening';
import { TEST_4_READING } from './reading';

export const TEST_4_QUESTIONS: ToeicQuestion[] = [
  ...TEST_4_LISTENING,
  ...TEST_4_READING,
];

export { TEST_4_LISTENING, TEST_4_READING };
