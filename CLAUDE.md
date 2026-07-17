# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This project uses `bun` (see `bun.lock`).

- `bun install` — install dependencies
- `bun run dev` — start the dev server (http://localhost:3000)
- `bun run build` — production build
- `bun run start` — run the production build
- `bun run typecheck` — `tsc --noEmit`

There is no lint script and no test suite configured.

## Architecture

Minimal kanban-style issue tracker (Next.js 15 App Router, React 19). All state lives in a single **in-memory store** on the server — there is no database, so all data resets on server restart.

- `lib/types.ts` — the `Issue` and `Status` types, and the ordered `STATUSES` list (`backlog` → `todo` → `in_progress` → `done`) that drives column rendering everywhere.
- `lib/store.ts` — `IssueStore`, a `Map`-backed singleton (`store`) holding all issues. Persisted across dev hot-reloads via `globalThis.__issueStore`. Handles ordering: each issue has an `order` field scoped to its `status` column, and `nextOrder()`/`reorder()` keep per-column ordering consistent. This is the single source of truth — all API routes are thin wrappers around it.
- `app/api/issues/route.ts`, `app/api/issues/[id]/route.ts`, `app/api/columns/[status]/reorder/route.ts` — REST endpoints over the store (see `README.md` for the request/response shapes). Route handlers receive `params` as a `Promise` (Next 15 async params convention).
- `components/Board.tsx` — the only stateful client component; owns the `issues` array, fetches from the API on mount, and derives per-column arrays (`byStatus`) via `useMemo`. Drag-and-drop is built on `@dnd-kit`: `handleDragOver` optimistically moves an issue between columns in local state, `handleDragEnd` computes the final per-column order and PATCHes/PUTs it back to the server. `Column` and `IssueCard` are presentational children (`Column` is a dnd-kit droppable/sortable container, `IssueCard` is a sortable item with a status `<select>`).
- Client-server sync is optimistic: local state is updated immediately, then persisted via `fetch` calls in the small `api()` helper in `Board.tsx`; there's no rollback on failure.

When adding new issue fields or statuses, update `lib/types.ts` first (the `STATUSES` array and `Issue` interface), since both the store and every UI component derive from it.
