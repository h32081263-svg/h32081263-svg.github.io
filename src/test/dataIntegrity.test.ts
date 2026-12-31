import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  BUILT_IN_TEST_METAS,
  loadBuiltInTestQuestions,
} from '../data/questionCatalog';
import { FULL_VOCAB_BANK, VOCAB_BY_WORD } from '../data/vocabCatalog';
import { VOCAB_VISUALS } from '../data/vocabVisuals';
import { buildSemanticVocabVisual } from '../data/vocabVisualEngine';
import {
  CRASH_PLAN_24_DAYS,
  TRAP_COMPARISON_DRILLS,
} from '../data/studyPlan24Days';
import {
  calculateScaledToeicScore,
  evaluatePacingGuardrail,
} from '../engine/scoring';
import { createNewCard, reviewFSRSCard } from '../engine/fsrs';
import { generateOfflineCueWavBlob } from '../engine/audioEngine';
import type { PartNumber, ToeicQuestion } from '../types/toeic';

const EXPECTED_200_COUNTS: Record<PartNumber, number> = {
  1: 6,
  2: 25,
  3: 39,
  4: 30,
  5: 30,
  6: 16,
  7: 54,
};

const WORKSPACE_ROOT = path.resolve(process.cwd(), '..');

function countByPart(questions: ToeicQuestion[]): Record<PartNumber, number> {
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
    counts[q.part] += 1;
  }
  return counts;
}

describe('TOEIC 850+ Data & Engine Integrity', () => {
  it('verifies all 4 built-in Full CBT tests (test1..test4) have exact 200Q structure, unique IDs/prompts, explanations, trapComparison, and SVG visuals', async () => {
    const fullTestIds = ['full-test-1', 'full-test-2', 'full-test-3', 'full-test-4'];
    const globalIds = new Set<string>();

    for (const testId of fullTestIds) {
      const questions = await loadBuiltInTestQuestions(testId);
      expect(questions).toHaveLength(200);
      expect(countByPart(questions)).toEqual(EXPECTED_200_COUNTS);

      const testIds = new Set<string>();
      const part2To7Prompts = new Set<string>();
      const p1OptionSets = new Set<string>();

      for (const q of questions) {
        // Unique IDs
        expect(q.id.trim().length).toBeGreaterThan(0);
        expect(testIds.has(q.id)).toBe(false);
        expect(globalIds.has(q.id)).toBe(false);
        testIds.add(q.id);
        globalIds.add(q.id);

        // Prompt & uniqueness (Part 1 uses standard spoken-photo prompt; check unique option sets for P1 and unique prompts for P2..P7)
        expect(q.prompt.trim().length).toBeGreaterThan(0);
        if (q.part === 1) {
          const optSig = q.options.join('|');
          expect(p1OptionSets.has(optSig)).toBe(false);
          p1OptionSets.add(optSig);
        } else {
          const promptSig = `${q.groupId ?? q.id}:${q.prompt.trim()}`;
          expect(part2To7Prompts.has(promptSig)).toBe(false);
          part2To7Prompts.add(promptSig);
        }

        // Valid options, correctIndex, matching optionReasonsVi
        expect(q.options.length).toBeGreaterThanOrEqual(q.part === 2 ? 3 : 4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(q.optionReasonsVi).toHaveLength(q.options.length);
        for (const reason of q.optionReasonsVi) {
          expect(reason.trim().length).toBeGreaterThan(0);
        }

        // Explanations & TrapComparison
        expect(q.explanationVi.trim().length).toBeGreaterThan(0);
        expect((q.explanationEn ?? '').trim().length).toBeGreaterThan(0);
        expect(q.trapComparison).toBeDefined();
        expect(q.trapComparison!.trapType.trim().length).toBeGreaterThan(0);
        expect(q.trapComparison!.trapChoiceSummary.trim().length).toBeGreaterThan(0);
        expect(q.trapComparison!.correctLogicSummary.trim().length).toBeGreaterThan(0);
        expect(q.trapComparison!.checkStepVi.trim().length).toBeGreaterThan(0);

        // All Part 1 questions must carry an inline SVG visual
        if (q.part === 1) {
          expect(q.svgVisual).toBeDefined();
          expect(q.svgVisual).toContain('<svg');
        }

        // Graphic Part 3 & 4 questions must carry an inline SVG visual
        if (
          (q.part === 3 || q.part === 4) &&
          /graphic|look at the (chart|table|map|schedule|graph|coupon|menu|floor plan|form|sign|notice)/i.test(
            `${q.subType} ${q.prompt}`
          )
        ) {
          expect(q.svgVisual).toBeDefined();
          expect(q.svgVisual).toContain('<svg');
        }
      }

      // Also verify each test has graphic SVG questions in both Part 3 and Part 4
      const p3Graphics = questions.filter((q) => q.part === 3 && Boolean(q.svgVisual));
      const p4Graphics = questions.filter((q) => q.part === 4 && Boolean(q.svgVisual));
      expect(p3Graphics.length).toBeGreaterThanOrEqual(6);
      expect(p4Graphics.length).toBeGreaterThanOrEqual(6);
    }

    expect(globalIds.size).toBe(800);
  });

  it('verifies ets-sample-60 has 60Q and all referenced Listening WAV files exist on disk in 05_materials/ETS_Sample_Audio', async () => {
    const etsQuestions = await loadBuiltInTestQuestions('ets-sample-60');
    expect(etsQuestions).toHaveLength(60);

    const etsMeta = BUILT_IN_TEST_METAS.find((m) => m.id === 'ets-sample-60');
    expect(etsMeta).toBeDefined();
    expect(countByPart(etsQuestions)).toEqual(etsMeta!.partCounts);

    const audioDir = path.join(WORKSPACE_ROOT, '05_materials', 'ETS_Sample_Audio');
    expect(fs.existsSync(audioDir)).toBe(true);

    const listeningQuestions = etsQuestions.filter((q) => q.part <= 4);
    expect(listeningQuestions).toHaveLength(30);

    for (const q of listeningQuestions) {
      expect(q.audioUrl).toBeDefined();
      expect(q.audioUrl!.startsWith('/local-materials/ETS_Sample_Audio/')).toBe(true);
      const relFromMaterials = q.audioUrl!.replace('/local-materials/', '');
      const diskPath = path.join(WORKSPACE_ROOT, '05_materials', relFromMaterials);
      expect(fs.existsSync(diskPath)).toBe(true);
      expect(fs.statSync(diskPath).size).toBeGreaterThan(44);
    }

    // Verify all 10 studio WAV files exist
    const wavFiles = fs.readdirSync(audioDir).filter((f) => f.endsWith('.wav'));
    expect(wavFiles.length).toBeGreaterThanOrEqual(10);
  });

  it('verifies FULL_VOCAB_BANK >= 923 entries, zero duplicate words, complete metadata, and all 33 core entries (V001-V033) from 04_VOCABULARY_BANK.csv', () => {
    expect(FULL_VOCAB_BANK.length).toBeGreaterThanOrEqual(923);

    const seenWords = new Set<string>();
    const seenIds = new Set<string>();
    for (const item of FULL_VOCAB_BANK) {
      const normalized = item.word.toLowerCase().trim().replace(/\s+/g, ' ');
      expect(normalized.length).toBeGreaterThan(0);
      expect(seenWords.has(normalized)).toBe(false);
      expect(seenIds.has(item.id)).toBe(false);
      seenWords.add(normalized);
      seenIds.add(item.id);

      expect(item.ipa.trim().length).toBeGreaterThan(0);
      expect(item.meaningVi.trim().length).toBeGreaterThan(0);
      expect(item.example.trim().length).toBeGreaterThan(0);
      expect(item.collocations.trim().length).toBeGreaterThan(0);
    }

    // Cross-check every entry in d:\Learn TOEIC\04_VOCABULARY_BANK.csv (V001..V033)
    const csvPath = path.join(WORKSPACE_ROOT, '04_VOCABULARY_BANK.csv');
    expect(fs.existsSync(csvPath)).toBe(true);
    const lines = fs
      .readFileSync(csvPath, 'utf8')
      .trim()
      .split(/\r?\n/)
      .slice(1);
    expect(lines).toHaveLength(33);

    for (const line of lines) {
      const parts = line.split(',');
      const csvId = parts[0].trim();
      const csvWord = parts[2].toLowerCase().trim().replace(/\s+/g, ' ');
      expect(csvId).toMatch(/^V0\d{2}$/);
      expect(VOCAB_BY_WORD[csvWord]).toBeDefined();
    }

    // Verify 100% of vocabulary items have a real SVG illustration (zero fallback checkmarks, zero <defs> ID collisions)
    let handcraftedCount = 0;
    let semanticCount = 0;
    for (const item of FULL_VOCAB_BANK) {
      const direct = VOCAB_VISUALS[item.id];
      const visual = direct ?? buildSemanticVocabVisual(item);
      if (direct) handcraftedCount++;
      else semanticCount++;
      expect(visual.svg).toContain('<svg');
      expect(visual.svg).toContain('viewBox="0 0 320 180"');
      expect(visual.svg).not.toContain('<defs');
      expect(visual.visualCue.trim().length).toBeGreaterThan(2);
      expect(visual.memoryHookVi.trim().length).toBeGreaterThan(10);
      expect(visual.accentColor).toMatch(/^#[0-9a-f]{6}$/i);
    }
    expect(handcraftedCount).toBeGreaterThanOrEqual(190);
    expect(handcraftedCount + semanticCount).toBe(FULL_VOCAB_BANK.length);
  });

  it('verifies CRASH_PLAN_24_DAYS has 24 sequential days (~240m/day micro-sessions) and TRAP_COMPARISON_DRILLS is populated', () => {
    expect(CRASH_PLAN_24_DAYS).toHaveLength(24);
    CRASH_PLAN_24_DAYS.forEach((plan, index) => {
      expect(plan.day).toBe(index + 1);
      expect(plan.blocks.length).toBeGreaterThanOrEqual(4);
      const sumMinutes = plan.blocks.reduce((sum, b) => sum + b.minutes, 0);
      if (plan.day <= 22) {
        expect(sumMinutes).toBeGreaterThanOrEqual(220);
        expect(sumMinutes).toBeLessThanOrEqual(260);
      } else {
        // Days 23-24 are intentional pre-exam taper days before 2027-01-22
        expect(sumMinutes).toBeGreaterThanOrEqual(120);
        expect(sumMinutes).toBeLessThanOrEqual(240);
      }
      expect(plan.totalMinutes).toBe(sumMinutes);
      for (const block of plan.blocks) {
        expect(block.id.trim().length).toBeGreaterThan(0);
        expect(block.title.trim().length).toBeGreaterThan(0);
        expect(block.minutes).toBeGreaterThan(0);
      }
    });

    expect(TRAP_COMPARISON_DRILLS.length).toBeGreaterThanOrEqual(6);
    for (const drill of TRAP_COMPARISON_DRILLS) {
      expect(drill.options).toHaveLength(3);
      expect(drill.trapComparison.checkStepVi.trim().length).toBeGreaterThan(0);
    }
  });

  it('verifies calculateScaledToeicScore, evaluatePacingGuardrail, reviewFSRSCard, and generateOfflineCueWavBlob', async () => {
    // 1. Scaled TOEIC score invariants (multiples of 5, 5..495 per section, 10..990 total)
    const sampleScores = [
      calculateScaledToeicScore(0, 100, 0, 100),
      calculateScaledToeicScore(64, 100, 49, 100),
      calculateScaledToeicScore(88, 100, 84, 100),
      calculateScaledToeicScore(100, 100, 100, 100),
    ];
    for (const s of sampleScores) {
      expect(s.scaledL).toBeGreaterThanOrEqual(5);
      expect(s.scaledL).toBeLessThanOrEqual(495);
      expect(s.scaledL % 5).toBe(0);
      expect(s.scaledR).toBeGreaterThanOrEqual(5);
      expect(s.scaledR).toBeLessThanOrEqual(495);
      expect(s.scaledR % 5).toBe(0);
      expect(s.scaledTotal).toBe(s.scaledL + s.scaledR);
      expect(s.scaledTotal).toBeGreaterThanOrEqual(10);
      expect(s.scaledTotal).toBeLessThanOrEqual(990);
      expect(s.scaledTotal % 5).toBe(0);
    }
    expect(sampleScores[3].scaledTotal).toBe(990);
    expect(sampleScores[0].scaledTotal).toBe(10);

    // 2. Pacing guardrail for baseline fast-reader rush mistakes
    expect(evaluatePacingGuardrail(5, 4, false).triggered).toBe(true);
    expect(evaluatePacingGuardrail(5, 12, false).triggered).toBe(false);
    expect(evaluatePacingGuardrail(5, 4, true).triggered).toBe(false);
    expect(evaluatePacingGuardrail(7, 10, false).triggered).toBe(true);
    expect(evaluatePacingGuardrail(7, 25, false).triggered).toBe(false);

    // 3. FSRS-4.5 transitions for Again(1), Hard(2), Good(3), Easy(4)
    const now = new Date('2026-12-29T08:00:00.000Z');
    const baseCard = createNewCard('V001', now);
    const againCard = reviewFSRSCard(baseCard, 'V001', 1, now);
    const hardCard = reviewFSRSCard(baseCard, 'V001', 2, now);
    const goodCard = reviewFSRSCard(baseCard, 'V001', 3, now);
    const easyCard = reviewFSRSCard(baseCard, 'V001', 4, now);

    expect(againCard.state).toBe('learning');
    expect(againCard.lapses).toBe(1);
    expect(hardCard.state).toBe('learning');
    expect(goodCard.state).toBe('review');
    expect(easyCard.state).toBe('review');
    expect(easyCard.stability).toBeGreaterThan(goodCard.stability);
    expect(goodCard.stability).toBeGreaterThan(hardCard.stability);
    expect(hardCard.stability).toBeGreaterThan(againCard.stability);

    // Subsequent review grows stability on Good/Easy and lapses on Again
    const future = new Date('2027-01-01T08:00:00.000Z');
    const secondGood = reviewFSRSCard(goodCard, 'V001', 3, future);
    expect(secondGood.stability).toBeGreaterThan(goodCard.stability);
    const lapsed = reviewFSRSCard(secondGood, 'V001', 1, future);
    expect(lapsed.state).toBe('relearning');
    expect(lapsed.lapses).toBe(secondGood.lapses + 1);

    // 4. Offline PCM WAV synthesis check (valid RIFF/WAVE header & audio/wav mimeType)
    const wavBlob = generateOfflineCueWavBlob(3, 'T1-Q001');
    expect(wavBlob.type).toBe('audio/wav');
    expect(wavBlob.size).toBeGreaterThan(44);
    const buf = await new Promise<ArrayBuffer>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as ArrayBuffer);
      reader.onerror = () => reject(reader.error);
      reader.readAsArrayBuffer(wavBlob);
    });
    const bytes = new Uint8Array(buf);
    const riff = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
    const wave = String.fromCharCode(bytes[8], bytes[9], bytes[10], bytes[11]);
    expect(riff).toBe('RIFF');
    expect(wave).toBe('WAVE');
  });
});
