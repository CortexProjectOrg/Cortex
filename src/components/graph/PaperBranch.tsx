import type { ReactNode } from 'react';
import { lectureRoute } from '../../lib/model';
import type { PaperNodeMetadata } from '../../lib/paperPlan';
import { visibleBranch, type Expansions } from '../../lib/visibleBranch';
import type { StudyDirection, StudyGraph } from '../../lib/studyGraph';
import { CompactNode } from './CompactNode';

export function PaperBranch({
  graph,
  metadataById,
  root,
  selected,
  branches,
  showFullTree,
  onShowFullTree,
  toggle,
  inspect
}: {
  graph: StudyGraph;
  metadataById?: ReadonlyMap<string, PaperNodeMetadata>;
  root: string;
  selected: string;
  branches: Expansions;
  showFullTree: boolean;
  onShowFullTree: (full: boolean) => void;
  toggle: (id: string, d: StudyDirection) => void;
  inspect: (id: string) => void;
}) {
  const defaultOpen = (id: string, d: StudyDirection) =>
    showFullTree ? d === 'prerequisites' || id === root : id === root;
  const { seen } = visibleBranch(graph, root, branches, Infinity, defaultOpen);

  // Assign each visible node its shallowest parent so direct prerequisites appear at the top level.
  const primaryParent = new Map<string, string>();
  const queue = [root];
  const discovered = new Set<string>([root]);
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    for (const d of ['prerequisites', 'unlocks'] as const) {
      if (!(branches[current]?.[d] ?? defaultOpen(current, d))) continue;
      const neighbors = (d === 'prerequisites' ? graph.incoming : graph.outgoing).get(current) ?? [];
      for (const n of neighbors) {
        if (!seen.has(n) || discovered.has(n)) continue;
        discovered.add(n);
        primaryParent.set(n, current);
        queue.push(n);
      }
    }
  }

  const totalDeps = Math.max(0, graph.nodes.size - 1);
  const directDeps = graph.incoming.get(root)?.length ?? 0;
  const hasManualCollapse = Object.values(branches).some((b) => b?.prerequisites === false);
  const hasManualExpand = Object.entries(branches).some(
    ([id, b]) => id !== root && b?.prerequisites === true
  );

  function branch(id: string): ReactNode {
    const node = graph.nodes.get(id)!;
    const lecture = metadataById?.get(id)?.lecture;
    const isOpen = (d: StudyDirection) => branches[id]?.[d] ?? defaultOpen(id, d);
    return (
      <li key={id}>
        <CompactNode
          title={node.title}
          incoming={graph.incoming.get(id)?.length ?? 0}
          outgoing={graph.outgoing.get(id)?.length ?? 0}
          isOpen={isOpen}
          toggle={(d) => toggle(id, d)}
          info={() => inspect(id)}
          lectureTo={lecture ? lectureRoute(lecture.topicId, lecture.id) : undefined}
          graphTo={lecture ? '/graph?focus=' + encodeURIComponent(lecture.id) : undefined}
          selected={id === selected}
        />
        {(['prerequisites', 'unlocks'] as const).map((d) => {
          if (!isOpen(d)) return null;
          const children =
            (d === 'prerequisites' ? graph.incoming : graph.outgoing).get(id)?.filter((n) => seen.has(n)) ??
            [];
          return (
            children.length > 0 && (
              <ul key={d} aria-label={d === 'prerequisites' ? 'Prerequisites' : 'Next lectures'}>
                {children.map((n) =>
                  primaryParent.get(n) !== id ? (
                    <li key={n}>
                      <button type="button" className="text-button" onClick={() => inspect(n)}>
                        {graph.nodes.get(n)!.title} · Shared
                      </button>
                    </li>
                  ) : (
                    branch(n)
                  )
                )}
              </ul>
            )
          );
        })}
      </li>
    );
  }

  return (
    <nav className="paper-branch" aria-label="Theorem dependency tree">
      <div className="paper-tree-controls" role="group" aria-label="Dependency tree depth">
        <button
          type="button"
          className={`button secondary small${showFullTree && !hasManualCollapse ? ' soft' : ''}`}
          aria-pressed={showFullTree && !hasManualCollapse}
          onClick={() => onShowFullTree(true)}
        >
          Show whole tree ({totalDeps})
        </button>
        <button
          type="button"
          className={`button secondary small${!showFullTree && !hasManualExpand ? ' soft' : ''}`}
          aria-pressed={!showFullTree && !hasManualExpand}
          onClick={() => onShowFullTree(false)}
        >
          Direct only ({directDeps})
        </button>
      </div>
      <ul>{branch(root)}</ul>
    </nav>
  );
}
