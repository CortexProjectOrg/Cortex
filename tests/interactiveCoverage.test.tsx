// @vitest-environment jsdom
(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ALL_LECTURES, TOPICS } from '../src/lib/curriculumCatalog';
import { LectureWidget, LECTURE_WIDGETS } from '../src/components/reader/LectureWidget';
import { ReferenceVisualGuide } from '../src/components/reference/ReferenceVisualGuide';
import {
  DashboardStudyVisual,
  PaperPipelineSvg,
  StudyPathRoadmapSvg,
  TopicSubfieldOverviewSvg
} from '../src/components/StudyOverviewVisuals';

afterEach(cleanup);

describe('112/112 interactive widgets & site-wide graphical coverage', () => {
  it('provides an interactive practice widget for every single lecture across all 26 topics', () => {
    expect(TOPICS.length).toBe(26);
    expect(ALL_LECTURES.length).toBe(112);
    expect(Object.keys(LECTURE_WIDGETS).sort()).toEqual(ALL_LECTURES.map((l) => l.id).sort());
  });

  it('renders an SVG graphical visual inside interactive practice widgets across foundations, Clifford, QEC, and algorithms', () => {
    const sampleIds = [
      'L06-bilinear-symplectic-forms',
      'L08-eigenvalues-without-diagonalization',
      'L15-pauli-matrices-algebra',
      'L24-symplectic-transvections',
      'L28-aaronson-gottesman-tableaux',
      'L38-symmetry-as-operator-commutation',
      'L46-lanczos-three-term-recurrence',
      'L58-cuda-lanczos-gpu-kernels',
      'L75-transmon-anharmonicity-leakage',
      'L79-css-steane-code',
      'L86-conditioning-linear-solves',
      'L101-quantum-queries-phase-kickback',
      'L104-quantum-order-finding'
    ];
    for (const id of sampleIds) {
      const { container, unmount } = render(<LectureWidget lectureId={id} kind="practice" />);
      const details = container.querySelector('details.lesson-widget')!;
      expect(details).toBeTruthy();
      expect(details.hasAttribute('open')).toBe(false);
      fireEvent.click(details.querySelector('summary')!);
      expect(details.querySelectorAll('svg[role="img"]').length).toBeGreaterThanOrEqual(1);
      unmount();
    }
  });

  it('updates interactive outputs for symplectic bilinear form, Steane code decoder, and Shor order finding', () => {
    const view1 = render(<LectureWidget lectureId="L06-bilinear-symplectic-forms" kind="practice" />);
    fireEvent.click(screen.getByText(/^Explore:/));
    expect(screen.getByText('Signed area B(first, second)').parentElement?.textContent).toContain('2');
    fireEvent.click(screen.getByRole('button', { name: 'Order: B(u, v)' }));
    expect(screen.getByText('Signed area B(first, second)').parentElement?.textContent).toContain('-2');
    view1.unmount();

    const view2 = render(<LectureWidget lectureId="L79-css-steane-code" kind="practice" />);
    fireEvent.click(screen.getByText(/^Explore:/));
    expect(screen.getByText('Decoded error site').parentElement?.textContent).toContain('Qubit 5');
    fireEvent.change(screen.getByRole('slider', { name: /Injected single-qubit error/ }), {
      target: { value: '3' }
    });
    expect(screen.getByText('Decoded error site').parentElement?.textContent).toContain('Qubit 3');
    view2.unmount();

    render(<LectureWidget lectureId="L104-quantum-order-finding" kind="practice" />);
    fireEvent.click(screen.getByText(/^Explore:/));
    expect(screen.getByText('Periodic order r').parentElement?.textContent).toContain('4');
    fireEvent.change(screen.getByRole('combobox', { name: /Coprime base a/ }), { target: { value: '4' } });
    expect(screen.getByText('Periodic order r').parentElement?.textContent).toContain('2');
  });

  it('keeps pure mathematics domain-general without quantum jargon leaking into L06, L07, L08, L24, L46, L48', () => {
    const forbidden = /quantum|qubit|pauli|clifford|stabilizer/i;
    for (const id of [
      'L06-bilinear-symplectic-forms',
      'L07-symplectic-group-sp2n',
      'L08-eigenvalues-without-diagonalization',
      'L24-symplectic-transvections',
      'L46-lanczos-three-term-recurrence',
      'L48-convergence-precision-architecture'
    ]) {
      const { container, unmount } = render(<LectureWidget lectureId={id} kind="practice" />);
      fireEvent.click(container.querySelector('summary')!);
      expect(container.textContent).not.toMatch(forbidden);
      unmount();
    }
  });

  it('renders interactive graphical summaries across non-lecture pages and Reference Shelf docs', () => {
    const onSelectPack = vi.fn();
    render(
      <MemoryRouter>
        <DashboardStudyVisual completedIds={new Set(['L01-sets-maps-proofs'])} inProgressIds={new Set()} />
        <TopicSubfieldOverviewSvg completedIds={new Set(['L01-sets-maps-proofs'])} />
        <StudyPathRoadmapSvg
          completedIds={new Set(['L01-sets-maps-proofs'])}
          currentPackNumber={2}
          packsPerPage={9}
          onSelectPack={onSelectPack}
        />
        <PaperPipelineSvg />
      </MemoryRouter>
    );
    expect(screen.getByRole('img', { name: /Subfield progress across/ })).toBeTruthy();
    expect(screen.getByRole('img', { name: /Horizontal bar chart comparing lecture counts/ })).toBeTruthy();
    expect(screen.getByRole('img', { name: /Progression strip for 28 study packs/ })).toBeTruthy();
    expect(screen.getByRole('img', { name: /Four-stage pipeline/ })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: /P12/ }));
    expect(onSelectPack).toHaveBeenCalledWith(12, 1);

    cleanup();
    const { container } = render(<ReferenceVisualGuide docId="CODEBASE_MAP.md" />);
    const details = container.querySelector<HTMLDetailsElement>('details.lesson-widget')!;
    expect(details.open).toBe(false);
    fireEvent.click(details.querySelector('summary')!);
    expect(container.querySelector('svg[role="img"]')).toBeTruthy();
  });

  it('covers homomorphisms, isomorphisms, endomorphisms, and automorphisms in L109-L112 with domain-general widgets', () => {
    const forbidden = /quantum|qubit|pauli|clifford|stabilizer/i;
    const morphismIds = [
      'L109-group-homomorphisms-kernels',
      'L110-isomorphisms-quotient-groups',
      'L111-endomorphisms-automorphisms-actions',
      'L112-linear-isomorphisms-similarity'
    ];
    const topicById = new Map(TOPICS.map((t) => [t.id, t]));
    expect(topicById.get('abstract-algebra')?.lectureIds).toEqual(
      expect.arrayContaining(morphismIds.slice(0, 3))
    );
    expect(topicById.get('linear-algebra')?.lectureIds).toContain(morphismIds[3]);

    for (const id of morphismIds) {
      const { container, unmount } = render(<LectureWidget lectureId={id} kind="practice" />);
      fireEvent.click(container.querySelector('summary')!);
      expect(container.querySelectorAll('svg[role="img"]').length).toBeGreaterThanOrEqual(1);
      expect(container.textContent).not.toMatch(forbidden);
      unmount();
    }

    render(<LectureWidget lectureId="L109-group-homomorphisms-kernels" kind="practice" />);
    fireEvent.click(screen.getByText(/^Explore:/));
    expect(screen.getByText('Kernel ker(φ)').parentElement?.textContent).toContain('{0, 3}');
    fireEvent.change(screen.getByRole('slider', { name: 'Multiplier k' }), { target: { value: '1' } });
    expect(screen.getByText('Morphism class').parentElement?.textContent).toContain('Isomorphism');
  });
});
