# SPEC_GAP-0068 - Event Dead-Letter Replay Preview Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M26 Data, M34 Developer Platform, future dead-letter/replay tooling.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/spec-gaps/SPEC_GAP-0047-audit-replay-dead-letter-policy.md`
- `docs/spec-gaps/SPEC_GAP-0065-event-runtime-activation-prerequisite-policy.md`

## Missing or conflicting detail
Dead-letter and replay evidence labels are needed, but records, queues, replay jobs, and handlers are not authorized.

## Why Codex cannot decide
Replay and dead-letter behavior can reprocess regulated events and affect workflows.

## Safe implementation fallback
Add PHI-safe dry-run planning metadata only.

## Decision options
1. Dead-letter/replay preview policy only.
2. Synthetic-only replay planner.
3. Executable replay/dead-letter runtime.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `planEventDeadLetterReplayPreview` returns labels only and creates no records, jobs, envelopes, handlers, or side effects.
