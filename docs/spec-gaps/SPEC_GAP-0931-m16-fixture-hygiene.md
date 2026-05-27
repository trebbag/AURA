# SPEC_GAP-0931 - M16 Fixture Hygiene

## Status
Resolved with Option 1.

## Area / Module
M16 Rooming synthetic data safety.

## Source Artifacts
- `AGENTS.md`
- `apps/web/src/m16-m17-synthetic-workflows.mjs`
- `apps/web/src/rooming-shells-smoke.mjs`

## Missing Or Conflicting Detail
M16 examples can easily drift into patient-like or clinical free-text examples.

## Safe Implementation Fallback
Use labels only: synthetic visit labels, module/screen/route IDs, owner role labels, readiness labels, status labels, source references, counts, and disabled-action labels.

## Recommended Decision Options
1. Option 1: Enforce fixture hygiene with smoke assertions and label-only examples.
2. Option 2: Add realistic patient-like rooming examples. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
No patient names, MRNs, DOBs, addresses, phone/email, external IDs, payer IDs, claim IDs, diagnosis text, medication text, clinical free text, billing text, AI output, secrets, tokens, coordinates, or payload snippets.
