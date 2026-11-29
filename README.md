# Cortex

A study notebook for computational mathematics, quantum physics, and quantum computing with 108 lectures, 26 topics, 27 study packs, and paper-based prerequisite trees.

## My Study

Mark a lecture started to put it in **In progress**. Marking it done moves it to **Recently completed**, where lectures that unlock a ready next step appear first. Star lectures and study tracks to collect them on the dashboard. Choose **Customize lists** to change their order and visibility.

Open a study card for its **Connections** page. On **Graph**, the arrow controls expand one layer in either direction. **Info** opens the same interactive lecture details beside the canvas. Use **Annotate** in the reader for handwritten or typed annotations. Existing lecture notes remain accessible in Notebook.

## Quantum simulation lessons

The open-system and tensor-network topics add eight lessons on channels, noise, Lindblad evolution, quantum trajectories, Schmidt decomposition, MPS, TEBD, and DMRG. Each includes prerequisites, a worked example, exercises, source references, and a content-specific study estimate.

Open **Explore** beside the relevant explanation or worked example in any lecture. Switch between labeled examples or use sliders and buttons to try an experiment and check your prediction. The controls work with a keyboard or touch and remain available offline.

Annotation mode hides the widgets to keep the sheet the same size and handwriting aligned. Exploration and answer state reset when you leave the lecture.

## Study a paper

Open **Paper to Tree**, upload a PDF (up to 8 MB) or supply text/Markdown/LaTeX (up to 150,000 characters), and enter your own Gemini API key. You can select a theorem by label; otherwise the model identifies the main theorem. Generation sends the paper directly from your browser to Google and uses your API quota. The key and draft stay in memory while you move between the form and result. Reloading or switching accounts clears them. Google sign-in is not required.

The client uses Gemini's [structured-output API](https://aistudio.google.com/api-reference/generate-content), with `gemini-3.5-flash-lite` as the editable default. It proposes a bounded concept graph with source evidence, explanations, examples, and exercises. Deterministic title/alias retrieval links relevant existing lectures; DFS expands their prerequisite closure, deduplicates shared lessons, rejects cycles and missing references, and orders foundations before dependent lessons. Catalog matching is conservative: unmatched concepts remain labeled AI drafts. This is local catalog search, not an internet literature search or proof verifier.

Quotes are checked against supplied text; PDF evidence and mathematical sufficiency require review. An abstract without an identifiable theorem should return a request for more material. Errors, quotas, truncation, and cancellation do not trigger automatic paid retries. General lessons reject unrelated quantum material; specialized applications stay in explicitly titled lessons.

Export a tree as JSON to reopen it offline, or add the study guide to Notebook for normal workspace persistence and sync. The raw paper and key are not included. The active result survives navigation within the current account session. Reloading opens a recovery page for saved trees. Study times estimate reading, mathematical work, and practice rather than imposing one-hour lectures; pack totals sum their actual lesson estimates.

## Develop and verify

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5173. Vite serves the local app; it does not run the Vercel API. Anonymous notes work locally without credentials. Use a Vercel development/preview environment to exercise Google sign-in and cloud sync.

```sh
npm run check          # generate content, typecheck client/API/tests, lint hooks, scan, test, build
npm run format:check
npm audit --audit-level=moderate
npm run preview        # production PWA at http://127.0.0.1:4173
```

`npm test` prepares generated content automatically. The production service worker is disabled in the development server.

The build tools temporarily use a [vendored picomatch security patch](vendor/picomatch/PATCH.md) for GHSA-fc5q-39xc-vjpf, which has no published upstream fix as of November 17, 2026. Dependency regression tests verify the installed copy and bound malicious matching attempts; npm audit cannot assess this private fork itself.

## Notes and synchronization

- Anonymous and signed-in workspaces use separate browser storage keys. Export the anonymous workspace and explicitly import it into the signed-in account to transfer it.
- Notes save to IndexedDB. Save status distinguishes local persistence, pending cloud changes, synchronization, and failures. Browser storage is not a backup; export important work from Settings.
- Cloud saves require Google identity verification and a configured Neon database. Tokens live in session storage and memory; expired/unverified sessions cannot send cloud writes. Previously verified profiles may reopen their local cache offline in the same browser session.
- Each account has one atomic JSON workspace with a server revision. Stale writes receive a conflict response; the client rebases changes against its last acknowledged snapshot. Independent note edits are preserved, competing edits produce a conflict copy, and deletion tombstones prevent stale devices from restoring deleted notes. Conflicting scalar settings use the pending local edit. Device timestamps do not order cloud commits.
- Backup import is a separate additive operation: newer-dated notes win, current preferences remain, and current deletion tombstones are respected. A quarantined corrupt cache requires an explicit backup recovery.
- Workspaces are limited to 3.5 MB, with additional per-field and drawing limits. Export/archive old drawings before exceeding the limit.

## Reading and annotations

Reading mode reflows to the screen. Annotation mode uses a fixed coordinate system with **Fit page** / **Actual size** controls, keeping ink anchored while its display scales. The saved drawing's `visualization.version` selects the corresponding lecture and dependency graph. Existing drawings can open editions 1–6, and new lecture annotations use edition 7. Use **Read the corrected edition** to open the latest text alongside an older drawing's retained edition. The client and API share [the ink validator](./shared/ink.ts).

Scratchpad drawings retain their stored dimensions across screen changes. Undo/redo covers strokes and typed annotations. Pen/mouse drawing and touch scrolling are separate; physical stylus and installed Safari/Android testing remain release checks.

## Offline use

After the production service worker finishes caching, bundled lectures, references, math fonts, navigation, and local notes are available offline. Google sign-in, cloud synchronization, and external papers/PDF viewers require a network connection. App updates are prompted and local writes must finish before reload. Clearing site data removes local notes and cached assets.

## Deployment

Copy `.env.example` into your private environment. Never put database credentials in `VITE_*` variables. Configure matching Google web client IDs and authorized origins. Run the explicit database migration before deploying this API; request handlers never create tables.

Read [the rollout and recovery runbook](notes/CLEANUP_IMPLEMENTATION.md) before release. In particular, old public Blob copies require a separate inventory and controlled removal. Removing the old writer does not remove previously published objects.

## Repository boundaries

- `shared/`: validated workspace and drawing contracts, migration and merge rules.
- `src/lib/workspaceSession.ts`: account-owned persistence and sync lifecycle.
- `src/components/ink/`: shared annotation history and tools.
- `src/lib/curriculumData.ts`: full lecture content; the generated catalog supplies lightweight navigation metadata.
- `api/`: Google verification and authenticated revisioned workspace API. The obsolete curriculum write endpoint returns 410.
- `migrations/` and `scripts/migrate.ts`: explicit, additive database preparation.
- `content-manifest.json`: the reference-shelf allowlist, including the session practice setup. Personal notes and path files stay local.

Tests verify data boundaries, database revision statements, account lifecycle, graph invariants, rendering, and content structure. The [practice setup](./SETUP.md) includes a runnable Rust statevector example for small study circuits.
