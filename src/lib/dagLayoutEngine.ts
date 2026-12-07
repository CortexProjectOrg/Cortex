import type { GraphNode, KnowledgeDAG } from './knowledgeGraph';
import { compareStudyNodes, type StudyGraph, type StudyNode } from './studyGraph';

export interface PositionedNode<T> {
  node: T;
  x: number;
  y: number;
  width: number;
  height: number;
  inX: number; // Top-center port (entering prerequisites)
  inY: number;
  outX: number; // Bottom-center port (outgoing unlocks)
  outY: number;
  level: number;
}

export type NodeLayout = PositionedNode<GraphNode>;
export type StudyNodeLayout = PositionedNode<StudyNode>;

export interface TransitiveReductionResult {
  /**
   * For each visible node id, the list of visible prerequisite ids
   * with transitively redundant edges removed.
   */
  essentialPrerequisites: Map<string, string[]>;
  /**
   * Set of edge IDs ("fromId->toId") that are transitively redundant
   * in the visible subgraph (bypassed through intermediate visible nodes).
   */
  redundantEdges: Set<string>;
}

export interface DagLayoutResult {
  layoutMap: Map<string, NodeLayout>;
  bounds: {
    minX: number;
    maxX: number;
    minY: number;
    maxY: number;
    width: number;
    height: number;
  };
  transitiveReduction: TransitiveReductionResult;
}

export interface StudyDagLayoutResult {
  layoutMap: Map<string, StudyNodeLayout>;
  bounds: DagLayoutResult['bounds'];
  transitiveReduction: TransitiveReductionResult;
}

export interface LayoutOptions {
  nodeWidth?: number;
  nodeHeight?: number;
  levelHeight?: number;
  minNodeGap?: number;
  extraBranchGap?: number;
  topPadding?: number;
}

const DEFAULT_OPTIONS: Required<LayoutOptions> = {
  nodeWidth: 220,
  nodeHeight: 78,
  levelHeight: 195,
  minNodeGap: 65,
  extraBranchGap: 45,
  topPadding: 50
};

interface LayoutAdapter<T> {
  nodes: ReadonlyMap<string, T>;
  getPrerequisites: (id: string) => readonly string[];
  getDependents: (id: string) => readonly string[];
  compareLevelZero: (a: T, b: T) => number;
}

function computeTransitiveReduction<T>(
  visibleIds: readonly string[],
  adapter: LayoutAdapter<T>
): TransitiveReductionResult {
  const visibleSet = new Set(visibleIds);
  const essentialPrerequisites = new Map<string, string[]>();
  const redundantEdges = new Set<string>();

  const directVisiblePrereqs = new Map<string, string[]>();
  for (const id of visibleIds) {
    directVisiblePrereqs.set(
      id,
      adapter.getPrerequisites(id).filter((pId) => visibleSet.has(pId))
    );
  }

  for (const targetId of visibleIds) {
    const parents = directVisiblePrereqs.get(targetId) || [];
    if (parents.length <= 1) {
      essentialPrerequisites.set(targetId, [...parents]);
      continue;
    }

    const parentsSet = new Set(parents);
    const essential: string[] = [];

    for (const u of parents) {
      let isRedundant = false;
      const visited = new Set<string>([u]);
      const queue = [u];

      while (queue.length > 0) {
        const curr = queue.shift()!;
        for (const childId of adapter.getDependents(curr)) {
          if (!visibleSet.has(childId) || childId === targetId) continue;

          if (parentsSet.has(childId) && childId !== u) {
            isRedundant = true;
            break;
          }

          if (!visited.has(childId)) {
            visited.add(childId);
            queue.push(childId);
          }
        }

        if (isRedundant) break;
      }

      if (isRedundant) {
        redundantEdges.add(`${u}->${targetId}`);
      } else {
        essential.push(u);
      }
    }

    essentialPrerequisites.set(targetId, essential);
  }

  return { essentialPrerequisites, redundantEdges };
}

/**
 * Computes the transitive reduction of the visible subgraph.
 * An edge u -> v is transitively redundant if there is an alternative directed path
 * of length >= 2 from u to v through other visible nodes.
 */
export function computeVisibleTransitiveReduction(
  visibleNodes: GraphNode[],
  dag: KnowledgeDAG
): TransitiveReductionResult {
  return computeTransitiveReduction(
    visibleNodes.map((n) => n.id),
    {
      nodes: dag.nodes,
      getPrerequisites: (id) => dag.nodes.get(id)?.prerequisites ?? [],
      getDependents: (id) => dag.nodes.get(id)?.unlockedLectures ?? [],
      compareLevelZero: (a, b) => a.lectureNumber - b.lectureNumber
    }
  );
}

function computeTopDownLayoutCore<T>(
  visibleIds: readonly string[],
  adapter: LayoutAdapter<T>,
  options: LayoutOptions = {}
): {
  layoutMap: Map<string, PositionedNode<T>>;
  bounds: DagLayoutResult['bounds'];
  transitiveReduction: TransitiveReductionResult;
} {
  const opts: Required<LayoutOptions> = { ...DEFAULT_OPTIONS, ...options };
  const layoutMap = new Map<string, PositionedNode<T>>();

  if (!visibleIds.length) {
    return {
      layoutMap,
      bounds: { minX: 0, maxX: 0, minY: 0, maxY: 0, width: 0, height: 0 },
      transitiveReduction: {
        essentialPrerequisites: new Map(),
        redundantEdges: new Set()
      }
    };
  }

  const visibleSet = new Set(visibleIds);
  const tr = computeTransitiveReduction(visibleIds, adapter);
  const { essentialPrerequisites } = tr;

  // Assign dynamic levels based on visible topological longest paths
  const levelMap = new Map<string, number>();

  function getNodeLevel(nodeId: string, visiting: Set<string>): number {
    if (levelMap.has(nodeId)) return levelMap.get(nodeId)!;
    if (visiting.has(nodeId)) return 0;
    visiting.add(nodeId);

    const parents = adapter.getPrerequisites(nodeId).filter((pId) => visibleSet.has(pId));
    let maxParentLvl = -1;
    for (const pId of parents) {
      maxParentLvl = Math.max(maxParentLvl, getNodeLevel(pId, visiting));
    }

    visiting.delete(nodeId);
    const lvl = maxParentLvl + 1;
    levelMap.set(nodeId, lvl);
    return lvl;
  }

  const visitingSet = new Set<string>();
  for (const id of visibleIds) {
    getNodeLevel(id, visitingSet);
  }

  const maxLevel = Math.max(...Array.from(levelMap.values()), 0);
  const levelBuckets = new Map<number, string[]>();
  for (let i = 0; i <= maxLevel; i++) {
    levelBuckets.set(i, []);
  }

  for (const id of visibleIds) {
    const lvl = levelMap.get(id) ?? 0;
    levelBuckets.get(lvl)!.push(id);
  }

  const posX = new Map<string, number>();

  for (let lvl = 0; lvl <= maxLevel; lvl++) {
    const ids = levelBuckets.get(lvl) || [];
    if (!ids.length) continue;

    if (lvl === 0) {
      ids.sort((a, b) => adapter.compareLevelZero(adapter.nodes.get(a)!, adapter.nodes.get(b)!));
      const totalWidth = (ids.length - 1) * (opts.nodeWidth + opts.minNodeGap);
      const startX = -totalWidth / 2;
      ids.forEach((id, idx) => {
        posX.set(id, startX + idx * (opts.nodeWidth + opts.minNodeGap));
      });
    } else {
      const preferred = new Map<string, number>();

      for (const id of ids) {
        const parents = essentialPrerequisites.get(id) || [];
        const visibleParents =
          parents.length > 0 ? parents : adapter.getPrerequisites(id).filter((pId) => visibleSet.has(pId));

        if (visibleParents.length > 0) {
          const avgX =
            visibleParents.reduce((sum, pId) => sum + (posX.get(pId) ?? 0), 0) / visibleParents.length;
          preferred.set(id, avgX);
        } else {
          preferred.set(id, 0);
        }
      }

      ids.sort((a, b) => (preferred.get(a) ?? 0) - (preferred.get(b) ?? 0));
      placeAndResolveOverlaps(
        ids,
        preferred,
        posX,
        opts.nodeWidth,
        opts.minNodeGap,
        opts.extraBranchGap,
        essentialPrerequisites
      );
    }
  }

  // Bottom-Up Relaxation Pass
  for (let lvl = maxLevel - 1; lvl >= 0; lvl--) {
    const ids = levelBuckets.get(lvl) || [];
    if (!ids.length) continue;

    const preferred = new Map<string, number>();
    for (const id of ids) {
      const visibleChildren = adapter.getDependents(id).filter((cId) => visibleSet.has(cId));
      if (visibleChildren.length > 0) {
        const childAvgX =
          visibleChildren.reduce((sum, cId) => sum + (posX.get(cId) ?? 0), 0) / visibleChildren.length;
        preferred.set(id, (posX.get(id)! + childAvgX) / 2);
      } else {
        preferred.set(id, posX.get(id)!);
      }
    }

    ids.sort((a, b) => (preferred.get(a) ?? 0) - (preferred.get(b) ?? 0));
    placeAndResolveOverlaps(
      ids,
      preferred,
      posX,
      opts.nodeWidth,
      opts.minNodeGap,
      opts.extraBranchGap,
      essentialPrerequisites
    );
  }

  // Top-Down Relaxation Pass
  for (let lvl = 1; lvl <= maxLevel; lvl++) {
    const ids = levelBuckets.get(lvl) || [];
    if (!ids.length) continue;

    const preferred = new Map<string, number>();
    for (const id of ids) {
      const parents = essentialPrerequisites.get(id) || [];
      const visibleParents =
        parents.length > 0 ? parents : adapter.getPrerequisites(id).filter((pId) => visibleSet.has(pId));

      if (visibleParents.length > 0) {
        const parentAvgX =
          visibleParents.reduce((sum, pId) => sum + (posX.get(pId) ?? 0), 0) / visibleParents.length;
        preferred.set(id, (posX.get(id)! + parentAvgX) / 2);
      } else {
        preferred.set(id, posX.get(id)!);
      }
    }

    ids.sort((a, b) => (preferred.get(a) ?? 0) - (preferred.get(b) ?? 0));
    placeAndResolveOverlaps(
      ids,
      preferred,
      posX,
      opts.nodeWidth,
      opts.minNodeGap,
      opts.extraBranchGap,
      essentialPrerequisites
    );
  }

  let overallMinX = Infinity;
  let overallMaxX = -Infinity;
  posX.forEach((x) => {
    overallMinX = Math.min(overallMinX, x);
    overallMaxX = Math.max(overallMaxX, x + opts.nodeWidth);
  });

  const centerOffset = -(overallMinX + overallMaxX) / 2;
  let minY = Infinity;
  let maxY = -Infinity;
  let minX = Infinity;
  let maxX = -Infinity;

  for (let lvl = 0; lvl <= maxLevel; lvl++) {
    const ids = levelBuckets.get(lvl) || [];
    const y = opts.topPadding + lvl * opts.levelHeight;

    for (const id of ids) {
      const rawX = posX.get(id) ?? 0;
      const x = Math.round(rawX + centerOffset);

      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x + opts.nodeWidth);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y + opts.nodeHeight);

      layoutMap.set(id, {
        node: adapter.nodes.get(id)!,
        x,
        y,
        width: opts.nodeWidth,
        height: opts.nodeHeight,
        inX: Math.round(x + opts.nodeWidth / 2),
        inY: y,
        outX: Math.round(x + opts.nodeWidth / 2),
        outY: y + opts.nodeHeight,
        level: lvl
      });
    }
  }

  return {
    layoutMap,
    bounds: {
      minX,
      maxX,
      minY,
      maxY,
      width: maxX - minX,
      height: maxY - minY
    },
    transitiveReduction: tr
  };
}

/**
 * Top-to-Bottom Sugiyama-style Barycentric Layout Engine with Transitive Reduction & Collision Resolution.
 * Positions visible DAG nodes strictly top-to-bottom.
 */
export function computeTopDownDagLayout(
  visibleNodes: GraphNode[],
  dag: KnowledgeDAG,
  options: LayoutOptions = {}
): DagLayoutResult {
  return computeTopDownLayoutCore(
    visibleNodes.map((n) => n.id),
    {
      nodes: dag.nodes,
      getPrerequisites: (id) => dag.nodes.get(id)?.prerequisites ?? [],
      getDependents: (id) => dag.nodes.get(id)?.unlockedLectures ?? [],
      compareLevelZero: (a, b) => a.lectureNumber - b.lectureNumber
    },
    options
  );
}

/**
 * Computes a top-to-bottom layout for any StudyGraph (used for paper study graphs).
 */
export function computeStudyGraphLayout(
  visibleIds: Iterable<string>,
  graph: StudyGraph,
  options: LayoutOptions = {}
): StudyDagLayoutResult {
  return computeTopDownLayoutCore(
    [...visibleIds].filter((id) => graph.nodes.has(id)),
    {
      nodes: graph.nodes,
      getPrerequisites: (id) => graph.incoming.get(id) ?? [],
      getDependents: (id) => graph.outgoing.get(id) ?? [],
      compareLevelZero: compareStudyNodes
    },
    options
  );
}

/**
 * Places nodes sequentially left-to-right enforcing minimum gaps and extra spacing
 * between unrelated branches to favour sparsity.
 */
function placeAndResolveOverlaps(
  nodeIds: string[],
  preferred: Map<string, number>,
  posX: Map<string, number>,
  nodeWidth: number,
  minGap: number,
  extraBranchGap: number,
  essentialPrereqs?: Map<string, string[]>
) {
  if (!nodeIds.length) return;

  const currentX: number[] = [];
  for (let i = 0; i < nodeIds.length; i++) {
    const id = nodeIds[i];
    let targetX = preferred.get(id) ?? posX.get(id) ?? 0;
    if (i > 0) {
      const prevX = currentX[i - 1];
      const prevId = nodeIds[i - 1];

      let shareParent = false;
      if (essentialPrereqs) {
        const currParents = new Set(essentialPrereqs.get(id) || []);
        const prevParents = essentialPrereqs.get(prevId) || [];
        shareParent = prevParents.some((p) => currParents.has(p));
      }

      const gap = shareParent || !essentialPrereqs ? minGap : minGap + extraBranchGap;
      if (targetX < prevX + nodeWidth + gap) {
        targetX = prevX + nodeWidth + gap;
      }
    }
    currentX.push(targetX);
  }

  const avgPref = nodeIds.reduce((sum, id) => sum + (preferred.get(id) ?? 0), 0) / nodeIds.length;
  const avgPlaced = currentX.reduce((sum, x) => sum + x, 0) / currentX.length;
  const shift = avgPref - avgPlaced;

  nodeIds.forEach((id, idx) => {
    posX.set(id, currentX[idx] + shift);
  });
}

/**
 * Expands direct prerequisites for a given target node into the visible set.
 */
export function expandNodePrerequisites(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG
): Set<string> {
  const next = new Set(currentVisible);
  const target = dag.nodes.get(targetId);
  if (target) {
    target.prerequisites.forEach((pId) => next.add(pId));
  }
  return next;
}

/**
 * Collapses direct prerequisites of a target node from the visible set,
 * preserving any nodes that are protected or needed by other visible nodes.
 */
export function collapseNodePrerequisites(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG,
  protectedIds?: Set<string>
): Set<string> {
  const next = new Set(currentVisible);
  const target = dag.nodes.get(targetId);
  if (!target) return next;

  const targetPrereqsSet = new Set(target.prerequisites);
  const toRemove = new Set<string>();

  target.prerequisites.forEach((pId) => {
    if (protectedIds?.has(pId)) return;
    // Another dependent is visible if it is in `next`, not the target, and not one of the prereqs being collapsed
    const otherVisibleDependent = dag.nodeList.some(
      (n) =>
        n.id !== targetId && !targetPrereqsSet.has(n.id) && next.has(n.id) && n.prerequisites.includes(pId)
    );
    if (!otherVisibleDependent) {
      toRemove.add(pId);
    }
  });

  toRemove.forEach((id) => next.delete(id));
  return next;
}

/**
 * Expands direct unlocked downstream lectures for a target node into the visible set.
 */
export function expandNodeUnlocks(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG
): Set<string> {
  const next = new Set(currentVisible);
  const target = dag.nodes.get(targetId);
  if (target) {
    target.unlockedLectures.forEach((uId) => next.add(uId));
  }
  return next;
}

/**
 * Collapses direct unlocked lectures of a target node from the visible set,
 * preserving any nodes that are protected or unlocked by other visible nodes.
 */
export function collapseNodeUnlocks(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG,
  protectedIds?: Set<string>
): Set<string> {
  const next = new Set(currentVisible);
  const target = dag.nodes.get(targetId);
  if (!target) return next;

  const targetUnlocksSet = new Set(target.unlockedLectures);
  const toRemove = new Set<string>();

  target.unlockedLectures.forEach((uId) => {
    if (protectedIds?.has(uId)) return;
    // Another parent is visible if it is in `next`, not the target, and not one of the unlocks being collapsed
    const otherVisibleParent = dag.nodeList.some(
      (n) =>
        n.id !== targetId && !targetUnlocksSet.has(n.id) && next.has(n.id) && n.unlockedLectures.includes(uId)
    );
    if (!otherVisibleParent) {
      toRemove.add(uId);
    }
  });

  toRemove.forEach((id) => next.delete(id));
  return next;
}

/**
 * Expands all recursive ancestors up to bedrock axioms for a given node.
 */
export function expandAllAncestors(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG
): Set<string> {
  const next = new Set(currentVisible);
  const queue = [targetId];
  while (queue.length > 0) {
    const curId = queue.shift()!;
    const cur = dag.nodes.get(curId);
    if (!cur) continue;
    cur.prerequisites.forEach((pId) => {
      if (!next.has(pId)) {
        next.add(pId);
        queue.push(pId);
      }
    });
  }
  return next;
}

/**
 * Expands all recursive downstream unlocks for a given node.
 */
export function expandAllDescendants(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG
): Set<string> {
  const next = new Set(currentVisible);
  const queue = [targetId];
  while (queue.length > 0) {
    const curId = queue.shift()!;
    const cur = dag.nodes.get(curId);
    if (!cur) continue;
    cur.unlockedLectures.forEach((uId) => {
      if (!next.has(uId)) {
        next.add(uId);
        queue.push(uId);
      }
    });
  }
  return next;
}

/**
 * Expands all connected ancestors and descendants starting from a target node.
 * Gathers the complete recursive dependency cone (upstream prerequisites and downstream unlocks).
 */
export function expandFullTreeFromNode(targetId: string, dag: KnowledgeDAG): Set<string> {
  const result = new Set<string>([targetId]);
  const node = dag.nodes.get(targetId);
  if (!node) return result;

  node.allPrerequisites.forEach((p) => result.add(p));
  node.allUnlocked.forEach((u) => result.add(u));

  return result;
}

/**
 * Prunes the visible set down to strictly the active focal node,
 * its visible upstream ancestors, and its visible downstream descendants.
 * Prunes unrelated side branches to ensure maximum sparsity and cognitive clarity.
 */
export function pruneToActiveBranch(
  currentVisible: Set<string>,
  targetId: string,
  dag: KnowledgeDAG
): Set<string> {
  const targetNode = dag.nodes.get(targetId);
  if (!targetNode) return currentVisible;

  const activeBranch = new Set<string>([targetId]);

  // Direct and transitive ancestors
  targetNode.allPrerequisites.forEach((pId) => {
    if (currentVisible.has(pId)) activeBranch.add(pId);
  });

  // Direct and transitive descendants
  targetNode.allUnlocked.forEach((uId) => {
    if (currentVisible.has(uId)) activeBranch.add(uId);
  });

  return activeBranch;
}

/**
 * Returns the 1-hop focal neighborhood: target + its direct prerequisites + direct unlocks.
 * If includeDerived is true, also includes derived prerequisites and derived unlocks.
 */
export function getOneHopNeighborhood(
  targetId: string,
  dag: KnowledgeDAG,
  includeDerived: boolean = false
): Set<string> {
  const set = new Set<string>([targetId]);
  const node = dag.nodes.get(targetId);
  if (node) {
    node.prerequisites.forEach((p) => set.add(p));
    node.unlockedLectures.forEach((u) => set.add(u));
    if (includeDerived) {
      (node.derivedPrerequisites || []).forEach((p) => set.add(p));
      (node.derivedUnlocked || []).forEach((u) => set.add(u));
    }
  }
  return set;
}

/**
 * Returns all foundational root nodes with zero prerequisites (Axioms / Bedrock).
 */
export function getBedrockRootNodeIds(dag: KnowledgeDAG): Set<string> {
  const set = new Set<string>();
  dag.nodeList.forEach((node) => {
    if (node.prerequisites.length === 0) {
      set.add(node.id);
    }
  });
  return set;
}
