# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M00 - AURA Admin Studio

## Current objective

Build a high-fidelity synthetic product UI for the full M00 Admin Studio module.

## Required M00 routes

- /app/m00/tenant-setup-wizard
- /app/m00/feature-flag-matrix
- /app/m00/rule-pack-publish-flow
- /app/m00/configuration-diff-viewer
- /app/m00/environment-readiness-board

## Required M00 product experience

The user must see:
- synthetic Admin Studio review cards;
- green/yellow/red/black admin-readiness status;
- review lanes for tenant setup, feature flags, rule packs, configuration diffs, environment readiness, admin-ready, and human-review-needed states;
- owner assignments;
- due windows;
- tenant setup labels;
- site labels;
- service-line labels;
- care-pod labels;
- feature-flag labels;
- configuration-profile labels;
- policy-version labels;
- role-bundle labels;
- environment-readiness labels;
- route-specific product workbenches for the tenant setup wizard, feature flag matrix, rule-pack publish flow, configuration diff viewer, and environment readiness board;
- disabled tenant/site/service-line/care-pod creation, feature-flag mutation, configuration publishing, policy approval, role-bundle mutation, environment-readiness mutation, audit, event, database, workflow, writeback, external-integration, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Admin Studio review items;
- sort Admin Studio review items;
- select synthetic Admin Studio review item;
- open Admin Studio drawer;
- mark synthetic Admin Studio evidence reviewed;
- assign synthetic owner label;
- move synthetic Admin Studio lane;
- add synthetic tenant note;
- add synthetic feature-flag note;
- add synthetic configuration note;
- add synthetic policy note;
- add synthetic role-bundle note;
- add synthetic environment note.

## Forbidden runtime actions

- API calls;
- tenant creation;
- site creation;
- service-line creation;
- care-pod creation;
- feature-flag mutation;
- configuration-profile publishing;
- policy approval;
- role-bundle mutation;
- autopilot feature enablement;
- environment readiness mutation;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- external integrations;
- patient messaging;
- RBAC enforcement;
- ABAC enforcement;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M00 is complete as a synthetic full module and is ready for user review.

Do not proceed to M01, M25, or any other module until the user approves or says "Continue with the plan."
