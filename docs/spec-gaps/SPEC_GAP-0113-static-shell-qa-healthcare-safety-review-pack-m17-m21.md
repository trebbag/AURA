# SPEC_GAP-0113 - Static Shell QA and Healthcare Safety Review Pack for M17-M21

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
QA and healthcare safety review for M17-M21 static-shell tranche.

## Source artifacts reviewed
- `AGENTS.md`
- `.agents/skills/qa-acceptance/SKILL.md`
- `.agents/skills/healthcare-safety-review/SKILL.md`
- M17-M21 static shell SPEC_GAPs

## Missing or conflicting detail
The tranche touches high-risk clinical, patient communication, command-center, infection-control-adjacent asset, and revenue-cycle surfaces, so review evidence is required.

## Why Codex cannot decide
Healthcare safety review must remain explicit when static shells contain high-risk domain labels.

## Safe implementation fallback
Use smoke tests and ledger notes to prove all behavior remains disabled and synthetic-only.

## Decision options
1. Static QA/healthcare safety review pack.
2. Runtime healthcare workflow tests.
3. Skip review.

## Recommended option
Option 1.

## Resolution
Adopt option 1. QA and healthcare safety evidence is limited to static metadata, disabled-boundary assertions, smoke tests, and full workspace gates.

