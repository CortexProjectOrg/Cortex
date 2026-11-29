import { ArrowLeft, Eraser, Pen, Redo2, RotateCcw, SlidersHorizontal, Trash2, Undo2 } from 'lucide-react';
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  parseInkData,
  renderStrokeToPath,
  serializeCanvasInk,
  type CanvasCamera,
  type InkCanvasMeta,
  type InkStroke,
  type PaperPattern,
  type PaperTone
} from '../lib/ink';
import {
  CANVAS_INK_COLORS,
  CANVAS_PEN_WEIGHTS,
  computeAdaptivePattern,
  DEFAULT_CAMERA,
  findErasedStrokeIds,
  fitCameraToStrokes,
  getPaperTheme,
  panPinchCamera,
  resolveStrokeDisplayColor,
  scaledPenSize,
  screenToWorld,
  zoomCameraAt
} from '../lib/infiniteCanvas';
import './blankNoteCanvas.css';

export interface BlankNoteCanvasProps {
  initialData?: string;
  defaultPattern?: PaperPattern;
  defaultTone?: PaperTone;
  onChange: (serialized: string | undefined) => void;
  onPreferencesChange?: (prefs: { pattern: PaperPattern; tone: PaperTone }) => void;
  onClose: () => void;
}

type CanvasTool = 'pen' | 'eraser';

const strokePathCache = new WeakMap<InkStroke, string>();
function getCachedStrokePath(stroke: InkStroke): string {
  let d = strokePathCache.get(stroke);
  if (!d) {
    d = renderStrokeToPath(stroke);
    strokePathCache.set(stroke, d);
  }
  return d;
}

const CommittedStrokes = React.memo(function CommittedStrokes({
  strokes,
  erasedIds,
  isDarkPaper
}: {
  strokes: InkStroke[];
  erasedIds: ReadonlySet<string>;
  isDarkPaper: boolean;
}) {
  return (
    <>
      {strokes.map((stroke) => {
        if (erasedIds.has(stroke.id)) return null;
        return (
          <path
            key={stroke.id}
            d={getCachedStrokePath(stroke)}
            fill={resolveStrokeDisplayColor(stroke.color, isDarkPaper)}
            opacity={stroke.isHighlighter ? 0.35 : 0.96}
          />
        );
      })}
    </>
  );
});

const PAPER_PATTERNS: { value: PaperPattern; label: string }[] = [
  { value: 'blank', label: 'Blank' },
  { value: 'lines', label: 'Lines' },
  { value: 'grid', label: 'Grid' },
  { value: 'dots', label: 'Dots' }
];

const PAPER_TONES: { value: PaperTone; label: string }[] = [
  { value: 'auto', label: 'Auto' },
  { value: 'cream', label: 'Cream' },
  { value: 'sepia', label: 'Sepia' },
  { value: 'night', label: 'Night' }
];

export function BlankNoteCanvas({
  initialData,
  defaultPattern = 'grid',
  defaultTone = 'auto',
  onChange,
  onPreferencesChange,
  onClose
}: BlankNoteCanvasProps) {
  const uid = useId().replace(/:/g, '');
  const initialParsed = useMemo(() => parseInkData(initialData), [initialData]);

  const [strokes, setStrokes] = useState<InkStroke[]>(() => initialParsed?.strokes ?? []);
  const [past, setPast] = useState<InkStroke[][]>([]);
  const [future, setFuture] = useState<InkStroke[][]>([]);
  const [pattern, setPattern] = useState<PaperPattern>(
    () => initialParsed?.canvas?.pattern ?? defaultPattern
  );
  const [tone, setTone] = useState<PaperTone>(() => initialParsed?.canvas?.tone ?? defaultTone);
  const [camera, setCamera] = useState<CanvasCamera>(() => initialParsed?.canvas?.camera ?? DEFAULT_CAMERA);

  const [tool, setTool] = useState<CanvasTool>('pen');
  const [penColor, setPenColor] = useState<string>(CANVAS_INK_COLORS[0].value);
  const [penWeight, setPenWeight] = useState<number>(CANVAS_PEN_WEIGHTS[1].size);
  const [stylusOnly, setStylusOnly] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);

  const [isDrawing, setIsDrawing] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const [spacePressed, setSpacePressed] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<InkStroke | null>(null);
  const [erasedPreviewIds, setErasedPreviewIds] = useState<Set<string>>(() => new Set());
  const [docTheme, setDocTheme] = useState<string | undefined>(() =>
    typeof document !== 'undefined' ? document.documentElement.dataset.theme : undefined
  );

  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const strokesRef = useRef(strokes);
  strokesRef.current = strokes;
  const pastRef = useRef(past);
  pastRef.current = past;
  const futureRef = useRef(future);
  futureRef.current = future;
  const cameraRef = useRef(camera);
  cameraRef.current = camera;
  const patternRef = useRef(pattern);
  patternRef.current = pattern;
  const toneRef = useRef(tone);
  toneRef.current = tone;

  const emittedRef = useRef(initialData);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const cameraSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawPointerRef = useRef<number | null>(null);
  const currentStrokeRef = useRef<InkStroke | null>(null);
  const eraseSessionRef = useRef<{ lastWorld: [number, number]; hitIds: Set<string> } | null>(null);
  const panPointerRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startCam: CanvasCamera;
  } | null>(null);
  const touchPointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const spacePressedRef = useRef(false);
  spacePressedRef.current = spacePressed;

  // Watch document theme changes cleanly for 'auto' paper tone
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setDocTheme(root.dataset.theme);
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  // Lock background page scrolling while blank canvas fills the viewport
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, []);

  // Keep synced when external initialData changes (e.g. account cloud sync completes)
  useEffect(() => {
    if (initialData === emittedRef.current) return;
    emittedRef.current = initialData;
    const parsed = parseInkData(initialData);
    setStrokes(parsed?.strokes ?? []);
    setPast([]);
    setFuture([]);
    if (parsed?.canvas?.pattern) setPattern(parsed.canvas.pattern);
    if (parsed?.canvas?.tone) setTone(parsed.canvas.tone);
  }, [initialData]);

  const buildMeta = useCallback(
    (
      pat: PaperPattern = patternRef.current,
      tn: PaperTone = toneRef.current,
      cam: CanvasCamera = cameraRef.current
    ): InkCanvasMeta => ({
      mode: 'infinite-v1',
      pattern: pat,
      tone: tn,
      camera: cam
    }),
    []
  );

  const persistNow = useCallback(
    (
      nextStrokes: InkStroke[],
      pat: PaperPattern = patternRef.current,
      tn: PaperTone = toneRef.current,
      cam: CanvasCamera = cameraRef.current
    ) => {
      if (cameraSaveTimerRef.current) {
        clearTimeout(cameraSaveTimerRef.current);
        cameraSaveTimerRef.current = null;
      }
      if (nextStrokes.length === 0) {
        emittedRef.current = undefined;
        onChangeRef.current(undefined);
        return;
      }
      const serialized = serializeCanvasInk(nextStrokes, buildMeta(pat, tn, cam));
      emittedRef.current = serialized;
      onChangeRef.current(serialized);
    },
    [buildMeta]
  );

  const scheduleCameraPersist = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    if (cameraSaveTimerRef.current) clearTimeout(cameraSaveTimerRef.current);
    cameraSaveTimerRef.current = setTimeout(() => {
      cameraSaveTimerRef.current = null;
      if (strokesRef.current.length > 0) {
        const serialized = serializeCanvasInk(strokesRef.current, buildMeta());
        if (serialized !== emittedRef.current) {
          emittedRef.current = serialized;
          onChangeRef.current(serialized);
        }
      }
    }, 450);
  }, [buildMeta]);

  useEffect(() => {
    return () => {
      if (cameraSaveTimerRef.current) {
        clearTimeout(cameraSaveTimerRef.current);
        cameraSaveTimerRef.current = null;
        if (strokesRef.current.length > 0) {
          const serialized = serializeCanvasInk(strokesRef.current, buildMeta());
          if (serialized !== emittedRef.current) onChangeRef.current(serialized);
        }
      }
    };
  }, [buildMeta]);

  const commitStrokes = useCallback(
    (next: InkStroke[]) => {
      const prev = strokesRef.current;
      if (next === prev || (next.length === 0 && prev.length === 0)) return;
      setPast((old) => [...old.slice(-79), prev]);
      setFuture([]);
      setStrokes(next);
      persistNow(next);
    },
    [persistNow]
  );

  const handleUndo = useCallback(() => {
    const oldPast = pastRef.current;
    if (!oldPast.length) return;
    const prev = oldPast[oldPast.length - 1];
    setPast(oldPast.slice(0, -1));
    setFuture((f) => [...f, strokesRef.current]);
    setStrokes(prev);
    persistNow(prev);
  }, [persistNow]);

  const handleRedo = useCallback(() => {
    const oldFuture = futureRef.current;
    if (!oldFuture.length) return;
    const next = oldFuture[oldFuture.length - 1];
    setFuture(oldFuture.slice(0, -1));
    setPast((p) => [...p.slice(-79), strokesRef.current]);
    setStrokes(next);
    persistNow(next);
  }, [persistNow]);

  const handleClear = useCallback(() => {
    if (!strokesRef.current.length) return;
    if (!window.confirm('Clear this note page?')) return;
    commitStrokes([]);
  }, [commitStrokes]);

  const handleResetView = useCallback(() => {
    const rect = svgRef.current?.getBoundingClientRect();
    const width = rect?.width || window.innerWidth;
    const height = rect?.height || window.innerHeight;
    const nextCam = strokesRef.current.length
      ? fitCameraToStrokes(strokesRef.current, width, height)
      : DEFAULT_CAMERA;
    cameraRef.current = nextCam;
    setCamera(nextCam);
    if (strokesRef.current.length)
      persistNow(strokesRef.current, patternRef.current, toneRef.current, nextCam);
  }, [persistNow]);

  const updatePaper = useCallback(
    (nextPattern: PaperPattern, nextTone: PaperTone) => {
      setPattern(nextPattern);
      setTone(nextTone);
      patternRef.current = nextPattern;
      toneRef.current = nextTone;
      onPreferencesChange?.({ pattern: nextPattern, tone: nextTone });
      if (strokesRef.current.length > 0) {
        persistNow(strokesRef.current, nextPattern, nextTone, cameraRef.current);
      }
    },
    [onPreferencesChange, persistNow]
  );

  // Wheel zoom anchored at pointer & keyboard shortcuts
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.shiftKey && !e.ctrlKey) {
        const nextCam = {
          ...cameraRef.current,
          x: cameraRef.current.x - e.deltaY,
          y: cameraRef.current.y - e.deltaX
        };
        cameraRef.current = nextCam;
        setCamera(nextCam);
        scheduleCameraPersist();
        return;
      }
      const rect = svgRef.current?.getBoundingClientRect();
      const anchorX = rect ? e.clientX - rect.left : e.clientX;
      const anchorY = rect ? e.clientY - rect.top : e.clientY;
      // Exponential curve feels smooth on both precision trackpads and stepped mouse wheels.
      const factor = Math.exp(-Math.max(-300, Math.min(300, e.deltaY)) * 0.0022);
      const nextCam = zoomCameraAt(cameraRef.current, factor, anchorX, anchorY);
      cameraRef.current = nextCam;
      setCamera(nextCam);
      scheduleCameraPersist();
    };

    const preventGesture = (e: Event) => e.preventDefault();

    overlay.addEventListener('wheel', handleWheel, { passive: false });
    overlay.addEventListener('gesturestart', preventGesture, { passive: false });
    overlay.addEventListener('gesturechange', preventGesture, { passive: false });
    return () => {
      overlay.removeEventListener('wheel', handleWheel);
      overlay.removeEventListener('gesturestart', preventGesture);
      overlay.removeEventListener('gesturechange', preventGesture);
    };
  }, [scheduleCameraPersist]);

  useEffect(() => {
    const zoomCentered = (factor: number) => {
      const rect = svgRef.current?.getBoundingClientRect();
      const cx = (rect?.width || window.innerWidth) / 2;
      const cy = (rect?.height || window.innerHeight) / 2;
      const nextCam = zoomCameraAt(cameraRef.current, factor, cx, cy);
      cameraRef.current = nextCam;
      setCamera(nextCam);
      scheduleCameraPersist();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        setSpacePressed(true);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 'p') setTool('pen');
      else if (key === 'e') setTool('eraser');
      else if (key === '+' || key === '=') {
        e.preventDefault();
        zoomCentered(1.25);
      } else if (key === '-') {
        e.preventDefault();
        zoomCentered(0.8);
      } else if (key === '0') {
        e.preventDefault();
        handleResetView();
      } else if (e.key === 'Escape' && optionsOpen) setOptionsOpen(false);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') setSpacePressed(false);
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleRedo, handleResetView, handleUndo, optionsOpen, scheduleCameraPersist]);

  const localPoint = (clientX: number, clientY: number) => {
    const rect = svgRef.current?.getBoundingClientRect();
    return {
      x: rect ? clientX - rect.left : clientX,
      y: rect ? clientY - rect.top : clientY
    };
  };

  const resetActiveGesture = useCallback(() => {
    drawPointerRef.current = null;
    currentStrokeRef.current = null;
    eraseSessionRef.current = null;
    setCurrentStroke(null);
    setErasedPreviewIds((prev) => (prev.size ? new Set() : prev));
    setIsDrawing(false);
  }, []);

  const sweepEraser = useCallback((wx: number, wy: number) => {
    const session = eraseSessionRef.current;
    if (!session) return;
    const [ax, ay] = session.lastWorld;
    session.lastWorld = [wx, wy];
    const newlyHit = findErasedStrokeIds(strokesRef.current, ax, ay, wx, wy, cameraRef.current.zoom);
    let added = false;
    for (const id of newlyHit) {
      if (!session.hitIds.has(id)) {
        session.hitIds.add(id);
        added = true;
      }
    }
    if (added) setErasedPreviewIds(new Set(session.hitIds));
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (optionsOpen) setOptionsOpen(false);
    const pt = localPoint(e.clientX, e.clientY);

    // Explicit panning via Middle/Right click or Space+Left
    if (e.button === 1 || e.button === 2 || (e.button === 0 && spacePressedRef.current)) {
      e.preventDefault();
      resetActiveGesture();
      panPointerRef.current = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        startCam: cameraRef.current
      };
      setIsPanning(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
      return;
    }

    if (e.pointerType === 'touch') {
      touchPointersRef.current.set(e.pointerId, pt);
      if (touchPointersRef.current.size >= 2) {
        resetActiveGesture();
        panPointerRef.current = null;
        setIsPanning(true);
        return;
      }
      if (stylusOnly) {
        panPointerRef.current = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startY: e.clientY,
          startCam: cameraRef.current
        };
        setIsPanning(true);
        return;
      }
    }

    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (drawPointerRef.current !== null) return;

    drawPointerRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    setIsDrawing(true);

    const [wx, wy] = screenToWorld(pt.x, pt.y, cameraRef.current);
    if (tool === 'eraser') {
      eraseSessionRef.current = { lastWorld: [wx, wy], hitIds: new Set() };
      sweepEraser(wx, wy);
      return;
    }

    const pressure = e.pressure && e.pressure > 0 ? e.pressure : 0.5;
    const stroke: InkStroke = {
      id: crypto.randomUUID(),
      points: [[wx, wy, pressure]],
      color: penColor,
      size: scaledPenSize(penWeight, cameraRef.current.zoom)
    };
    currentStrokeRef.current = stroke;
    setCurrentStroke(stroke);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (panPointerRef.current?.pointerId === e.pointerId) {
      const { startX, startY, startCam } = panPointerRef.current;
      const nextCam = {
        ...startCam,
        x: Math.round((startCam.x + e.clientX - startX) * 1000) / 1000,
        y: Math.round((startCam.y + e.clientY - startY) * 1000) / 1000
      };
      cameraRef.current = nextCam;
      setCamera(nextCam);
      return;
    }

    if (e.pointerType === 'touch' && touchPointersRef.current.has(e.pointerId)) {
      const entries = [...touchPointersRef.current.entries()];
      const nextPt = localPoint(e.clientX, e.clientY);
      if (entries.length >= 2) {
        const prevMap = new Map(entries);
        const [idA, idB] = [entries[0][0], entries[1][0]];
        const prevA = prevMap.get(idA)!;
        const prevB = prevMap.get(idB)!;
        touchPointersRef.current.set(e.pointerId, nextPt);
        const nextA = idA === e.pointerId ? nextPt : prevA;
        const nextB = idB === e.pointerId ? nextPt : prevB;
        const nextCam = panPinchCamera(cameraRef.current, prevA, prevB, nextA, nextB);
        cameraRef.current = nextCam;
        setCamera(nextCam);
        return;
      }
      touchPointersRef.current.set(e.pointerId, nextPt);
    }

    if (drawPointerRef.current !== e.pointerId) return;

    const native = e.nativeEvent as PointerEvent;
    const coalesced = typeof native.getCoalescedEvents === 'function' ? native.getCoalescedEvents() : [];
    const samples = coalesced.length > 0 ? coalesced : [native];

    if (tool === 'eraser') {
      for (const sample of samples) {
        const pt = localPoint(sample.clientX, sample.clientY);
        const [wx, wy] = screenToWorld(pt.x, pt.y, cameraRef.current);
        sweepEraser(wx, wy);
      }
      return;
    }

    const active = currentStrokeRef.current;
    if (!active) return;
    const extraPoints: [number, number, number][] = [];
    for (const sample of samples) {
      const pt = localPoint(sample.clientX, sample.clientY);
      const [wx, wy] = screenToWorld(pt.x, pt.y, cameraRef.current);
      const pressure = sample.pressure && sample.pressure > 0 ? sample.pressure : 0.5;
      const last = extraPoints[extraPoints.length - 1] ?? active.points[active.points.length - 1];
      if (!last || Math.hypot(wx - last[0], wy - last[1]) >= 0.05 / cameraRef.current.zoom) {
        extraPoints.push([wx, wy, pressure]);
      }
    }
    if (extraPoints.length) {
      const updated: InkStroke = { ...active, points: [...active.points, ...extraPoints] };
      currentStrokeRef.current = updated;
      setCurrentStroke(updated);
    }
  };

  const finishPointer = (e: React.PointerEvent<SVGSVGElement>, cancelled = false) => {
    if (e.pointerType === 'touch') {
      touchPointersRef.current.delete(e.pointerId);
      if (touchPointersRef.current.size < 2 && isPanning && !panPointerRef.current) {
        setIsPanning(false);
        scheduleCameraPersist();
      }
    }

    if (panPointerRef.current?.pointerId === e.pointerId) {
      panPointerRef.current = null;
      setIsPanning(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
      scheduleCameraPersist();
      return;
    }

    if (drawPointerRef.current !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}

    if (cancelled) {
      resetActiveGesture();
      return;
    }

    if (tool === 'eraser') {
      const hitIds = eraseSessionRef.current?.hitIds;
      resetActiveGesture();
      if (hitIds && hitIds.size > 0) {
        commitStrokes(strokesRef.current.filter((s) => !hitIds.has(s.id)));
      }
      return;
    }

    const finished = currentStrokeRef.current;
    resetActiveGesture();
    if (finished && finished.points.length > 0) {
      commitStrokes([...strokesRef.current, finished]);
    }
  };

  const paperTheme = useMemo(() => getPaperTheme(tone, docTheme), [tone, docTheme]);
  const patternGeom = useMemo(() => computeAdaptivePattern(pattern, camera.zoom), [pattern, camera.zoom]);
  const patternId = `paper-${uid}`;
  const majorPatternId = `paper-major-${uid}`;
  const busy = isDrawing || isPanning;
  const cursorToolClass = spacePressed ? 'tool-pan' : tool === 'eraser' ? 'tool-eraser' : 'tool-pen';

  return (
    <div
      ref={overlayRef}
      className="blank-canvas-overlay"
      role="region"
      aria-label="Blank notes canvas"
      style={
        {
          background: paperTheme.background,
          '--paper-ui-bg': paperTheme.uiBg,
          '--paper-ui-ink': paperTheme.uiInk,
          '--paper-ui-muted': paperTheme.uiMuted,
          '--paper-ui-border': paperTheme.uiBorder,
          '--paper-ui-soft': paperTheme.uiSoft,
          '--paper-ui-accent': paperTheme.uiAccent
        } as React.CSSProperties
      }
    >
      <button
        type="button"
        className={`blank-canvas-back ${busy ? 'is-busy' : ''}`}
        aria-label="Back to lecture"
        title="Back to lecture"
        onClick={onClose}
      >
        <ArrowLeft size={16} aria-hidden="true" />
        <span>Back</span>
      </button>

      <svg
        ref={svgRef}
        className={`blank-canvas-surface ${cursorToolClass} ${isPanning ? 'is-panning' : ''}`}
        tabIndex={0}
        aria-label="Infinite note canvas"
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.target !== svgRef.current) return;
          const step = 48;
          const deltas: Record<string, [number, number]> = {
            ArrowUp: [0, step],
            ArrowDown: [0, -step],
            ArrowLeft: [step, 0],
            ArrowRight: [-step, 0]
          };
          const delta = deltas[e.key];
          if (delta) {
            e.preventDefault();
            const nextCam = {
              ...cameraRef.current,
              x: cameraRef.current.x + delta[0],
              y: cameraRef.current.y + delta[1]
            };
            cameraRef.current = nextCam;
            setCamera(nextCam);
            scheduleCameraPersist();
          }
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(e) => finishPointer(e, false)}
        onPointerCancel={(e) => finishPointer(e, true)}
      >
        {patternGeom.pattern !== 'blank' && (
          <defs>
            <pattern
              id={patternId}
              width={patternGeom.step}
              height={patternGeom.step}
              patternUnits="userSpaceOnUse"
              patternTransform={`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`}
            >
              {patternGeom.pattern === 'lines' && (
                <path
                  d={`M 0 ${patternGeom.step} H ${patternGeom.step}`}
                  stroke={paperTheme.minorStroke}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              )}
              {patternGeom.pattern === 'grid' && (
                <path
                  d={`M ${patternGeom.step} 0 L 0 0 0 ${patternGeom.step}`}
                  stroke={paperTheme.minorStroke}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              )}
              {patternGeom.pattern === 'dots' && (
                <circle
                  cx={patternGeom.step / 2}
                  cy={patternGeom.step / 2}
                  r={patternGeom.dotRadius}
                  fill={paperTheme.dotColor}
                />
              )}
            </pattern>
            {patternGeom.pattern === 'grid' && (
              <pattern
                id={majorPatternId}
                width={patternGeom.majorStep}
                height={patternGeom.majorStep}
                patternUnits="userSpaceOnUse"
                patternTransform={`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`}
              >
                <rect
                  width={patternGeom.majorStep}
                  height={patternGeom.majorStep}
                  fill={`url(#${patternId})`}
                />
                <path
                  d={`M ${patternGeom.majorStep} 0 L 0 0 0 ${patternGeom.majorStep}`}
                  stroke={paperTheme.majorStroke}
                  strokeWidth={1}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                />
              </pattern>
            )}
          </defs>
        )}

        {patternGeom.pattern !== 'blank' && (
          <rect
            width="100%"
            height="100%"
            fill={`url(#${patternGeom.pattern === 'grid' ? majorPatternId : patternId})`}
          />
        )}

        <g transform={`translate(${camera.x} ${camera.y}) scale(${camera.zoom})`}>
          <CommittedStrokes strokes={strokes} erasedIds={erasedPreviewIds} isDarkPaper={paperTheme.isDark} />
          {currentStroke && (
            <path
              d={getCachedStrokePath(currentStroke)}
              fill={resolveStrokeDisplayColor(currentStroke.color, paperTheme.isDark)}
              opacity={0.96}
            />
          )}
        </g>
      </svg>

      <div className={`blank-canvas-dock ${busy ? 'is-busy' : ''}`}>
        {optionsOpen && (
          <div
            id="blank-canvas-options"
            className="blank-canvas-popover"
            role="dialog"
            aria-label="Paper and pen options"
          >
            <div className="blank-canvas-popover-row">
              <div className="blank-canvas-popover-header">
                <span>Paper</span>
                <span>{Math.round(camera.zoom * 100)}%</span>
              </div>
              <div className="blank-canvas-option-group" role="group" aria-label="Background style">
                {PAPER_PATTERNS.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className="blank-canvas-chip"
                    aria-pressed={pattern === item.value}
                    onClick={() => updatePaper(item.value, tone)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="blank-canvas-popover-row">
              <span className="blank-canvas-popover-header">Tone</span>
              <div className="blank-canvas-option-group" role="group" aria-label="Paper tone">
                {PAPER_TONES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    className="blank-canvas-chip"
                    aria-pressed={tone === item.value}
                    onClick={() => updatePaper(pattern, item.value)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="blank-canvas-pen-row">
              <div className="blank-canvas-swatches" role="group" aria-label="Pen color">
                {CANVAS_INK_COLORS.map((swatch) => (
                  <button
                    key={swatch.value}
                    type="button"
                    className="blank-canvas-swatch"
                    aria-label={swatch.label}
                    title={swatch.label}
                    aria-pressed={penColor === swatch.value}
                    style={{ background: paperTheme.isDark ? swatch.darkValue : swatch.value }}
                    onClick={() => {
                      setPenColor(swatch.value);
                      setTool('pen');
                    }}
                  />
                ))}
              </div>
              <div className="blank-canvas-weights" role="group" aria-label="Stroke size">
                {CANVAS_PEN_WEIGHTS.map((w) => (
                  <button
                    key={w.label}
                    type="button"
                    className="blank-canvas-chip"
                    aria-pressed={penWeight === w.size}
                    onClick={() => {
                      setPenWeight(w.size);
                      setTool('pen');
                    }}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="blank-canvas-actions-row">
              <div className="blank-canvas-mini-actions">
                <button
                  type="button"
                  className="blank-canvas-mini-btn"
                  aria-label="Undo"
                  title="Undo (Ctrl+Z)"
                  disabled={!past.length}
                  onClick={handleUndo}
                >
                  <Undo2 size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="blank-canvas-mini-btn"
                  aria-label="Redo"
                  title="Redo (Ctrl+Shift+Z)"
                  disabled={!future.length}
                  onClick={handleRedo}
                >
                  <Redo2 size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="blank-canvas-mini-btn"
                  aria-label="Reset view"
                  title="Fit notes or reset zoom"
                  onClick={handleResetView}
                >
                  <RotateCcw size={13} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="blank-canvas-mini-btn"
                  aria-label="Clear page"
                  title="Clear page"
                  disabled={!strokes.length}
                  onClick={handleClear}
                >
                  <Trash2 size={13} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="blank-canvas-mini-btn"
                aria-pressed={stylusOnly}
                title="Ignore single-finger drawing so touch pans while stylus writes"
                onClick={() => setStylusOnly((v) => !v)}
              >
                Stylus only
              </button>
            </div>
          </div>
        )}

        <div className="blank-canvas-pill" role="toolbar" aria-label="Canvas tools">
          <button
            type="button"
            className="blank-canvas-tool"
            aria-label="Pencil"
            title="Pencil (P)"
            aria-pressed={tool === 'pen'}
            onClick={() => setTool('pen')}
          >
            <Pen size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="blank-canvas-tool"
            aria-label="Rubber"
            title="Rubber (E)"
            aria-pressed={tool === 'eraser'}
            onClick={() => setTool('eraser')}
          >
            <Eraser size={16} aria-hidden="true" />
          </button>
          <span className="blank-canvas-sep" aria-hidden="true" />
          <button
            type="button"
            className="blank-canvas-tool"
            aria-label="Canvas options"
            title="Paper & pen options"
            aria-expanded={optionsOpen}
            aria-controls="blank-canvas-options"
            onClick={() => setOptionsOpen((v) => !v)}
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
