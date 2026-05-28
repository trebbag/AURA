# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M34 - AURA Developer Platform

## Current objective

Build a high-fidelity synthetic product UI for the full M34 Developer Platform module.

## Required M34 routes

- /app/m34/developer-portal-home
- /app/m34/sdk-explorer
- /app/m34/api-key-and-environment-console
- /app/m34/sandbox-data-seeder
- /app/m34/codex-build-harness-dashboard

## Required M34 product experience

The user must see:
- synthetic Developer Platform packet cards;
- green/yellow/red/black Developer-readiness status;
- review lanes for developer portal review, SDK explorer review, environment console review, sandbox review, build harness review, developer-ready, and human-review-needed states;
- owner assignments;
- due windows;
- developer sandbox labels;
- synthetic fixture labels;
- schema registry labels;
- contract artifact labels;
- SDK build labels;
- event replay labels;
- API key and environment redaction labels;
- Codex build harness labels;
- route-specific product workbenches for Developer portal home, SDK explorer, API key and environment console, Sandbox data seeder, and Codex build harness dashboard;
- disabled API-key creation, secret display/storage, sandbox creation, fixture generation, fixture seeding, SDK generation/build, schema registration, contract publication, event replay, Codex task execution, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Developer Platform review items;
- sort Developer Platform review items;
- select synthetic Developer Platform review item;
- open Developer drawer;
- mark synthetic Developer evidence reviewed;
- assign synthetic owner label;
- move synthetic Developer lane;
- add synthetic sandbox note;
- add synthetic fixture note;
- add synthetic schema note;
- add synthetic contract note;
- add synthetic SDK note;
- add synthetic harness note.

## Forbidden runtime actions

- API calls;
- API-key creation;
- secret storage;
- secret display;
- sandbox creation;
- fixture patient generation;
- sandbox data seeding;
- SDK generation;
- SDK builds;
- schema registration;
- contract publication;
- event replay;
- event migration;
- event replay job creation;
- Codex task execution;
- Codex run persistence;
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
- EHR/PM writeback;
- model gateway calls;
- external integration calls;
- patient messaging;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- AI behavior.

## Stop condition

M34 is complete as a synthetic full module and is ready for user review.

The current build queue has no remaining queued full-module synthetic product UI modules after M34.
