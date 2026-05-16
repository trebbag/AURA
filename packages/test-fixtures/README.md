# Synthetic Test Fixtures

`@aura/test-fixtures` exposes source-traceable, synthetic-only fixture metadata for the first AURA reference clinic build step.

The package currently models only:

- the reference four-NP primary-care site;
- one MA per NP;
- the 30-minute default visit-slot assumption;
- the autonomous owner NP and three non-autonomous NPs requiring collaborating-physician chart review;
- metadata-only scenario keys for AWV/IPPE, TCM, chronic follow-up, telehealth, respiratory-risk, procedure, RPM, non-autonomous NP chart review, auth-denial review, and dirty-room block.

It does **not** implement product behavior. It does not compute readiness, route workflow, enforce RBAC, access a database, emit events, send patient messages, perform EHR/payer writeback, or make clinical, billing, coding, medical-necessity, infection-control, supervision, authorization, or room-release decisions.

Run the package checks from the repo root:

```bash
pnpm --filter @aura/test-fixtures test
pnpm --filter @aura/test-fixtures build
```

Future packages may import these fixtures for deterministic tests, but any new fixture field or scenario expectation must trace to a source-of-truth artifact. If the source artifacts do not specify the behavior, create a `SPEC_GAP` instead of inventing functionality.
