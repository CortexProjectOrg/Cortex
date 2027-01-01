// @vitest-environment jsdom
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MarkdownView } from '../src/components/MarkdownView';
import { ANALYSIS_PROB_GRAPH_WIDGETS } from '../src/components/reader/AnalysisProbGraphWidgets';
import { CALCULUS_LINEAR_WIDGETS } from '../src/components/reader/CalculusLinearWidgets';
import { LECTURE_WIDGETS } from '../src/components/reader/LectureWidget';
import { MATH_FOUNDATIONS_WIDGETS } from '../src/components/reader/MathFoundationsWidgets';
import { CURRENT_LECTURE_EDITION } from '../shared/ink';
import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH, LECTURE_MAP, TOPICS } from '../src/lib/curriculum';
import { SUBFIELDS, getTopicSubfield } from '../src/lib/topicDiscovery';

const PURE_MATH_LECTURE_PREFIXES = new Set([
  'L01',
  'L02',
  'L03',
  'L04',
  'L05',
  'L08',
  'L09',
  'L41',
  'L69',
  'L70',
  'L71',
  'L72',
  'L85',
  'L86',
  'L87',
  'L88',
  'L89',
  'L90',
  'L91',
  'L92',
  'L97',
  'L98',
  'L99',
  'L100',
  'L109',
  'L110',
  'L111',
  'L112',
  ...Array.from({ length: 40 }, (_, i) => `L${113 + i}`)
]);

const QUANTUM_JARGON_RE =
  /\b(quantum|qubits?|paulis?|cliffords?|stabilizers?\s+(?:codes?|groups?|tableaux?|states?|generators?|checks?|formalism))\b/i;

describe('Edition 9 bottom-up mathematics curriculum & proof spoilers', () => {
  it('exposes 152 lectures, 36 topics, 38 four-slot packs, and 15 subfields', () => {
    expect(CURRENT_LECTURE_EDITION).toBe(9);
    expect(ALL_LECTURES.length).toBe(152);
    expect(TOPICS.length).toBe(36);
    expect(FOUR_HOUR_MASTERY_PATH.packs.length).toBe(38);
    expect(SUBFIELDS.length).toBe(15);

    const coveredTopics = new Set(SUBFIELDS.flatMap((s) => s.topicIds));
    expect(coveredTopics.size).toBe(36);
    for (const topic of TOPICS) {
      expect(() => getTopicSubfield(topic.id)).not.toThrow();
    }
  });

  it('orders all 38 Study Packs topologically bottom-up from unique root L113', () => {
    const roots = ALL_LECTURES.filter((l) => l.prerequisites.length === 0).map((l) => l.id);
    expect(roots).toEqual(['L113-propositional-logic-inference']);

    const packSeq = FOUR_HOUR_MASTERY_PATH.packs.flatMap((p) => p.lectureIds);
    expect(packSeq.length).toBe(152);
    const indexById = new Map(packSeq.map((id, i) => [id, i]));
    for (const lecture of ALL_LECTURES) {
      const targetPos = indexById.get(lecture.id);
      expect(targetPos).toBeDefined();
      for (const prereq of lecture.prerequisites) {
        expect(LECTURE_MAP.has(prereq)).toBe(true);
        expect(indexById.get(prereq)!).toBeLessThan(targetPos!);
      }
    }
  });

  it('equips every lecture with definition, lemma+proof, theorem+proof, and collapsed hint/solution proofs', () => {
    for (const lecture of ALL_LECTURES) {
      const { theory, exercise } = lecture.content;
      expect(theory).toMatch(/:::definition\b/);
      expect(theory).toMatch(/:::lemma\b/);
      expect(theory).toMatch(/:::theorem\b/);
      expect(theory).toMatch(/:::proof\b/);
      expect(exercise).toMatch(/:::solution\b/);
      expect(exercise).toMatch(/:::hint\b/);
      expect(exercise).not.toMatch(/\*\*Check\.?\*\*/i);
    }
  });

  it('keeps pure-math lectures (L113-L152 and foundations) and all 40 new widgets free of quantum jargon and 152/152 widget-covered', () => {
    for (const lecture of ALL_LECTURES) {
      expect(LECTURE_WIDGETS[lecture.id]).toBeDefined();
      const prefix = lecture.id.split('-')[0];
      if (!PURE_MATH_LECTURE_PREFIXES.has(prefix)) continue;
      const corpus = [
        lecture.title,
        lecture.question,
        lecture.content.motivation,
        lecture.content.theory,
        lecture.content.workedExample,
        lecture.content.codeWalkthrough,
        lecture.content.exercise,
        ...lecture.content.reflectionPrompts
      ].join('\n');
      expect(corpus).not.toMatch(QUANTUM_JARGON_RE);
    }

    const newWidgets = [
      ...Object.values(MATH_FOUNDATIONS_WIDGETS),
      ...Object.values(CALCULUS_LINEAR_WIDGETS),
      ...Object.values(ANALYSIS_PROB_GRAPH_WIDGETS)
    ];
    expect(newWidgets.length).toBe(40);
    for (const spec of newWidgets) {
      const { container } = render(<spec.Component />);
      expect(container.querySelector('svg[role="img"]')).toBeTruthy();
      expect(container.textContent).not.toMatch(QUANTUM_JARGON_RE);
      expect(spec.title).not.toMatch(QUANTUM_JARGON_RE);
    }
  });

  it('keeps :::lemma, :::proof, :::hint, and :::solution disclosures collapsed until spoiled', () => {
    const sample = String.raw`:::lemma Parity Lemma
For every integer $n$, $n^2 + n$ is even.

:::proof
Factor $n^2 + n = n(n + 1)$, a product of two consecutive integers. $\square$
:::
:::

**Exercise.** Prove $2 \mid n(n+1)$ for all $n \in \mathbb{Z}$.

:::hint
Inspect parity of $n \bmod 2$.
:::

:::solution
**Formal Proof.**
Either $n = 2k$ (even) or $n = 2k + 1$ (making $n + 1 = 2(k + 1)$ even). $\square$
:::`;

    const { container } = render(<MarkdownView source={sample} />);
    expect(container.querySelector('.katex-error')).toBeNull();
    const lemma = container.querySelector('.math-callout-lemma');
    const proof = container.querySelector('.math-proof-disclosure') as HTMLDetailsElement | null;
    const hint = container.querySelector('.math-hint-disclosure') as HTMLDetailsElement | null;
    const solution = container.querySelector('.math-solution-disclosure') as HTMLDetailsElement | null;

    expect(lemma).toBeTruthy();
    expect(proof?.open).toBe(false);
    expect(hint?.open).toBe(false);
    expect(solution?.open).toBe(false);

    const solutionSummary = solution?.querySelector('summary');
    expect(solutionSummary?.textContent).toMatch(/Solution/i);
    fireEvent.click(solutionSummary!);
    expect(solution?.open).toBe(true);
    expect(proof?.open).toBe(false);
  });
});
