# AURA Deterministic Test Harness

`@aura/test-harness` exports metadata-only scaffold checks for the current controlled runtime shells. It is a QA foundation package, not product functionality.

The package currently verifies that the implemented static shells for M02, M07, M08, M11, M13, M14, M15, M16, and M23:

- remain source-traced to generated contracts;
- expose exactly five source-cataloged screens and routes per implemented shell module;
- keep generated SPEC_GAP count at zero;
- render only synthetic/source metadata;
- keep actions disabled;
- keep API calls, event emission, database access, workflow routing, writeback, authorization enforcement, and high-risk healthcare behavior disabled;
- avoid PHI-like fixture keys.

It also exports a metadata-only API contract readiness report. That report confirms the OpenAPI operation inventory remains source-traceable and that `SPEC_GAP-0038` was resolved by aligning OpenAPI `SuccessEnvelope` and `ErrorEnvelope` fields with the QA-controlled technical specification.

It does **not** implement endpoint handlers, UI behavior, RBAC enforcement, audit persistence, event payload validation, workflow routing, database access, AI behavior, RTLS behavior, patient messaging, EHR/PM writeback, clinical decisions, billing/coding behavior, infection-control decisions, or payer decisions.

Run from the repository root:

```bash
pnpm --filter @aura/test-harness test
pnpm --filter @aura/test-harness build
```

Future test harness additions must stay deterministic and source-of-truth-based. If a missing behavior expectation would require guessing, create a `SPEC_GAP` rather than encoding the guess in a test.
