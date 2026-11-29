import { expect, it } from 'vitest';
import {
  applyLegacyWrite,
  applyStudyImport,
  claimSchema,
  emptyWorkspace,
  legacyProjection,
  parseWorkspace,
  rebaseWorkspace,
  studyDelta,
  validateWorkspace
} from '../shared/workspace';
import { startLecture, toggleLecture } from '../src/lib/progress';
import { studyLists, trackAnchor } from '../src/lib/studyDashboard';
import { ALL_LECTURES, FOUR_HOUR_MASTERY_PATH } from '../src/lib/curriculumCatalog';
const [first, second] = ALL_LECTURES;
it('preserves first start across completion, undo, backup and reload', () => {
  const started = startLecture(emptyWorkspace(), first.id),
    done = toggleLecture(started, first.id);
  expect(startLecture(started, first.id)).toBe(started);
  expect(studyLists(done).completed[0].id).toBe(first.id);
  const undone = toggleLecture(validateWorkspace(JSON.parse(JSON.stringify(done))), first.id);
  expect(undone.lectureProgress[first.id].startedAt).toBe(started.lectureProgress[first.id].startedAt);
  expect(studyLists(undone).started[0].id).toBe(first.id);
  expect(studyLists(toggleLecture(toggleLecture(emptyWorkspace(), first.id), first.id)).started).toHaveLength(
    0
  );
});
it('recognizes legacy membership and undated completed records', () => {
  const legacy = {
    ...legacyProjection(emptyWorkspace()),
    completedLectures: [first.id],
    lectureProgress: { [second.id]: { status: 'completed' } }
  };
  const state = validateWorkspace(legacy);
  expect(studyLists(state).earlier.map((l) => l.id)).toEqual([first.id, second.id]);
  expect(studyLists(state).completed).toHaveLength(0);
  const ids = FOUR_HOUR_MASTERY_PATH.packs[0].lectureIds;
  expect(trackAnchor(ids, [ids[0]])).toBe(ids[1]);
});
it('merges concurrent starts and completions separately and preserves independent preferences', () => {
  const base = emptyWorkspace();
  const local = startLecture({ ...base, preferences: { fontScale: 1.12 }, fontScale: 1.12 }, first.id);
  const remote = toggleLecture({ ...base, preferences: { theme: 'dark' }, theme: 'dark' }, first.id);
  const merged = rebaseWorkspace(base, local, remote);
  expect(merged.preferences).toEqual({ fontScale: 1.12, theme: 'dark' });
  expect(merged.lectureProgress[first.id]).toMatchObject({
    completion: 'done',
    startedAt: local.lectureProgress[first.id].startedAt
  });
  const undone = toggleLecture(merged, first.id);
  expect(rebaseWorkspace(merged, merged, undone).completedLectures).toHaveLength(0);
});
it('imports only eligible guest choices and respects deliberate destination defaults', () => {
  const dest = toggleLecture(toggleLecture(emptyWorkspace(), second.id), second.id);
  dest.referenceChoices = { reference: false };
  dest.favoriteLectures = { removed: false };
  dest.preferences = { theme: 'light', fontScale: 1 };
  const guest = toggleLecture(toggleLecture(emptyWorkspace(), first.id), second.id);
  guest.favoriteLectures = { removed: true, added: true };
  guest.favoriteTracks = { one: true };
  guest.referenceChoices = { reference: true };
  guest.preferences = { theme: 'dark', fontScale: 1.25, hidden: ['tracks'] };
  const delta = studyDelta(emptyWorkspace(), guest);
  const merged = applyStudyImport(dest, delta);
  expect(merged.completedLectures).toEqual([first.id]);
  expect(merged.bookmarks).toEqual([]);
  expect(merged.favoriteLectures).toEqual({ removed: false, added: true });
  expect(merged.favoriteTracks).toEqual({ one: true });
  expect(merged.preferences).toEqual({ theme: 'light', fontScale: 1, hidden: ['tracks'] });
  expect(
    claimSchema.safeParse({
      source: crypto.randomUUID(),
      first: 1,
      last: 1,
      changes: { ...delta, notes: [] }
    }).success
  ).toBe(false);
});
it('accepts an old client edit without dropping newer account state', () => {
  const account = startLecture(emptyWorkspace(), first.id);
  account.favoriteTracks = { stable: true };
  account.preferences = { order: ['tracks', 'completed', 'lectures', 'started'], theme: 'system' };
  account.theme = 'system';
  const legacy = legacyProjection(account);
  legacy.completedLectures = [first.id];
  legacy.lectureProgress[first.id] = { status: 'completed', completedAt: '2026-01-01T00:00:00Z' };
  legacy.bookmarks = ['ref'];
  const result = applyLegacyWrite(account, legacy);
  expect(result.lectureProgress[first.id].startedAt).toBe(account.lectureProgress[first.id].startedAt);
  expect(result.completedLectures).toEqual([first.id]);
  expect(result.favoriteTracks).toEqual(account.favoriteTracks);
  expect(result.referenceChoices).toEqual({ ref: true });
  expect(result.preferences).toEqual(account.preferences);
  expect(parseWorkspace(JSON.parse(JSON.stringify(result)))).toEqual(result);
});
