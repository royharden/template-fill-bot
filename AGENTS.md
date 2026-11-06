# Agent instructions: template-fill-bot (inner product repo)

Start at [START.md](START.md). Identity, ownership, and remaining limits are in [docs/PHASE-B-HANDOFF.md](docs/PHASE-B-HANDOFF.md).

This is the product repository for logical project `bolt-template-fill-bot`. The outer shell in the parent directory holds plans, STATUS, and agent notes. It is not this Git repository. Older outer text that says this repo has no remote is historical. Do not push, change `origin`, or initialize another repository. Do not copy private transcripts, credentials, or `.chatexports` into this tree. Exact-session autosave writes HTML and Markdown to the outer shell `C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\template-fill-bot\.chatexports`. This Factory seat also writes the same session to `C:\Users\Roy Harden\OneDrive\PJ-OD\SoftwareFactory\.chatexports`.

## Current work

The local activation slice is `gdl19-activation-001`. Its report is SoftwareFactory `.agent-work/parts89/GDL19-template-fill-bot/REPORT.md`. Phase B work `template-fill-phase-b-001` is the short handoff in `docs/PHASE-B-HANDOFF.md`. Hands, Seats, PracticeHub, and SeniorSocial are outside this project.

The 2026-10-24 Dirty Mode paragraph below stays historical construction policy. This slice ran a local install, `npm ci`, typecheck, lint, test, and build. It does not relabel older unverified records. It does not authorize `npm run eval`, heldout runs, live or paid model calls, Deno deploy, Supabase, browser gold, or a dev server.

## Commands

Node >= 22.13. From a clean install: `npm ci`, then `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`. Reserve a host port through agent-ports before any dev server.

Product rules (always):
- Agreement files (Markdown, DOCX) contain only locked library text and validated values. No model-written
  document text, ever. Raw source quotes live only in `provenance.json` and the review UI.
- Clause, frame and jurisdiction content is self-authored and illustrative ("invented example values, not any real
  law"; "draft, not legal advice"). Never copy template or clause text from other repos or publications.
- `content/library.lock.ts` is regenerated only by `npm run lock` after a deliberate content change; nothing
  auto-relocks at runtime. The committed UNLOCKED sentinel makes rendering fail closed (`library_unlocked`).
- Source stays erasable TypeScript: no `enum`, `namespace` or parameter properties; `import type` for types;
  explicit `.ts`/`.tsx` extensions on every relative import.
- Browser code imports the core only through `src/core/index.ts`; never `providers/` or `callledger/`. The gate
  (`fillkit/gate/`) never imports `select.ts`, `segments.ts`, `renderMarkdown.ts` or `docx/writeDocx.ts`.
- Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` carry the `VITE_` prefix. No real personal data in fixtures.

Dirty Mode (2026-10-24, this app only, historical): source is written but nothing is installed, built, tested, run, migrated or
deployed. Static checks only: `node scripts/syntax-check.mjs [files]`. Every unverified item is recorded in
`docs/DEFERRED-VALIDATION.md`. The integrator commits; this repo has no remote and is never pushed.

Layout: the authoritative plan is the outer shell's `PLAN.md` (section 3.2). Canonical pure TS lives in
`supabase/functions/_shared/` (`content/`, `fillkit/`, later `docx/`, `evalkit/`, `providers/`, `callledger/`,
`rulings/`); `src/core/index.ts` is the browser facade; tests are in `tests/{unit,gate,contract,eval}`.

<!-- xexport-auto:begin -->
## Chat autosave

Export at session start, after each completed batch or child handoff, before final
reporting, and at the next available execution step when the last verified export
is older than 10 minutes (configurable). On a user status request, refresh if stale.

    xexport current --source <claude|codex|cursor|grok|antigravity> --session-id "<exact own session id>" \
        --format both --mode append --out "C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\template-fill-bot\.chatexports"

    xexport current --source <claude|codex|cursor|grok|antigravity> --session-id "<exact own session id>" \
        --format both --mode append --out "C:\Users\Roy Harden\OneDrive\PJ-OD\SoftwareFactory\.chatexports"

- Session id: `CODEX_THREAD_ID` (Codex), `CURSOR_CONVERSATION_ID` (Cursor),
  `CLAUDE_CODE_SESSION_ID` (Claude Code), `GROK_SESSION_ID` (Grok),
  `ANTIGRAVITY_CONVERSATION_ID` (Antigravity). Do not use recency when an ID is absent.
- Verify the returned session ID on every result, including "Up to date"; exit 0
  alone is insufficient. On missing/mismatched identity, preserve existing exports,
  stop this path, inspect only the intended session metadata, and report the failure.
  Never use `--mode replace` to repair identity.
- Add `--callsign "<your callsign>"` for your own main session if assigned. A callsign
  affects labeling only. Fresh-context child exports use their own opening assignment.
  Full-history child exports preserve and label inherited context; they use neutral
  `Codex_Sub` labeling when the child's assignment cannot be separated from copied history.
- `--mode append` re-parses and re-renders the whole transcript with shrink/fidelity
  guards. It is not literal line appending; unchanged content is a no-op. Preserve
  guard warnings verbatim, protected originals, and any companion's provenance.
- For children, require xexport **0.2.2+** on Codex. Parent-driven export is:
  `xexport subagents --source <claude|codex|cursor|grok|antigravity> --session-id "<exact parent id>" --format both --mode append --out "C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\template-fill-bot\.chatexports"`.
  Repeat that command with `--out "C:\Users\Roy Harden\OneDrive\PJ-OD\SoftwareFactory\.chatexports"` for the Factory copy.
  Codex discovery includes direct children only; run again for each child with
  children of its own. Verify each returned ID against the explicitly linked child.
- Native Codex children may self-export when runtime `CODEX_THREAD_ID` matches
  metadata `payload.id` and the rollout filename. Metadata `session_id` and runtime
  `CODEX_SESSION_ID` can identify the parent. If the runtime ID is inherited/missing,
  have the parent use the verified exact child thread ID. Before 0.2.2, even an exact
  child ID is unsafe: report the unsupported path instead of attempting the write.
- Claude/Cursor children without a verified independent identity rely on their
  parent/hook; do not run `current` with an inherited parent ID and a child's callsign.
- Preserve parent/child last-success times, pending failures, and next freshness
  checkpoint in existing task status/handoff notes across compaction. Update success
  only after verification; report stale/failed children on status requests. This is
  execution policy, not authorization to install a watcher or scheduled automation.
- A receipt path you quote to another agent is a location, not permission to read it:
  transcripts hold the user's prompts and tool output.
- Exports are folders under `.chatexports\html\`. To read one, yours or another
  agent's, follow the `xexport-read` skill: page map in `index.html` first, then the
  `page-NNN.html` files, each sized for one read. Add `--format both` to also keep a
  single-file Markdown copy.
<!-- xexport-auto:end -->
