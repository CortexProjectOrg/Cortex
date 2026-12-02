import { ArrowLeft, ArrowRight, Clock3, StickyNote } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CURRENT_LECTURE_EDITION } from '../../shared/ink';
import { ALL_LECTURES, getLectureEdition, LECTURE_MAP, LEGACY_LECTURE_MAP } from '../lib/curriculum';
import { formatStudyTime } from '../lib/studyTime';
import { parseInkData } from '../lib/ink';
import { buildKnowledgeDAG, getKnowledgeDAG } from '../lib/knowledgeGraph';
import { lectureRoute, makeNote, type Note } from '../lib/model';
import { usePdfViewer } from '../lib/pdfViewerContext';
import { FavoriteButton, LectureProgressButtons } from './ui/StudyControls';
import { useWorkspace } from '../lib/workspace';
import { lectureVisualPlacements, type LectureVisualSection } from '../lib/lectureVisualPlacements';
import { retainedLectureCorrection } from '../lib/retainedLectureErrata';
import { BlankNoteCanvas } from './BlankNoteCanvas';
import { DocumentInkOverlay } from './DocumentInkOverlay';
import { MarkdownView } from './MarkdownView';
import { LectureDagPanel } from './reader/LectureDagPanel';
import { PrimaryLiteraturePanel } from './reader/PrimaryLiteraturePanel';
import { SystemsArchitecturePanel } from './reader/SystemsArchitecturePanel';
import { TheoreticalCitationsPanel } from './reader/TheoreticalCitationsPanel';
import { LectureWidget } from './reader/LectureWidget';
import { useStickyModeActions } from './reader/useStickyModeActions';

export function LectureReader() {
  const { topicId, lectureId } = useParams();
  const lecture = lectureId && LECTURE_MAP.get(lectureId);
  const validTopic =
    lecture &&
    (lecture.topicId === topicId ||
      LEGACY_LECTURE_MAP.get(lecture.id)?.topicId === topicId ||
      (topicId === 'acquire-measurement' && lecture.topicId === 'aquire-measurement'));
  if (!lecture || !validTopic)
    return (
      <div className="page">
        <h1>Lecture not found</h1>
        <Link className="text-link" to="/topics">
          Browse topics
        </Link>
      </div>
    );
  return <LectureReaderContent key={lecture.id} />;
}

function ReadOnlyLectureSheet({ children, renderToolbar }: React.ComponentProps<typeof DocumentInkOverlay>) {
  return (
    <div className="reading-mode">
      {renderToolbar?.(null)}
      <div className="reading-sheet-scroll-container">
        <div className="reading-sheet">{children}</div>
      </div>
    </div>
  );
}

function LectureReaderContent() {
  const { lectureId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, update } = useWorkspace();
  const { openPaper } = usePdfViewer();

  const blankPageOpen = searchParams.get('canvas') === '1';
  const setBlankPageOpen = useCallback(
    (open: boolean) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (open) next.set('canvas', '1');
          else next.delete('canvas');
          return next;
        },
        { preventScrollReset: true }
      );
    },
    [setSearchParams]
  );

  const currentLecture = (lectureId && LECTURE_MAP.get(lectureId)) || ALL_LECTURES[0];
  const attachedNotes = data.notes.filter(
    (n) => n.lectureId === currentLecture.id || n.documentId === currentLecture.id
  );
  const attachedNote = attachedNotes[0];
  const notebookNote = attachedNotes.find((note) => note.body.trim() || note.inkData);
  const inkVersion = attachedNote?.lectureInk
    ? parseInkData(attachedNote.lectureInk)?.visualization?.version || 1
    : undefined;
  const [showCurrent, setShowCurrent] = useState(false);
  const hasPriorEdition = inkVersion !== undefined && inkVersion < CURRENT_LECTURE_EDITION;
  const readingCorrected = hasPriorEdition && showCurrent;
  const { lecture, version, originalContent, catalog } = getLectureEdition(
    currentLecture,
    readingCorrected ? undefined : inkVersion
  );
  const currentEdition = version === CURRENT_LECTURE_EDITION;
  const LectureSheet = readingCorrected ? ReadOnlyLectureSheet : DocumentInkOverlay;
  const historicalCorrection = retainedLectureCorrection(lecture.lectureNumber, version);
  const { theory: theoryInsertions, workedExample: workedExampleInsertions } = useMemo(() => {
    const visuals = lectureVisualPlacements(lecture.id, originalContent, version);
    const forSection = (section: LectureVisualSection) =>
      visuals
        .filter((placement) => placement.section === section)
        .map(({ kind, afterHeading }) => ({
          afterHeading,
          content: <LectureWidget lectureId={lecture.id} kind={kind} edition={version} />
        }));
    return {
      theory: forSection('theory'),
      workedExample: forSection('workedExample')
    };
  }, [lecture.id, originalContent, version]);
  const topic = catalog.topics.find((t) => t.id === lecture.topicId) || catalog.topics[0];
  const dag = useMemo(
    () =>
      catalog.byId === LECTURE_MAP ? getKnowledgeDAG() : buildKnowledgeDAG(catalog.lectures, catalog.topics),
    [catalog]
  );
  const dagNode = lecture ? dag.nodes.get(lecture.id) : null;

  const articleRef = useRef<HTMLElement>(null);

  // Find next and previous lectures in syllabus sequence
  const syllabus = catalog.lectures;
  const currentIndex = syllabus.findIndex((l) => l.id === lecture.id);
  const nextLecture = syllabus[currentIndex + 1];
  const prevLecture = syllabus[currentIndex - 1];

  // AUTOMATIC NOTE ASSOCIATION:
  // Automatically find or create the note associated with this lecture

  const [draftNote] = useState(() => ({ ...makeNote(`Notes: ${lecture.title}`), lectureId: lecture.id }));
  const activeNote = attachedNote ?? draftNote;
  const hasBlankNotes = Boolean(parseInkData(activeNote.inkData)?.strokes.length);

  const legacyLayout = version < 3;

  // Track reading position and last read
  useEffect(() => {
    update((cur) => ({
      ...cur,
      lastRead: {
        id: lecture.id,
        at: new Date().toISOString()
      }
    }));
    window.scrollTo(0, 0);
  }, [lecture.id, update]);

  // Fast keyboard shortcut ('N') to toggle the blank notes canvas
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest('input, textarea, select'))
      )
        return;
      if (
        (e.key === 'n' || e.key === 'N') &&
        !e.defaultPrevented &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault();
        setBlankPageOpen(!blankPageOpen);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [blankPageOpen, setBlankPageOpen]);

  const saveAttachedNotePatch = useCallback(
    (patch: Partial<Note>) => {
      update((cur) => {
        const updatedAt = new Date().toISOString();
        const existing = cur.notes.find(
          (n) => n.id === activeNote.id || n.lectureId === lecture.id || n.documentId === lecture.id
        );
        if (existing) {
          return {
            ...cur,
            notes: cur.notes.map((n) => (n.id === existing.id ? { ...n, ...patch, updatedAt } : n))
          };
        }
        if (patch.inkData === undefined && patch.lectureInk === undefined && !patch.body?.trim()) {
          return cur;
        }
        return {
          ...cur,
          notes: [{ ...activeNote, ...patch, updatedAt }, ...cur.notes]
        };
      });
    },
    [activeNote, lecture.id, update]
  );

  const saveLectureInk = useCallback(
    (lectureInk: string) => saveAttachedNotePatch({ lectureInk }),
    [saveAttachedNotePatch]
  );

  const saveBlankInk = useCallback(
    (inkData: string | undefined) => saveAttachedNotePatch({ inkData }),
    [saveAttachedNotePatch]
  );

  const stickyModeActions = useStickyModeActions({
    disabled: blankPageOpen,
    resetKey: `${lecture.id}-${version}-${readingCorrected ? 'readonly' : 'ink'}`
  });

  const renderModeButtons = (annotationControls: React.ReactNode) => (
    <>
      <button
        type="button"
        className={`button small ${hasBlankNotes ? 'soft' : 'secondary'} blank-page-toggle`}
        aria-pressed={blankPageOpen}
        title="Switch to blank canvas page (Shortcut: N)"
        onClick={() => setBlankPageOpen(true)}
      >
        <StickyNote size={15} aria-hidden="true" />
        <span>Blank page</span>
      </button>

      {annotationControls}
    </>
  );

  const renderToolbar = (annotationControls: React.ReactNode, options?: { dockedInHud: boolean }) => {
    const dockedInHud = Boolean(options?.dockedInHud);
    return (
      <>
        <div className="reader-toolbar lecture-reader-toolbar">
          <Link className="breadcrumb" to="/path">
            <ArrowLeft size={14} /> Pack {lecture.packNumber} · Slot {lecture.packSlot} · Lecture{' '}
            {lecture.lectureNumber}/{ALL_LECTURES.length}
          </Link>

          <div className="toolbar-actions">
            {notebookNote && (
              <Link className="text-link lecture-notes-link" to={`/notes/${notebookNote.id}`}>
                Open lecture notes
              </Link>
            )}
            <LectureProgressButtons id={lecture.id} />
            <FavoriteButton id={lecture.id} title={lecture.title} />
            <div
              ref={stickyModeActions.slotRef}
              className="reader-mode-actions-slot"
              style={stickyModeActions.slotStyle}
            >
              {!dockedInHud && (
                <div className={`reader-mode-actions${stickyModeActions.floating ? ' is-floating' : ''}`}>
                  {renderModeButtons(annotationControls)}
                </div>
              )}
            </div>
          </div>
        </div>

        {hasPriorEdition && (
          <div className="reader-toolbar">
            <span>{readingCorrected ? 'Corrected edition' : 'Saved annotation edition ' + inkVersion}</span>
            <button
              type="button"
              className="button secondary small"
              onClick={() => setShowCurrent(!showCurrent)}
            >
              {readingCorrected ? 'Return to saved annotations' : 'Read the corrected edition'}
            </button>
          </div>
        )}
        {historicalCorrection && (
          <details className="reader-correction-banner">
            <summary>Correction for this saved edition</summary>
            <p>{historicalCorrection}</p>
          </details>
        )}
        {!legacyLayout && /\bscratchpad\b/i.test(lecture.content.exercise) && (
          <p className="reader-exercise-hint">
            {readingCorrected
              ? 'Return to your saved annotations to work through the exercise on the page.'
              : 'Use Annotate to work through the exercise on the page.'}
          </p>
        )}
      </>
    );
  };

  return (
    <>
      <div className="reading-layout" inert={blankPageOpen}>
        <div className="reading-main">
          <LectureSheet
            key={lecture.id + '-' + version}
            initialData={activeNote.lectureInk}
            legacyLayout={legacyLayout}
            contentVersion={version}
            onChange={saveLectureInk}
            dockActionsInHud={stickyModeActions.floating}
            renderHudActions={renderModeButtons}
            renderToolbar={renderToolbar}
          >
            {/* Main Lecture Text & Derivations */}
            <article
              className="article sheet-content-column"
              ref={articleRef}
              style={{ position: 'relative' }}
            >
              <header className="article-heading">
                <div className="article-meta">
                  <span className="eyebrow">
                    TOPIC {topic.number}: {topic.title.toUpperCase()} · {originalContent ? '4H PACK' : 'PACK'}{' '}
                    {lecture.packNumber}, SLOT {lecture.packSlot}
                  </span>
                  <span>
                    <Clock3 size={13} />{' '}
                    {legacyLayout
                      ? '60 min true effort'
                      : originalContent
                        ? '60 min'
                        : `~${formatStudyTime(lecture.durationMinutes)}`}
                  </span>
                </div>
                <h1>{lecture.title}</h1>
                {legacyLayout && (
                  <p
                    style={{
                      fontSize: '17px',
                      color: 'var(--muted)',
                      lineHeight: '1.5',
                      margin: '12px 0 20px'
                    }}
                  >
                    {lecture.subtitle}
                  </p>
                )}
                <div className="article-rule" />
              </header>

              {/* Central Question Callout */}
              <div
                style={{
                  background: 'var(--soft, #e9eee3)',
                  borderLeft: '4px solid var(--accent, #3a5d49)',
                  padding: '18px 24px',
                  borderRadius: '0 8px 8px 0',
                  marginBottom: '28px'
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '1px',
                    color: 'var(--accent)',
                    display: 'block',
                    marginBottom: '4px'
                  }}
                >
                  {legacyLayout ? 'CORE QUESTION' : 'Key question'}
                </span>
                <p
                  style={{
                    fontSize: '16px',
                    fontFamily: 'var(--serif)',
                    margin: 0,
                    color: 'var(--ink)'
                  }}
                >
                  {lecture.question}
                </p>
              </div>

              {legacyLayout ? (
                <>
                  {/* Knowledge Tree & Dependency DAG Panel */}
                  {dagNode && (
                    <LectureDagPanel
                      dagNode={dagNode}
                      dag={dag}
                      lectureId={lecture.id}
                      completedLectures={data.completedLectures}
                    />
                  )}

                  {/* Theoretical Citations & Primary Formulas Panel */}
                  <TheoreticalCitationsPanel
                    citations={lecture.theoreticalCitations}
                    onOpenPaper={openPaper}
                  />
                </>
              ) : (
                <div className="reader-details">
                  <details>
                    <summary>Prerequisites and related lectures</summary>
                    {dagNode && (
                      <LectureDagPanel
                        dagNode={dagNode}
                        dag={dag}
                        lectureId={lecture.id}
                        completedLectures={data.completedLectures}
                        concise
                        showClosure={currentEdition}
                      />
                    )}
                  </details>
                  <details>
                    <summary>Formulas and citations</summary>
                    <TheoreticalCitationsPanel
                      citations={lecture.theoreticalCitations}
                      onOpenPaper={openPaper}
                      concise
                      showSourceLinks={currentEdition}
                    />
                  </details>
                </div>
              )}

              {/* Section 1: Motivation */}
              <section style={{ marginBottom: '32px' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '24px', marginBottom: '12px' }}>
                  {legacyLayout ? '1. Motivation & Mathematical Invariants' : 'Overview'}
                </h2>
                <div className="lecture-overview">
                  <MarkdownView source={lecture.content.motivation} />
                </div>
              </section>

              {/* Section 2: Mathematical Theory & Derivation */}
              <section style={{ marginBottom: '36px' }}>
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '24px', marginBottom: '16px' }}>
                  {legacyLayout ? '2. Theory & Formal Derivations' : 'Theory'}
                </h2>
                <MarkdownView source={lecture.content.theory} insertions={theoryInsertions} />
              </section>

              {/* Section 3: Worked Example */}
              <section
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--line, #e2e4da)',
                  borderRadius: '9px',
                  padding: '24px',
                  marginBottom: '36px'
                }}
              >
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '22px', marginBottom: '14px' }}>
                  {legacyLayout ? '3. Step-by-Step Worked Example' : 'Worked example'}
                </h2>
                <MarkdownView source={lecture.content.workedExample} insertions={workedExampleInsertions} />
              </section>

              {/* Section 4: Canonical Systems Architecture */}
              <SystemsArchitecturePanel
                legacyLayout={legacyLayout}
                codeReferences={lecture.codeReferences}
                implementationChoices={lecture.implementationChoices}
                codeWalkthrough={lecture.content.codeWalkthrough}
                labelIllustrative={currentEdition}
              />

              {/* Section 5: Associated Research Papers */}
              <PrimaryLiteraturePanel
                legacyLayout={legacyLayout}
                paperReferences={lecture.paperReferences}
                onOpenPaper={openPaper}
              />

              {/* Section 6: Exercise */}
              <section
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--line)',
                  borderRadius: '9px',
                  padding: '24px',
                  marginBottom: '40px'
                }}
              >
                <h2 style={{ fontFamily: 'var(--serif)', fontSize: '22px', marginBottom: '12px' }}>
                  {legacyLayout ? '6. Paper & Pencil Exercise — Test Your Understanding' : 'Exercise'}
                </h2>
                {legacyLayout && (
                  <p style={{ fontSize: '13px', color: 'var(--muted)', marginBottom: '12px' }}>
                    Use Annotate to work through this exercise on the page.
                  </p>
                )}
                <MarkdownView source={lecture.content.exercise} />
                {currentEdition && lecture.content.reflectionPrompts.length > 0 && (
                  <details data-reading-only>
                    <summary>Reflection questions</summary>
                    <ul>
                      {lecture.content.reflectionPrompts.map((prompt) => (
                        <li key={prompt}>{prompt}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </section>

              {/* Bottom Navigation */}
              <div className="reader-pagination">
                {prevLecture ? (
                  <Link
                    title={`L${String(prevLecture.lectureNumber).padStart(2, '0')} · ${prevLecture.title}`}
                    aria-label={`Previous lecture: L${String(prevLecture.lectureNumber).padStart(2, '0')} ${prevLecture.title}`}
                    className="button secondary reader-page-link"
                    to={lectureRoute(prevLecture.topicId, prevLecture.id)}
                  >
                    <ArrowLeft size={16} />
                    <span className="reader-page-link-text">
                      <span className="reader-page-link-kicker">
                        Previous lecture · L{String(prevLecture.lectureNumber).padStart(2, '0')}
                      </span>
                      <span className="reader-page-link-title">{prevLecture.title}</span>
                    </span>
                  </Link>
                ) : (
                  <span />
                )}

                <LectureProgressButtons id={lecture.id} completionOnly />

                {nextLecture ? (
                  <Link
                    title={`L${String(nextLecture.lectureNumber).padStart(2, '0')} · ${nextLecture.title}`}
                    aria-label={`Next lecture: L${String(nextLecture.lectureNumber).padStart(2, '0')} ${nextLecture.title}`}
                    className="button primary reader-page-link is-next"
                    to={lectureRoute(nextLecture.topicId, nextLecture.id)}
                  >
                    <span className="reader-page-link-text">
                      <span className="reader-page-link-kicker">
                        Next lecture · L{String(nextLecture.lectureNumber).padStart(2, '0')}
                      </span>
                      <span className="reader-page-link-title">{nextLecture.title}</span>
                    </span>
                    <ArrowRight size={16} />
                  </Link>
                ) : (
                  <Link className="button primary" to="/path">
                    Study path <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </article>
          </LectureSheet>
        </div>
      </div>
      {blankPageOpen && (
        <BlankNoteCanvas
          key={lecture.id}
          initialData={activeNote.inkData}
          defaultPattern={data.preferences?.canvasPattern ?? 'grid'}
          defaultTone={data.preferences?.canvasTone ?? 'auto'}
          onChange={saveBlankInk}
          onPreferencesChange={({ pattern, tone }) =>
            update((cur) => ({
              ...cur,
              preferences: { ...cur.preferences, canvasPattern: pattern, canvasTone: tone }
            }))
          }
          onClose={() => setBlankPageOpen(false)}
        />
      )}
    </>
  );
}
