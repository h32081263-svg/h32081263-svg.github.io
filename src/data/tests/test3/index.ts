import type { ToeicQuestion } from '../../../types/toeic';
import { TEST_3_LISTENING } from './listening';
import { TEST_3_READING } from './reading';

export const TEST_3_QUESTIONS: ToeicQuestion[] = [
  ...TEST_3_LISTENING,
  ...TEST_3_READING,
];

export { TEST_3_LISTENING, TEST_3_READING };
