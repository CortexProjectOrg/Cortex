import {
  ArrowDownFromLine,
  ArrowUpFromLine,
  BookOpen,
  CheckCircle2,
  Info,
  Lock,
  Network,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { StudyDirection } from '../../lib/studyGraph';
export type NodeRelation = 'selected' | 'direct-prereq' | 'direct-unlock' | 'indirect';
export function CompactNode({
  title,
  incoming,
  outgoing,
  isOpen,
  toggle,
  info,
  lectureTo,
  graphTo,
  linkLabels = true,
  selected = false,
  relation,
  status
}: {
  title: string;
  incoming: number;
  outgoing: number;
  isOpen: (d: StudyDirection) => boolean;
  toggle: (d: StudyDirection) => void;
  info: (opener: HTMLButtonElement) => void;
  lectureTo?: string;
  graphTo?: string;
  linkLabels?: boolean;
  selected?: boolean;
  relation?: NodeRelation;
  status?: 'completed' | 'ready' | 'locked';
}) {
  const relationLabel =
    relation === 'indirect'
      ? 'Indirect'
      : relation === 'direct-prereq'
        ? 'Prerequisite'
        : relation === 'direct-unlock'
          ? 'Next'
          : null;
  return (
    <article
      className="compact-node"
      aria-label={title}
      data-selected={selected}
      data-relation={relation}
      data-status={status}
    >
      {(status || relationLabel) && (
        <div className="compact-node-meta">
          {status && (
            <span className="compact-node-status">
              {status === 'completed' ? (
                <>
                  <CheckCircle2 size={12} aria-hidden="true" /> Done
                </>
              ) : status === 'ready' ? (
                <>
                  <Sparkles size={12} aria-hidden="true" /> Ready
                </>
              ) : (
                <>
                  <Lock size={12} aria-hidden="true" /> Locked
                </>
              )}
            </span>
          )}
          {relationLabel && (
            <span
              className="compact-node-badge"
              title={
                relation === 'indirect' ? 'Indirectly connected through intermediate lectures' : undefined
              }
            >
              {relationLabel}
            </span>
          )}
        </div>
      )}
      <strong>{title}</strong>
      {(lectureTo || graphTo) && linkLabels && (
        <div className="compact-node-links">
          {lectureTo && (
            <Link
              className="compact-node-link"
              to={lectureTo}
              aria-label={'Read lecture: ' + title}
              title={'Read lecture: ' + title}
            >
              <BookOpen size={14} aria-hidden="true" />
              <span>Read lecture</span>
            </Link>
          )}
          {graphTo && (
            <Link
              className="compact-node-link"
              to={graphTo}
              aria-label={'Open in graph: ' + title}
              title={'Open in graph: ' + title}
            >
              <Network size={14} aria-hidden="true" />
              <span>Open in graph</span>
            </Link>
          )}
        </div>
      )}
      <div className="study-actions">
        {(['prerequisites', 'unlocks'] as const).map((d) => {
          const before = d === 'prerequisites',
            count = before ? incoming : outgoing;
          if (!count) return null;
          const label = (before ? 'Prerequisites' : 'Next lectures') + ' for ' + title + ' (' + count + ')';
          return (
            <button
              className="icon-button"
              key={d}
              type="button"
              title={label}
              aria-label={label}
              aria-expanded={isOpen(d)}
              onClick={() => toggle(d)}
            >
              {before ? <ArrowUpFromLine size={16} /> : <ArrowDownFromLine size={16} />}
            </button>
          );
        })}
        {!linkLabels && lectureTo && (
          <Link
            className="icon-button"
            to={lectureTo}
            aria-label={'Read lecture: ' + title}
            title={'Read lecture: ' + title}
          >
            <BookOpen size={16} aria-hidden="true" />
          </Link>
        )}
        {!linkLabels && graphTo && (
          <Link
            className="icon-button"
            to={graphTo}
            aria-label={'Open in graph: ' + title}
            title={'Open in graph: ' + title}
          >
            <Network size={16} aria-hidden="true" />
          </Link>
        )}
        <button
          className="icon-button compact-node-info"
          type="button"
          aria-label={'Info for ' + title}
          title={'Info for ' + title}
          onClick={(e) => info(e.currentTarget)}
        >
          <Info size={17} />
        </button>
      </div>
    </article>
  );
}
