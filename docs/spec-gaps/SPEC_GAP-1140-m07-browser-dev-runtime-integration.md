# SPEC_GAP-1140: M07 Browser Dev-Runtime Integration

Status: Resolved

## Area

M07 AURA PreVisit product UI dev-runtime bridge.

## Source artifacts

- `docs/spec-gaps/SPEC_GAP-1139-m07-browser-dev-runtime-integration-decision.md`
- `apps/web/src/state/useSyntheticPreVisitStore.js`
- `apps/web/app/m07-previsit-command-center-product-client.js`

## Gap

The dev-runtime bridge needs product-visible evidence without weakening the UI's no-runtime side-effect guarantees.

## Decision

Option 1 is selected: add a static bridge model, reducer state labels, and UI indicator for the dev-only M07 task-state route. The UI remains local-first and does not execute browser transport.

## Safe fallback

Any synthetic task action continues through React local state if runtime transport is unavailable or unauthorized.

