import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M24GovernProductClient } from '../../app/m24-govern-product-client.js';
import { getGovernRouteShellBySlug, governRuntimeRoutes, validateGovernShellCatalog } from '../govern-shells.mjs';
import {
  buildSyntheticGovernInitialState,
  deriveSyntheticGovernView,
  syntheticGovernReducer,
  syntheticGovernRuntimeSafety
} from '../state/useSyntheticGovernStore.js';

const clientSource = readFileSync(new URL('../../app/m24-govern-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticGovernStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M24-S01', ['AI Governance Console', 'Synthetic AI governance console', 'AI governance review without execution']],
  ['M24-S02', ['Model Registry', 'Synthetic model registry', 'Model registry review without mutation']],
  ['M24-S03', ['Bias/Drift Monitor', 'Synthetic bias drift monitor', 'Bias and drift review without evaluation']],
  ['M24-S04', ['Human Override Audit', 'Synthetic human override audit', 'Human override review without audit persistence']],
  ['M24-S05', ['Regulatory Boundary Board', 'Synthetic regulatory boundary board', 'Regulatory boundary review without conclusions']]
]);

for (const route of governRuntimeRoutes) {
  const shell = getGovernRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M24GovernProductClient, { runtimeRoutes: governRuntimeRoutes, shell }));

  assert(markup.includes('data-m24-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M24"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-govern-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Model A'), `${shell.screenId} missing synthetic Govern card`);
  assert(markup.includes('Synthetic Model E'), `${shell.screenId} missing human-review synthetic Govern card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Model A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('model.registered'), `${shell.screenId} missing model registered event trace`);
  assert(markup.includes('ai.risk.assessed'), `${shell.screenId} missing risk assessed event trace`);
  assert(markup.includes('governance.review.completed'), `${shell.screenId} missing governance review event trace`);
  assert(markup.includes('evidence.pack.generated'), `${shell.screenId} missing evidence pack event trace label`);
  assert(markup.includes('ai.incident.logged'), `${shell.screenId} missing incident event trace label`);
  assert(markup.includes('Do not execute model governance'), `${shell.screenId} missing Govern guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('model governance execution=false'), `${shell.screenId} missing governance execution boundary`);
  assert(markup.includes('model registry mutation=false'), `${shell.screenId} missing registry mutation boundary`);
  assert(markup.includes('bias drift evaluation=false'), `${shell.screenId} missing bias drift boundary`);
  assert(markup.includes('evidence pack generation=false'), `${shell.screenId} missing evidence pack boundary`);
  assert(markup.includes('regulatory conclusions=false'), `${shell.screenId} missing regulatory conclusion boundary`);
  assert(markup.includes('AI incident logging=false'), `${shell.screenId} missing incident logging boundary`);
  assert(markup.includes('model evaluation=false'), `${shell.screenId} missing model evaluation boundary`);
  assert(markup.includes('external compliance calls=false'), `${shell.screenId} missing compliance call boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('financial/legal conclusions=false'), `${shell.screenId} missing legal conclusion boundary`);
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
  for (const forbiddenOutput of ['final regulatory conclusion', 'model approved', 'bias evaluation complete', 'incident logged successfully', 'evidence pack published']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe governance output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticGovernRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticGovernView(buildSyntheticGovernInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Govern view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticGovernInitialState();
const selected = syntheticGovernReducer(initial, { type: 'select_govern', governKey: 'govern-context-e' });
assert.equal(selected.selectedGovernKey, 'govern-context-e');

const reviewed = syntheticGovernReducer(selected, { type: 'mark_evidence_reviewed', governKey: 'govern-context-e', itemKey: 'regulatory-boundary' });
assert(reviewed.reviewedEvidence.includes('govern-context-e:regulatory-boundary'));
assert(!initial.reviewedEvidence.includes('govern-context-e:regulatory-boundary'));

const lane = syntheticGovernReducer(reviewed, { type: 'set_govern_lane', governKey: 'govern-context-e', laneLabel: 'govern_ready' });
assert.equal(deriveSyntheticGovernView(lane).selectedRow.effectiveLaneLabel, 'govern_ready');

const assigned = syntheticGovernReducer(lane, { type: 'assign_owner', governKey: 'govern-context-e', ownerLabel: 'Governance Chair' });
assert.equal(deriveSyntheticGovernView(assigned).selectedRow.effectiveOwnerLabel, 'Governance Chair');

let state = syntheticGovernReducer(assigned, { type: 'add_model_card_note', governKey: 'govern-context-e', label: 'Local model card note' });
assert.equal(state.modelCardNotes[0].label, 'Local model card note');
state = syntheticGovernReducer(state, { type: 'add_risk_note', governKey: 'govern-context-e', label: 'Local risk note' });
assert.equal(state.riskNotes[0].label, 'Local risk note');
state = syntheticGovernReducer(state, { type: 'add_bias_drift_note', governKey: 'govern-context-e', label: 'Local bias drift note' });
assert.equal(state.biasDriftNotes[0].label, 'Local bias drift note');
state = syntheticGovernReducer(state, { type: 'add_evidence_note', governKey: 'govern-context-e', label: 'Local evidence note' });
assert.equal(state.evidenceNotes[0].label, 'Local evidence note');
state = syntheticGovernReducer(state, { type: 'add_boundary_note', governKey: 'govern-context-e', label: 'Local boundary note' });
assert.equal(state.boundaryNotes[0].label, 'Local boundary note');
state = syntheticGovernReducer(state, { type: 'add_incident_note', governKey: 'govern-context-e', label: 'Local incident note' });
assert.equal(state.incidentNotes[0].label, 'Local incident note');

assert.equal(validateGovernShellCatalog().ok, true);

console.log('AURA M24 full product module smoke checks passed');
