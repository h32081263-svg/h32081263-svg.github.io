import type { PartNumber, VocabItem } from '../types/toeic';
import { VOCAB_BANK } from './vocabBank';
import { VOCAB_EXPANSION } from './vocabBankExpansion';

function normalizeWordKey(word: string): string {
  return word.toLowerCase().trim().replace(/\s+/g, ' ');
}

function inferPartTag(item: VocabItem): PartNumber | undefined {
  if (item.partTag) return item.partTag;
  const topic = item.topicPart.toLowerCase();
  if (topic.includes('part 1')) return 1;
  if (topic.includes('part 2')) return 2;
  if (topic.includes('part 3')) return 3;
  if (topic.includes('part 4')) return 4;
  if (topic.includes('part 5')) return 5;
  if (topic.includes('part 6')) return 6;
  if (topic.includes('part 7')) return 7;
  return undefined;
}

const merged: VocabItem[] = [];
const seenWords = new Set<string>();

for (const item of [...VOCAB_BANK, ...VOCAB_EXPANSION]) {
  const key = normalizeWordKey(item.word);
  if (!key || seenWords.has(key)) continue;
  seenWords.add(key);
  const partTag = inferPartTag(item);
  merged.push(partTag && !item.partTag ? { ...item, partTag } : item);
}

/**
 * Full deduplicated TOEIC 850+ vocabulary catalog (403 core/extended + 585 expansion = 988 entries).
 */
export const FULL_VOCAB_BANK: VocabItem[] = merged;

export const VOCAB_BY_ID: Record<string, VocabItem> = {};
export const VOCAB_BY_WORD: Record<string, VocabItem> = {};

for (const item of FULL_VOCAB_BANK) {
  VOCAB_BY_ID[item.id] = item;
  VOCAB_BY_WORD[normalizeWordKey(item.word)] = item;
}

/**
 * Lookup vocabulary entries by English word, Vietnamese meaning, collocations,
 * synonyms, or topic/part number.
 */
export function findVocabByWordOrPart(
  query: string,
  part?: PartNumber
): VocabItem[] {
  const q = normalizeWordKey(query);
  return FULL_VOCAB_BANK.filter((item) => {
    if (part !== undefined) {
      const itemPart = item.partTag ?? inferPartTag(item);
      if (itemPart !== part && !item.topicPart.includes(String(part))) {
        return false;
      }
    }
    if (!q) return true;
    const haystack = [
      item.word,
      item.meaningVi,
      item.definitionEn ?? '',
      item.collocations,
      item.synonyms,
      item.topicPart,
      item.confusableTrap ?? '',
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getConfusableVocabItems(): VocabItem[] {
  return FULL_VOCAB_BANK.filter(
    (item) =>
      Boolean(item.confusableTrap) ||
      item.topicPart.toLowerCase().includes('confusable')
  );
}
