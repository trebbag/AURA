# SPEC_GAP-0040 - Event Payload Validation Failure Policy

## Status
Resolved

## Area / module
M02, M14, M15, M23, M25, M26, M34 - event contracts, event integration, event envelope storage, and replay tooling

## Source artifacts reviewed
- `AGENTS.md`
- `docs/decisions/2026-05-17-event-name-canonicalization.md`
- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`
- `docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md`
- `docs/generated/build-ledger.md`
- `packages/events/src/index.mjs`

## Missing, ambiguous, or conflicting instruction
The event catalog now exposes canonical event names and JSON schemas, and `SPEC_GAP-0034` through `SPEC_GAP-0037` are resolved. The next queued build-order item is runtime event payload validation, but the source artifacts do not yet specify the runtime validation failure policy.

Missing decisions include:

- whether the first validator should be a pure in-memory helper, a package-level contract helper, an API boundary helper, or an event-bus middleware contract;
- whether invalid payloads return structured validation metadata, throw exceptions, create dead-letter records, create audit records, or remain side-effect-free;
- how schema-version mismatches are reported;
- how unknown canonical event names are reported;
- how deprecated legacy aliases are rejected or routed to a future migration adapter;
- whether extra payload fields are allowed, ignored, or rejected;
- whether validation errors may include payload field paths only or payload snippets;
- how PHI-safe redaction is enforced in validation errors;
- how validation behavior maps to M25 dead-letter, M26 event-envelope, and M34 replay tooling;
- which tests define acceptance for invalid envelopes before runtime producers or consumers exist.

## Why Codex cannot decide
Validation failure behavior is part of the runtime event contract. Choosing throw-versus-return, side-effect-free-versus-dead-letter, legacy-alias response, redaction behavior, or schema-version handling would define product and integration behavior that is not explicitly authorized by the source artifacts. Because event validation can affect audit evidence, replay, workflow routing, infection-control signals, billing-adjacent care-program signals, RTLS safety boundaries, and AI-governance evidence, Codex must not infer these rules.

## Safety/compliance/product impact
Incorrect validation failure behavior could leak sensitive payload fragments into logs, silently accept unsupported events, drop events without review, trigger workflow routing from invalid data, misroute infection-control or care-management signals, or create unreliable audit/replay evidence.

## Safe implementation fallback
Keep `@aura/events` as static readiness metadata only. Do not implement runtime payload validators, event producers, event consumers, event-bus middleware, dead-letter routing, audit projection, workflow routing, replay execution, external integrations, or product behavior.

## Decision options
1. Add a side-effect-free validation helper that returns PHI-safe structured metadata only, rejects legacy aliases, reports schema-version and field-path errors without payload snippets, and does not write audit/dead-letter records or route workflows.
2. Add an event-bus middleware contract that returns PHI-safe errors and prepares dead-letter metadata, but does not persist or route anything until M25/M26 storage rules are implemented.
3. Defer runtime validation entirely and continue with non-runtime contract metadata, fixture, and documentation hardening until M25/M26/M34 event storage and replay policies are specified.

## Recommended option
Option 1 for the next controlled build task. It would keep validation side-effect-free, synthetic-only, and product-behavior-disabled while creating a deterministic contract for future producers/consumers.

## Resolution
Resolved by user decision on 2026-05-17. Option 1 is adopted.

The first runtime event validator is a side-effect-free `@aura/events` package helper. It returns PHI-safe structured validation metadata only. It does not throw by default and does not create audit records, dead-letter records, event-envelope storage records, workflow tasks, replay fixtures, or downstream routes.

The validator must:

- reject unknown event names with `UNKNOWN_EVENT_TYPE`;
- reject legacy aliases from `SPEC_GAP-0034` through `SPEC_GAP-0037` with `LEGACY_ALIAS_NOT_RUNTIME`;
- report missing `schema_version` with `SCHEMA_VERSION_MISSING`;
- report unsupported `schema_version` with `SCHEMA_VERSION_UNSUPPORTED`;
- reject missing required envelope or payload fields with field-path-only errors;
- reject extra envelope or payload fields unless the schema explicitly allows extensions;
- return PHI-safe error output containing field paths, error codes, expected types, received JSON types, supported schema versions, and canonical alias guidance only.

M25, M26, and M34 must not yet persist, dead-letter, replay, migrate, route, or audit invalid events. They may consume validation results only in tests and future design scaffolding.

This resolution creates validation contracts only. It does not enable producers, consumers, event-bus middleware, dead-letter routing, audit projection, event replay, workflow routing, patient communication, EHR/PM writeback, RTLS state updates, infection-control actions, care-management actions, billing-readiness actions, or AI tool execution.
