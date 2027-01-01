import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { MarkdownView } from '../src/components/MarkdownView';
import { documents } from '../src/lib/content';
import {
  ALL_LECTURES,
  LECTURE_MAP,
  MASTERY_PACKS,
  REVISION_SEVEN_LECTURES,
  TOPICS,
  getLectureEdition
} from '../src/lib/curriculum';
import { CURRENT_LECTURE_EDITION } from '../shared/ink';

describe('Curriculum structure and rendering inputs', () => {
  it('validates all 152 lectures have required theory and worked-example fields', () => {
    expect(ALL_LECTURES.length).toBe(152);

    ALL_LECTURES.forEach((lec) => {
      // Basic lecture identification and metadata
      expect(lec.id, `Lecture missing id`).toBeTruthy();
      expect(lec.title, `Lecture ${lec.id} missing title`).toBeTruthy();
      expect(typeof lec.subtitle).toBe('string');
      expect(lec.question, `Lecture ${lec.id} missing question`).toBeTruthy();
      expect(lec.packNumber, `Lecture ${lec.id} invalid packNumber`).toBeGreaterThanOrEqual(1);
      expect(lec.packNumber, `Lecture ${lec.id} invalid packNumber`).toBeLessThanOrEqual(
        MASTERY_PACKS.length
      );
      expect(lec.packSlot, `Lecture ${lec.id} invalid packSlot`).toBeGreaterThanOrEqual(1);
      expect(lec.packSlot, `Lecture ${lec.id} invalid packSlot`).toBeLessThanOrEqual(4);

      // Verify content depth and completeness
      expect(lec.content.motivation.trim().length, `Lecture ${lec.id} motivation too short`).toBeGreaterThan(
        30
      );
      expect(lec.content.theory.trim().length, `Lecture ${lec.id} theory too short`).toBeGreaterThan(50);
      expect(
        lec.content.workedExample.trim().length,
        `Lecture ${lec.id} workedExample too short`
      ).toBeGreaterThan(50);
      expect(lec.content.exercise.trim().length, `Lecture ${lec.id} exercise too short`).toBeGreaterThan(30);
      expect(
        lec.content.reflectionPrompts.length,
        `Lecture ${lec.id} missing reflection prompts`
      ).toBeGreaterThanOrEqual(2);
      expect(lec.content.exercise).not.toMatch(/scratchpad!/i);

      // Verify mathematical citations
      expect(
        lec.theoreticalCitations.length,
        `Lecture ${lec.id} missing theoretical citations`
      ).toBeGreaterThanOrEqual(1);
      lec.theoreticalCitations.forEach((cite) => {
        expect(cite.formulaName.trim().length).toBeGreaterThan(0);
        expect(cite.expression.trim().length).toBeGreaterThan(0);
        expect(cite.source.trim().length).toBeGreaterThan(0);
        expect(cite.theoremOrEquation.trim().length).toBeGreaterThan(0);

        // Verify balanced braces in KaTeX expressions
        const openBraces = (cite.expression.match(/\{/g) || []).length;
        const closeBraces = (cite.expression.match(/\}/g) || []).length;
        expect(openBraces, `Unbalanced braces in formula ${cite.formulaName}: ${cite.expression}`).toBe(
          closeBraces
        );
      });

      // Verify paper references
      expect(lec.paperReferences.length, `Lecture ${lec.id} missing paper references`).toBeGreaterThanOrEqual(
        1
      );
      lec.paperReferences.forEach((paper) => {
        expect(paper.title.trim().length).toBeGreaterThan(0);
        expect(paper.authors.trim().length).toBeGreaterThan(0);
        expect(paper.citation.trim().length).toBeGreaterThan(0);
        expect(paper.relevantSections.trim().length).toBeGreaterThan(0);
        if (paper.arxivUrl) {
          expect(paper.arxivUrl).toMatch(/^https:\/\//);
        }
      });
    });
  });

  it('validates all topics cover their assigned lectures without gaps', () => {
    expect(TOPICS.length).toBe(36);
    const assignedIds = new Set<string>();

    TOPICS.forEach((topic, idx) => {
      expect(topic.number).toBe(idx + 1);
      expect(topic.title.trim().length).toBeGreaterThan(0);
      expect(topic.lectureIds.length).toBeGreaterThanOrEqual(1);

      topic.lectureIds.forEach((id) => {
        expect(assignedIds.has(id), `Duplicate lecture assignment: ${id}`).toBe(false);
        assignedIds.add(id);
        const found = LECTURE_MAP.get(id);
        expect(found, `Topic ${topic.id} references non-existent lecture ${id}`).toBeDefined();
        expect(found!.topicId).toBe(topic.id);
      });
    });

    expect(assignedIds.size).toBe(152);
  });

  it('validates 38 mastery packs partition the syllabus into 4 consecutive slots', () => {
    expect(MASTERY_PACKS.length).toBe(38);
    const seenLectures = new Set<string>();

    MASTERY_PACKS.forEach((pack, pIdx) => {
      expect(pack.packNumber).toBe(pIdx + 1);
      expect(pack.lectureIds.length).toBe(4);

      pack.lectureIds.forEach((lecId, slotIdx) => {
        expect(seenLectures.has(lecId), `Lecture ${lecId} assigned to multiple packs`).toBe(false);
        seenLectures.add(lecId);

        const lec = LECTURE_MAP.get(lecId);
        expect(lec).toBeDefined();
        expect(lec!.packNumber).toBe(pIdx + 1);
        expect(lec!.packSlot).toBe(slotIdx + 1);
      });
    });

    expect(seenLectures.size).toBe(152);
  });

  it('validates all reference shelf documents parse cleanly with valid internal links', () => {
    expect(documents.length).toBeGreaterThan(10);

    documents.forEach((doc) => {
      expect(doc.id.trim().length).toBeGreaterThan(0);
      expect(doc.title.trim().length).toBeGreaterThan(0);
      expect(doc.text.trim().length).toBeGreaterThan(10);

      // Check linked targets
      Object.entries(doc.links).forEach(([_rawHref, target]) => {
        expect(target).toBeDefined();
        expect(target.kind).toBeDefined();
        expect(target.kind).not.toBe('unavailable');
        if (target.kind === 'document') {
          expect(target.href).toMatch(/^\/read\//);
        }
      });
    });
  });

  it('validates Edition 9 structural Definition, Theorem, and Proof fence balance across all 108 base lectures', () => {
    expect(CURRENT_LECTURE_EDITION).toBe(9);
    expect(REVISION_SEVEN_LECTURES.length).toBe(108);
    const rev7Sample = getLectureEdition(ALL_LECTURES[0], 7);
    expect(rev7Sample.version).toBe(7);
    expect(rev7Sample.lecture.content.theory).toBe(REVISION_SEVEN_LECTURES[0].content.theory);

    for (const lec of ALL_LECTURES) {
      const theory = lec.content.theory;
      const defs = (theory.match(/^:::definition\b/gm) || []).length;
      const lems = (theory.match(/^:::lemma\b/gm) || []).length;
      const thms = (theory.match(/^:::theorem\b/gm) || []).length;
      const prfs = (theory.match(/^:::proof\b/gm) || []).length;

      expect(defs, `${lec.id} must include at least 1 :::definition block`).toBeGreaterThanOrEqual(1);
      expect(lems, `${lec.id} must include at least 1 :::lemma block`).toBeGreaterThanOrEqual(1);
      expect(thms, `${lec.id} must include at least 1 :::theorem block`).toBeGreaterThanOrEqual(1);
      expect(prfs, `${lec.id} every :::theorem and :::lemma must pair with a :::proof block`).toBe(
        thms + lems
      );
      expect(theory, `${lec.id} proofs should conclude with \\square`).toContain('\\square');

      const stack: string[] = [];
      for (const rawLine of theory.split('\n')) {
        const line = rawLine.trim();
        const openMatch = /^:::(definition|lemma|theorem|proof)\b/.exec(line);
        if (openMatch) {
          if (openMatch[1] === 'proof') {
            expect(
              ['theorem', 'lemma'],
              `${lec.id} :::proof must sit inside :::theorem or :::lemma`
            ).toContain(stack[stack.length - 1]);
          } else {
            expect(stack.length, `${lec.id} unexpected nested block before closing`).toBe(0);
          }
          stack.push(openMatch[1]);
        } else if (line === ':::') {
          expect(stack.length, `${lec.id} stray closing :::`).toBeGreaterThan(0);
          stack.pop();
        }
      }
      expect(stack, `${lec.id} unclosed math block fence`).toEqual([]);
    }
  });

  const lectureSlices = Array.from({ length: Math.ceil(ALL_LECTURES.length / 12) }, (_, i) => ({
    label: `L${String(i * 12 + 1).padStart(2, '0')}-L${String(Math.min((i + 1) * 12, ALL_LECTURES.length)).padStart(2, '0')}`,
    lectures: ALL_LECTURES.slice(i * 12, (i + 1) * 12)
  }));

  it.each(lectureSlices)(
    'renders Definition, Theorem, and collapsed-by-default Proof HTML cleanly for $label',
    ({ lectures }) => {
      for (const lec of lectures) {
        const html = renderToString(React.createElement(MarkdownView, { source: lec.content.theory }));
        expect(html, `${lec.id} failed to render definition block`).toContain('math-callout-definition');
        expect(html, `${lec.id} failed to render theorem block`).toContain('math-callout-theorem');
        expect(html, `${lec.id} failed to render proof disclosure`).toContain('math-proof-disclosure');
        expect(html, `${lec.id} proof disclosure must default collapsed (no open attribute)`).not.toMatch(
          /<details[^>]*\bopen(?:=|>|\s)/i
        );
        expect(html, `${lec.id} contains raw fence markers`).not.toContain(':::');
        expect(html, `${lec.id} contains KaTeX error output`).not.toMatch(/katex-error|<merror>/);
        expect(html, `${lec.id} contains unrendered display math $$`).not.toMatch(/\$\$[\s\S]*?\$\$/);
      }
    },
    45_000
  );
});
