# Current Active Build

Status: Review

## Active phase

Phase 1 - Product UI Recovery

## Current default build unit

One full module per review cycle.

## Current module

M16 - AURA Rooming

## Current objective

Build a high-fidelity synthetic product UI for the full M16 Rooming module.

## Required M16 routes

- /app/m16/ma-rooming-cockpit
- /app/m16/telehealth-pre-rooming-panel
- /app/m16/vitals-protocol-assistant
- /app/m16/standing-order-panel
- /app/m16/final-handoff-screen

## Required M16 product experience

The user must see:
- MA rooming queue;
- intake readiness by owner and due window;
- synthetic patient cards;
- vitals/status placeholders;
- screening readiness labels;
- telehealth pre-rooming labels;
- standing-order safety boundaries;
- rooming caveats;
- source-linked handoff context from M07;
- staff-completed versus NP-decision-needed labels;
- disabled rooming completion, order, writeback, patient-message, audit, API, workflow, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter rooming visits;
- sort rooming visits;
- select synthetic visit;
- open rooming drawer;
- mark synthetic rooming item reviewed;
- assign synthetic MA owner;
- set synthetic rooming lane;
- add synthetic rooming caveat;
- mark synthetic caveat discussed;
- add synthetic handoff note;
- mark synthetic handoff section staff-verified.

## Forbidden runtime actions

- API calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- patient messaging;
- payer calls;
- identity-system calls;
- payment behavior;
- live RTLS;
- AI execution;
- vitals recording;
- screening completion;
- standing-order execution;
- telehealth identity verification;
- rooming completion;
- red-flag triage;
- clinical/billing/coding/claim/order finalization.

## Stop condition

After completing M16 as a full module, stop for review.

Do not proceed to M17 until the user approves or says "Continue with the plan."
