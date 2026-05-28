import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M01TrustProductClient } from '../../app/m01-trust-product-client.js';
import { getTrustRouteShellBySlug, trustRuntimeRoutes, validateTrustShellCatalog } from '../trust-shells.mjs';
import {
  buildSyntheticTrustInitialState,
  deriveSyntheticTrustView,
  syntheticTrustReducer,
  syntheticTrustRuntimeSafety
} from '../state/useSyntheticTrustStore.js';

const clientSource = readFileSync(new URL('../../app/m01-trust-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticTrustStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M01-S01', ['Role Builder', 'Synthetic role builder', 'Role builder review without RBAC enforcement']],
  ['M01-S02', ['Entra Group Mapping', 'Synthetic Entra group mapping', 'Entra mapping review without identity calls']],
  ['M01-S03', ['Access Review Queue', 'Synthetic access review queue', 'Access review without authorization decisions']],
  ['M01-S04', ['Break-Glass Console', 'Synthetic break-glass console', 'Break-glass review without session behavior']],
  ['M01-S05', ['Consent/ROI Viewer', 'Synthetic consent ROI viewer', 'Consent and ROI review without consent evaluation']]
]);

for (const route of trustRuntimeRoutes) {
  const shell = getTrustRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M01TrustProductClient, { runtimeRoutes: trustRuntimeRoutes, shell }));

  assert(markup.includes('data-m01-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M01"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-trust-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Trust Context A'), `${shell.screenId} missing synthetic Trust card`);
  assert(markup.includes('Synthetic Trust Context E'), `${shell.screenId} missing human-review synthetic Trust card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Trust Context A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('user.authenticated'), `${shell.screenId} missing user authenticated event trace`);
  assert(markup.includes('access.denied'), `${shell.screenId} missing access denied event trace`);
  assert(markup.includes('consent.updated'), `${shell.screenId} missing consent event trace`);
  assert(markup.includes('breakglass.opened'), `${shell.screenId} missing break-glass event trace`);
  assert(markup.includes('audit.event.logged'), `${shell.screenId} missing audit event trace`);
  assert(markup.includes('Do not authenticate users, authorize users, evaluate RBAC, evaluate ABAC, evaluate consent, grant caregiver access, open break-glass, close break-glass, persist audit, emit events, or call Entra from this shell.'), `${shell.screenId} missing Trust runtime guardrail`);
  assert(markup.includes('Do not create or update users, roles, permissions, attribute policies, consent artifacts, caregiver access, break-glass events, or audit logs from this shell.'), `${shell.screenId} missing Trust mutation guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('authentication=false'), `${shell.screenId} missing authentication boundary`);
  assert(markup.includes('authorization=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('RBAC evaluation=false'), `${shell.screenId} missing RBAC evaluation boundary`);
  assert(markup.includes('ABAC evaluation=false'), `${shell.screenId} missing ABAC evaluation boundary`);
  assert(markup.includes('consent evaluation=false'), `${shell.screenId} missing consent boundary`);
  assert(markup.includes('caregiver-access grants=false'), `${shell.screenId} missing caregiver boundary`);
  assert(markup.includes('break-glass opening or closing=false'), `${shell.screenId} missing break-glass boundary`);
  assert(markup.includes('audit event logging=false'), `${shell.screenId} missing audit logging boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('Entra calls=false'), `${shell.screenId} missing Entra boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('external integrations=false'), `${shell.screenId} missing integration boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('billing/coding/claim actions=false'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('infection-control overrides=false'), `${shell.screenId} missing infection-control boundary`);
  assert(markup.includes('AI behavior=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('safetyBoundary'), `${shell.screenId} missing safety boundary field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('consent-redacted: Show consent artifact presence'), `${shell.screenId} missing consent-redacted source behavior`);
  assert(markup.includes('break-glass-disabled: Show break-glass workflow is disabled'), `${shell.screenId} missing break-glass disabled source behavior`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['user authenticated successfully', 'access authorized', 'RBAC evaluated', 'consent evaluated', 'caregiver access granted', 'break-glass opened', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Trust output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticTrustRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticTrustView(buildSyntheticTrustInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Trust view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticTrustInitialState();
const selected = syntheticTrustReducer(initial, { type: 'select_trust', trustKey: 'trust-context-e' });
assert.equal(selected.selectedTrustKey, 'trust-context-e');

const reviewed = syntheticTrustReducer(selected, { type: 'mark_evidence_reviewed', trustKey: 'trust-context-e', itemKey: 'consent' });
assert(reviewed.reviewedEvidence.includes('trust-context-e:consent'));
assert(!initial.reviewedEvidence.includes('trust-context-e:consent'));

const lane = syntheticTrustReducer(reviewed, { type: 'set_trust_lane', trustKey: 'trust-context-e', laneLabel: 'trust_ready' });
assert.equal(deriveSyntheticTrustView(lane).selectedRow.effectiveLaneLabel, 'trust_ready');

const assigned = syntheticTrustReducer(lane, { type: 'assign_owner', trustKey: 'trust-context-e', ownerLabel: 'Trust Reviewer' });
assert.equal(deriveSyntheticTrustView(assigned).selectedRow.effectiveOwnerLabel, 'Trust Reviewer');

let state = syntheticTrustReducer(assigned, { type: 'add_role_note', trustKey: 'trust-context-e', label: 'Local role note' });
assert.equal(state.roleNotes[0].label, 'Local role note');
state = syntheticTrustReducer(state, { type: 'add_entra_note', trustKey: 'trust-context-e', label: 'Local Entra note' });
assert.equal(state.entraNotes[0].label, 'Local Entra note');
state = syntheticTrustReducer(state, { type: 'add_access_review_note', trustKey: 'trust-context-e', label: 'Local access note' });
assert.equal(state.accessReviewNotes[0].label, 'Local access note');
state = syntheticTrustReducer(state, { type: 'add_consent_note', trustKey: 'trust-context-e', label: 'Local consent note' });
assert.equal(state.consentNotes[0].label, 'Local consent note');
state = syntheticTrustReducer(state, { type: 'add_break_glass_note', trustKey: 'trust-context-e', label: 'Local break-glass note' });
assert.equal(state.breakGlassNotes[0].label, 'Local break-glass note');
state = syntheticTrustReducer(state, { type: 'add_privacy_note', trustKey: 'trust-context-e', label: 'Local privacy note' });
assert.equal(state.privacyNotes[0].label, 'Local privacy note');

assert.equal(validateTrustShellCatalog().ok, true);

console.log('AURA M01 full product module smoke checks passed');
