# SPEC_GAP-0073 - Azure Scaffold Skeleton Validation

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M34 Developer Platform, Azure scaffold validation.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/spec-gaps/SPEC_GAP-0072-azure-deployment-identity-boundary-policy.md`
- `packages/azure-scaffold/src/index.mjs`

## Missing or conflicting detail
The repo lacks a validation-only Azure scaffold gate, but provisioning is not authorized.

## Why Codex cannot decide
Infrastructure files and deployment pipelines can mutate cloud state or expose credentials.

## Safe implementation fallback
Add a validation-only package with no IaC provisioning files and no cloud calls.

## Decision options
1. Validation-only scaffold skeleton.
2. Non-provisioning IaC draft.
3. Executable Azure provisioning.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `@aura/azure-scaffold` exports scaffold validation metadata and proves no provisioning, pipelines, secrets, or Azure API calls exist.
