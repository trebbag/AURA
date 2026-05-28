# Current Active Build

Status: Review

## Active phase

Phase 4 - Patient, virtual care, and AI UI

## Current default build unit

One full module per review cycle.

## Current module

M24 - AURA AI Governance

## Current objective

Build a high-fidelity synthetic product UI for the full M24 AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence module.

## Required M24 routes

- /app/m24/ai-governance-console
- /app/m24/model-registry
- /app/m24/bias-drift-monitor
- /app/m24/human-override-audit
- /app/m24/regulatory-boundary-board

## Required M24 product experience

The user must see:
- synthetic Govern review cards;
- green/yellow/red/black governance-readiness status;
- review lanes for governance review, registry review, bias/drift review, override audit review, boundary review, evidence review, govern-ready, and human-review-needed states;
- owner assignments;
- due windows;
- model-card labels;
- risk assessment labels;
- bias/drift labels;
- evidence-pack labels;
- regulatory-boundary labels;
- AI incident labels;
- human-review labels;
- route-specific product workbenches for AI governance console, model registry, bias/drift monitor, human override audit, and regulatory boundary board;
- disabled model-governance execution, model-registry mutation, bias/drift evaluation, evidence-pack generation, regulatory conclusion, AI incident logging, model evaluation, compliance-system, event, audit, database, workflow, writeback, patient-message, clinical, billing, and legal/financial conclusion controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Govern review items;
- sort Govern review items;
- select synthetic Govern review item;
- open Govern drawer;
- mark synthetic Govern evidence reviewed;
- assign synthetic owner label;
- move synthetic Govern lane;
- add synthetic model-card note;
- add synthetic risk note;
- add synthetic bias/drift note;
- add synthetic evidence note;
- add synthetic boundary note;
- add synthetic incident note.

## Forbidden runtime actions

- API calls;
- model governance execution;
- model registry mutation;
- bias or drift evaluation;
- evidence pack generation;
- regulatory conclusions;
- AI incident logging;
- AI behavior;
- model evaluation;
- model gateway calls;
- external compliance calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- patient messaging;
- clinical/billing/coding/claim/order finalization;
- medical necessity decisions;
- infection-control overrides;
- final financial or legal conclusions.

## Stop condition

M24 is complete as a synthetic full module and is ready for user review.

Do not proceed to M00, M01, or any other module until the user approves or says "Continue with the plan."
