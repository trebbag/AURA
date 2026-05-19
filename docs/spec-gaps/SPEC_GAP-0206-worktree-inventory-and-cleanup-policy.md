# SPEC_GAP-0206 - Worktree Inventory and Cleanup Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Worktree cleanup

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `packages/runtime-governance/src/review-readiness.mjs`

## Missing, ambiguous, or conflicting instruction
The source artifacts identify the safe cleanup, review, CI, static-shell, and runtime-activation readiness boundary for this tranche, but they do not authorize executable runtime behavior or destructive worktree operations. The missing decision is whether Codex may classify dirty files by accepted tranche group, generated controls, CI scaffolding, shell coverage, governance metadata, and ignored build artifacts without reverting or deleting accepted artifacts.

## Why Codex cannot decide
This area touches accepted build-control artifacts, review packaging, CI/security evidence, or future runtime activation. Treating review metadata as permission to activate runtime behavior would invent product, authorization, audit, clinical, billing, integration, cloud, or safety behavior. Treating cleanup as permission to reset the branch would risk deleting accepted prior-tranche artifacts.

## Safe implementation fallback
Implement Option 1 only: metadata-only cleanup policy, review-readiness evidence, decision-packet metadata, generated-control documentation, and deterministic smoke coverage.

The implementation must not use destructive git reset/checkout cleanup, delete accepted artifacts, stage commits, push branches, mutate GitHub settings, enforce RBAC/ABAC, authorize or deny real actions, persist audit records, call databases, call APIs, call identity systems, emit/consume/replay/dead-letter events, route workflows, send patient messages, write back, provision Azure resources, generate patient-like records, perform clinical/billing/infection-control/AI behavior, or implement product behavior.

## Decision options
1. Proceed with metadata-only cleanup, review-readiness, or decision-packet coverage only.
2. Keep this as documentation only and defer code or smoke coverage.
3. Activate executable runtime behavior or destructive cleanup now.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

This tranche adds static review-readiness metadata and deterministic checks only. Runtime behavior and destructive cleanup remain blocked pending a future explicit SPEC_GAP decision.
