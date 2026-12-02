import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  ChevronDown,
  FileText,
  Network,
  SlidersHorizontal
} from 'lucide-react';
import { sections, type StudySection } from '../../shared/workspace';
import { useWorkspace } from '../lib/workspace';
import { lectureRoute } from '../lib/model';
import { resumeLecture } from '../lib/progress';
import { studyLists } from '../lib/studyDashboard';
import { usePaperStudySession } from '../lib/paperStudySession';
import { StudyRow } from './ui/StudyRow';
import { FavoriteButton } from './ui/StudyControls';
import { DashboardStudyVisual } from './StudyOverviewVisuals';
const labels = {
  started: 'In progress',
  completed: 'Recently completed',
  lectures: 'Favorite lectures',
  tracks: 'Favorite tracks'
};
const hints = {
  started: 'Choose Mark started in a lecture to keep it here.',
  completed: 'Completed lectures appear here. Lectures that open a next step come first.',
  lectures: 'Use the star on a lecture to save it here.',
  tracks: 'Star a track on the study path to keep it here.'
};
export function Dashboard() {
  const { data, update } = useWorkspace();
  const { active } = usePaperStudySession();
  const lists = useMemo(() => studyLists(data), [data]);
  const next = resumeLecture(data);
  const [custom, setCustom] = useState(false),
    [expanded, setExpanded] = useState<Partial<Record<StudySection, boolean>>>({});
  const order = data.preferences.order ?? sections,
    hidden = data.preferences.hidden ?? [];
  const move = (id: StudySection, step: number) =>
    update((ws) => {
      const values = [...(ws.preferences.order ?? sections)],
        index = values.indexOf(id);
      const dest = index + step;
      if (dest < 0 || dest >= values.length) return ws;
      [values[index], values[dest]] = [values[dest], values[index]];
      return { ...ws, preferences: { ...ws.preferences, order: values } };
    });
  return (
    <div className="page study-page">
      <header className="page-title-row">
        <h1>My Study</h1>
        <button
          type="button"
          className="button secondary small"
          aria-expanded={custom}
          onClick={() => setCustom(!custom)}
        >
          <SlidersHorizontal size={16} />
          Customize lists
        </button>
      </header>
      {custom && (
        <section className="study-panel" aria-label="Customize lists">
          {order.map((id, index) => (
            <div className="study-row" key={id}>
              <label>
                <input
                  type="checkbox"
                  checked={!hidden.includes(id)}
                  onChange={() =>
                    update((ws) => {
                      const old = ws.preferences.hidden ?? [];
                      return {
                        ...ws,
                        preferences: {
                          ...ws.preferences,
                          hidden: old.includes(id) ? old.filter((x) => x !== id) : [...old, id]
                        }
                      };
                    })
                  }
                />{' '}
                {labels[id]}
              </label>
              <div className="study-actions">
                {[-1, 1].map((step) => (
                  <button
                    type="button"
                    className="icon-button"
                    key={step}
                    aria-label={'Move ' + labels[id] + (step < 0 ? ' up' : ' down')}
                    disabled={index + step < 0 || index + step >= order.length}
                    onClick={() => move(id, step)}
                  >
                    {step < 0 ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            className="text-button"
            onClick={() =>
              update((ws) => ({
                ...ws,
                preferences: { ...ws.preferences, order: [...sections], hidden: [] }
              }))
            }
          >
            Restore default lists
          </button>
        </section>
      )}
      <div className="study-continuation">
        <img src="/icon.svg" alt="" width="56" height="56" />
        <div>
          <span>{data.lastRead ? 'Continue studying' : 'First lecture'}</span>
          <h2>{next.title}</h2>
        </div>
        <Link className="button primary" to={lectureRoute(next.topicId, next.id)}>
          <BookOpen size={16} />
          {data.lastRead ? 'Continue' : 'Start learning'}
        </Link>
      </div>
      <nav className="study-actions" aria-label="Study destinations">
        <Link className="button secondary" to="/path">
          Study path
        </Link>
        <Link className="button secondary" to="/graph">
          <Network size={16} />
          Graph
        </Link>
        <Link className="button secondary" to={active ? '/papers/result' : '/papers'}>
          <FileText size={16} />
          {active ? 'Resume paper' : 'Study a paper'}
        </Link>
      </nav>
      <DashboardStudyVisual
        completedIds={new Set(data.completedLectures)}
        inProgressIds={new Set(Object.keys(data.lectureProgress))}
      />
      {order
        .filter((id) => !hidden.includes(id))
        .map((id) => {
          const items = lists[id],
            all = expanded[id];
          return (
            <section className="study-panel" key={id}>
              <header className="section-title">
                <h2>{labels[id]}</h2>
                <span className="subtle">{items.length}</span>
              </header>
              {items.length === 0 && <p className="subtle">{hints[id]}</p>}
              {items.slice(0, all ? undefined : 4).map((item) => (
                <StudyRow
                  key={item.id}
                  title={item.title}
                  to={'/connections/' + (id === 'tracks' ? 'track/' : 'lecture/') + item.id}
                  actions={
                    <>
                      {id === 'started' && 'topicId' in item && (
                        <Link className="text-link" to={lectureRoute(item.topicId, item.id)}>
                          Resume
                        </Link>
                      )}
                      <FavoriteButton
                        id={item.id}
                        title={item.title}
                        kind={id === 'tracks' ? 'track' : 'lecture'}
                      />
                    </>
                  }
                />
              ))}
              {items.length > 4 && (
                <button
                  type="button"
                  className="text-button"
                  aria-expanded={!!all}
                  onClick={() => setExpanded({ ...expanded, [id]: !all })}
                >
                  <ChevronDown size={15} />
                  {all ? 'Show fewer' : 'Show all (' + items.length + ')'}
                </button>
              )}
              {id === 'completed' && lists.earlier.length > 0 && (
                <details className="study-earlier">
                  <summary>Earlier completions ({lists.earlier.length})</summary>
                  {lists.earlier.map((l) => (
                    <StudyRow key={l.id} title={l.title} to={'/connections/lecture/' + l.id} />
                  ))}
                </details>
              )}
            </section>
          );
        })}
    </div>
  );
}
