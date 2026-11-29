import { openDB } from 'idb';
import {
  applyLegacyWrite,
  emptyWorkspace,
  equal,
  legacyProjection,
  rebaseWorkspace,
  studyDelta,
  validateWorkspace,
  type GuestClaim,
  type StudyChanges,
  type Workspace
} from '../../shared/workspace';
import type { WorkspaceRepository } from './workspaceSession';
import { serializeRepository } from './workspaceRepository';

let opening: ReturnType<typeof openDB> | undefined;
function db() {
  return (opening ??= openDB('cortex-workspace', 1, {
    upgrade(database) {
      if (!database.objectStoreNames.contains('workspace')) database.createObjectStore('workspace');
    }
  }));
}
const emptyChanges = () => studyDelta(emptyWorkspace(), emptyWorkspace());
type Journal = {
  source: string;
  sequence: number;
  first: number;
  changes: StudyChanges;
  pending: { owner: string; claim: GuestClaim }[];
  legacy?: Workspace;
};
function journal(value: Journal | undefined): Journal {
  return (
    value ?? { source: crypto.randomUUID(), sequence: 0, first: 1, changes: emptyChanges(), pending: [] }
  );
}
function append(state: Journal, delta: StudyChanges) {
  if (!Object.values(delta).some((record) => Object.keys(record).length)) return;
  state.sequence++;
  for (const key of Object.keys(delta) as (keyof StudyChanges)[])
    Object.assign(state.changes[key], delta[key]);
}
function unpack(raw: unknown): Workspace {
  return validateWorkspace(
    raw && typeof raw === 'object' && 'format' in raw && 'data' in raw ? raw.data : raw
  );
}
export const repository: WorkspaceRepository = serializeRepository({
  async read(key) {
    const database = await db();
    if (key !== 'main')
      return (await database.get('workspace', 'v3:' + key)) ?? (await database.get('workspace', key));
    const tx = database.transaction('workspace', 'readwrite');
    const current = await tx.store.get('v3:main'),
      legacy = await tx.store.get('main');
    if (!legacy) {
      await tx.done;
      return current;
    }
    const state = journal(await tx.store.get('guest-journal'));
    let previous: Workspace;
    try {
      previous = unpack(legacy);
    } catch {
      await tx.done;
      return current ?? legacy;
    }
    if (!equal(previous, state.legacy)) {
      const before = state.legacy ?? emptyWorkspace();
      const reconciled = applyLegacyWrite(before, legacyProjection(previous));
      const existing = current ? unpack(current) : previous;
      const combined = current ? rebaseWorkspace(before, reconciled, existing) : existing;
      append(state, studyDelta(before, reconciled));
      state.legacy = previous;
      const next = { format: 1, base: null, revision: 0, data: combined };
      await tx.store.put(next, 'v3:main');
      await tx.store.put(state, 'guest-journal');
      await tx.done;
      return next;
    }
    await tx.done;
    return current ?? legacy;
  },
  async write(key, value, previous) {
    const database = await db();
    if (key !== 'main') {
      await database.put('workspace', value, 'v3:' + key);
      return;
    }
    const tx = database.transaction('workspace', 'readwrite');
    const stored = await tx.store.get('v3:main');
    const state = journal(await tx.store.get('guest-journal'));
    const before = previous ?? (stored ? unpack(stored) : emptyWorkspace());
    const latest = stored ? unpack(stored) : before;
    const data = stored && previous ? rebaseWorkspace(previous, value.data, latest) : value.data;
    append(state, studyDelta(latest, data));
    await tx.store.put({ ...value, data }, 'v3:main');
    await tx.store.put(state, 'guest-journal');
    await tx.done;
  },
  async quarantine(key, value) {
    await (await db()).put('workspace', value, 'recovery:' + key + ':' + Date.now());
  }
});
export async function claimGuestStudy(uid: string) {
  await repository.read('main'); // waits for queued guest writes and migrates older guest caches
  const tx = (await db()).transaction('workspace', 'readwrite');
  const state = journal(await tx.store.get('guest-journal'));
  if (state.first <= state.sequence) {
    state.pending.push({
      owner: uid,
      claim: { source: state.source, first: state.first, last: state.sequence, changes: state.changes }
    });
    state.first = state.sequence + 1;
    state.changes = emptyChanges();
    await tx.store.put(state, 'guest-journal');
  }
  await tx.done;
}
export const transfers = {
  async next(key: string): Promise<GuestClaim | undefined> {
    const state: Journal | undefined = await (await db()).get('workspace', 'guest-journal');
    return state?.pending.find((p) => key === 'user:' + p.owner)?.claim;
  },
  async acknowledge(key: string, claim: GuestClaim) {
    const tx = (await db()).transaction('workspace', 'readwrite');
    const state: Journal | undefined = await tx.store.get('guest-journal');
    if (state) {
      state.pending = state.pending.filter(
        (p) => !(key === 'user:' + p.owner && p.claim.source === claim.source && p.claim.last === claim.last)
      );
      await tx.store.put(state, 'guest-journal');
    }
    await tx.done;
  }
};
