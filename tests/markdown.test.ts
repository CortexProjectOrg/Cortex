import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSlug from 'rehype-slug';
import { MarkdownView } from '../src/components/MarkdownView';
import { MathFormula } from '../src/components/MathFormula';
import { ALL_LECTURES, getLectureEdition, LECTURE_MAP } from '../src/lib/curriculum';
import { lectureVisualPlacements } from '../src/lib/lectureVisualPlacements';

const authoredLectures = ALL_LECTURES.filter((lecture) => {
  const previous = getLectureEdition(lecture, 4);
  return previous.version !== 4 || previous.lecture.content !== lecture.content;
});

describe('MarkdownView Math & KaTeX Formula Rendering', () => {
  it.each([28, 29, 56])('renders the worked-example matrix and subsequent prose in lecture %i', (number) => {
    const lecture = ALL_LECTURES.find(({ lectureNumber }) => lectureNumber === number)!;
    const html = renderToString(React.createElement(MarkdownView, { source: lecture.content.workedExample }));
    expect(html).toMatch(/class="katex-display"[\s\S]*<mtable[\s\S]*<\/math>[\s\S]*<p>/);
    expect(html).not.toMatch(/katex-error|<merror>/);
  });

  it('places an insertion after a complete subsection, including nested headings and equations', () => {
    const source = '### First\n\nExplanation.\n\n#### Detail\n\n$$\nx^2\n$$\n\n### Next\n\nMore text.';
    const html = renderToString(
      React.createElement(MarkdownView, {
        source,
        insertions: [{ afterHeading: 'first', content: React.createElement('aside', null, 'Try it') }]
      })
    );
    expect(html).toMatch(
      /id="detail"[\s\S]*class="katex-display"[\s\S]*<aside>Try it<\/aside>\s*<h3 id="next"/
    );
  });

  it('resolves the authored visual anchors for current and preserved lecture text', () => {
    // Heading IDs are assigned before KaTeX renders the math.
    const parser = unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkMath)
      .use(remarkRehype)
      .use(rehypeSlug);
    for (const current of ALL_LECTURES) {
      for (const savedVersion of [undefined, 5, 4, 3]) {
        const { lecture, version, originalContent } = getLectureEdition(current, savedVersion);
        const placements = lectureVisualPlacements(lecture.id, originalContent, version);
        const theoryAnchors = placements.flatMap(({ afterHeading }) => (afterHeading ? [afterHeading] : []));
        if (!theoryAnchors.length) continue;
        const tree = parser.runSync(parser.parse(lecture.content.theory));
        const headings = tree.children.flatMap((node) =>
          node.type === 'element' && /^h[1-6]$/.test(node.tagName) ? [node.properties.id] : []
        );
        for (const id of theoryAnchors)
          expect(headings, `${lecture.id} edition ${version}: ${id}`).toContain(id);
      }
    }
  }, 15000);

  it.each(authoredLectures)(
    'renders math and resolves course links in $id',
    (lecture) => {
      const { motivation, theory, workedExample, exercise } = lecture.content;
      for (const source of [motivation, theory, workedExample, exercise]) {
        const html = renderToString(React.createElement(MarkdownView, { source }));
        expect(html, lecture.id).not.toMatch(/katex-error|<merror>|\$\$[\s\S]*?\$\$/);
        for (const [, topicId, lectureId] of html.matchAll(/href="\/topics\/([^/"]+)\/([^"]+)"/g)) {
          expect(LECTURE_MAP.get(lectureId)?.topicId, `Link from ${lecture.id}`).toBe(topicId);
        }
      }
      for (const { expression } of lecture.theoreticalCitations) {
        const html = renderToString(React.createElement(MathFormula, { math: expression }));
        expect(html, lecture.id).not.toMatch(/katex-error|<merror>/);
      }
    },
    15000
  );
  it('renders inline math with KaTeX markup', () => {
    const source = 'The inner product is $\\langle u, v \\rangle = u_z v_x - u_x v_z$.';
    const html = renderToString(React.createElement(MarkdownView, { source }));

    expect(html).toContain('class="katex"');
    expect(html).toContain('math');
    expect(html).not.toContain('$\\langle');
  });

  it('renders display math equations with KaTeX markup', () => {
    const source = `
Here is the core relation:

$$
P_a P_b = (-1)^{\\omega(a, b)} P_b P_a
$$

Following text.
`;
    const html = renderToString(React.createElement(MarkdownView, { source }));

    expect(html).toContain('class="katex"');
    expect(html).not.toContain('$$P_a');
  });

  it('renders complex Hilbert and Lanczos formulas without parse errors', () => {
    const source = `
> **Lanczos Relation:**
>
> $\\beta_j v_{j+1} = H v_j - \\alpha_j v_j - \\beta_{j-1} v_{j-1}$
`;
    const html = renderToString(React.createElement(MarkdownView, { source }));

    expect(html).toContain('class="katex"');
    expect(html).toContain('math');
  });

  describe('MathFormula Component', () => {
    it('renders inline and display KaTeX formulas accurately', () => {
      const inlineHtml = renderToString(
        React.createElement(MathFormula, {
          math: '\\omega(u, v) = u_z \\cdot v_x - u_x \\cdot v_z \\pmod p',
          display: false
        })
      );
      expect(inlineHtml).toContain('class="katex"');
      expect(inlineHtml).toContain('math-formula-inline');

      const displayHtml = renderToString(
        React.createElement(MathFormula, {
          math: 'T_m = V_m^{\\dagger} H V_m = \\begin{pmatrix} \\alpha_1 & \\beta_1 \\\\ \\beta_1 & \\alpha_2 \\end{pmatrix}',
          display: true
        })
      );
      expect(displayHtml).toContain('class="katex"');
      expect(displayHtml).toContain('math-formula-display');
    });

    it('gracefully strips extra surrounding dollar signs if present', () => {
      const html = renderToString(
        React.createElement(MathFormula, {
          math: '$\\mathcal{C}_n = \\{ U \\in \\mathcal{U}(2^n) \\mid U \\mathcal{P}_n U^{\\dagger} = \\mathcal{P}_n \\}$'
        })
      );
      expect(html).toContain('class="katex"');
      expect(html).not.toContain('$\\mathcal');
    });

    it('does not crash on malformed inputs and provides clean fallback', () => {
      const html = renderToString(
        React.createElement(MathFormula, {
          math: '\\frac{incomplete'
        })
      );
      // KaTeX throwOnError: false returns an error span without crashing
      expect(html).toContain('katex');
    });
  });

  describe('Definition, Theorem, and Collapsible Proof Blocks', () => {
    it('renders Definition and Theorem components with KaTeX titles and collapsed-by-default Proofs', () => {
      const source = String.raw`### Core structure

:::definition{title="Normalizer of $\mathcal{P}_n$"}
The Clifford group consists of unitaries mapping $\mathcal{P}_n$ to itself under conjugation.
:::

:::theorem{title="Conjugation preserves commutation on $\mathcal{P}_n$"}
If $U$ is unitary and $P, Q \in \mathcal{P}_n$, then $U P U^\dagger$ and $U Q U^\dagger$ satisfy the same commutation relation as $P$ and $Q$.

:::proof
Let $PQ = (-1)^s QP$ with $s \in \{0,1\}$. Multiplying on the left by $U$ and on the right by $U^\dagger$ gives

$$
(UPU^\dagger)(UQU^\dagger) = U(PQ)U^\dagger = (-1)^s U(QP)U^\dagger = (-1)^s (UQU^\dagger)(UPU^\dagger).
$$

Hence the conjugated operators commute if and only if $P$ and $Q$ commute. $\square$
:::
:::`;

      const html = renderToString(React.createElement(MarkdownView, { source }));
      expect(html).toContain('class="math-callout math-callout-definition"');
      expect(html).toContain('class="math-callout math-callout-theorem"');
      expect(html).toContain('aria-label="Definition"');
      expect(html).toContain('aria-label="Theorem"');
      expect(html).toContain('class="math-proof-disclosure"');
      expect(html).toContain('class="math-proof-summary"');
      expect(html).toContain('class="katex"');
      expect(html).toContain('class="katex-display"');
      expect(html).not.toMatch(/katex-error|<merror>|:::/);
      // Proof disclosure must be collapsed by default (no open attribute).
      expect(html).not.toMatch(/<details[^>]*\bopen(?:=|>|\s)/);
    });

    it('links lecture references (L21, Lecture 4, Lectures 9 and 10) inside proofs without altering code or math', () => {
      const source = [
        ':::theorem Sample Theorem',
        'See Lecture 4 and Lectures 9 and 10.',
        '',
        ':::proof',
        'As proved in L21 (and L11–L12), keep `L21` in code and $L_{21}$ in math unlinked. $\\square$',
        ':::',
        ':::'
      ].join('\n');

      const html = renderToString(React.createElement(MarkdownView, { source }));
      expect(html).toContain('href="/topics/clifford-operations/L21-clifford-group-definition"');
      expect(html).toContain('href="/topics/linear-algebra/L04-vector-spaces-finite-fields"');
      expect(html).toContain('href="/topics/linear-algebra/L09-complex-inner-products-hilbert"');
      expect(html).toContain('href="/topics/quantum-essentials/L10-one-qubit-states-measurement"');
      expect(html).toContain('href="/topics/quantum-essentials/L11-unitary-operators-quantum-gates"');
      expect(html).toContain('href="/topics/quantum-essentials/L12-multi-qubit-systems-entanglement"');
      expect(html).toContain('<code>L21</code>');
      expect(html).not.toMatch(/<a[^>]*><code>L21<\/code><\/a>/);
      expect(html).not.toMatch(/katex-error|<merror>/);
    });

    it('links L21 in L23 proofs and ensures cited lemmas are present in L04, L05, L06, L09, L21, L23', () => {
      const l23 = ALL_LECTURES.find((l) => l.id === 'L23-symplectic-clifford-isomorphism')!;
      const l23Html = renderToString(React.createElement(MarkdownView, { source: l23.content.theory }));
      expect(l23Html).toContain('href="/topics/clifford-operations/L21-clifford-group-definition"');

      for (const [id, phrase] of [
        ['L04-vector-spaces-finite-fields', 'Lemma: Nullspace Basis Invariance'],
        ['L05-linear-maps-matrices', 'Lemma: Matrix Rank Dimension Bound'],
        ['L06-bilinear-symplectic-forms', 'Lemma: Symplectic Orthogonal Complement Dimension'],
        ['L09-complex-inner-products-hilbert', 'Lemma: Finite-Dimensional Hermitian Spectral Theorem'],
        ['L21-clifford-group-definition', 'Lemma: Pauli-Conjugation Equivalence Up to Global Phase'],
        ['L23-symplectic-clifford-isomorphism', 'Lemma: Symplectic Matrix–Frame Bijection']
      ] as const) {
        const lec = ALL_LECTURES.find((l) => l.id === id)!;
        expect(lec.content.theory).toContain(phrase);
      }
    });
  });
});
