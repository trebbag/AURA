# Current Active Build

Status: Review

## Active phase

Phase 5 - Admin, platform, and enterprise UI

## Current default build unit

One full module per review cycle.

## Current module

M32 - AURA Supervision

## Current objective

Build a high-fidelity synthetic product UI for the full M32 Supervision module.

## Required M32 routes

- /app/m32/supervision-assignment-board
- /app/m32/chart-review-queue
- /app/m32/medical-director-oversight-console
- /app/m32/credentialing-and-payer-enrollment-tracker
- /app/m32/scope-policy-matrix

## Required M32 product experience

The user must see:
- synthetic Supervision packet cards;
- green/yellow/red/black Supervision-readiness status;
- review lanes for assignment review, chart review queue, medical director review, credentialing review, scope policy review, supervision-ready, and human-review-needed states;
- owner assignments;
- supervision due windows;
- NP supervision labels;
- collaborator labels;
- chart-review labels;
- credentialing labels;
- payer enrollment labels;
- scope policy labels;
- collaboration agreement labels;
- medical director oversight labels;
- route-specific product workbenches for Supervision assignment board, Chart review queue, Medical Director oversight console, Credentialing and payer enrollment tracker, and Scope policy matrix;
- disabled supervision assignment, chart-review routing, chart-review completion, medical director signoff, credentialing mutation, payer enrollment mutation, scope-policy enforcement, legal-conclusion, API, audit, event, database, workflow, writeback, external-integration, patient-message, clinical, billing, infection-control, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Supervision review items;
- sort Supervision review items;
- select synthetic Supervision review item;
- open Supervision drawer;
- mark synthetic Supervision evidence reviewed;
- assign synthetic owner label;
- move synthetic Supervision lane;
- add synthetic assignment note;
- add synthetic chart-review note;
- add synthetic credentialing note;
- add synthetic scope-policy note;
- add synthetic oversight note.

## Forbidden runtime actions

- API calls;
- supervision assignment;
- chart-review routing;
- chart-review completion;
- medical director signoff;
- credentialing mutation;
- payer enrollment mutation;
- scope-policy enforcement;
- legal conclusions;
- payer calls;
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

M32 is complete as a synthetic full module and is ready for user review.

Do not proceed to M34 or any other module until the user approves or says "Continue with the plan."
