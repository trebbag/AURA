import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M31SpecialtyPackProductClient } from '../../app/m31-specialty-pack-product-client.js';
import { getSpecialtyPackRouteShellBySlug, specialtyPackRuntimeRoutes, validateSpecialtyPackShellCatalog } from '../specialty-pack-shells.mjs';
import {
  buildSyntheticSpecialtyPackInitialState,
  deriveSyntheticSpecialtyPackView,
  syntheticSpecialtyPackReducer,
  syntheticSpecialtyPackRuntimeSafety
} from '../state/useSyntheticSpecialtyPackStore.js';

const clientSource = readFileSync(new URL('../../app/m31-specialty-pack-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticSpecialtyPackStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M31-S01', ['Specialty Pack Catalog', 'Synthetic specialty pack catalog', 'Specialty pack catalog review without install or enablement']],
  ['M31-S02', ['Specialty Workflow Composer', 'Synthetic specialty workflow composer', 'Specialty workflow review without workflow creation']],
  ['M31-S03', ['Specialty UI Pack Previewer', 'Synthetic specialty UI pack previewer', 'Specialty UI pack review without UI publishing']],
  ['M31-S04', ['Specialty Metric and RCM Mapper', 'Synthetic specialty metric and RCM mapper', 'Metric and RCM mapping review without billing behavior']],
  ['M31-S05', ['Specialty Deployment Simulator', 'Synthetic specialty deployment simulator', 'Deployment simulation review without deployment execution']]
]);

for (const route of specialtyPackRuntimeRoutes) {
  const shell = getSpecialtyPackRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M31SpecialtyPackProductClient, { runtimeRoutes: specialtyPackRuntimeRoutes, shell }));

  assert(markup.includes('data-m31-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M31"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-specialty-pack-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Specialty Package A'), `${shell.screenId} missing synthetic Specialty card`);
  assert(markup.includes('Synthetic Specialty Package E'), `${shell.screenId} missing human-review synthetic Specialty card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Specialty Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('m31.specialty_pack.changed'), `${shell.screenId} missing specialty pack event trace`);
  assert(markup.includes('m31.specialty_workflow.changed'), `${shell.screenId} missing specialty workflow event trace`);
  assert(markup.includes('m31.specialty_rule_bundle.changed'), `${shell.screenId} missing rule bundle event trace`);
  assert(markup.includes('m31.specialty_fixture.changed'), `${shell.screenId} missing fixture event trace`);
  assert(markup.includes('m31.specialty_pack_version.changed'), `${shell.screenId} missing version event trace`);
  assert(markup.includes('Do not install specialty packs, enable specialty packs, create specialty workflows, execute fixtures, activate rule bundles, or deploy specialty packs from this shell.'), `${shell.screenId} missing Specialty runtime guardrail`);
  assert(markup.includes('Do not update specialty packs, workflows, UI packs, metric mappings, deployment simulations, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Specialty mutation guardrail`);
  assert(markup.includes('Do not call M31 OpenAPI endpoints, specialty systems, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Specialty external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, specialty workflow execution, specialty automation, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Specialty implementation guardrail`);
  assert(markup.includes('Future Specialty Pack runtime work must define source-backed specialty pack requirements, SME/compliance review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('install specialty packs'), `${shell.screenId} missing install disabled label`);
  assert(markup.includes('deploy specialty packs'), `${shell.screenId} missing deployment disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('specialty pack install=false'), `${shell.screenId} missing install boundary`);
  assert(markup.includes('specialty pack enablement=false'), `${shell.screenId} missing enablement boundary`);
  assert(markup.includes('specialty workflow creation=false'), `${shell.screenId} missing workflow creation boundary`);
  assert(markup.includes('specialty fixture execution=false'), `${shell.screenId} missing fixture boundary`);
  assert(markup.includes('rule bundle activation=false'), `${shell.screenId} missing rule activation boundary`);
  assert(markup.includes('specialty pack deployment=false'), `${shell.screenId} missing deployment boundary`);
  assert(markup.includes('payer calls=false'), `${shell.screenId} missing payer boundary`);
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
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['specialty pack installed', 'specialty pack enabled', 'specialty workflow created', 'fixture executed', 'rule bundle activated', 'specialty pack deployed', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Specialty output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticSpecialtyPackRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticSpecialtyPackView(buildSyntheticSpecialtyPackInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Specialty view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticSpecialtyPackInitialState();
const selected = syntheticSpecialtyPackReducer(initial, { type: 'select_specialty', specialtyKey: 'specialty-package-e' });
assert.equal(selected.selectedSpecialtyKey, 'specialty-package-e');

const reviewed = syntheticSpecialtyPackReducer(selected, { type: 'mark_evidence_reviewed', specialtyKey: 'specialty-package-e', itemKey: 'deployment' });
assert(reviewed.reviewedEvidence.includes('specialty-package-e:deployment'));
assert(!initial.reviewedEvidence.includes('specialty-package-e:deployment'));

const lane = syntheticSpecialtyPackReducer(reviewed, { type: 'set_specialty_lane', specialtyKey: 'specialty-package-e', laneLabel: 'specialty_ready' });
assert.equal(deriveSyntheticSpecialtyPackView(lane).selectedRow.effectiveLaneLabel, 'specialty_ready');

const assigned = syntheticSpecialtyPackReducer(lane, { type: 'assign_owner', specialtyKey: 'specialty-package-e', ownerLabel: 'Specialty Reviewer' });
assert.equal(deriveSyntheticSpecialtyPackView(assigned).selectedRow.effectiveOwnerLabel, 'Specialty Reviewer');

let state = syntheticSpecialtyPackReducer(assigned, { type: 'add_pack_note', specialtyKey: 'specialty-package-e', label: 'Local pack note' });
assert.equal(state.packNotes[0].label, 'Local pack note');
state = syntheticSpecialtyPackReducer(state, { type: 'add_workflow_note', specialtyKey: 'specialty-package-e', label: 'Local workflow note' });
assert.equal(state.workflowNotes[0].label, 'Local workflow note');
state = syntheticSpecialtyPackReducer(state, { type: 'add_ui_pack_note', specialtyKey: 'specialty-package-e', label: 'Local UI-pack note' });
assert.equal(state.uiPackNotes[0].label, 'Local UI-pack note');
state = syntheticSpecialtyPackReducer(state, { type: 'add_metric_note', specialtyKey: 'specialty-package-e', label: 'Local metric note' });
assert.equal(state.metricNotes[0].label, 'Local metric note');
state = syntheticSpecialtyPackReducer(state, { type: 'add_rcm_note', specialtyKey: 'specialty-package-e', label: 'Local RCM note' });
assert.equal(state.rcmNotes[0].label, 'Local RCM note');
state = syntheticSpecialtyPackReducer(state, { type: 'add_deployment_note', specialtyKey: 'specialty-package-e', label: 'Local deployment note' });
assert.equal(state.deploymentNotes[0].label, 'Local deployment note');

assert.equal(validateSpecialtyPackShellCatalog().ok, true);

console.log('AURA M31 full product module smoke checks passed');
