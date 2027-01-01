import { PenTool } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import {
  CANONICAL_PAGE_GEOMETRY,
  type InkStroke,
  parseInkData,
  renderStrokeToPath,
  SHEET_PAGE_GEOMETRY
} from '../lib/ink';
import { AnnotationToolbar } from './ink/AnnotationToolbar';
import { CanvasScrollControls } from './ink/CanvasScrollControls';
import { TextAnnotationLayer } from './ink/TextAnnotationLayer';
import { useInkState } from './ink/useInkState';

interface DocumentInkOverlayProps {
  initialData?: string;
  legacyLayout?: boolean;
  contentVersion?: number;
  onChange?: (data: string) => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
  dockActionsInHud?: boolean;
  renderHudActions?: (annotationControls: React.ReactNode) => React.ReactNode;
  renderToolbar?: (
    annotationControls: React.ReactNode,
    options?: { dockedInHud: boolean }
  ) => React.ReactNode;
  children?: React.ReactNode;
}

export function DocumentInkOverlay({
  initialData,
  legacyLayout = false,
  contentVersion = 3,
  onChange,
  containerRef,
  dockActionsInHud = false,
  renderHudActions,
  renderToolbar,
  children
}: DocumentInkOverlayProps) {
  const savedInk = parseInkData(initialData);
  const preserveMarginWidth =
    savedInk &&
    savedInk.visualization?.geometry === 'academic-margin-v1' &&
    (savedInk.strokes.length > 0 || (savedInk.textAnnotations?.length ?? 0) > 0)
      ? savedInk.width
      : SHEET_PAGE_GEOMETRY.canonicalWidth;
  const activeGeometry =
    preserveMarginWidth === CANONICAL_PAGE_GEOMETRY.canonicalWidth
      ? legacyLayout
        ? CANONICAL_PAGE_GEOMETRY
        : { ...CANONICAL_PAGE_GEOMETRY, version: contentVersion }
      : legacyLayout
        ? SHEET_PAGE_GEOMETRY
        : { ...SHEET_PAGE_GEOMETRY, version: contentVersion };

  const [annotationMode, setAnnotationMode] = useState(false);
  const [fitPage, setFitPage] = useState(true);
  const [pageScale, setPageScale] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const resize = () =>
      setPageScale(Math.min(1, Math.max(0.1, (el.clientWidth - 24) / SHEET_PAGE_GEOMETRY.canonicalWidth)));
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  const internalSheetRef = useRef<HTMLDivElement>(null);
  const activeSheetRef = containerRef || internalSheetRef;

  const [dimensions, setDimensions] = useState({
    width: preserveMarginWidth,
    height: 1800
  });

  const {
    strokes,
    textAnnotations,
    canUndo,
    canRedo,
    tool,
    setTool,
    penColor,
    setPenColor,
    highlighterColor,
    setHighlighterColor,
    penSize,
    setPenSize,
    isDrawing,
    setIsDrawing,
    currentStroke,
    setCurrentStroke,
    visible,
    setVisible,
    palmRejection,
    setPalmRejection,
    addStroke,
    eraseAt,
    handleUndo,
    handleRedo,
    handleClear,
    addTextAnnotation,
    updateTextAnnotation,
    deleteTextAnnotation
  } = useInkState({
    initialData,
    onChange,
    canonicalWidth: preserveMarginWidth,
    height: dimensions.height,
    visualization: activeGeometry
  });

  useEffect(() => {
    const sheet = activeSheetRef.current;
    if (!sheet) return;
    for (const detail of sheet.querySelectorAll('details')) {
      if (
        !detail.closest('[data-reading-only]') &&
        !detail.classList.contains('math-proof-disclosure') &&
        !detail.classList.contains('math-hint-disclosure') &&
        !detail.classList.contains('math-solution-disclosure')
      ) {
        detail.open = annotationMode;
      }
    }
  }, [annotationMode, activeSheetRef]);

  // Track sheet height while preserving single-column sheet geometry
  useEffect(() => {
    const el = activeSheetRef.current;
    if (!el) return;

    const updateDimensions = () => {
      if (activeSheetRef.current) {
        setDimensions({
          width: preserveMarginWidth,
          height: Math.max(activeSheetRef.current.scrollHeight, activeSheetRef.current.offsetHeight, 1200)
        });
      }
    };

    updateDimensions();
    const observer = new ResizeObserver(updateDimensions);
    observer.observe(el);

    window.addEventListener('resize', updateDimensions);
    const timer = setTimeout(updateDimensions, 400);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateDimensions);
      clearTimeout(timer);
    };
  }, [activeSheetRef, preserveMarginWidth]);

  // Freeze page scrolling in drawing mode so drawing with stylus, mouse, or touch is stable and precise.
  useEffect(() => {
    if (!annotationMode || tool === 'browse') return;

    const handleWheel = (e: WheelEvent) => {
      const element = e.target instanceof Element ? e.target : null;
      if (
        element?.closest('dialog') ||
        element?.closest('.document-annotation-hud') ||
        element?.closest('.text-annotation-card') ||
        element?.tagName === 'TEXTAREA' ||
        element?.tagName === 'INPUT'
      ) {
        return;
      }
      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      const element = e.target instanceof Element ? e.target : null;
      if (
        element?.closest('dialog') ||
        element?.closest('.document-annotation-hud') ||
        element?.closest('.text-annotation-card') ||
        element?.tagName === 'TEXTAREA' ||
        element?.tagName === 'INPUT'
      ) {
        return;
      }
      if (e.cancelable) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [annotationMode, tool]);

  const handleScrollStep = (direction: 'up' | 'down') => {
    const step = Math.round(window.innerHeight * 0.65);
    window.scrollBy({
      top: direction === 'up' ? -step : step,
      behavior: 'smooth'
    });
  };

  // Stylus, Pen & Touch pointer handlers mapped to canonical 960px coordinate space
  const activePointer = useRef<number | null>(null);
  const cancelPointer = () => {
    activePointer.current = null;
    setIsDrawing(false);
    setCurrentStroke(null);
  };
  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activePointer.current !== null) return;
    if (tool === 'browse' || tool === 'text' || !visible) return;

    if (palmRejection && e.pointerType === 'touch' && (e.nativeEvent as any).pointerType === 'touch') {
      return;
    }

    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleX = rect.width ? preserveMarginWidth / rect.width : 1;
    const scaleY = rect.height ? dimensions.height / rect.height : 1;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const pressure = e.pressure && e.pressure > 0 ? e.pressure : 0.5;

    activePointer.current = e.pointerId;
    svg.setPointerCapture(e.pointerId);
    setIsDrawing(true);

    if (tool === 'eraser') {
      eraseAt(x, y);
      return;
    }

    const isHigh = tool === 'highlighter';
    const stroke: InkStroke = {
      id: crypto.randomUUID(),
      points: [[x, y, pressure]],
      color: isHigh ? highlighterColor : penColor,
      size: isHigh ? 18 : penSize,
      isHighlighter: isHigh
    };

    setCurrentStroke(stroke);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing || activePointer.current !== e.pointerId) return;

    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const scaleX = rect.width ? preserveMarginWidth / rect.width : 1;
    const scaleY = rect.height ? dimensions.height / rect.height : 1;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    const pressure = e.pressure && e.pressure > 0 ? e.pressure : 0.5;

    if (tool === 'eraser') {
      eraseAt(x, y);
      return;
    }

    if (currentStroke) {
      setCurrentStroke((prev) =>
        prev
          ? {
              ...prev,
              points: [...prev.points, [x, y, pressure]]
            }
          : null
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing || activePointer.current !== e.pointerId) return;
    activePointer.current = null;
    setIsDrawing(false);

    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}

    if (currentStroke && currentStroke.points.length > 0) {
      addStroke(currentStroke);
    }
    setCurrentStroke(null);
  };

  const renderSvgOverlay = () => {
    if (!visible) return null;
    return (
      <svg
        className="document-ink-overlay-svg"
        viewBox={`0 0 ${preserveMarginWidth} ${dimensions.height}`}
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 10,
          pointerEvents: tool === 'browse' || tool === 'text' ? 'none' : 'auto',
          touchAction: tool === 'browse' ? 'auto' : 'none',
          cursor: tool === 'browse' || tool === 'text' ? 'default' : tool === 'eraser' ? 'cell' : 'crosshair'
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={cancelPointer}
        onLostPointerCapture={cancelPointer}
      >
        {strokes.map((stroke) => {
          const d = renderStrokeToPath(stroke);
          const isHigh = stroke.isHighlighter;
          return (
            <path
              key={stroke.id}
              d={d}
              fill={stroke.color}
              opacity={isHigh ? 0.38 : 0.95}
              style={{
                mixBlendMode: isHigh ? 'multiply' : 'normal'
              }}
            />
          );
        })}

        {currentStroke && (
          <path
            d={renderStrokeToPath(currentStroke)}
            fill={currentStroke.color}
            opacity={currentStroke.isHighlighter ? 0.38 : 0.95}
            style={{
              mixBlendMode: currentStroke.isHighlighter ? 'multiply' : 'normal'
            }}
          />
        )}
      </svg>
    );
  };

  if (children) {
    const dockedInHud = Boolean(annotationMode && dockActionsInHud && renderHudActions);
    const annotationControls = (
      <>
        {annotationMode && (
          <button
            type="button"
            className="button small secondary fit-page-toggle"
            onClick={() => setFitPage((v) => !v)}
          >
            {fitPage ? 'Actual size' : 'Fit page'}
          </button>
        )}
        <button
          type="button"
          className="button small annotate-button"
          aria-pressed={annotationMode}
          onClick={() => {
            setAnnotationMode((v) => !v);
            setTool('browse');
          }}
        >
          <PenTool size={16} aria-hidden="true" />
          {annotationMode ? 'Read' : 'Annotate'}
        </button>
      </>
    );
    return (
      <div
        className={`document-ink-container ${annotationMode ? 'annotation-mode' : 'reading-mode'} ${legacyLayout ? 'legacy-layout' : 'current-layout'}`}
      >
        {renderToolbar ? (
          renderToolbar(annotationControls, { dockedInHud })
        ) : (
          <div className="reader-mode-control">{annotationControls}</div>
        )}
        {/* Sticky HUD decoupled from reading sheet */}
        <div className="document-annotation-hud" hidden={!annotationMode}>
          <AnnotationToolbar
            tool={tool}
            setTool={setTool}
            penColor={penColor}
            setPenColor={setPenColor}
            highlighterColor={highlighterColor}
            setHighlighterColor={setHighlighterColor}
            penSize={penSize}
            setPenSize={setPenSize}
            palmRejection={palmRejection}
            setPalmRejection={setPalmRejection}
            visible={visible}
            setVisible={setVisible}
            canUndo={canUndo}
            onUndo={handleUndo}
            canRedo={canRedo}
            onRedo={handleRedo}
            hasContent={strokes.length > 0 || textAnnotations.length > 0}
            onClear={handleClear}
            extraActions={dockedInHud ? renderHudActions?.(annotationControls) : undefined}
          />
        </div>

        {/* Single-column reading sheet: consistent 850px geometry across modes */}
        <div className="reading-sheet-scroll-container" ref={scrollRef}>
          <div
            className="reading-sheet"
            ref={activeSheetRef}
            style={annotationMode && fitPage ? { zoom: pageScale } : undefined}
          >
            {children}

            {/* Typed Text Annotations Layer */}
            {visible && annotationMode && (
              <TextAnnotationLayer
                annotations={textAnnotations}
                tool={tool}
                onAddAnnotation={addTextAnnotation}
                onUpdateAnnotation={updateTextAnnotation}
                onDeleteAnnotation={deleteTextAnnotation}
                activeColor={penColor}
                sheetWidth={preserveMarginWidth}
              />
            )}

            {/* Vector Ink Strokes SVG Layer */}
            {annotationMode && renderSvgOverlay()}
          </div>
        </div>

        {annotationMode && tool !== 'browse' && <CanvasScrollControls onScrollStep={handleScrollStep} />}
      </div>
    );
  }

  // Standalone fallback
  return (
    <>
      <div className="document-annotation-hud" hidden={!annotationMode}>
        <AnnotationToolbar
          tool={tool}
          setTool={setTool}
          penColor={penColor}
          setPenColor={setPenColor}
          highlighterColor={highlighterColor}
          setHighlighterColor={setHighlighterColor}
          penSize={penSize}
          setPenSize={setPenSize}
          palmRejection={palmRejection}
          setPalmRejection={setPalmRejection}
          visible={visible}
          setVisible={setVisible}
          canUndo={canUndo}
          onUndo={handleUndo}
          canRedo={canRedo}
          onRedo={handleRedo}
          hasContent={strokes.length > 0 || textAnnotations.length > 0}
          onClear={handleClear}
        />
      </div>
      {renderSvgOverlay()}
      {annotationMode && tool !== 'browse' && <CanvasScrollControls onScrollStep={handleScrollStep} />}
    </>
  );
}
