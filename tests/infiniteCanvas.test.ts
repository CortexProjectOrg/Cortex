import { describe, expect, it } from 'vitest';
import {
  clampZoom,
  computeAdaptivePattern,
  DEFAULT_CAMERA,
  findErasedStrokeIds,
  fitCameraToStrokes,
  MAX_CANVAS_ZOOM,
  MIN_CANVAS_ZOOM,
  panPinchCamera,
  resolveInkViewBox,
  resolvePaperTone,
  resolveStrokeDisplayColor,
  scaledPenSize,
  screenToWorld,
  zoomCameraAt
} from '../src/lib/infiniteCanvas';
import { serializeCanvasInk, serializeInk, type InkStroke } from '../src/lib/ink';

describe('Infinite blank canvas math and helpers', () => {
  it('zooms around the pointer anchor accurately across extreme zoom levels', () => {
    const anchorX = 320;
    const anchorY = 180;
    const beforeWorld = screenToWorld(anchorX, anchorY, DEFAULT_CAMERA);

    const zoomedIn = zoomCameraAt(DEFAULT_CAMERA, 8, anchorX, anchorY);
    expect(zoomedIn.zoom).toBe(8);
    expect(screenToWorld(anchorX, anchorY, zoomedIn)).toEqual(beforeWorld);

    const zoomedOut = zoomCameraAt(zoomedIn, 0.005, anchorX, anchorY);
    expect(zoomedOut.zoom).toBe(0.04);
    const afterOutWorld = screenToWorld(anchorX, anchorY, zoomedOut);
    expect(Math.hypot(afterOutWorld[0] - beforeWorld[0], afterOutWorld[1] - beforeWorld[1])).toBeLessThan(
      0.05
    );

    expect(clampZoom(1000)).toBe(MAX_CANVAS_ZOOM);
    expect(clampZoom(0.0001)).toBe(MIN_CANVAS_ZOOM);
  });

  it('pans and pinches two fingers simultaneously without drifting', () => {
    const start = { x: 100, y: 50, zoom: 1 };
    const next = panPinchCamera(
      start,
      { x: 100, y: 100 },
      { x: 200, y: 100 },
      { x: 150, y: 150 },
      { x: 350, y: 150 }
    );
    expect(next.zoom).toBe(2);
    // Original midpoint (150, 100) was at world (50, 50); under zoom 2 at midpoint (250, 150)
    expect(screenToWorld(250, 150, next)).toEqual([50, 50]);
  });

  it('scales pen stroke size inversely with zoom for multi-scale writing', () => {
    expect(scaledPenSize(3, 1)).toBe(3);
    expect(scaledPenSize(3, 10)).toBe(0.3);
    expect(scaledPenSize(3, 0.25)).toBe(12);
  });

  it('keeps grid/line pattern spacing comfortable across zooms', () => {
    const normal = computeAdaptivePattern('grid', 1);
    expect(normal.step * 1).toBeGreaterThanOrEqual(16);
    expect(normal.step * 1).toBeLessThanOrEqual(64);

    const farOut = computeAdaptivePattern('grid', 0.05);
    expect(farOut.step * 0.05).toBeGreaterThanOrEqual(16);

    const deepIn = computeAdaptivePattern('lines', 16);
    expect(deepIn.step * 16).toBeLessThanOrEqual(64);

    const dotsOut = computeAdaptivePattern('dots', 0.02);
    const dotsIn = computeAdaptivePattern('dots', 32);
    expect(dotsOut.dotRadius * 0.02).toBeCloseTo(1.15, 1);
    expect(dotsIn.dotRadius * 32).toBeCloseTo(1.15, 1);
  });

  it('adapts paper tone and ink display colors cleanly for light and night study', () => {
    expect(resolvePaperTone('auto', 'dark')).toBe('night');
    expect(resolvePaperTone('auto', 'light')).toBe('cream');
    expect(resolvePaperTone('sepia', 'dark')).toBe('sepia');

    expect(resolveStrokeDisplayColor('#222c25', true)).toBe('#e2e9df');
    expect(resolveStrokeDisplayColor('#e2e9df', false)).toBe('#222c25');
  });

  it('erases across swept segments at any zoom level', () => {
    const longStroke: InkStroke = {
      id: 'long-line',
      points: [
        [0, 0, 0.5],
        [400, 0, 0.5]
      ],
      color: '#222c25',
      size: 3
    };
    // Crossing cleanly over the middle between vertices must erase even when endpoints are far away
    expect(findErasedStrokeIds([longStroke], 200, -10, 200, 10, 1)).toEqual(['long-line']);
    // When zoomed deep in (20x), 5 world units away (> 16/20 = 0.8 + 1.95 = 2.75) should NOT erase unrelated stroke
    expect(findErasedStrokeIds([longStroke], 200, 8, 200, 12, 20)).toEqual([]);
  });

  it('expands SVG preview viewBox for negative/wide infinite coordinates without changing bounded legacy sheets', () => {
    const legacy = serializeInk([{ id: 'a', points: [[20, 40, 0.5]], color: '#1e2822', size: 3 }]);
    const parsedLegacy = JSON.parse(legacy);
    expect(resolveInkViewBox(parsedLegacy, 800, 360)).toEqual({ minX: 0, minY: 0, width: 960, height: 1600 });

    const infinite = serializeCanvasInk(
      [
        {
          id: 'inf',
          points: [
            [-400, -200, 0.5],
            [600, 300, 0.5]
          ],
          color: '#222c25',
          size: 4
        }
      ],
      { mode: 'infinite-v1', pattern: 'grid' }
    );
    const parsedInfinite = JSON.parse(infinite);
    const vb = resolveInkViewBox(parsedInfinite, 800, 360);
    expect(vb.minX).toBeLessThan(-400);
    expect(vb.minY).toBeLessThan(-200);
    expect(vb.minX + vb.width).toBeGreaterThan(600);

    const cam = fitCameraToStrokes(parsedInfinite.strokes, 1000, 800);
    expect(cam.zoom).toBeGreaterThan(0);
    expect(cam.zoom).toBeLessThanOrEqual(1.5);
  });
});
