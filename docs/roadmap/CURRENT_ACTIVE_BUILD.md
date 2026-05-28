# Current Active Build

Status: Review

## Active phase

Phase 1 - Product UI Recovery

## Current default build unit

One full module per review cycle.

## Current module

M09 - AURA Records

## Current objective

Build a high-fidelity synthetic product UI for the full M09 Records, HIE, ADT, Diagnostics, and External Data Retrieval module.

## Required M09 routes

- /app/m09/records-retrieval-workbench
- /app/m09/adt-event-feed
- /app/m09/outside-document-summarizer
- /app/m09/missing-data-queue
- /app/m09/source-provenance-viewer

## Required M09 product experience

The user must see:
- synthetic records review cards;
- green/yellow/red/black source-readiness status;
- review lanes for retrieval readiness, ADT review, document review, missing-data review, source-provenance-ready, and human-review-needed states;
- owner assignments;
- due windows;
- outside record request labels;
- ADT source labels;
- outside document index labels;
- diagnostic source labels;
- missing-data labels;
- source provenance labels;
- NP handoff evidence labels;
- disabled external record request, record receive, ADT feed consumption, document summarization, missing-data task, provenance validation, source-summary writeback, HIE, EHR/PM, diagnostic interface, event, audit, workflow, database, writeback, and AI controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Records items;
- sort Records items;
- select synthetic record-source item;
- open Records drawer;
- mark synthetic source evidence reviewed;
- assign synthetic owner label;
- move synthetic Records lane;
- add synthetic retrieval note;
- add synthetic ADT note;
- add synthetic document note;
- add synthetic diagnostic note;
- add synthetic missing-data note;
- add synthetic provenance note.

## Forbidden runtime actions

- API calls;
- external record requests;
- record receiving;
- ADT feed consumption;
- document summarization;
- missing-data task creation;
- source provenance validation;
- HIE network calls;
- EHR/PM calls;
- diagnostic interface calls;
- event emission;
- event consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- AI execution;
- clinical/billing/coding/claim/order finalization.

## Stop condition

M09 is complete as a synthetic full module and is ready for user review.

Do not proceed to M10 until the user approves or says "Continue with the plan."
