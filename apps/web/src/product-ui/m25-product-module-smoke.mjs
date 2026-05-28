import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M25IntegrateProductClient } from '../../app/m25-integrate-product-client.js';
import { getIntegrateRouteShellBySlug, integrateRuntimeRoutes, validateIntegrateShellCatalog } from '../integrate-shells.mjs';
import {
  buildSyntheticIntegrateInitialState,
  deriveSyntheticIntegrateView,
  syntheticIntegrateReducer,
  syntheticIntegrateRuntimeSafety
} from '../state/useSyntheticIntegrateStore.js';

const clientSource = readFileSync(new URL('../../app/m25-integrate-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticIntegrateStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M25-S01', ['Integration Hub', 'Synthetic integration hub', 'Integration hub review without external calls']],
  ['M25-S02', ['FHIR Mapping Viewer', 'Synthetic FHIR mapping viewer', 'FHIR mapping review without FHIR API calls']],
  ['M25-S03', ['HL7 v2 Feed Monitor', 'Synthetic HL7 v2 feed monitor', 'HL7 feed review without message processing']],
  ['M25-S04', ['X12 Transaction Dashboard', 'Synthetic X12 transaction dashboard', 'X12 transaction review without payer transactions']],
  ['M25-S05', ['RTLS Adapter Console', 'Synthetic RTLS adapter console', 'RTLS adapter review without adapter calls']]
]);

for (const route of integrateRuntimeRoutes) {
  const shell = getIntegrateRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M25IntegrateProductClient, { runtimeRoutes: integrateRuntimeRoutes, shell }));

  assert(markup.includes('data-m25-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M25"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-integrate-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Integration Package A'), `${shell.screenId} missing synthetic integration card`);
  assert(markup.includes('Synthetic Integration Package E'), `${shell.screenId} missing human-review synthetic integration card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Integration Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('integration.connected'), `${shell.screenId} missing integration connected event trace`);
  assert(markup.includes('sync.started'), `${shell.screenId} missing sync started event trace`);
  assert(markup.includes('sync.completed'), `${shell.screenId} missing sync completed event trace`);
  assert(markup.includes('integration.error'), `${shell.screenId} missing integration error event trace`);
  assert(markup.includes('deadletter.replayed'), `${shell.screenId} missing dead-letter event trace`);
  assert(markup.includes('Do not call FHIR APIs, process HL7 messages, process X12 transactions, call RTLS adapters, replay dead letters, perform EHR writeback, or use credentials from this shell.'), `${shell.screenId} missing Integrate runtime guardrail`);
  assert(markup.includes('Do not update integration connections, adapters, mapping profiles, HL7 messages, X12 transactions, webhook subscriptions, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Integrate mutation guardrail`);
  assert(markup.includes('Do not call M25 OpenAPI endpoints, EHR/PM systems, payer systems, clearinghouses, RTLS systems, messaging systems, databases, event buses, workflow engines, or external integrations from this shell.'), `${shell.screenId} missing Integrate external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, integration middleware, replay, writeback, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Integrate implementation guardrail`);
  assert(markup.includes('Future Integrate runtime work must define source-backed adapter rules, credential boundaries, RBAC/ABAC, audit payloads, idempotency, replay/dead-letter handling, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('call FHIR APIs'), `${shell.screenId} missing FHIR disabled label`);
  assert(markup.includes('use credentials'), `${shell.screenId} missing credential disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('FHIR API calls=false'), `${shell.screenId} missing FHIR boundary`);
  assert(markup.includes('HL7 message processing=false'), `${shell.screenId} missing HL7 boundary`);
  assert(markup.includes('X12 transaction processing=false'), `${shell.screenId} missing X12 boundary`);
  assert(markup.includes('RTLS adapter calls=false'), `${shell.screenId} missing RTLS boundary`);
  assert(markup.includes('dead-letter replay=false'), `${shell.screenId} missing dead-letter boundary`);
  assert(markup.includes('EHR writeback=false'), `${shell.screenId} missing EHR writeback boundary`);
  assert(markup.includes('credential use=false'), `${shell.screenId} missing credential boundary`);
  assert(markup.includes('external integrations=false'), `${shell.screenId} missing external integration boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('authorization=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('ABAC enforcement=false'), `${shell.screenId} missing ABAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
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
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['FHIR API called', 'HL7 message processed', 'X12 transaction processed', 'RTLS adapter called', 'dead letter replayed', 'credential used', 'EHR writeback performed', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Integrate output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticIntegrateRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticIntegrateView(buildSyntheticIntegrateInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Integrate view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticIntegrateInitialState();
const selected = syntheticIntegrateReducer(initial, { type: 'select_integrate', integrateKey: 'integrate-package-e' });
assert.equal(selected.selectedIntegrateKey, 'integrate-package-e');

const reviewed = syntheticIntegrateReducer(selected, { type: 'mark_evidence_reviewed', integrateKey: 'integrate-package-e', itemKey: 'rtls' });
assert(reviewed.reviewedEvidence.includes('integrate-package-e:rtls'));
assert(!initial.reviewedEvidence.includes('integrate-package-e:rtls'));

const lane = syntheticIntegrateReducer(reviewed, { type: 'set_integrate_lane', integrateKey: 'integrate-package-e', laneLabel: 'integrate_ready' });
assert.equal(deriveSyntheticIntegrateView(lane).selectedRow.effectiveLaneLabel, 'integrate_ready');

const assigned = syntheticIntegrateReducer(lane, { type: 'assign_owner', integrateKey: 'integrate-package-e', ownerLabel: 'Integration Reviewer' });
assert.equal(deriveSyntheticIntegrateView(assigned).selectedRow.effectiveOwnerLabel, 'Integration Reviewer');

let state = syntheticIntegrateReducer(assigned, { type: 'add_connection_note', integrateKey: 'integrate-package-e', label: 'Local connection note' });
assert.equal(state.connectionNotes[0].label, 'Local connection note');
state = syntheticIntegrateReducer(state, { type: 'add_mapping_note', integrateKey: 'integrate-package-e', label: 'Local mapping note' });
assert.equal(state.mappingNotes[0].label, 'Local mapping note');
state = syntheticIntegrateReducer(state, { type: 'add_fhir_note', integrateKey: 'integrate-package-e', label: 'Local FHIR note' });
assert.equal(state.fhirNotes[0].label, 'Local FHIR note');
state = syntheticIntegrateReducer(state, { type: 'add_hl7_note', integrateKey: 'integrate-package-e', label: 'Local HL7 note' });
assert.equal(state.hl7Notes[0].label, 'Local HL7 note');
state = syntheticIntegrateReducer(state, { type: 'add_x12_note', integrateKey: 'integrate-package-e', label: 'Local X12 note' });
assert.equal(state.x12Notes[0].label, 'Local X12 note');
state = syntheticIntegrateReducer(state, { type: 'add_rtls_note', integrateKey: 'integrate-package-e', label: 'Local RTLS note' });
assert.equal(state.rtlsNotes[0].label, 'Local RTLS note');

assert.equal(validateIntegrateShellCatalog().ok, true);

console.log('AURA M25 full product module smoke checks passed');
