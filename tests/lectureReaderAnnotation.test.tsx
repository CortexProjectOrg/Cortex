// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { CURRENT_LECTURE_EDITION } from '../shared/ink';
import { LectureReader } from '../src/components/LectureReader';
import { NotebookView } from '../src/components/NotebookView';
import { ALL_LECTURES } from '../src/lib/curriculumCatalog';
import { CANONICAL_PAGE_GEOMETRY, parseInkData, serializeInk } from '../src/lib/ink';
import { emptyWorkspace, lectureRoute, type Workspace } from '../src/lib/model';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const workspace = vi.hoisted(() => ({
  data: undefined as unknown as Workspace,
  syncState: 'local',
  update: vi.fn()
}));
vi.mock('../src/lib/workspace', () => ({ useWorkspace: () => workspace }));

const lecture = ALL_LECTURES[0];
const readerPath = lectureRoute(lecture.topicId, lecture.id);

beforeEach(() => {
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect() {}
    }
  );
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
  workspace.data = emptyWorkspace();
  workspace.update.mockImplementation((apply: (current: Workspace) => Workspace) => {
    workspace.data = apply(workspace.data);
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function openReader() {
  return render(
    <MemoryRouter initialEntries={[readerPath]}>
      <Routes>
        <Route path="/topics/:topicId/:lectureId" element={<LectureReader />} />
        <Route path="/notes/:id" element={<NotebookView />} />
      </Routes>
    </MemoryRouter>
  );
}

it('creates the attached note on the first annotation through the main toolbar', () => {
  const { container } = openReader();
  const annotate = screen.getByRole('button', { name: 'Annotate' });
  const toolbar = annotate.closest<HTMLElement>('.reader-toolbar')!;
  expect(within(toolbar).getByRole('button', { name: 'Mark done' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Notes' })).toBeNull();
  expect(screen.queryByRole('link', { name: 'Open lecture notes' })).toBeNull();

  fireEvent.click(annotate);
  expect(within(toolbar).getByRole('button', { name: 'Read' })).toBeTruthy();
  expect(workspace.data.notes).toHaveLength(0);
  fireEvent.click(screen.getByTitle('Text note'));
  fireEvent.click(container.querySelector('.text-annotation-layer')!, { clientX: 100, clientY: 120 });
  fireEvent.change(screen.getByPlaceholderText('Type note over paragraph...'), {
    target: { value: 'First annotation' }
  });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));

  expect(workspace.data.notes).toHaveLength(1);
  const [note] = workspace.data.notes;
  expect(note.lectureId).toBe(lecture.id);
  const ink = parseInkData(note.lectureInk);
  expect(ink?.visualization?.version).toBe(CURRENT_LECTURE_EDITION);
  expect(ink?.visualization?.geometry).toBe('single-column-v1');
  expect(ink?.visualization?.marginWidth).toBe(0);
  expect(ink?.width).toBe(850);
  expect(container.querySelector('.sheet-margin-column')).toBeNull();
  expect(ink?.textAnnotations).toEqual([
    expect.objectContaining({ text: 'First annotation', x: 100, y: 120 })
  ]);
});

it('opens a legacy note in the Notebook and keeps its saved lecture edition', () => {
  const inkData = serializeInk([{ id: 'scratchpad', color: '#1e2822', size: 3, points: [[8, 12, 0.5]] }]);
  const lectureInk = serializeInk([], 960, 1800, { ...CANONICAL_PAGE_GEOMETRY, version: 6 }, [
    { id: 'saved-annotation', x: 710, y: 150, fontSize: 14, color: '#1e2822', text: 'Saved margin note' }
  ]);
  const note = {
    id: 'legacy-lecture-note',
    documentId: lecture.id,
    title: 'Saved derivation',
    body: 'An existing lecture note',
    inkData,
    lectureInk,
    createdAt: '2026-11-01T08:00:00Z',
    updatedAt: '2026-11-01T08:00:00Z'
  };
  workspace.data.notes.push(note);
  openReader();

  expect(screen.getByText('Saved annotation edition 6')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: 'Read the corrected edition' }));
  expect(screen.queryByRole('button', { name: 'Annotate' })).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Return to saved annotations' }));
  fireEvent.click(screen.getByRole('button', { name: 'Annotate' }));
  expect(screen.getByText('Saved margin note')).toBeTruthy();
  expect(document.querySelector('.sheet-margin-column')).toBeNull();
  fireEvent.click(screen.getByRole('link', { name: 'Open lecture notes' }));

  expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Note body' }).value).toBe(note.body);
  expect(screen.getByRole('link', { name: /Annotated$/ }).getAttribute('href')).toBe(readerPath);
  expect(screen.getByRole('link', { name: /Open blank page/ }).getAttribute('href')).toBe(
    `${readerPath}?canvas=1`
  );
  expect(workspace.data.notes).toEqual([note]);
});

it('toggles from a lecture into the distraction-free blank notes page and persists notes locally to the lecture', () => {
  const { container } = openReader();

  fireEvent.click(screen.getByRole('button', { name: 'Blank page' }));
  expect(container.querySelector('.reading-layout')?.hasAttribute('inert')).toBe(true);
  expect(screen.getByRole('region', { name: 'Blank notes canvas' })).toBeTruthy();

  const canvasSvg = container.querySelector('svg.blank-canvas-surface')!;
  fireEvent.pointerDown(canvasSvg, { pointerId: 1, button: 0, pointerType: 'pen', clientX: 60, clientY: 70 });
  fireEvent.pointerMove(canvasSvg, { pointerId: 1, pointerType: 'pen', clientX: 160, clientY: 110 });
  fireEvent.pointerUp(canvasSvg, { pointerId: 1, pointerType: 'pen', clientX: 160, clientY: 110 });

  expect(workspace.data.notes).toHaveLength(1);
  const [note] = workspace.data.notes;
  expect(note.lectureId).toBe(lecture.id);
  expect(parseInkData(note.inkData)?.strokes).toHaveLength(1);

  fireEvent.click(screen.getByRole('button', { name: 'Back to lecture' }));
  expect(screen.queryByRole('region', { name: 'Blank notes canvas' })).toBeNull();
  expect(container.querySelector('.reading-layout')?.hasAttribute('inert')).toBe(false);
  expect(screen.getByRole('link', { name: 'Open lecture notes' })).toBeTruthy();
});

it('keeps Blank page and Annotate actions floating while scrolled and docks them back at the top', () => {
  const { container } = openReader();
  const readingMain = container.querySelector<HTMLElement>('.reading-main')!;
  const slot = container.querySelector<HTMLElement>('.reader-mode-actions-slot')!;
  const actions = container.querySelector<HTMLElement>('.reader-mode-actions')!;

  let slotTop = 88;
  let pillHeight = 46;
  vi.spyOn(slot, 'getBoundingClientRect').mockImplementation(
    () =>
      ({
        top: slotTop,
        bottom: slotTop + 39,
        left: 720,
        right: 930,
        width: 210,
        height: 39,
        x: 720,
        y: slotTop,
        toJSON: () => ({})
      }) as DOMRect
  );
  vi.spyOn(actions, 'getBoundingClientRect').mockImplementation(
    () =>
      ({
        top: 12,
        bottom: 12 + pillHeight,
        left: 720,
        right: 930,
        width: 210,
        height: pillHeight,
        x: 720,
        y: 12,
        toJSON: () => ({})
      }) as DOMRect
  );

  expect(actions.classList.contains('is-floating')).toBe(false);
  expect(readingMain.classList.contains('has-floating-mode-actions')).toBe(false);

  try {
    // Scroll down past the top toolbar
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 320 });
    slotTop = -48;
    fireEvent.scroll(window);

    expect(actions.classList.contains('is-floating')).toBe(true);
    expect(readingMain.classList.contains('has-floating-mode-actions')).toBe(true);
    expect(readingMain.style.getPropertyValue('--floating-actions-height')).toBe('46px');
    expect(slot.style.minHeight).toBe('39px');
    expect(within(actions).getByRole('button', { name: 'Blank page' })).toBeTruthy();
    expect(within(actions).getByRole('button', { name: 'Annotate' })).toBeTruthy();

    // Toggle Annotate and Actual size / Fit page directly from the floating pill
    pillHeight = 52;
    fireEvent.click(within(actions).getByRole('button', { name: 'Annotate' }));
    fireEvent(window, new Event('resize'));
    const fitToggle = within(actions).getByRole('button', { name: 'Actual size' });
    fireEvent.click(fitToggle);
    expect(within(actions).getByRole('button', { name: 'Fit page' })).toBeTruthy();
    expect(within(actions).getByRole('button', { name: 'Read' })).toBeTruthy();
    expect(readingMain.style.getPropertyValue('--floating-actions-height')).toBe('52px');

    // Opening Blank page hides floating mode while canvas is open and restores it on return
    fireEvent.click(within(actions).getByRole('button', { name: 'Blank page' }));
    expect(container.querySelector('[aria-label="Blank notes canvas"]')).toBeTruthy();
    expect(actions.classList.contains('is-floating')).toBe(false);

    fireEvent.click(container.querySelector<HTMLElement>('.blank-canvas-back')!);
    expect(container.querySelector('[aria-label="Blank notes canvas"]')).toBeNull();
    expect(actions.classList.contains('is-floating')).toBe(true);

    // Scrolling back up returns controls cleanly into the static toolbar slot
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
    slotTop = 88;
    fireEvent.scroll(window);

    expect(actions.classList.contains('is-floating')).toBe(false);
    expect(readingMain.classList.contains('has-floating-mode-actions')).toBe(false);
    expect(slot.style.minHeight).toBe('');
  } finally {
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 0 });
  }
});
