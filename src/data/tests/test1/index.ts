import type { ToeicQuestion } from '../../../types/toeic';
import { TEST_1_LISTENING } from './listening';
import { TEST_1_READING } from './reading';

export const TEST_1_QUESTIONS: ToeicQuestion[] = [
  ...TEST_1_LISTENING,
  ...TEST_1_READING,
];

export { TEST_1_LISTENING, TEST_1_READING };
