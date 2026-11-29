import { Check, CheckCircle2, Play, Star } from 'lucide-react';
import { startLecture, toggleLecture } from '../../lib/progress';
import { useWorkspace } from '../../lib/workspace';

export function FavoriteButton({
  id,
  kind = 'lecture',
  title
}: {
  id: string;
  kind?: 'lecture' | 'track';
  title: string;
}) {
  const { data, update } = useWorkspace();
  const field = kind === 'track' ? 'favoriteTracks' : 'favoriteLectures';
  const saved = !!data[field]?.[id];
  const label = (saved ? 'Remove from favorites: ' : 'Add to favorites: ') + title;
  return (
    <button
      type="button"
      className="icon-button study-favorite"
      title={label}
      aria-label={label}
      aria-pressed={saved}
      onClick={() => update((ws) => ({ ...ws, [field]: { ...ws[field], [id]: !ws[field][id] } }))}
    >
      <Star size={17} fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}
export function LectureProgressButtons({
  id,
  completionOnly = false
}: {
  id: string;
  completionOnly?: boolean;
}) {
  const { data, update } = useWorkspace();
  const done = data.completedLectures.includes(id);
  const started = !!data.lectureProgress[id]?.startedAt;
  return (
    <>
      {!completionOnly && !done && (
        <button
          type="button"
          className="button secondary small"
          disabled={started}
          onClick={() => update((ws) => startLecture(ws, id))}
        >
          <Play size={15} />
          {started ? 'In progress' : 'Mark started'}
        </button>
      )}
      <button
        type="button"
        className={'button small ' + (done ? 'soft' : 'secondary')}
        aria-pressed={done}
        title={done ? 'Undo completion' : 'Mark done'}
        onClick={() => update((ws) => toggleLecture(ws, id))}
      >
        {done ? <CheckCircle2 size={16} /> : <Check size={16} />} {done ? 'Done' : 'Mark done'}
      </button>
    </>
  );
}
