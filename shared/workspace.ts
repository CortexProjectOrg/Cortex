import { z } from 'zod';
import { paperPatternSchema, paperToneSchema, parseInk } from './ink.js';

export const MAX_WORKSPACE_BYTES = 3_500_000;
const id = z
  .string()
  .min(1)
  .max(160)
  .refine((v) => !['__proto__', 'constructor', 'prototype'].includes(v));
const date = z.string().datetime({ offset: true });
const ink = z
  .string()
  .max(2_000_000)
  .refine((v) => {
    try {
      parseInk(v);
      return true;
    } catch {
      return false;
    }
  }, 'Invalid drawing');
const ids = z
  .array(id)
  .max(10_000)
  .refine((v) => new Set(v).size === v.length, 'Duplicate IDs');
export const noteSchema = z.object({
  id,
  title: z.string().max(1000),
  body: z.string().max(500_000),
  inkData: ink.optional(),
  lectureInk: ink.optional(),
  documentId: id.optional(),
  lectureId: id.optional(),
  createdAt: date,
  updatedAt: date
});
const pathSchema = z.object({
  id,
  title: z.string().max(1000),
  question: z.string().max(10_000),
  theory: z.string().max(20_000),
  practice: z.string().max(20_000),
  source: z.string().max(2000),
  status: z.enum(['next', 'later', 'done'])
});
const progressSchema = z.object({
  status: z.enum(['locked', 'available', 'in-progress', 'completed']),
  startedAt: date.optional(),
  completedAt: date.optional(),
  completion: z.enum(['done', 'undone']).optional()
});
export const sections = ['started', 'completed', 'lectures', 'tracks'] as const;
export type StudySection = (typeof sections)[number];
const section = z.enum(sections);
const sectionList = z
  .array(section)
  .max(4)
  .refine((v) => new Set(v).size === v.length);
const choices = z.record(id, z.boolean()).refine((v) => Object.keys(v).length <= 10000);
const appearance = z.enum(['light', 'dark', 'system']);
const scale = z.union([z.literal(0.9), z.literal(1), z.literal(1.12), z.literal(1.25)]);
export const preferencesSchema = z
  .object({
    theme: appearance.optional(),
    fontScale: scale.optional(),
    order: sectionList.refine((v) => v.length === 4).optional(),
    hidden: sectionList.optional(),
    sidebarCollapsed: z.boolean().optional(),
    canvasPattern: paperPatternSchema.optional(),
    canvasTone: paperToneSchema.optional()
  })
  .strict();
export const workspaceSchema = z.object({
  version: z.literal(3),
  favoriteLectures: choices,
  favoriteTracks: choices,
  referenceChoices: choices,
  preferences: preferencesSchema,
  notes: z
    .array(noteSchema)
    .max(2000)
    .refine((v) => new Set(v.map((n) => n.id)).size === v.length, 'Duplicate note IDs'),
  deletedNotes: ids.default([]),
  read: ids,
  bookmarks: ids,
  completedSessions: z.array(z.number().int().min(1).max(4)).max(4),
  completedLectures: ids,
  lectureProgress: z.record(id, progressSchema).refine((v) => Object.keys(v).length <= 1000),
  studyPlan: z.object({
    activePathId: id,
    schedule: z.enum(['mastery-pack', 'sunday-4h']),
    startDate: z.string().date().optional(),
    currentWeek: z.number().int().min(1).max(1000)
  }),
  path: z.array(pathSchema).max(1000),
  lastRead: z.object({ id, at: date }).optional(),
  theme: z.enum(['light', 'dark', 'system']),
  fontScale: z.union([z.literal(0.9), z.literal(1), z.literal(1.12), z.literal(1.25)])
});
export type Note = z.infer<typeof noteSchema>;
export type PathItem = z.infer<typeof pathSchema>;
export type LectureProgress = z.infer<typeof progressSchema>;
export type LectureProgressStatus = LectureProgress['status'];
export type Workspace = z.infer<typeof workspaceSchema>;
export type StudyPlan = Workspace['studyPlan'];
export type Snapshot = { revision: number; workspace: Workspace };

export const emptyWorkspace = (): Workspace => ({
  version: 3,
  favoriteLectures: {},
  favoriteTracks: {},
  referenceChoices: {},
  preferences: {},
  notes: [],
  deletedNotes: [],
  read: [],
  bookmarks: [],
  completedSessions: [],
  completedLectures: [],
  lectureProgress: {},
  path: [],
  theme: 'light',
  fontScale: 1,
  studyPlan: { activePathId: 'canonical-foundations-to-mastery', schedule: 'mastery-pack', currentWeek: 1 }
});

export function parseWorkspace(value: unknown): Workspace {
  if (new TextEncoder().encode(JSON.stringify(value)).byteLength > MAX_WORKSPACE_BYTES) {
    throw new Error('Workspace exceeds the 3.5 MB limit. Export and archive older drawings.');
  }
  const legacy = value && typeof value === 'object' && 'version' in value && value.version === 2;
  const result = workspaceSchema.safeParse(
    legacy
      ? {
          ...value,
          version: 3,
          favoriteLectures: {},
          favoriteTracks: {},
          referenceChoices: {},
          preferences: {}
        }
      : value
  );
  if (!result.success)
    throw new Error('This workspace contains invalid or unsupported data. Restore a valid Cortex backup.');
  const ws = result.data;
  for (const key of ws.completedLectures) {
    const entry = ws.lectureProgress[key];
    if (!entry?.completion) ws.lectureProgress[key] = { ...entry, status: 'completed', completion: 'done' };
  }
  for (const entry of Object.values(ws.lectureProgress)) {
    if (!entry.completion && entry.status === 'completed') entry.completion = 'done';
    if (entry.completion === 'done') entry.status = 'completed';
    if (entry.completion === 'undone') {
      entry.status = entry.startedAt ? 'in-progress' : 'available';
      delete entry.completedAt;
    }
  }
  ws.completedLectures = Object.keys(ws.lectureProgress)
    .filter((k) => ws.lectureProgress[k].completion === 'done')
    .sort();
  for (const key of ws.bookmarks) ws.referenceChoices[key] ??= true;
  ws.bookmarks = Object.keys(ws.referenceChoices)
    .filter((k) => ws.referenceChoices[k])
    .sort();
  if (ws.theme !== 'light') ws.preferences.theme ??= ws.theme;
  if (ws.fontScale !== 1) ws.preferences.fontScale ??= ws.fontScale;
  ws.theme = ws.preferences.theme ?? ws.theme;
  ws.fontScale = ws.preferences.fontScale ?? ws.fontScale;
  return ws;
}

/** Backup/cache migration only. The sync API requires the full current contract. */
export function validateWorkspace(value: unknown): Workspace {
  if (
    !value ||
    typeof value !== 'object' ||
    !('version' in value) ||
    ![1, 2, 3].includes(Number(value.version)) ||
    !('notes' in value) ||
    !Array.isArray(value.notes)
  )
    throw new Error('This file is not a valid Cortex backup.');
  const input = value as Record<string, unknown>;
  const plan =
    input.studyPlan && typeof input.studyPlan === 'object'
      ? (input.studyPlan as Record<string, unknown>)
      : {};
  return parseWorkspace({
    ...emptyWorkspace(),
    ...input,
    version: input.version === 3 ? 3 : 2,
    studyPlan: {
      ...emptyWorkspace().studyPlan,
      ...plan,
      schedule: plan.schedule === 'sunday-4h' ? 'sunday-4h' : 'mastery-pack'
    }
  });
}

export const equal = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** Merge changes against the last acknowledged base; server revisions order writes, not device clocks. */
export function rebaseWorkspace(base: Workspace, local: Workspace, remote: Workspace): Workspace {
  base = parseWorkspace(base);
  local = parseWorkspace(local);
  const result = parseWorkspace(remote);
  const deleted = new Set([
    ...local.deletedNotes,
    ...remote.deletedNotes,
    ...base.notes
      .filter((n) => !local.notes.some((l) => l.id === n.id) || !remote.notes.some((r) => r.id === n.id))
      .map((n) => n.id)
  ]);
  result.deletedNotes = [...deleted].sort();
  const notes = new Map(remote.notes.filter((n) => !deleted.has(n.id)).map((n) => [n.id, n]));
  for (const note of local.notes) {
    if (deleted.has(note.id)) continue;
    const before = base.notes.find((n) => n.id === note.id);
    const other = notes.get(note.id);
    if (equal(before, note)) continue;
    if (other && !equal(other, before) && !equal(other, note)) {
      // Preserve a competing edit for review instead of silently discarding its text or drawing.
      const conflict = {
        ...other,
        id: conflictId(other),
        title: `${other.title.slice(0, 960)} (conflict copy)`
      };
      if (!deleted.has(conflict.id)) notes.set(conflict.id, conflict);
    }
    notes.set(note.id, note);
  }
  result.notes = [...notes.values()].sort((a, b) => a.id.localeCompare(b.id));
  for (const field of ['read', 'completedSessions'] as const) {
    const b = new Set<string | number>(base[field]),
      l = new Set<string | number>(local[field]);
    const values = new Set<string | number>(remote[field]);
    for (const value of b) if (!l.has(value)) values.delete(value);
    for (const value of l) if (!b.has(value)) values.add(value);
    Object.assign(result, { [field]: [...values].sort() });
  }
  mergeStudyChanges(result, base, local);
  for (const field of ['studyPlan', 'path', 'lastRead'] as const) {
    if (!equal(base[field], local[field])) Object.assign(result, { [field]: local[field] });
  }
  return parseWorkspace(result);
}

const choiceFields = ['favoriteLectures', 'favoriteTracks', 'referenceChoices'] as const;
const studySchema = workspaceSchema
  .pick({
    lectureProgress: true,
    favoriteLectures: true,
    favoriteTracks: true,
    referenceChoices: true,
    preferences: true
  })
  .strict();
export const claimSchema = z
  .object({
    source: z.string().uuid(),
    first: z.number().int().positive().safe(),
    last: z.number().int().positive().safe(),
    changes: studySchema
  })
  .strict()
  .refine((c) => c.last >= c.first);
export type GuestClaim = z.infer<typeof claimSchema>;
export type StudyChanges = GuestClaim['changes'];

export function studyDelta(base: Workspace, local: Workspace): StudyChanges {
  const changed = <T>(before: Record<string, T>, after: Record<string, T>) =>
    Object.fromEntries(Object.entries(after).filter(([key, value]) => !equal(before[key], value)));
  return {
    lectureProgress: changed(base.lectureProgress, local.lectureProgress),
    favoriteLectures: changed(base.favoriteLectures, local.favoriteLectures),
    favoriteTracks: changed(base.favoriteTracks, local.favoriteTracks),
    referenceChoices: changed(base.referenceChoices, local.referenceChoices),
    preferences: Object.fromEntries(
      Object.entries(local.preferences).filter(
        ([key, value]) => !equal(base.preferences[key as keyof Workspace['preferences']], value)
      )
    )
  };
}

function mergeStudyChanges(target: Workspace, base: Workspace, local: Workspace) {
  const delta = studyDelta(base, local);
  for (const field of [...choiceFields, 'preferences'] as const) {
    for (const [key, value] of Object.entries(delta[field])) {
      if (equal(Reflect.get(target[field], key), Reflect.get(base[field], key)))
        Object.assign(target[field], { [key]: value });
    }
  }
  // Older local callers may still express a removal through membership alone.
  for (const key of base.bookmarks)
    if (!local.bookmarks.includes(key) && target.referenceChoices[key] === true)
      target.referenceChoices[key] = false;
  for (const key of base.completedLectures)
    if (!local.completedLectures.includes(key) && !local.lectureProgress[key]) {
      delta.lectureProgress[key] = { status: 'available', completion: 'undone' };
    }
  for (const [key, entry] of Object.entries(delta.lectureProgress)) {
    const before = base.lectureProgress[key];
    const other = target.lectureProgress[key];
    const merged = { ...(other ?? entry) };
    if (entry.startedAt && (!merged.startedAt || Date.parse(entry.startedAt) < Date.parse(merged.startedAt)))
      merged.startedAt = entry.startedAt;
    if (entry.completion !== before?.completion && other?.completion === before?.completion) {
      merged.completion = entry.completion;
      merged.completedAt = entry.completedAt;
    }
    merged.status =
      merged.completion === 'done' ? 'completed' : merged.startedAt ? 'in-progress' : 'available';
    target.lectureProgress[key] = merged;
  }
  target.completedLectures = [];
  target.bookmarks = [];
}

export function applyStudyImport(current: Workspace, changes: StudyChanges): Workspace {
  const next = structuredClone(current);
  for (const field of choiceFields) {
    for (const [key, value] of Object.entries(changes[field])) {
      if (value && next[field][key] === undefined) next[field][key] = true;
    }
  }
  next.preferences = { ...changes.preferences, ...next.preferences };
  for (const [key, incoming] of Object.entries(changes.lectureProgress)) {
    const entry = next.lectureProgress[key] ?? { status: 'available' };
    if (!entry.completion && !entry.startedAt && incoming.startedAt) entry.startedAt = incoming.startedAt;
    if (!entry.completion && incoming.completion === 'done') {
      entry.completion = 'done';
      entry.completedAt = incoming.completedAt;
    }
    entry.status = entry.completion === 'done' ? 'completed' : entry.startedAt ? 'in-progress' : 'available';
    next.lectureProgress[key] = entry;
  }
  return parseWorkspace(next);
}

export function legacyProjection(ws: Workspace) {
  const { preferences, favoriteLectures, favoriteTracks, referenceChoices, ...legacy } = ws;
  return {
    ...legacy,
    version: 2 as const,
    lectureProgress: Object.fromEntries(
      Object.entries(ws.lectureProgress).map(([key, { completion, ...entry }]) => [key, entry])
    )
  };
}

export function applyLegacyWrite(current: Workspace, raw: unknown): Workspace {
  const incoming = parseWorkspace(raw);
  const next = {
    ...incoming,
    favoriteLectures: current.favoriteLectures,
    favoriteTracks: current.favoriteTracks,
    referenceChoices: { ...current.referenceChoices },
    preferences: { ...current.preferences },
    lectureProgress: { ...current.lectureProgress }
  };
  for (const key of ['theme', 'fontScale'] as const) {
    if (current[key] !== incoming[key]) Object.assign(next.preferences, { [key]: incoming[key] });
  }
  for (const key of new Set([...current.bookmarks, ...incoming.bookmarks])) {
    if (current.bookmarks.includes(key) !== incoming.bookmarks.includes(key))
      next.referenceChoices[key] = incoming.bookmarks.includes(key);
  }
  for (const key of new Set([...current.completedLectures, ...Object.keys(incoming.lectureProgress)])) {
    const old = current.lectureProgress[key],
      legacy = incoming.lectureProgress[key];
    const done = incoming.completedLectures.includes(key);
    if (done !== current.completedLectures.includes(key) || (!old?.startedAt && legacy?.startedAt)) {
      const startedAt = old?.startedAt ?? legacy?.startedAt;
      next.lectureProgress[key] = {
        startedAt,
        status: done ? 'completed' : startedAt ? 'in-progress' : 'available',
        completion: done ? 'done' : old?.completion === 'done' ? 'undone' : old?.completion,
        completedAt: done ? (legacy?.completedAt ?? old?.completedAt) : undefined
      };
    }
  }
  return parseWorkspace(next);
}

function conflictId(note: Note) {
  let hash = 2166136261;
  for (const char of JSON.stringify(note)) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return `${note.id.slice(0, 135)}-conflict-${(hash >>> 0).toString(16)}`;
}

/** Explicit backup import: additive, latest dated note wins; preferences stay on this device. */
export function mergeWorkspace(current: Workspace, incoming: Workspace): Workspace {
  current = parseWorkspace(current);
  incoming = parseWorkspace(incoming);
  const notes = new Map(current.notes.map((n) => [n.id, n]));
  for (const note of incoming.notes) {
    if (current.deletedNotes.includes(note.id)) continue;
    const previous = notes.get(note.id);
    if (
      !previous ||
      note.updatedAt > previous.updatedAt ||
      (note.updatedAt === previous.updatedAt && JSON.stringify(note) > JSON.stringify(previous))
    )
      notes.set(note.id, note);
  }
  const union = <T>(a: T[], b: T[]) => [...new Set([...a, ...b])];
  return {
    ...applyStudyImport(current, studyDelta(emptyWorkspace(), incoming)),
    notes: [...notes.values()],
    path: [...new Map([...incoming.path, ...current.path].map((p) => [p.id, p])).values()],
    read: union(current.read, incoming.read),
    completedSessions: union(current.completedSessions, incoming.completedSessions)
  };
}
