# SPEC_GAP-0106 - Static Shell Navigation Index Expansion for M17-M21

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Static shell navigation index for M17-M21.

## Source artifacts reviewed
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/app/page.js`

## Missing or conflicting detail
The route index needed to list the newly added static shells without implying permission-aware navigation or workflow routing.

## Why Codex cannot decide
Runtime navigation, route guards, permissions, saved views, and workflow routing require future source-backed behavior decisions.

## Safe implementation fallback
Add static route links only.

## Decision options
1. Static navigation metadata only.
2. Permission-aware navigation.
3. Workflow-driven navigation.

## Recommended option
Option 1.

## Resolution
Adopt option 1. The home route may list M17-M21 static shell routes; no permission-aware routing, workflow routing, or product behavior is implemented.

