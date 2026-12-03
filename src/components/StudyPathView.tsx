import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { formatStudyTime } from '../lib/studyTime';
import { StudyRow } from './ui/StudyRow';
import { Link, useSearchParams } from 'react-router-dom';
import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH, LECTURE_MAP } from '../lib/curriculumCatalog';
import { lectureRoute } from '../lib/model';
import { useWorkspace } from '../lib/workspace';
import { FavoriteButton } from './ui/StudyControls';
import { StudyPathRoadmapSvg } from './StudyOverviewVisuals';

const PACKS_PER_PAGE = 9;

export function StudyPathView() {
  const { data, update } = useWorkspace();
  const [searchParams, setSearchParams] = useSearchParams();
  const packs = FOUR_HOUR_MASTERY_PATH.packs;
  const pageCount = Math.max(1, Math.ceil(packs.length / PACKS_PER_PAGE));
  const currentPackNumber = data.studyPlan.currentWeek;
  const currentPackPage = Math.min(
    pageCount - 1,
    Math.max(0, Math.floor((currentPackNumber - 1) / PACKS_PER_PAGE))
  );

  const pageParam = searchParams.get('page');
  const parsedPage = pageParam && /^\d+$/.test(pageParam) ? Number.parseInt(pageParam, 10) : NaN;
  const showAll = pageParam === 'all';
  const activePage = showAll
    ? null
    : parsedPage >= 1 && parsedPage <= pageCount
      ? parsedPage - 1
      : currentPackPage;

  const visiblePacks =
    activePage === null ? packs : packs.slice(activePage * PACKS_PER_PAGE, (activePage + 1) * PACKS_PER_PAGE);

  const setPackPage = (next: number | 'all', scrollTop = false) => {
    const nextParams = new URLSearchParams(searchParams);
    if (next === 'all') {
      nextParams.set('page', 'all');
    } else {
      nextParams.set('page', String(next + 1));
    }
    setSearchParams(nextParams, { replace: false });
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const pageLabel = (pageIdx: number) => {
    const startPack = packs[pageIdx * PACKS_PER_PAGE]?.packNumber ?? pageIdx * PACKS_PER_PAGE + 1;
    const endPack =
      packs[Math.min(packs.length, (pageIdx + 1) * PACKS_PER_PAGE) - 1]?.packNumber ?? startPack;
    return startPack === endPack ? `Pack ${startPack}` : `Packs ${startPack}–${endPack}`;
  };

  return (
    <div className="page study-path-page">
      <div className="page-title-row">
        <h1>Study path</h1>
        <span className="subtle">
          {activePage === null ? `${packs.length} packs` : `${pageLabel(activePage)} of ${packs.length}`} ·{' '}
          {ALL_LECTURES.length} lectures
        </span>
      </div>
      {pageCount > 1 && (
        <div className="study-path-toolbar">
          <div className="filter-tabs" role="group" aria-label="Study path pack pages">
            {Array.from({ length: pageCount }, (_, pageIdx) => (
              <button
                key={pageIdx}
                type="button"
                className={activePage === pageIdx ? 'active' : ''}
                aria-pressed={activePage === pageIdx}
                onClick={() => setPackPage(pageIdx)}
              >
                {pageLabel(pageIdx)}
              </button>
            ))}
            <button
              type="button"
              className={showAll ? 'active' : ''}
              aria-pressed={showAll}
              onClick={() => setPackPage('all')}
            >
              All ({packs.length})
            </button>
          </div>
          {activePage !== null && activePage !== currentPackPage && (
            <button
              type="button"
              className="button secondary small"
              onClick={() => setPackPage(currentPackPage)}
            >
              Jump to current pack (Pack {currentPackNumber})
            </button>
          )}
        </div>
      )}
      <StudyPathRoadmapSvg
        completedIds={new Set(data.completedLectures)}
        currentPackNumber={currentPackNumber}
        packsPerPage={PACKS_PER_PAGE}
        onSelectPack={(_, pageIdx) => setPackPage(pageIdx, true)}
      />
      <div className="pack-grid">
        {visiblePacks.map((pack) => {
          const count = pack.lectureIds.filter((id) => data.completedLectures.includes(id)).length;
          const current = pack.packNumber === data.studyPlan.currentWeek;
          return (
            <section key={pack.packNumber} className={`pack-card ${current ? 'current' : ''}`}>
              <div className="section-title">
                <h2>
                  <Link to={'/connections/track/' + pack.id}>{pack.title}</Link>
                </h2>
                <FavoriteButton kind="track" id={pack.id} title={pack.title} />
                <span className="subtle">
                  {count}/{pack.lectureIds.length} done
                </span>
              </div>
              <div className="lecture-list">
                {pack.lectureIds.map((id) => {
                  const lecture = LECTURE_MAP.get(id)!;
                  const done = data.completedLectures.includes(id);
                  return (
                    <StudyRow
                      key={id}
                      title={lecture.title}
                      to={lectureRoute(lecture.topicId, id)}
                      detail={done ? 'Done' : '~' + formatStudyTime(lecture.durationMinutes)}
                      leading={
                        done ? (
                          <Check size={16} aria-label="Completed" />
                        ) : (
                          <span className="lecture-number">{lecture.lectureNumber}</span>
                        )
                      }
                    />
                  );
                })}
              </div>
              <div className="pack-actions">
                <span className="subtle">
                  ~
                  {formatStudyTime(
                    pack.lectureIds.reduce((sum, id) => sum + LECTURE_MAP.get(id)!.durationMinutes, 0)
                  )}
                </span>
                <button
                  type="button"
                  className={`button small ${current ? 'soft' : 'secondary'}`}
                  disabled={current}
                  onClick={() =>
                    update((ws) => ({ ...ws, studyPlan: { ...ws.studyPlan, currentWeek: pack.packNumber } }))
                  }
                >
                  {current ? 'Current pack' : 'Study this pack'}
                </button>
              </div>
            </section>
          );
        })}
      </div>
      {pageCount > 1 && activePage !== null && (
        <div className="reader-pagination" style={{ marginTop: '28px' }}>
          {activePage > 0 ? (
            <button
              type="button"
              className="button secondary"
              onClick={() => setPackPage(activePage - 1, true)}
            >
              <ArrowLeft size={16} /> Previous ({pageLabel(activePage - 1)})
            </button>
          ) : (
            <span />
          )}
          <span className="subtle">
            Page {activePage + 1} of {pageCount}
          </span>
          {activePage < pageCount - 1 ? (
            <button
              type="button"
              className="button primary"
              onClick={() => setPackPage(activePage + 1, true)}
            >
              Next ({pageLabel(activePage + 1)}) <ArrowRight size={16} />
            </button>
          ) : (
            <button type="button" className="button secondary" onClick={() => setPackPage('all', true)}>
              View all {packs.length} packs
            </button>
          )}
        </div>
      )}
    </div>
  );
}
