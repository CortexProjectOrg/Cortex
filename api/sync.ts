import { z } from 'zod';
import {
  applyLegacyWrite,
  applyStudyImport,
  claimSchema,
  emptyWorkspace,
  legacyProjection,
  MAX_WORKSPACE_BYTES,
  parseWorkspace
} from '../shared/workspace.js';
import { extractBearerToken, verifyGoogleToken } from './lib/auth.js';
import { upsertUser } from './lib/db.js';
import { allowRequest, type Request, type Response } from './lib/http.js';
import { getUserData, saveUserData } from './lib/storage.js';

const requestSchema = z
  .object({
    protocol: z.union([z.literal(1), z.literal(2)]),
    revision: z.number().int().min(0).safe(),
    workspace: z.unknown(),
    claim: claimSchema.optional()
  })
  .strict();
export default async function handler(req: Request, res: Response) {
  if (!allowRequest(req, res, ['GET', 'POST'])) return;
  const limit = MAX_WORKSPACE_BYTES + 1000;
  if (
    Number(req.headers['content-length'] || 0) > limit ||
    (req.body && Buffer.byteLength(JSON.stringify(req.body)) > limit)
  )
    return res.status(413).json({ error: 'Workspace is too large.' });
  const token = extractBearerToken(req.headers.authorization);
  const user = token && (await verifyGoogleToken(token));
  if (!user) return res.status(401).json({ error: 'Please sign in again.' });
  let protocol =
    new URL(req.url || '/api/sync', 'http://localhost').searchParams.get('protocol') === '2' ? 2 : 1;
  const body = req.method === 'POST' ? requestSchema.safeParse(req.body) : null;
  if (body && !body.success) return res.status(400).json({ error: 'Invalid sync request.' });
  const incoming = body?.data;
  let proposed;
  if (incoming) {
    protocol = incoming.protocol;
    try {
      if (
        !incoming.workspace ||
        typeof incoming.workspace !== 'object' ||
        !('version' in incoming.workspace) ||
        incoming.workspace.version !== (protocol === 1 ? 2 : 3) ||
        (protocol === 1 && incoming.claim)
      )
        throw Error();
      proposed = parseWorkspace(incoming.workspace);
    } catch {
      return res.status(400).json({ error: 'Invalid workspace.' });
    }
  }
  const read = async () => (await getUserData(user.uid)) ?? { workspace: emptyWorkspace(), revision: 0 };
  const project = (snapshot: Awaited<ReturnType<typeof read>>) => ({
    workspace: protocol === 1 ? legacyProjection(snapshot.workspace) : snapshot.workspace,
    revision: snapshot.revision
  });
  try {
    const current = await read();
    if (!incoming || !proposed) return res.status(200).json(project(current));
    if (current.revision !== incoming.revision) return res.status(409).json(project(current));
    const receipts = { ...current.receipts };
    let workspace = protocol === 1 ? applyLegacyWrite(current.workspace, incoming.workspace) : proposed;
    const claim = incoming.claim;
    if (claim && (receipts[claim.source] ?? 0) < claim.last) {
      try {
        workspace = applyStudyImport(workspace, claim.changes);
      } catch {
        return res.status(413).json({ error: 'Make space in the workspace to import guest study.' });
      }
      receipts[claim.source] = claim.last;
    }
    await upsertUser(user);
    const revision = await saveUserData(user.uid, workspace, incoming.revision, receipts);
    if (revision === null) return res.status(409).json(project(await read()));
    return res.status(200).json({
      ...project({ workspace, revision }),
      ...(claim && { ack: { source: claim.source, last: claim.last } })
    });
  } catch (error) {
    console.error('Workspace storage failed', error instanceof Error ? error.name : 'unknown');
    return res
      .status(503)
      .json({ error: 'Cloud save is unavailable. Your local changes are still pending.' });
  }
}
