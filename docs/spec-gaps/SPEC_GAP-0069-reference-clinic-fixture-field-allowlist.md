# SPEC_GAP-0069 - Reference Clinic Fixture Field Allowlist

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, synthetic fixture governance.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `packages/test-fixtures/src/index.mjs`

## Missing or conflicting detail
Fixture expansion needs field boundaries before generating any new synthetic records.

## Why Codex cannot decide
Unbounded fixture fields could introduce PHI-like identifiers, clinical text, billing text, external IDs, or unsourced scenario assumptions.

## Safe implementation fallback
Define a source-backed reference-clinic field allowlist only.

## Decision options
1. Metadata-only fixture field allowlist.
2. Generate synthetic records from allowlisted fields.
3. Seed fixture records.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `referenceClinicFixtureFieldAllowlist` declares allowed labels and forbidden sensitive fields; it creates no patient fixtures and persists nothing.
