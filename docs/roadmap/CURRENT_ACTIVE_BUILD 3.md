# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M25 - AURA Integration Hub

## Current objective

Build a high-fidelity synthetic product UI for the full M25 Integrate module.

## Required M25 routes

- /app/m25/integration-hub
- /app/m25/fhir-mapping-viewer
- /app/m25/hl7-v2-feed-monitor
- /app/m25/x12-transaction-dashboard
- /app/m25/rtls-adapter-console

## Required M25 product experience

The user must see:
- synthetic integration package cards;
- green/yellow/red/black integration-readiness status;
- review lanes for integration review, FHIR mapping review, HL7 feed review, X12 review, RTLS adapter review, integration-ready, and human-review-needed states;
- owner assignments;
- due windows;
- connection metadata labels;
- adapter labels;
- mapping-profile labels;
- FHIR labels;
- HL7 labels;
- X12 labels;
- RTLS labels;
- webhook labels;
- sync-job labels;
- dead-letter labels;
- integration-error labels;
- route-specific product workbenches for the integration hub, FHIR mapping viewer, HL7 v2 feed monitor, X12 transaction dashboard, and RTLS adapter console;
- disabled FHIR API calls, HL7 message processing, X12 transaction processing, RTLS adapter calls, dead-letter replay, EHR writeback, credential use, API, audit, event, database, workflow, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter integration review items;
- sort integration review items;
- select synthetic integration review item;
- open integration drawer;
- mark synthetic integration evidence reviewed;
- assign synthetic owner label;
- move synthetic integration lane;
- add synthetic connection note;
- add synthetic mapping note;
- add synthetic FHIR note;
- add synthetic HL7 note;
- add synthetic X12 note;
- add synthetic RTLS note.

## Forbidden runtime actions

- API calls;
- FHIR API calls;
- HL7 message processing;
- X12 transaction processing;
- RTLS adapter calls;
- dead-letter replay;
- EHR/PM writeback;
- credential use;
- external integration calls;
- authentication;
- authorization;
- RBAC enforcement;
- ABAC enforcement;
- audit event logging;
- audit persistence;
- event emission;
- event consumption;
- database writes;
- workflow routing;
- patient messaging;
- connection mutation;
- adapter execution;
- mapping profile publication;
- webhook subscription mutation;
- sync-job execution;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M25 is complete as a synthetic full module and is ready for user review.

Do not proceed to M26, M28, or any other module until the user approves or says "Continue with the plan."
