# SPEC_GAP-0086 - Static Shell Navigation Index Expansion

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
Static shell navigation index for M05, M06, M09, M10, and M12.

## Source artifacts reviewed
- `docs/generated/build-ledger.md`
- `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json`
- `apps/web/app/page.js`

## Missing or conflicting detail
The route index needed to list the newly added static shells without implying permission-aware navigation or workflow routing.

## Why Codex cannot decide
Runtime navigation, permissions, saved views, route guards, and workflow routing require future source-backed behavior decisions.

## Safe implementation fallback
Add static route links only.

## Decision options
1. Static navigation metadata only.
2. Permission-aware navigation.
3. Workflow-driven navigation.

## Recommended option
Option 1.

## Resolution
Adopt option 1. The home route may list M05, M06, M09, M10, and M12 static shell routes; no permission-aware routing, workflow routing, or product behavior is implemented.

