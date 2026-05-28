# SPEC_GAP-0461 - Read-only health request metadata label contract

## Status
Resolved with Option 1.

## Area / Module
API runtime / request metadata labels.

## Source Artifacts
- `docs/spec-gaps/SPEC_GAP-0422-api-validation-shell-payload-boundary-policy.md`
- `apps/api/src/index.mjs`

## Missing Or Conflicting Detail
Health handlers need input metadata, but live request parsing and raw payload handling remain unapproved.

## Why Codex Cannot Decide
Raw request, header, query, cookie, or body values could contain sensitive data.

## Safe Implementation Fallback
Accept only metadata labels: operation ID, method, path, request ID label, tenant ID label, and correlation ID label.

## Recommended Decision Options
1. Option 1: Accept metadata labels only and never echo raw unknown values.
2. Option 2: Parse live request objects. This is blocked.
3. Option 3: Accept arbitrary request payloads. This is unsafe.

## Selected Option
Option 1.

## Implementation Boundary
Body, headers, query, params, cookies, and raw payload snippets are rejected with PHI-safe errors.
