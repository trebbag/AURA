# Current Active Build

Status: Review

## Active phase

Phase 4 - Patient, virtual care, and AI UI

## Current default build unit

One full module per review cycle.

## Current module

M23 - AURA Copilot UI

## Current objective

Build a high-fidelity synthetic product UI for the full M23 AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation module.

## Required M23 routes

- /app/m23/copilot-panel
- /app/m23/agent-run-inspector
- /app/m23/prompt-registry
- /app/m23/tool-approval-queue
- /app/m23/rag-source-viewer

## Required M23 product experience

The user must see:
- synthetic Copilot review cards;
- green/yellow/red/black Copilot-readiness status;
- review lanes for draft review, run-trace review, source review, tool review, RAG source review, prompt review, copilot-ready, and human-review-needed states;
- owner assignments;
- due windows;
- prompt template labels;
- source evidence labels;
- model policy labels;
- tool policy labels;
- human-review labels;
- safety-gate labels;
- draft-placeholder labels;
- route-specific product workbenches for Copilot panel, agent run inspector, prompt registry, tool approval queue, and RAG source viewer;
- disabled model gateway, Azure OpenAI, RAG retrieval, prompt execution, tool execution, agent run, AI output generation, approval, rejection, prompt publication, model evaluation, hallucination/bias/drift detection, event, audit, database, workflow, writeback, patient-message, clinical, billing, and legal/financial conclusion controls;
- local synthetic action log;
- developer traceability as a secondary drawer.

## Allowed local synthetic actions

- filter Copilot review items;
- sort Copilot review items;
- select synthetic Copilot review item;
- open Copilot drawer;
- mark synthetic Copilot evidence reviewed;
- assign synthetic owner label;
- move synthetic Copilot lane;
- add synthetic prompt note;
- add synthetic source note;
- add synthetic tool note;
- add synthetic safety note;
- add synthetic human-review note.

## Forbidden runtime actions

- API calls;
- model gateway calls;
- Azure OpenAI calls;
- RAG retrieval;
- prompt execution;
- tool execution;
- agent runs;
- AI output generation;
- risk classification;
- confidence calculation;
- source attribution execution;
- output approval or rejection execution;
- prompt version publication;
- model evaluation;
- hallucination detection;
- bias or drift detection;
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

M23 is complete as a synthetic full module and is ready for user review.

Do not proceed to M24, M00, or any other module until the user approves or says "Continue with the plan."
