# SPEC_GAP-0941 - M17 Fixture Hygiene

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit synthetic data safety.

## Source Artifacts
- `AGENTS.md`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/np-cockpit-shells-smoke.mjs`

## Safe Implementation Fallback
Use synthetic labels only and run smoke assertions to prevent patient-like data, clinical free text, billing text, AI output, secrets, or payload snippets.

## Recommended Decision Options
1. Option 1: Enforce label-only synthetic M17 fixtures.
2. Option 2: Add realistic clinical agenda text or patient-like examples. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No patient names, MRNs, DOBs, addresses, phone/email, external IDs, payer IDs, claim IDs, diagnosis text, medication text, clinical free text, billing text, AI output, secrets, tokens, coordinates, or payload snippets.
