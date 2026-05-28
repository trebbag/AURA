import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M34DeveloperPlatformProductClient } from '../../app/m34-developer-platform-product-client.js';
import { developerPlatformRuntimeRoutes, getDeveloperPlatformRouteShellBySlug, validateDeveloperPlatformShellCatalog } from '../developer-platform-shells.mjs';
import {
  buildSyntheticDeveloperPlatformInitialState,
  deriveSyntheticDeveloperPlatformView,
  syntheticDeveloperPlatformReducer,
  syntheticDeveloperPlatformRuntimeSafety
} from '../state/useSyntheticDeveloperPlatformStore.js';

const clientSource = readFileSync(new URL('../../app/m34-developer-platform-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticDeveloperPlatformStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M34-S01', ['Developer Portal Home', 'Synthetic developer portal home', 'Developer portal review without sandbox, API-key, contract, or runtime execution']],
  ['M34-S02', ['SDK Explorer', 'Synthetic SDK explorer', 'SDK and contract review without SDK generation or builds']],
  ['M34-S03', ['API Key and Environment Console', 'Synthetic API key and environment console', 'API key and environment review without secrets, key creation, or cloud calls']],
  ['M34-S04', ['Sandbox Data Seeder', 'Synthetic sandbox data seeder', 'Sandbox and fixture review without seeding or patient-like records']],
  ['M34-S05', ['Codex Build Harness Dashboard', 'Synthetic Codex build harness dashboard', 'Build harness review without Codex task execution']]
]);

for (const route of developerPlatformRuntimeRoutes) {
  const shell = getDeveloperPlatformRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M34DeveloperPlatformProductClient, { runtimeRoutes: developerPlatformRuntimeRoutes, shell }));

  assert(markup.includes('data-m34-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M34"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-developer-platform-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Developer Packet A'), `${shell.screenId} missing synthetic Developer card`);
  assert(markup.includes('Synthetic Developer Packet E'), `${shell.screenId} missing human-review synthetic Developer card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Developer Packet A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('m34.developer_sandbox.changed'), `${shell.screenId} missing developer sandbox event trace`);
  assert(markup.includes('m34.fixture_patient.changed'), `${shell.screenId} missing fixture event trace`);
  assert(markup.includes('m34.schema_registry_entry.changed'), `${shell.screenId} missing schema event trace`);
  assert(markup.includes('m34.contract_artifact.changed'), `${shell.screenId} missing contract event trace`);
  assert(markup.includes('m34.sdk_build.changed'), `${shell.screenId} missing SDK build event trace`);
  assert(markup.includes('Do not create, rotate, display, store, or validate real API keys, secrets, credentials, connection strings, private keys, or tokens from this shell.'), `${shell.screenId} missing secret guardrail`);
  assert(markup.includes('Do not create developer sandboxes, seed sandbox data, generate fixture patients, run SDK builds, execute Codex tasks, register schemas, publish contracts, replay events, migrate events, persist audit records, or emit events from this shell.'), `${shell.screenId} missing Developer runtime guardrail`);
  assert(markup.includes('Do not call M34 OpenAPI endpoints, external integrations, developer portals, package registries, CI systems, cloud services, event buses, databases, audit services, or workflow engines from this shell.'), `${shell.screenId} missing external-call guardrail`);
  assert(markup.includes('Do not use fixture-patient metadata to create patient-like identifiers, PHI, clinical facts, billing facts, RTLS coordinates, authorization numbers, financial text, patient communications, or AI output.'), `${shell.screenId} missing fixture safety guardrail`);
  assert(markup.includes('Future developer-platform runtime work must define storage boundaries, RBAC permissions, audit payload policy, secret redaction, schema compatibility rules, event replay policy, test references, and human approval requirements before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('creates API keys'), `${shell.screenId} missing API-key disabled label`);
  assert(markup.includes('executes Codex tasks'), `${shell.screenId} missing Codex task disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('API-key creation=false'), `${shell.screenId} missing API-key boundary`);
  assert(markup.includes('secret storage=false'), `${shell.screenId} missing secret storage boundary`);
  assert(markup.includes('secret display=false'), `${shell.screenId} missing secret display boundary`);
  assert(markup.includes('sandbox creation=false'), `${shell.screenId} missing sandbox boundary`);
  assert(markup.includes('fixture patient generation=false'), `${shell.screenId} missing fixture generation boundary`);
  assert(markup.includes('sandbox data seeding=false'), `${shell.screenId} missing seeding boundary`);
  assert(markup.includes('SDK generation=false'), `${shell.screenId} missing SDK generation boundary`);
  assert(markup.includes('SDK builds=false'), `${shell.screenId} missing SDK build boundary`);
  assert(markup.includes('schema registration=false'), `${shell.screenId} missing schema boundary`);
  assert(markup.includes('contract publication=false'), `${shell.screenId} missing contract boundary`);
  assert(markup.includes('event replay=false'), `${shell.screenId} missing replay boundary`);
  assert(markup.includes('event migration=false'), `${shell.screenId} missing migration boundary`);
  assert(markup.includes('event replay jobs=false'), `${shell.screenId} missing replay job boundary`);
  assert(markup.includes('Codex task execution=false'), `${shell.screenId} missing Codex task boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('authentication=false'), `${shell.screenId} missing authentication boundary`);
  assert(markup.includes('authorization=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('ABAC enforcement=false'), `${shell.screenId} missing ABAC boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('billing/coding/claim actions=false'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('orders=false'), `${shell.screenId} missing orders boundary`);
  assert(markup.includes('infection-control overrides=false'), `${shell.screenId} missing infection-control boundary`);
  assert(markup.includes('AI behavior=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('safetyBoundary'), `${shell.screenId} missing safety boundary field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.includes('secret-redacted: Show only secret presence and configuration field paths'), `${shell.screenId} missing secret-redacted state behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['API key created', 'secret displayed', 'sandbox created', 'fixture seeded', 'SDK generated', 'contract published', 'event replayed', 'Codex task executed', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Developer Platform output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticDeveloperPlatformRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticDeveloperPlatformView(buildSyntheticDeveloperPlatformInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'plaintext secret', 'token', 'payload snippet', 'coordinates', 'external ID', 'private key']) {
  assert(!serializedView.includes(forbiddenPhi), `Developer Platform view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticDeveloperPlatformInitialState();
const selected = syntheticDeveloperPlatformReducer(initial, { type: 'select_developer_packet', developerKey: 'developer-packet-e' });
assert.equal(selected.selectedDeveloperKey, 'developer-packet-e');

const reviewed = syntheticDeveloperPlatformReducer(selected, { type: 'mark_evidence_reviewed', developerKey: 'developer-packet-e', itemKey: 'codex-harness' });
assert(reviewed.reviewedEvidence.includes('developer-packet-e:codex-harness'));
assert(!initial.reviewedEvidence.includes('developer-packet-e:codex-harness'));

const lane = syntheticDeveloperPlatformReducer(reviewed, { type: 'set_developer_lane', developerKey: 'developer-packet-e', laneLabel: 'developer_ready' });
assert.equal(deriveSyntheticDeveloperPlatformView(lane).selectedRow.effectiveLaneLabel, 'developer_ready');

const assigned = syntheticDeveloperPlatformReducer(lane, { type: 'assign_owner', developerKey: 'developer-packet-e', ownerLabel: 'Developer Reviewer' });
assert.equal(deriveSyntheticDeveloperPlatformView(assigned).selectedRow.effectiveOwnerLabel, 'Developer Reviewer');

let state = syntheticDeveloperPlatformReducer(assigned, { type: 'add_sandbox_note', developerKey: 'developer-packet-e', label: 'Local sandbox note' });
assert.equal(state.sandboxNotes[0].label, 'Local sandbox note');
state = syntheticDeveloperPlatformReducer(state, { type: 'add_fixture_note', developerKey: 'developer-packet-e', label: 'Local fixture note' });
assert.equal(state.fixtureNotes[0].label, 'Local fixture note');
state = syntheticDeveloperPlatformReducer(state, { type: 'add_schema_note', developerKey: 'developer-packet-e', label: 'Local schema note' });
assert.equal(state.schemaNotes[0].label, 'Local schema note');
state = syntheticDeveloperPlatformReducer(state, { type: 'add_contract_note', developerKey: 'developer-packet-e', label: 'Local contract note' });
assert.equal(state.contractNotes[0].label, 'Local contract note');
state = syntheticDeveloperPlatformReducer(state, { type: 'add_sdk_note', developerKey: 'developer-packet-e', label: 'Local SDK note' });
assert.equal(state.sdkNotes[0].label, 'Local SDK note');
state = syntheticDeveloperPlatformReducer(state, { type: 'add_harness_note', developerKey: 'developer-packet-e', label: 'Local harness note' });
assert.equal(state.harnessNotes[0].label, 'Local harness note');

assert.equal(validateDeveloperPlatformShellCatalog().ok, true);

console.log('AURA M34 full product module smoke checks passed');
