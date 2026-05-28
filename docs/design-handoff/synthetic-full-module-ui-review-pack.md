# Synthetic Full-Module UI Review Pack

Updated: 2026-05-28

## Purpose

This review pack summarizes the current AURA ClinicOS synthetic product UI state after the completion of the 36-module full-module UI queue.

It is a design and product review artifact. It is not runtime authority and does not authorize backend behavior.

## Current UI Status

All 36 source-backed AURA ClinicOS modules now have synthetic, product-first UI across their five primary routes, for a total of 180 source-backed routes.

The product UI is browser-visible and reviewable with:
- module-specific synthetic fixture rows or packets;
- green/yellow/red/black readiness or risk labels where applicable;
- product-first workbench layouts;
- local synthetic filtering, sorting, selection, drawer, and note/review interactions;
- route-specific panels for each of the five screens per module;
- disabled action rails for high-risk or runtime behavior;
- PHI-safe loading, empty, error, degraded, permission, and human-review states;
- developer traceability in secondary drawers or hidden review text;
- local synthetic action logs where useful.

## Recommended Figma Review Order

Review the completed synthetic product UI in this order:

1. Clinic operations spine:
   - M07 PreVisit
   - M08 FrontDesk
   - M16 Rooming
   - M17 NP Cockpit
   - M04 Work Queues
   - M03 Readiness Graph
   - M05 Panel
   - M06 Access
   - M09 Records
   - M10 Medication Sentinel

2. Revenue, quality, and care-management:
   - M11 RevCycle
   - M12 Auth
   - M13 QualityGuard
   - M15 CareOps
   - M21 Charge Integrity
   - M33 Value Studio
   - M22 Intelligence

3. Flow, infection, physical operations, and resilience:
   - M19 Command Center
   - M14 InfectionShield
   - M02 Flow RTLS
   - M20 AssetOps
   - M35 Resilience

4. Patient, virtual care, Copilot, and governance:
   - M18 Patient Concierge
   - M27 Hybrid Care
   - M23 Copilot UI
   - M24 AI Governance

5. Admin, platform, integration, data, rules, and enterprise:
   - M00 Admin Studio
   - M01 Trust
   - M25 Integration Hub
   - M26 Data Cloud
   - M28 Rules Studio
   - M29 Excellence Loop
   - M30 Service Playbooks
   - M31 Specialty Packs
   - M32 Supervision
   - M34 Developer Platform

## Product UI Quality Bar For Review

For each screen, reviewers should check:
- the first viewport reads as AURA ClinicOS product UI, not a static source-trace shell;
- the screen has a clear operational job;
- synthetic work objects are visible before source traceability;
- key statuses are represented with readable chips, cards, tables, or rails;
- disabled high-risk actions are visible but not visually dominant;
- source traceability remains available in a developer drawer, footer, or review panel;
- synthetic local interactions do not imply persistence or runtime behavior;
- mobile and desktop layouts keep task context, selected detail, and source trace understandable.

## Design System Priorities

The next Figma/design-system pass should focus on:
- a consistent AURA app shell and module navigation model;
- route tabs and compact workflow rails;
- synthetic work object cards;
- selected-item drawers;
- readiness/risk badges;
- disabled action rails;
- source trace drawers;
- metric tiles and high-density dashboards;
- task/queue tables;
- safe empty/loading/error/degraded/permission states;
- mobile stacked layouts for boards and drawers;
- visual hierarchy that separates product work from engineering traceability.

## Runtime Boundaries

The completed synthetic UI does not enable:
- API calls;
- event emission or consumption;
- database writes;
- audit persistence;
- workflow routing;
- EHR/PM writeback;
- payer calls;
- live RTLS;
- patient messaging;
- AI execution;
- clinical order creation;
- diagnosis finalization;
- coding finalization;
- charge finalization;
- claim submission;
- medical necessity decisions;
- infection-control room release;
- care-program activation;
- billing-readiness runtime behavior;
- production behavior.

## Safe Data Boundary

Use only safe labels in Figma and review artifacts:
- module IDs;
- screen IDs;
- route paths;
- operation IDs;
- event names;
- RBAC labels;
- test references;
- synthetic patient/visit/packet labels;
- owner role labels;
- readiness labels;
- risk labels;
- status labels;
- counts;
- source-reference labels;
- disabled-action labels;
- `auditRef: not_persisted`.

Do not use:
- real names;
- MRNs;
- DOBs;
- addresses;
- phone numbers;
- emails;
- payer/member IDs;
- chart IDs;
- claim IDs;
- coordinates;
- secrets;
- tokens;
- payload snippets;
- clinical free text;
- billing free text;
- AI output;
- live integration data.

## Suggested Next Product Work

After review, the safest non-runtime next steps are:
- Figma design-system consolidation;
- accessibility and responsive polish across the 36 modules;
- cross-module navigation refinement;
- representative route screenshot pack refresh;
- visual density and hierarchy pass for the clinic-operations spine;
- runtime decision packet for one narrow behavior area, if explicitly approved later.

