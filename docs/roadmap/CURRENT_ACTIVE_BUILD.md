# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M01 - AURA Trust

## Current objective

Build a high-fidelity synthetic product UI for the full M01 Trust module.

## Required M01 routes

- /app/m01/role-builder
- /app/m01/entra-group-mapping
- /app/m01/access-review-queue
- /app/m01/break-glass-console
- /app/m01/consent-roi-viewer

## Required M01 product experience

The user must see:
- synthetic Trust review cards;
- green/yellow/red/black Trust-readiness status;
- review lanes for role review, Entra mapping review, access review, break-glass review, consent/ROI review, trust-ready, and human-review-needed states;
- owner assignments;
- due windows;
- role labels;
- permission labels;
- Entra mapping labels;
- attribute-policy labels;
- access-review labels;
- consent artifact labels;
- caregiver-access labels;
- break-glass labels;
- audit-metadata labels;
- route-specific product workbenches for the role builder, Entra group mapping, access review queue, break-glass console, and consent/ROI viewer;
- disabled authentication, authorization, RBAC evaluation, ABAC evaluation, consent evaluation, caregiver-access grants, break-glass opening or closing, audit logging, audit persistence, Entra calls, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Trust review items;
- sort Trust review items;
- select synthetic Trust review item;
- open Trust drawer;
- mark synthetic Trust evidence reviewed;
- assign synthetic owner label;
- move synthetic Trust lane;
- add synthetic role note;
- add synthetic Entra mapping note;
- add synthetic access review note;
- add synthetic consent note;
- add synthetic break-glass note;
- add synthetic privacy note.

## Forbidden runtime actions

- API calls;
- Entra calls;
- identity-provider calls;
- authentication;
- authorization;
- RBAC evaluation;
- ABAC evaluation;
- RBAC enforcement;
- ABAC enforcement;
- attribute policy evaluation;
- consent evaluation;
- caregiver-access grants;
- break-glass opening or closing;
- audit event logging;
- audit persistence;
- event emission;
- event consumption;
- database writes;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- external integrations;
- patient messaging;
- role creation or update;
- permission creation or update;
- consent artifact creation or update;
- break-glass event creation;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M01 is complete as a synthetic full module and is ready for user review.

Do not proceed to M25, M26, or any other module until the user approves or says "Continue with the plan."
