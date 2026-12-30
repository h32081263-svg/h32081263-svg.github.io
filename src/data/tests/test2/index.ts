import type { ToeicQuestion } from '../../../types/toeic';
import { TEST_2_LISTENING } from './listening';
import { TEST_2_READING } from './reading';

export const TEST_2_QUESTIONS: ToeicQuestion[] = [
  ...TEST_2_LISTENING,
  ...TEST_2_READING,
];

export { TEST_2_LISTENING, TEST_2_READING };
