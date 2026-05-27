# SPEC_GAP-0944 - M17 Browser Route Verification

## Status
Resolved with Option 1.

## Area / Module
M17 NP Cockpit browser verification.

## Source Artifacts
- `apps/web/app/m17-shell-view.js`
- `apps/web/app/m17-np-cockpit-client.js`
- `apps/web/src/np-cockpit-shells.mjs`

## Safe Implementation Fallback
Verify the five existing M17 route paths render either the M17 read-only NP cockpit workbench or the existing M17-S04 handoff bridge, with safety markers visible.

## Recommended Decision Options
1. Option 1: Browser-verify source-backed M17 routes only.
2. Option 2: Add or infer extra routes. This is blocked.

## Selected Option
Option 1.

## Implementation Boundary
Verification may start a local dev server only. It must not expose production listeners, backend handlers, persistence, integrations, or product behavior.
