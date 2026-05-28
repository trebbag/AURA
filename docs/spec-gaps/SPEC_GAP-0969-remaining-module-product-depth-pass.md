# SPEC_GAP-0969: Remaining Module Product Depth Pass

## Title

Remaining module product-depth pass for synthetic vertical slices.

## Area / Module

M00, M01, M02, M18, M20, and M22-M35 product UI vertical slices.

## Source Artifact(s)

- `AGENTS.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `docs/spec-gaps/SPEC_GAP-0968-remaining-module-product-vertical-slices.md`
- `apps/web/src/remaining-module-vertical-slices.mjs`

## Missing Or Conflicting Detail

The remaining-module vertical slices were product-first but still used a shared broad pattern for their operating spine and workstreams. The source artifacts define module routes and screen identities, but they do not yet provide full executable workflows, live data models, permission behavior, audit behavior, integrations, or module-specific operational algorithms for every remaining module.

## Why Codex Cannot Decide

Fully implementing live module behavior would require product decisions, permission models, data contracts, audit rules, integration behavior, clinical/billing/infection-control safety review, and backend persistence that are outside the currently approved scope. Codex can safely improve the browser-visible product fidelity only if the output remains synthetic, source-backed, local, and non-executable.

## Safe Implementation Fallback

Implement a module-specific product-depth layer using fixture-safe labels only:

- module-specific product briefs;
- primary user/persona labels;
- readiness domains;
- synthetic workstreams;
- workflow stage labels;
- product cards and local selection;
- disabled action rails;
- collapsed developer traceability.

Keep all data synthetic and PHI-safe. Preserve the existing route contracts and source traceability. Do not activate APIs, persistence, auth/RBAC enforcement, audit persistence, events, workflow routing, database access, external calls, writeback, patient messaging, AI execution, clinical decisions, billing/coding/claim behavior, medical necessity, care denial, infection-control automation, security execution, infrastructure provisioning, or production behavior.

## Recommended Decision Options

1. **Option 1: Synthetic product-depth pass only.** Improve module-specific product fidelity and reviewability while keeping runtime side effects disabled.
2. Option 2: Pause for detailed module-by-module product specifications before changing the UI further.
3. Option 3: Begin live runtime implementation for one remaining module.

## Recommended Option

Option 1.

## Status

Resolved with Option 1. The remaining modules now render module-specific synthetic product surfaces with primary users, readiness domains, stage flows, workstreams, disabled actions, and source traceability preserved in the developer drawer. No runtime behavior or production behavior is implemented.
