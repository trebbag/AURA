# SPEC_GAP-0071 - Synthetic Fixture Privacy Hygiene Gate

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, synthetic fixture privacy gate.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/spec-gaps/SPEC_GAP-0069-reference-clinic-fixture-field-allowlist.md`
- `packages/test-fixtures/src/fixtures-smoke.mjs`

## Missing or conflicting detail
Fixture metadata needs a deterministic privacy hygiene gate before any future fixture expansion.

## Why Codex cannot decide
Synthetic data that resembles PHI or real identifiers is prohibited.

## Safe implementation fallback
Add smoke assertions for forbidden fields and no persistence.

## Decision options
1. Deterministic privacy hygiene gate.
2. Generate broader synthetic fixtures.
3. Seed fixture data.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `validateSyntheticFixturePrivacyHygiene` checks forbidden metadata keys and confirms no patient fixtures, seeds, persistence, or product behavior.
