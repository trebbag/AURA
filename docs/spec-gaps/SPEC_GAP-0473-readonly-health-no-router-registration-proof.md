# SPEC_GAP-0473 - Read-only health no-router registration proof

## Status
Resolved with Option 1.

## Area / Module
API runtime / router guard.

## Source Artifacts
- `apps/api/src/index.mjs`
- `apps/api/src/api-stubs-smoke.mjs`

## Missing Or Conflicting Detail
The handler map must not imply router registration.

## Why Codex Cannot Decide
Router registration changes the API from import-only code to executable request handling.

## Safe Implementation Fallback
Keep handler descriptors marked `registeredInRouter: false`.

## Recommended Decision Options
1. Option 1: Add router-registration false flags and smoke checks.
2. Option 2: Add router or controller registration. This is blocked.
3. Option 3: Omit router status. This is weaker.

## Selected Option
Option 1.

## Implementation Boundary
No Express, NestJS, Fastify, controller, router, or middleware binding may be added.
