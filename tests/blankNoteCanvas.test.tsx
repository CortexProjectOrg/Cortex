// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BlankNoteCanvas } from '../src/components/BlankNoteCanvas';
import { parseInkData, serializeCanvasInk } from '../src/lib/ink';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

beforeEach(() => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('BlankNoteCanvas distraction-free minimal blank page', () => {
  it('shows only Back, Pencil, Rubber, and Paper options trigger at rest', () => {
    const onChange = vi.fn();
    const onClose = vi.fn();
    render(<BlankNoteCanvas onChange={onChange} onClose={onClose} />);

    expect(screen.getByRole('button', { name: 'Back to lecture' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Pencil' }).getAttribute('aria-pressed')).toBe('true');
    expect(screen.getByRole('button', { name: 'Rubber' }).getAttribute('aria-pressed')).toBe('false');
    expect(screen.getByRole('button', { name: 'Canvas options' }).getAttribute('aria-expanded')).toBe(
      'false'
    );
    expect(screen.queryByRole('dialog', { name: 'Paper and pen options' })).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'Back to lecture' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('draws strokes, zooms arbitrarily via wheel, erases with Rubber, and supports undo/redo', () => {
    const onChange = vi.fn();
    const { container } = render(<BlankNoteCanvas onChange={onChange} onClose={() => {}} />);
    const svg = container.querySelector('svg.blank-canvas-surface')!;

    // Draw first stroke at zoom 1
    fireEvent.pointerDown(svg, { pointerId: 1, button: 0, pointerType: 'pen', clientX: 40, clientY: 50 });
    fireEvent.pointerMove(svg, { pointerId: 1, pointerType: 'pen', clientX: 140, clientY: 50 });
    fireEvent.pointerUp(svg, { pointerId: 1, pointerType: 'pen', clientX: 140, clientY: 50 });

    expect(onChange).toHaveBeenCalled();
    const firstPayload = parseInkData(onChange.mock.calls.at(-1)![0] as string);
    expect(firstPayload?.strokes).toHaveLength(1);
    expect(firstPayload?.canvas?.mode).toBe('infinite-v1');
    const worldSizeAt1x = firstPayload!.strokes[0].size;

    // Zoom way in with wheel events
    for (let i = 0; i < 6; i++) {
      fireEvent.wheel(svg, { deltaY: -220, clientX: 100, clientY: 100 });
    }

    fireEvent.pointerDown(svg, { pointerId: 2, button: 0, pointerType: 'mouse', clientX: 100, clientY: 100 });
    fireEvent.pointerMove(svg, { pointerId: 2, pointerType: 'mouse', clientX: 130, clientY: 100 });
    fireEvent.pointerUp(svg, { pointerId: 2, pointerType: 'mouse', clientX: 130, clientY: 100 });

    const secondPayload = parseInkData(onChange.mock.calls.at(-1)![0] as string);
    expect(secondPayload?.strokes).toHaveLength(2);
    expect(secondPayload!.canvas!.camera!.zoom).toBeGreaterThan(2.5);
    expect(secondPayload!.strokes[1].size).toBeLessThan(worldSizeAt1x);

    // Switch to Rubber and erase the zoomed-in stroke in one swipe
    fireEvent.click(screen.getByRole('button', { name: 'Rubber' }));
    fireEvent.pointerDown(svg, { pointerId: 3, button: 0, pointerType: 'mouse', clientX: 115, clientY: 92 });
    fireEvent.pointerMove(svg, { pointerId: 3, pointerType: 'mouse', clientX: 115, clientY: 108 });
    fireEvent.pointerUp(svg, { pointerId: 3, pointerType: 'mouse', clientX: 115, clientY: 108 });

    const afterErase = parseInkData(onChange.mock.calls.at(-1)![0] as string);
    expect(afterErase?.strokes).toHaveLength(1);

    // Undo restores the erased stroke cleanly
    fireEvent.keyDown(window, { key: 'z', ctrlKey: true });
    const afterUndo = parseInkData(onChange.mock.calls.at(-1)![0] as string);
    expect(afterUndo?.strokes).toHaveLength(2);
  });

  it('persists configurable paper backgrounds and cancels accidental dots during two-finger touch pinch', () => {
    const onChange = vi.fn();
    const onPreferencesChange = vi.fn();
    const saved = serializeCanvasInk([{ id: 's1', points: [[10, 10, 0.5]], color: '#222c25', size: 3 }], {
      mode: 'infinite-v1',
      pattern: 'grid',
      tone: 'cream'
    });
    const { container } = render(
      <BlankNoteCanvas
        initialData={saved}
        onChange={onChange}
        onPreferencesChange={onPreferencesChange}
        onClose={() => {}}
      />
    );
    const svg = container.querySelector('svg.blank-canvas-surface')!;

    fireEvent.click(screen.getByRole('button', { name: 'Canvas options' }));
    const dialog = screen.getByRole('dialog', { name: 'Paper and pen options' });
    expect(dialog).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Lines' }));
    fireEvent.click(screen.getByRole('button', { name: 'Sepia' }));

    expect(onPreferencesChange).toHaveBeenLastCalledWith({ pattern: 'lines', tone: 'sepia' });
    const updated = parseInkData(onChange.mock.calls.at(-1)![0] as string);
    expect(updated?.canvas?.pattern).toBe('lines');
    expect(updated?.canvas?.tone).toBe('sepia');

    // Start 1 finger touch, then place 2nd finger for pinch -> cancels stroke cleanly with zero extra stroke
    const callCountBeforePinch = onChange.mock.calls.length;
    fireEvent.pointerDown(svg, { pointerId: 10, pointerType: 'touch', clientX: 50, clientY: 50 });
    fireEvent.pointerDown(svg, { pointerId: 11, pointerType: 'touch', clientX: 150, clientY: 50 });
    fireEvent.pointerMove(svg, { pointerId: 11, pointerType: 'touch', clientX: 220, clientY: 50 });
    fireEvent.pointerUp(svg, { pointerId: 10, pointerType: 'touch', clientX: 50, clientY: 50 });
    fireEvent.pointerUp(svg, { pointerId: 11, pointerType: 'touch', clientX: 220, clientY: 50 });

    expect(onChange.mock.calls.length).toBe(callCountBeforePinch);
  });
});
