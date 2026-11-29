import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH } from './curriculumCatalog';
import { getKnowledgeDAG, projectCatalogStudyGraph } from './knowledgeGraph';
import { getReadiness } from './studyGraph';
import type { Workspace } from './model';
export function studyLists(data: Workspace) {
  const graph = projectCatalogStudyGraph(getKnowledgeDAG());
  const done = new Set(data.completedLectures);
  const entries = data.lectureProgress;
  const frontier = (id: string) =>
    graph.outgoing.get(id)?.some((n) => getReadiness(graph, n, done).status === 'ready') ?? false;
  const byDate = (a: string | undefined, b: string | undefined) =>
    (b ? Date.parse(b) : 0) - (a ? Date.parse(a) : 0);
  return {
    started: ALL_LECTURES.filter((l) => entries[l.id]?.startedAt && !done.has(l.id)).sort((a, b) =>
      byDate(entries[a.id].startedAt, entries[b.id].startedAt)
    ),
    completed: ALL_LECTURES.filter((l) => done.has(l.id) && entries[l.id]?.completedAt).sort(
      (a, b) =>
        Number(frontier(b.id)) - Number(frontier(a.id)) ||
        byDate(entries[a.id].completedAt, entries[b.id].completedAt)
    ),
    earlier: ALL_LECTURES.filter((l) => done.has(l.id) && !entries[l.id]?.completedAt),
    lectures: ALL_LECTURES.filter((l) => data.favoriteLectures[l.id]),
    tracks: FOUR_HOUR_MASTERY_PATH.packs.filter((p) => data.favoriteTracks[p.id])
  };
}
export function trackAnchor(ids: string[], completed: string[]) {
  const graph = projectCatalogStudyGraph(getKnowledgeDAG());
  const done = new Set(completed);
  return (
    ids.find((id) => getReadiness(graph, id, done).status === 'ready') ??
    ids.find((id) => !done.has(id)) ??
    ids[0]
  );
}
