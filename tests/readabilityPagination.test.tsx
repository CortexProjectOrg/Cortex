// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { LectureReader } from '../src/components/LectureReader';
import { ReferenceReader } from '../src/components/reference/ReferenceReader';
import { StudyPathView } from '../src/components/StudyPathView';
import { documents } from '../src/lib/content';
import { ALL_LECTURES, LECTURE_MAP } from '../src/lib/curriculumCatalog';
import { emptyWorkspace, lectureRoute } from '../src/lib/model';

const workspaceState = vi.hoisted(() => ({
  data: {} as ReturnType<typeof emptyWorkspace>,
  update: vi.fn(),
  saveState: 'saved' as const
}));

vi.mock('../src/lib/workspace', () => ({
  useWorkspace: () => workspaceState
}));

beforeAll(() => {
  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
      })
    });
  }
  if (!globalThis.ResizeObserver) {
    globalThis.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  window.scrollTo = vi.fn();
});

beforeEach(() => {
  workspaceState.data = emptyWorkspace();
});

afterEach(() => {
  cleanup();
});

describe('Reader typography and pagination', () => {
  it('renders L79 Overview through Markdown/KaTeX and links adjacent lectures', () => {
    const l79 = LECTURE_MAP.get('L79-css-steane-code')!;
    const l78 = ALL_LECTURES[l79.lectureNumber - 2];
    const l80 = ALL_LECTURES[l79.lectureNumber];

    const { container } = render(
      <MemoryRouter initialEntries={[lectureRoute(l79.topicId, l79.id)]}>
        <Routes>
          <Route path="/topics/:topicId/:lectureId" element={<LectureReader />} />
        </Routes>
      </MemoryRouter>
    );

    const overview = container.querySelector('.lecture-overview');
    expect(overview).toBeTruthy();
    expect(overview!.querySelector('.katex')).toBeTruthy();
    expect(overview!.textContent).not.toContain('$X$');
    expect(overview!.textContent).not.toContain('$Z$');

    expect(
      screen.getByText(new RegExp(`Lecture\\s+${l79.lectureNumber}/${ALL_LECTURES.length}`))
    ).toBeTruthy();

    const prevLink = screen.getByRole('link', { name: /Previous lecture/i });
    const nextLink = screen.getByRole('link', { name: /Next lecture/i });
    expect(prevLink.getAttribute('href')).toBe(lectureRoute(l78.topicId, l78.id));
    expect(nextLink.getAttribute('href')).toBe(lectureRoute(l80.topicId, l80.id));
  }, 15000);

  it('paginates ReferenceReader guides sequentially', () => {
    const midDoc = documents[1];
    const prevDoc = documents[0];
    const nextDoc = documents[2];

    render(
      <MemoryRouter initialEntries={[`/read/${midDoc.id}`]}>
        <Routes>
          <Route path="/read/*" element={<ReferenceReader />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: /Previous guide/i }).getAttribute('href')).toBe(
      `/read/${prevDoc.id}`
    );
    expect(screen.getByRole('link', { name: /Next guide/i }).getAttribute('href')).toBe(
      `/read/${nextDoc.id}`
    );
  });

  it('paginates StudyPathView in 9-pack slices with an All option', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/path']}>
        <StudyPathView />
      </MemoryRouter>
    );

    expect(container.querySelectorAll('.pack-card').length).toBe(9);
    expect(container.textContent).toContain('Pack 1:');

    fireEvent.click(screen.getByRole('button', { name: /^Packs 10–18$/i }));
    expect(container.querySelectorAll('.pack-card').length).toBe(9);
    expect(container.textContent).toContain('Pack 10:');
    expect(container.textContent).not.toContain('Pack 1:');

    fireEvent.click(screen.getByRole('button', { name: /^All \(27\)$/i }));
    expect(container.querySelectorAll('.pack-card').length).toBe(27);
  });
});
