# SPEC_GAP-0354 - Review Package Sensitive Content Scan

## Status
Resolved - option 1 adopted on 2026-05-19

## Area / module
Post-Spree 327 review packaging / review-package sensitive content scan

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `docs/generated/spec-index.md`
- `docs/generated/SPEC_GAPS.md`
- `packages/runtime-governance/src/post-spree327-review-packaging.mjs`
- `packages/test-harness/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The source artifacts authorize review packaging from the Spree 327 checkpoint, but they do not authorize staging, committing, pushing, PR creation, branch splitting, destructive cleanup, dependency upgrades, GitHub settings mutation, executable runtime behavior, or product behavior.

## Why Codex cannot decide
This tranche prepares human-review evidence for a large accepted dirty worktree. Treating review packaging as permission to stage files, mutate git history, create PRs, change repository settings, activate runtime behavior, or delete accepted artifacts would exceed the approved lane and could overstate scaffold/readiness work as implemented product capability.

## Safe implementation fallback
Implement Option 1 only: metadata-only review packaging, static evidence summaries, review command packs, guardrail checks, generated-control freshness evidence, subsystem review packs, and human-review handoff material.

The implementation must not use destructive git reset/checkout cleanup, delete accepted artifacts, stage commits, push branches, open PRs, split branches, mutate GitHub settings, upgrade dependencies, enforce RBAC/ABAC, authorize or deny real actions, persist audit records, call databases, call APIs, call identity systems, emit/consume/replay/dead-letter events, route workflows, send patient messages, write back, provision Azure resources, generate patient-like records, perform clinical/billing/infection-control/AI behavior, or implement product behavior.

## Decision options
1. Proceed with metadata-only review packaging and deterministic evidence/guardrail checks only.
2. Keep this item as documentation only and defer code or smoke coverage.
3. Treat review packaging as permission to stage, commit, push, create PRs, mutate settings, delete artifacts, upgrade dependencies, or activate runtime behavior.

## Recommended option
Option 1.

## Resolution
Adopt option 1.

Spree 346 adds review-packaging metadata and deterministic guardrail evidence only. Staging, commit, push, PR creation, branch splitting, destructive cleanup, dependency changes, GitHub settings mutation, runtime activation, and product behavior remain blocked pending a separate explicit request or future SPEC_GAP decision.
