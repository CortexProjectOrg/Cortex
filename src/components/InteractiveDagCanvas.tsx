import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GitFork, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';
import { computeTopDownDagLayout, expandFullTreeFromNode, type PositionedNode } from '../lib/dagLayoutEngine';
import {
  projectCatalogStudyGraph,
  projectDirectCatalogStudyGraph,
  type KnowledgeDAG
} from '../lib/knowledgeGraph';
import { lectureRoute } from '../lib/model';
import { getReadiness, type StudyDirection, type StudyGraph } from '../lib/studyGraph';
import { visibleBranch, type Expansions } from '../lib/visibleBranch';
import { CompactNode, type NodeRelation } from './graph/CompactNode';

type Camera = { x: number; y: number; zoom: number };
export type CanvasSnapshot = { open: Expansions; camera: Camera | null };
const EMPTY_COMPLETED = new Set<string>();

export function StudyDagCanvas<T extends { id: string; title: string }>({
  graph,
  root,
  selectedId = root,
  layoutMap,
  bounds,
  isOpen,
  onToggle,
  onInfo,
  getNodeLinks,
  getNodeMeta,
  getEdgeParents = (id) => graph.incoming.get(id) ?? [],
  toolbarExtra,
  limited = false,
  seenCount,
  ariaLabel = 'Lecture connections',
  historyEntry
}: {
  graph: StudyGraph;
  root: string;
  selectedId?: string;
  layoutMap: Map<string, PositionedNode<T>>;
  bounds: { minX: number; maxX: number; minY: number; maxY: number; width: number; height: number };
  isOpen: (id: string, d: StudyDirection) => boolean;
  onToggle: (id: string, d: StudyDirection) => void;
  onInfo: (id: string, opener: HTMLButtonElement) => void;
  getNodeLinks?: (id: string) => { lectureTo?: string; graphTo?: string; linkLabels?: boolean };
  getNodeMeta?: (id: string) => { relation?: NodeRelation; status?: 'completed' | 'ready' | 'locked' };
  getEdgeParents?: (id: string) => readonly string[];
  toolbarExtra?: ReactNode;
  limited?: boolean;
  seenCount?: number;
  ariaLabel?: string;
  historyEntry?: CanvasSnapshot;
}) {
  const markerId = useId().replace(/:/g, '') + '-arrow';
  const [camera, setCamera] = useState<Camera>(historyEntry?.camera ?? { x: 0, y: 0, zoom: 1 });
  const svg = useRef<SVGSVGElement>(null),
    drag = useRef<{ x: number; y: number; start: Camera } | null>(null);
  const initial = useRef(historyEntry ? historyEntry.camera === null : true);

  useLayoutEffect(() => {
    if (initial.current && svg.current) {
      const box = svg.current.getBoundingClientRect(),
        node = layoutMap.get(root);
      if (box.width && node) {
        setCamera({
          x: box.width / 2 - node.x - node.width / 2,
          y: box.height / 2 - node.y - node.height / 2,
          zoom: 1
        });
        initial.current = false;
      }
    }
  }, [root, layoutMap]);

  useEffect(() => {
    if (historyEntry) historyEntry.camera = camera;
  }, [camera, historyEntry]);

  function zoomAt(factor: number, x: number, y: number) {
    setCamera((c) => {
      const zoom = Math.min(2.5, Math.max(0.1, c.zoom * factor));
      return { zoom, x: x - ((x - c.x) * zoom) / c.zoom, y: y - ((y - c.y) * zoom) / c.zoom };
    });
  }

  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const box = el.getBoundingClientRect();
      zoomAt(e.deltaY > 0 ? 0.9 : 1.1, e.clientX - box.left, e.clientY - box.top);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  function fit() {
    const box = svg.current!.getBoundingClientRect();
    const zoom = Math.min(1.2, (box.width - 32) / bounds.width, (box.height - 32) / bounds.height);
    if (zoom > 0)
      setCamera({
        zoom,
        x: box.width / 2 - (bounds.minX + bounds.width / 2) * zoom,
        y: box.height / 2 - (bounds.minY + bounds.height / 2) * zoom
      });
  }

  return (
    <>
      <div className="study-actions canvas-actions">
        {[
          { title: 'Zoom in', Icon: ZoomIn, factor: 1.2 },
          { title: 'Zoom out', Icon: ZoomOut, factor: 1 / 1.2 }
        ].map(({ title, Icon, factor }) => (
          <button
            type="button"
            key={title}
            className="icon-button"
            aria-label={title}
            title={title}
            onClick={() => {
              const b = svg.current!.getBoundingClientRect();
              zoomAt(factor, b.width / 2, b.height / 2);
            }}
          >
            <Icon size={17} />
          </button>
        ))}
        <button
          type="button"
          className="icon-button"
          aria-label="Fit visible graph"
          title="Fit visible graph"
          onClick={fit}
        >
          <Maximize2 size={17} />
        </button>
        {toolbarExtra}
      </div>
      {limited && seenCount !== undefined && (
        <p role="status">Showing {seenCount} nodes. Open a node’s info to see all its connections.</p>
      )}
      <svg
        className="study-canvas"
        ref={svg}
        role="group"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.target !== svg.current) return;
          const offsets: Record<string, [number, number]> = {
            ArrowUp: [0, 45],
            ArrowDown: [0, -45],
            ArrowRight: [-45, 0],
            ArrowLeft: [45, 0]
          };
          const d = offsets[e.key];
          if (d) {
            e.preventDefault();
            setCamera((c) => ({ ...c, x: c.x + d[0], y: c.y + d[1] }));
          }
        }}
        onPointerDown={(e) => {
          if (e.button !== 0 || (e.target as Element).closest('button, a')) return;
          drag.current = { x: e.clientX, y: e.clientY, start: camera };
          e.currentTarget.setPointerCapture?.(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d) setCamera({ ...d.start, x: d.start.x + e.clientX - d.x, y: d.start.y + e.clientY - d.y });
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto"
          >
            <path d="M0 0 L10 5 L0 10" fill="var(--accent)" />
          </marker>
        </defs>
        <g transform={'translate(' + camera.x + ' ' + camera.y + ') scale(' + camera.zoom + ')'}>
          {[...layoutMap.values()].flatMap((to) =>
            getEdgeParents(to.node.id).map((id) => {
              const from = layoutMap.get(id);
              if (!from) return null;
              const mid = (from.outY + to.inY) / 2;
              return (
                <path
                  key={id + ':' + to.node.id}
                  data-edge={id + '->' + to.node.id}
                  d={`M ${from.outX} ${from.outY} C ${from.outX} ${mid}, ${to.inX} ${mid}, ${to.inX} ${to.inY}`}
                  stroke="var(--accent)"
                  strokeWidth={2}
                  fill="none"
                  markerEnd={`url(#${markerId})`}
                />
              );
            })
          )}
          {[...layoutMap.values()].map(({ node, x, y, width, height }) => {
            const links = getNodeLinks?.(node.id);
            const meta = getNodeMeta?.(node.id);
            return (
              <foreignObject key={node.id} {...{ x, y, width, height }}>
                <CompactNode
                  title={node.title}
                  selected={node.id === selectedId}
                  relation={meta?.relation}
                  status={meta?.status}
                  incoming={graph.incoming.get(node.id)?.length ?? 0}
                  outgoing={graph.outgoing.get(node.id)?.length ?? 0}
                  isOpen={(d) => isOpen(node.id, d)}
                  toggle={(d) => onToggle(node.id, d)}
                  info={(opener) => onInfo(node.id, opener)}
                  lectureTo={links?.lectureTo}
                  graphTo={links?.graphTo}
                  linkLabels={links?.linkLabels ?? false}
                />
              </foreignObject>
            );
          })}
        </g>
      </svg>
    </>
  );
}

export function InteractiveDagCanvas({
  dag,
  root,
  completed = EMPTY_COMPLETED,
  onInfo,
  historyEntry
}: {
  dag: KnowledgeDAG;
  root: string;
  completed?: ReadonlySet<string>;
  onInfo: (id: string, opener: HTMLButtonElement) => void;
  historyEntry: CanvasSnapshot;
}) {
  const directGraph = useMemo(() => projectDirectCatalogStudyGraph(dag), [dag]);
  const readinessGraph = useMemo(() => projectCatalogStudyGraph(dag), [dag]);
  const rootNode = dag.nodes.get(root);
  const directPrereqSet = useMemo(() => new Set(rootNode?.prerequisites ?? []), [rootNode]);
  const directUnlockSet = useMemo(() => new Set(rootNode?.unlockedLectures ?? []), [rootNode]);
  const derivedSet = useMemo(
    () => new Set([...(rootNode?.derivedPrerequisites ?? []), ...(rootNode?.derivedUnlocked ?? [])]),
    [rootNode]
  );
  const [open, setOpen] = useState(historyEntry.open);
  const { seen, limited } = useMemo(() => visibleBranch(directGraph, root, open), [directGraph, root, open]);
  const { layoutMap, bounds, transitiveReduction } = useMemo(
    () =>
      computeTopDownDagLayout(
        [...seen].map((id) => dag.nodes.get(id)!),
        dag,
        { nodeWidth: 240, nodeHeight: 130, levelHeight: 186, minNodeGap: 30 }
      ),
    [seen, dag]
  );

  useEffect(() => {
    historyEntry.open = open;
  }, [open, historyEntry]);

  function expandTree() {
    const branch = expandFullTreeFromNode(root, dag);
    const next: Expansions = {};
    for (const id of branch) next[id] = { prerequisites: true, unlocks: true };
    setOpen(next);
  }
  const hasCustomExpansion = Object.keys(open).length > 0;

  return (
    <StudyDagCanvas
      graph={directGraph}
      root={root}
      layoutMap={layoutMap}
      bounds={bounds}
      isOpen={(id, d) => open[id]?.[d] ?? id === root}
      onToggle={(id, d) =>
        setOpen((old) => ({
          ...old,
          [id]: { ...old[id], [d]: !(old[id]?.[d] ?? id === root) }
        }))
      }
      onInfo={onInfo}
      getEdgeParents={(id) => transitiveReduction.essentialPrerequisites.get(id) ?? []}
      getNodeLinks={(id) => {
        const node = dag.nodes.get(id);
        return node ? { lectureTo: lectureRoute(node.topicId, node.id), linkLabels: false } : {};
      }}
      getNodeMeta={(id) => {
        const relation: NodeRelation | undefined =
          id === root
            ? 'selected'
            : directPrereqSet.has(id)
              ? 'direct-prereq'
              : directUnlockSet.has(id)
                ? 'direct-unlock'
                : derivedSet.has(id)
                  ? 'indirect'
                  : undefined;
        return { relation, status: getReadiness(readinessGraph, id, completed).status };
      }}
      toolbarExtra={
        <>
          <button
            type="button"
            className="button small secondary"
            title="Expand dependency tree for this lecture"
            onClick={expandTree}
          >
            <GitFork size={15} aria-hidden="true" />
            Expand tree
          </button>
          {hasCustomExpansion && (
            <button
              type="button"
              className="button small secondary"
              title="Reset to 1-hop neighborhood"
              onClick={() => setOpen({})}
            >
              <Minimize2 size={15} aria-hidden="true" />
              1-Hop
            </button>
          )}
          <Link className="text-link" to={'/connections/lecture/' + root}>
            View all connections
          </Link>
        </>
      }
      limited={limited}
      seenCount={seen.size}
      historyEntry={historyEntry}
    />
  );
}
