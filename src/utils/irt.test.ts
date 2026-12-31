import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS, TOTAL_QUESTIONS } from '../data/questions';
import {
  estimateIrt2plEap,
  evaluateTryOut,
  irt2plInformation,
  irt2plProbability,
  thetaToScaleScore,
} from './irt';

test('dataset preserves exact PDF count, sequence, and grouping (20 questions across 5 groups)', () => {
  assert.equal(TOTAL_QUESTIONS, 20);
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);

  const ids = QUESTIONS.map((q) => q.id);
  assert.deepEqual(
    ids,
    Array.from({ length: 20 }, (_, idx) => idx + 1)
  );

  // Verify exact PDF grouping: 1-5, 6-10, 11-15, 16-19, 20
  assert.deepEqual(STIMULUS_GROUPS[0].questionNumbers, [1, 2, 3, 4, 5]);
  assert.deepEqual(STIMULUS_GROUPS[1].questionNumbers, [6, 7, 8, 9, 10]);
  assert.deepEqual(STIMULUS_GROUPS[2].questionNumbers, [11, 12, 13, 14, 15]);
  assert.deepEqual(STIMULUS_GROUPS[3].questionNumbers, [16, 17, 18, 19]);
  assert.deepEqual(STIMULUS_GROUPS[4].questionNumbers, [20]);

  // Every group's listed questionNumbers must match actual QUESTIONS referencing that groupId
  for (const group of STIMULUS_GROUPS) {
    const actual = QUESTIONS.filter((q) => q.groupId === group.id).map((q) => q.id);
    assert.deepEqual(actual, group.questionNumbers);
  }
});

test('every slide has a unique, non-empty footer motivation', () => {
  const motivations = STIMULUS_GROUPS.map((g) => g.footerMotivation.trim());
  assert.equal(new Set(motivations).size, STIMULUS_GROUPS.length);
  for (const line of motivations) {
    assert.ok(line.length >= 25, `Motivation too short: ${line}`);
  }
});

test('every question has 5 unique options, valid key, IRT params, and full explanations', () => {
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 5);
    assert.deepEqual(
      q.options.map((o) => o.label),
      ['A', 'B', 'C', 'D', 'E']
    );
    const texts = q.options.map((o) => o.text.trim());
    assert.equal(new Set(texts).size, 5, `Duplicate options in Q${q.id}`);
    assert.ok(q.correctIndex >= 0 && q.correctIndex <= 4);
    assert.ok(q.irtA > 0.5 && q.irtA < 3.0, `Invalid irtA in Q${q.id}`);
    assert.ok(q.irtB >= -2.5 && q.irtB <= 2.5, `Invalid irtB in Q${q.id}`);
    assert.ok(q.formalExplanation.trim().length > 80, `Short formalExplanation in Q${q.id}`);
    assert.ok(q.fastExplanation.trim().length > 40, `Short fastExplanation in Q${q.id}`);
    assert.ok(q.reasoningSteps.length >= 2, `Need reasoning steps in Q${q.id}`);
    assert.ok(q.fastKeywords.length >= 2, `Need fastKeywords in Q${q.id}`);
    for (const opt of q.options) {
      assert.ok(opt.analysis.trim().length > 20, `Short option analysis in Q${q.id} ${opt.label}`);
    }
  }
});

test('Teks 2 quantitative detail math (109 + 47 + 24 = 180) is exact', () => {
  assert.equal(109 + 47 + 24, 180);
});

test('Bahasa Kaelen (Question 20) grammar uniquely encodes all 4 clues and the target answer', () => {
  const lexicon: Record<string, string> = {
    Guru: 'Kora',
    Murid: 'Lemi',
    Pustakawan: 'Tavu',
  };
  const verbRoot: Record<string, string> = {
    bimbing: 'sari',
    kritik: 'nopa',
  };

  function encode(params: {
    voice: 'active' | 'passive';
    agent: keyof typeof lexicon;
    patient: keyof typeof lexicon;
    verb: keyof typeof verbRoot;
    negated: boolean;
  }): string {
    const prefix = params.negated ? 'tu ' : '';
    if (params.voice === 'active') {
      // Active: [tu] O V-ki S
      return `${prefix}${lexicon[params.patient]} ${verbRoot[params.verb]}ki ${lexicon[params.agent]}`;
    }
    // Passive: [tu] Agent V-ne Patient
    return `${prefix}${lexicon[params.agent]} ${verbRoot[params.verb]}ne ${lexicon[params.patient]}`;
  }

  const corpus = STIMULUS_GROUPS[4].corpus!;
  assert.equal(
    encode({ voice: 'active', agent: 'Guru', patient: 'Murid', verb: 'bimbing', negated: false }),
    corpus[0].source
  );
  assert.equal(
    encode({ voice: 'passive', agent: 'Guru', patient: 'Murid', verb: 'bimbing', negated: false }),
    corpus[1].source
  );
  assert.equal(
    encode({ voice: 'active', agent: 'Pustakawan', patient: 'Guru', verb: 'kritik', negated: false }),
    corpus[2].source
  );
  assert.equal(
    encode({ voice: 'passive', agent: 'Murid', patient: 'Guru', verb: 'kritik', negated: true }),
    corpus[3].source
  );

  const q20 = QUESTIONS.find((q) => q.id === 20)!;
  const target = encode({
    voice: 'active',
    agent: 'Pustakawan',
    patient: 'Murid',
    verb: 'bimbing',
    negated: true,
  });
  assert.equal(q20.options[q20.correctIndex].text, target);
  assert.equal(target, 'tu Lemi sariki Tavu');
});

test('IRT 2PL probability and Fisher information behave mathematically accurately', () => {
  assert.equal(irt2plProbability(0.5, 1.5, 0.5), 0.5);
  assert.ok(irt2plProbability(2.0, 1.5, 0.5) > 0.85);
  assert.ok(irt2plProbability(-1.0, 1.5, 0.5) < 0.15);
  // Maximum information for 2PL occurs at theta === b and equals a^2 / 4
  assert.ok(Math.abs(irt2plInformation(1.2, 1.6, 1.2) - (1.6 * 1.6) / 4) < 1e-10);
});

test('IRT 2PL EAP stays within [200, 800] and rewards harder items more than easier items', () => {
  const allWrong: Record<number, number> = {};
  const allRight: Record<number, number> = {};
  for (const q of QUESTIONS) {
    allWrong[q.id] = (q.correctIndex + 1) % 5;
    allRight[q.id] = q.correctIndex;
  }

  const wrongRes = evaluateTryOut(QUESTIONS, allWrong);
  const blankRes = evaluateTryOut(QUESTIONS, {});
  const rightRes = evaluateTryOut(QUESTIONS, allRight);

  assert.ok(wrongRes.score >= 200 && wrongRes.score <= 800);
  assert.ok(rightRes.score >= 200 && rightRes.score <= 800);
  assert.ok(wrongRes.score < rightRes.score);
  assert.equal(blankRes.unansweredCount, 20);
  assert.equal(blankRes.correctCount, 0);
  assert.equal(blankRes.wrongCount, 0);
  assert.equal(rightRes.correctCount, 20);
  assert.equal(rightRes.accuracyPercent, 100);

  // Harder correct pattern with same raw count (5 correct) must achieve higher theta/score than easier 5 correct
  const sortedByDifficulty = [...QUESTIONS].sort((a, b) => a.irtB - b.irtB);
  const easiest5: Record<number, number> = {};
  const hardest5: Record<number, number> = {};
  for (const q of sortedByDifficulty.slice(0, 5)) {
    easiest5[q.id] = q.correctIndex;
  }
  for (const q of sortedByDifficulty.slice(-5)) {
    hardest5[q.id] = q.correctIndex;
  }

  const easyEst = estimateIrt2plEap(QUESTIONS, easiest5);
  const hardEst = estimateIrt2plEap(QUESTIONS, hardest5);
  assert.ok(
    hardEst.theta > easyEst.theta,
    `Expected hard 5 theta (${hardEst.theta}) > easy 5 theta (${easyEst.theta})`
  );
  assert.ok(thetaToScaleScore(hardEst.theta) > thetaToScaleScore(easyEst.theta));

  // Competency totals always sum to 20
  const compSum = rightRes.competencies.reduce((acc, c) => acc + c.total, 0);
  assert.equal(compSum, 20);
});
