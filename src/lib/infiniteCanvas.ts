import type { CanvasCamera, InkData, InkStroke, PaperPattern, PaperTone } from './ink';

export const MIN_CANVAS_ZOOM = 0.02;
export const MAX_CANVAS_ZOOM = 32;
export const DEFAULT_CAMERA: CanvasCamera = { x: 0, y: 0, zoom: 1 };

export interface CanvasInkColor {
  label: string;
  value: string;
  darkValue: string;
}

export const CANVAS_INK_COLORS: CanvasInkColor[] = [
  { label: 'Graphite Ink', value: '#222c25', darkValue: '#e2e9df' },
  { label: 'Blueprint Blue', value: '#1a5f8a', darkValue: '#6ab5e8' },
  { label: 'Terracotta Red', value: '#a32a2a', darkValue: '#e57c7c' },
  { label: 'Moss Green', value: '#2e6b3f', darkValue: '#7ac98d' }
];

export const CANVAS_PEN_WEIGHTS = [
  { label: 'Fine', size: 1.8 },
  { label: 'Medium', size: 3.0 },
  { label: 'Bold', size: 5.2 }
] as const;

export interface PaperTheme {
  id: Exclude<PaperTone, 'auto'>;
  label: string;
  background: string;
  minorStroke: string;
  majorStroke: string;
  dotColor: string;
  defaultInk: string;
  uiBg: string;
  uiInk: string;
  uiMuted: string;
  uiBorder: string;
  uiSoft: string;
  uiAccent: string;
  isDark: boolean;
}

const PAPER_THEMES: Record<Exclude<PaperTone, 'auto'>, PaperTheme> = {
  cream: {
    id: 'cream',
    label: 'Cream',
    background: '#faf6ed',
    minorStroke: 'rgba(60, 74, 58, 0.11)',
    majorStroke: 'rgba(60, 74, 58, 0.19)',
    dotColor: 'rgba(60, 74, 58, 0.25)',
    defaultInk: '#222c25',
    uiBg: 'rgba(251, 248, 239, 0.88)',
    uiInk: '#243229',
    uiMuted: '#687164',
    uiBorder: 'rgba(60, 74, 58, 0.18)',
    uiSoft: 'rgba(58, 93, 73, 0.13)',
    uiAccent: '#3a5d49',
    isDark: false
  },
  sepia: {
    id: 'sepia',
    label: 'Sepia',
    background: '#f2ead8',
    minorStroke: 'rgba(84, 68, 46, 0.12)',
    majorStroke: 'rgba(84, 68, 46, 0.20)',
    dotColor: 'rgba(84, 68, 46, 0.28)',
    defaultInk: '#2d271f',
    uiBg: 'rgba(244, 236, 219, 0.90)',
    uiInk: '#2d271f',
    uiMuted: '#6f6252',
    uiBorder: 'rgba(84, 68, 46, 0.20)',
    uiSoft: 'rgba(58, 93, 73, 0.14)',
    uiAccent: '#3a5d49',
    isDark: false
  },
  night: {
    id: 'night',
    label: 'Night',
    background: '#18201c',
    minorStroke: 'rgba(186, 206, 188, 0.10)',
    majorStroke: 'rgba(186, 206, 188, 0.18)',
    dotColor: 'rgba(186, 206, 188, 0.26)',
    defaultInk: '#e2e9df',
    uiBg: 'rgba(25, 34, 29, 0.88)',
    uiInk: '#e2e9df',
    uiMuted: '#9aa89c',
    uiBorder: 'rgba(186, 206, 188, 0.18)',
    uiSoft: 'rgba(175, 206, 168, 0.16)',
    uiAccent: '#afcea8',
    isDark: true
  }
};

export function resolvePaperTone(
  tone: PaperTone | undefined,
  documentTheme?: string
): Exclude<PaperTone, 'auto'> {
  if (tone && tone !== 'auto') return tone;
  return documentTheme === 'dark' ? 'night' : 'cream';
}

export function getPaperTheme(tone: PaperTone | undefined, documentTheme?: string): PaperTheme {
  return PAPER_THEMES[resolvePaperTone(tone, documentTheme)];
}

const DARK_INK_ALIASES = new Set(['#1e2822', '#222c25', '#2d271f', '#28372e', '#000000', '#000', '#111']);
const LIGHT_INK_ALIASES = new Set(['#e2e9df', '#e4ece4', '#ffffff', '#fff', '#f6f5f0']);

/** Keep stored dark/light strokes legible regardless of which paper tone is currently active. */
export function resolveStrokeDisplayColor(color: string, isDarkPaper: boolean): string {
  const normalized = color.trim().toLowerCase();
  const paletteMatch = CANVAS_INK_COLORS.find(
    (entry) => entry.value.toLowerCase() === normalized || entry.darkValue.toLowerCase() === normalized
  );
  if (paletteMatch) {
    return isDarkPaper ? paletteMatch.darkValue : paletteMatch.value;
  }
  if (isDarkPaper && DARK_INK_ALIASES.has(normalized)) return '#e2e9df';
  if (!isDarkPaper && LIGHT_INK_ALIASES.has(normalized)) return '#222c25';
  return color;
}

export function clampZoom(zoom: number): number {
  if (!Number.isFinite(zoom) || zoom <= 0) return 1;
  return Math.min(MAX_CANVAS_ZOOM, Math.max(MIN_CANVAS_ZOOM, zoom));
}

export function clampCoord(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(9_999_999, Math.max(-9_999_999, value));
}

export function roundCanvasNumber(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export function screenToWorld(screenX: number, screenY: number, camera: CanvasCamera): [number, number] {
  return [
    roundCanvasNumber(clampCoord((screenX - camera.x) / camera.zoom)),
    roundCanvasNumber(clampCoord((screenY - camera.y) / camera.zoom))
  ];
}

export function zoomCameraAt(
  camera: CanvasCamera,
  factor: number,
  anchorX: number,
  anchorY: number
): CanvasCamera {
  const nextZoom = clampZoom(camera.zoom * factor);
  const ratio = nextZoom / camera.zoom;
  return {
    zoom: roundCanvasNumber(nextZoom),
    x: roundCanvasNumber(clampCoord(anchorX - (anchorX - camera.x) * ratio)),
    y: roundCanvasNumber(clampCoord(anchorY - (anchorY - camera.y) * ratio))
  };
}

export interface Point2D {
  x: number;
  y: number;
}

export function panPinchCamera(
  camera: CanvasCamera,
  prevA: Point2D,
  prevB: Point2D,
  nextA: Point2D,
  nextB: Point2D
): CanvasCamera {
  const prevMidX = (prevA.x + prevB.x) / 2;
  const prevMidY = (prevA.y + prevB.y) / 2;
  const nextMidX = (nextA.x + nextB.x) / 2;
  const nextMidY = (nextA.y + nextB.y) / 2;
  const prevDist = Math.hypot(prevB.x - prevA.x, prevB.y - prevA.y);
  const nextDist = Math.hypot(nextB.x - nextA.x, nextB.y - nextA.y);
  const scaleFactor = prevDist > 4 && nextDist > 4 ? nextDist / prevDist : 1;
  const nextZoom = clampZoom(camera.zoom * scaleFactor);
  const worldMidX = (prevMidX - camera.x) / camera.zoom;
  const worldMidY = (prevMidY - camera.y) / camera.zoom;
  return {
    zoom: roundCanvasNumber(nextZoom),
    x: roundCanvasNumber(clampCoord(nextMidX - worldMidX * nextZoom)),
    y: roundCanvasNumber(clampCoord(nextMidY - worldMidY * nextZoom))
  };
}

export function scaledPenSize(baseSize: number, zoom: number): number {
  return roundCanvasNumber(Math.min(500, Math.max(0.06, baseSize / clampZoom(zoom))));
}

export interface AdaptivePatternGeometry {
  pattern: PaperPattern;
  step: number;
  majorStep: number;
  dotRadius: number;
}

/** Pick an octave spacing so ruled lines/squares/dots remain legible across arbitrary zoom levels. */
export function computeAdaptivePattern(pattern: PaperPattern, zoom: number): AdaptivePatternGeometry {
  const safeZoom = clampZoom(zoom);
  const base = pattern === 'lines' ? 34 : 28;
  let step = base;
  while (step * safeZoom < 16) step *= 2;
  while (step * safeZoom > 64) step /= 2;
  const majorStep = step * 4;
  return {
    pattern,
    step,
    majorStep,
    dotRadius: roundCanvasNumber(1.15 / safeZoom)
  };
}

function pointToSegmentDistanceSq(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 1e-9) {
    const ox = px - ax;
    const oy = py - ay;
    return ox * ox + oy * oy;
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  const ox = px - projX;
  const oy = py - projY;
  return ox * ox + oy * oy;
}

function segmentToSegmentDistanceSq(
  a1x: number,
  a1y: number,
  a2x: number,
  a2y: number,
  b1x: number,
  b1y: number,
  b2x: number,
  b2y: number
): number {
  const ccw = (ax: number, ay: number, bx: number, by: number, cx: number, cy: number) =>
    (cy - ay) * (bx - ax) > (by - ay) * (cx - ax);
  const properlyCrosses =
    ccw(a1x, a1y, b1x, b1y, b2x, b2y) !== ccw(a2x, a2y, b1x, b1y, b2x, b2y) &&
    ccw(a1x, a1y, a2x, a2y, b1x, b1y) !== ccw(a1x, a1y, a2x, a2y, b2x, b2y);
  if (properlyCrosses) return 0;
  return Math.min(
    pointToSegmentDistanceSq(a1x, a1y, b1x, b1y, b2x, b2y),
    pointToSegmentDistanceSq(a2x, a2y, b1x, b1y, b2x, b2y),
    pointToSegmentDistanceSq(b1x, b1y, a1x, a1y, a2x, a2y),
    pointToSegmentDistanceSq(b2x, b2y, a1x, a1y, a2x, a2y)
  );
}

export function strokeIntersectsSegment(
  stroke: InkStroke,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  zoom: number
): boolean {
  const threshold = Math.max(16 / clampZoom(zoom), stroke.size * 0.65);
  const thresholdSq = threshold * threshold;
  const pts = stroke.points;
  if (!pts.length) return false;
  if (pts.length === 1) {
    return pointToSegmentDistanceSq(pts[0][0], pts[0][1], ax, ay, bx, by) <= thresholdSq;
  }
  for (let i = 0; i < pts.length - 1; i++) {
    const [p1x, p1y] = pts[i];
    const [p2x, p2y] = pts[i + 1];
    if (segmentToSegmentDistanceSq(ax, ay, bx, by, p1x, p1y, p2x, p2y) <= thresholdSq) {
      return true;
    }
  }
  return false;
}

export function findErasedStrokeIds(
  strokes: InkStroke[],
  ax: number,
  ay: number,
  bx: number,
  by: number,
  zoom: number
): string[] {
  const hit: string[] = [];
  for (const stroke of strokes) {
    if (strokeIntersectsSegment(stroke, ax, ay, bx, by, zoom)) hit.push(stroke.id);
  }
  return hit;
}

export interface InkBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
}

export function computeInkBounds(strokes: InkStroke[]): InkBounds | null {
  if (!strokes.length) return null;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const stroke of strokes) {
    const half = Math.max(1, stroke.size * 0.5);
    for (const [x, y] of stroke.points) {
      if (x - half < minX) minX = x - half;
      if (y - half < minY) minY = y - half;
      if (x + half > maxX) maxX = x + half;
      if (y + half > maxY) maxY = y + half;
    }
  }
  if (!Number.isFinite(minX)) return null;
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: Math.max(1, maxX - minX),
    height: Math.max(1, maxY - minY)
  };
}

export function fitCameraToStrokes(
  strokes: InkStroke[],
  viewportWidth: number,
  viewportHeight: number,
  padding = 48
): CanvasCamera {
  const bounds = computeInkBounds(strokes);
  if (!bounds || viewportWidth <= 0 || viewportHeight <= 0) return DEFAULT_CAMERA;
  const availW = Math.max(80, viewportWidth - padding * 2);
  const availH = Math.max(80, viewportHeight - padding * 2);
  const zoom = clampZoom(Math.min(1.5, availW / bounds.width, availH / bounds.height));
  const centerX = bounds.minX + bounds.width / 2;
  const centerY = bounds.minY + bounds.height / 2;
  return {
    zoom: roundCanvasNumber(zoom),
    x: roundCanvasNumber(clampCoord(viewportWidth / 2 - centerX * zoom)),
    y: roundCanvasNumber(clampCoord(viewportHeight / 2 - centerY * zoom))
  };
}

/** Resolve SVG viewBox for bounded notebook previews, expanding automatically for infinite-canvas strokes. */
export function resolveInkViewBox(
  parsed: InkData | null,
  fallbackWidth: number,
  fallbackHeight: number
): { minX: number; minY: number; width: number; height: number } {
  const strokes = parsed?.strokes ?? [];
  const bounds = computeInkBounds(strokes);
  if (!bounds) {
    return {
      minX: 0,
      minY: 0,
      width: parsed?.width || fallbackWidth,
      height: parsed?.height || fallbackHeight
    };
  }
  const hasInfiniteMeta = parsed?.canvas?.mode === 'infinite-v1';
  const outOfLegacyBox =
    bounds.minX < 0 ||
    bounds.minY < 0 ||
    bounds.maxX > (parsed?.width || fallbackWidth) ||
    bounds.maxY > (parsed?.height || fallbackHeight);
  if (!hasInfiniteMeta && !outOfLegacyBox) {
    return {
      minX: 0,
      minY: 0,
      width: parsed?.width || fallbackWidth,
      height: parsed?.height || fallbackHeight
    };
  }
  const pad = Math.max(24, Math.min(80, Math.max(bounds.width, bounds.height) * 0.08));
  return {
    minX: Math.floor(bounds.minX - pad),
    minY: Math.floor(bounds.minY - pad),
    width: Math.max(fallbackWidth * 0.5, Math.ceil(bounds.width + pad * 2)),
    height: Math.max(fallbackHeight * 0.5, Math.ceil(bounds.height + pad * 2))
  };
}
