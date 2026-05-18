# SPEC_GAP-0107 - Static Shell Healthcare Safety Boundaries for M17-M21

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Healthcare safety boundaries for M17-M21 static shells.

## Source artifacts reviewed
- `AGENTS.md`
- `.agents/skills/healthcare-safety-review/SKILL.md`
- M17-M21 static shell SPEC_GAPs

## Missing or conflicting detail
The new shells touch clinical, patient communication, operational optimization, infection-control-adjacent asset handling, and revenue-cycle surfaces.

## Why Codex cannot decide
Without explicit disabled-boundary text, static shells could be mistaken for workflows.

## Safe implementation fallback
Render disabled-boundary metadata and disabled controls only.

## Decision options
1. Static disabled-boundary metadata only.
2. Implement healthcare workflows.
3. Hide safety boundaries.

## Recommended option
Option 1.

## Resolution
Adopt option 1. M17-M21 shells include disabled-boundary metadata and do not implement clinical, communication, optimization, asset, billing, audit, workflow, writeback, or product behavior.

