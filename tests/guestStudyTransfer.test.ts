import { beforeEach, expect, it, vi } from 'vitest';
import { emptyWorkspace, legacyProjection, type GuestClaim } from '../shared/workspace';
import { claimGuestStudy, repository, transfers } from '../src/lib/guestStudyTransfer';
import { startLecture, toggleLecture } from '../src/lib/progress';
import { makeNote } from '../src/lib/model';
const storage = vi.hoisted(() => new Map<string, unknown>());
// The native readwrite transaction serializes all reads and writes in its object store.
vi.mock('idb', () => {
  let previous = Promise.resolve();
  return {
    openDB: async () => ({
      get: async (_store: string, key: string) => structuredClone(storage.get(key)),
      put: async (_store: string, value: unknown, key: string) => storage.set(key, structuredClone(value)),
      transaction: () => {
        const wait = previous;
        let release!: () => void;
        previous = new Promise<void>((r) => {
          release = r;
        });
        return {
          store: {
            get: async (key: string) => {
              await wait;
              return structuredClone(storage.get(key));
            },
            put: async (val: unknown, key: string) => {
              await wait;
              storage.set(key, structuredClone(val));
            }
          },
          get done() {
            release();
            return Promise.resolve();
          }
        };
      }
    })
  };
});
beforeEach(() => storage.clear());
it('atomically claims guest-only choices once and retains the original workspace', async () => {
  const original = emptyWorkspace(),
    guest = toggleLecture(original, 'lecture');
  guest.notes = [makeNote('Private')];
  guest.favoriteLectures = { one: true };
  await repository.write('main', { format: 1, data: guest, base: null, revision: 0 }, original);
  await Promise.all([claimGuestStudy('A'), claimGuestStudy('B')]);
  const claims = await Promise.all([transfers.next('user:A'), transfers.next('user:B')]);
  expect(claims.filter(Boolean)).toHaveLength(1);
  const claim = claims.find(Boolean) as GuestClaim,
    owner = claims[0] ? 'user:A' : 'user:B';
  expect(JSON.stringify(claim)).not.toContain('Private');
  expect(claim.changes.favoriteLectures).toEqual({ one: true });
  await transfers.acknowledge(owner, { ...claim, last: claim.last + 1 });
  expect(await transfers.next(owner)).toEqual(claim);
  await transfers.acknowledge(owner, claim);
  expect(await transfers.next(owner)).toBeUndefined();
  expect(((await repository.read('main')) as { data: typeof guest }).data.notes[0].title).toBe('Private');
  const edited = startLecture(guest, 'later');
  await repository.write('main', { format: 1, data: edited, base: null, revision: 0 }, guest);
  await claimGuestStudy('C');
  const later = await transfers.next('user:C');
  expect(later?.first).toBe(claim.last + 1);
  expect(Object.keys(later!.changes.lectureProgress)).toEqual(['later']);
});
it('reconciles a legacy guest save without re-claiming its earlier work', async () => {
  const first = toggleLecture(emptyWorkspace(), 'old');
  storage.set('main', legacyProjection(first));
  await claimGuestStudy('A');
  const a = await transfers.next('user:A');
  expect(a?.changes.lectureProgress.old.completion).toBe('done');
  await transfers.acknowledge('user:A', a!);
  await claimGuestStudy('B');
  expect(await transfers.next('user:B')).toBeUndefined();
  storage.set('main', legacyProjection(toggleLecture(first, 'new')));
  await claimGuestStudy('B');
  expect(Object.keys((await transfers.next('user:B'))!.changes.lectureProgress)).toEqual(['new']);
});
