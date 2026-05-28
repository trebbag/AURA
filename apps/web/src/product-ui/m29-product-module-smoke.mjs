import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M29ExcellenceProductClient } from '../../app/m29-excellence-product-client.js';
import { excellenceRuntimeRoutes, getExcellenceRouteShellBySlug, validateExcellenceShellCatalog } from '../excellence-shells.mjs';
import {
  buildSyntheticExcellenceInitialState,
  deriveSyntheticExcellenceView,
  syntheticExcellenceReducer,
  syntheticExcellenceRuntimeSafety
} from '../state/useSyntheticExcellenceStore.js';

const clientSource = readFileSync(new URL('../../app/m29-excellence-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticExcellenceStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M29-S01', ['Excellence Loop Board', 'Synthetic excellence loop board', 'Excellence loop review without workflow routing']],
  ['M29-S02', ['Defect Log', 'Synthetic defect log', 'Defect review without defect creation']],
  ['M29-S03', ['Training Assignment Tracker', 'Synthetic training assignment tracker', 'Training review without assignment']],
  ['M29-S04', ['Root Cause Analysis Canvas', 'Synthetic RCA canvas', 'RCA review without root-cause assignment']],
  ['M29-S05', ['Improvement Experiment Tracker', 'Synthetic improvement experiment tracker', 'Improvement review without action routing']]
]);

for (const route of excellenceRuntimeRoutes) {
  const shell = getExcellenceRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M29ExcellenceProductClient, { runtimeRoutes: excellenceRuntimeRoutes, shell }));

  assert(markup.includes('data-m29-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M29"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-excellence-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Excellence Package A'), `${shell.screenId} missing synthetic Excellence card`);
  assert(markup.includes('Synthetic Excellence Package E'), `${shell.screenId} missing human-review synthetic Excellence card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Excellence Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('defect.logged'), `${shell.screenId} missing defect event trace`);
  assert(markup.includes('rootcause.assigned'), `${shell.screenId} missing root-cause event trace`);
  assert(markup.includes('improvement.action.created'), `${shell.screenId} missing improvement action event trace`);
  assert(markup.includes('training.assigned'), `${shell.screenId} missing training event trace`);
  assert(markup.includes('playbook.published'), `${shell.screenId} missing playbook event trace`);
  assert(markup.includes('Do not create defects, assign root cause, create improvement actions, assign training, publish playbooks, or route excellence workflows from this shell.'), `${shell.screenId} missing Excellence runtime guardrail`);
  assert(markup.includes('Do not update defects, root causes, corrective actions, training assignments, experiments, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Excellence mutation guardrail`);
  assert(markup.includes('Do not call M29 OpenAPI endpoints, training systems, quality systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Excellence external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, defect workflow execution, training assignment, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Excellence implementation guardrail`);
  assert(markup.includes('Future Excellence runtime work must define source-backed defect taxonomy, no-blame workflow, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('create defects'), `${shell.screenId} missing defect disabled label`);
  assert(markup.includes('assign training'), `${shell.screenId} missing training disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('defect creation=false'), `${shell.screenId} missing defect boundary`);
  assert(markup.includes('root-cause assignment=false'), `${shell.screenId} missing root-cause boundary`);
  assert(markup.includes('improvement action creation=false'), `${shell.screenId} missing improvement boundary`);
  assert(markup.includes('training assignment=false'), `${shell.screenId} missing training boundary`);
  assert(markup.includes('playbook publishing=false'), `${shell.screenId} missing playbook boundary`);
  assert(markup.includes('excellence workflow routing=false'), `${shell.screenId} missing Excellence workflow boundary`);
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
  for (const forbiddenOutput of ['defect created', 'root cause assigned', 'improvement action created', 'training assigned', 'playbook published', 'workflow routed', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Excellence output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticExcellenceRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticExcellenceView(buildSyntheticExcellenceInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Excellence view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticExcellenceInitialState();
const selected = syntheticExcellenceReducer(initial, { type: 'select_excellence', excellenceKey: 'excellence-package-e' });
assert.equal(selected.selectedExcellenceKey, 'excellence-package-e');

const reviewed = syntheticExcellenceReducer(selected, { type: 'mark_evidence_reviewed', excellenceKey: 'excellence-package-e', itemKey: 'experiment' });
assert(reviewed.reviewedEvidence.includes('excellence-package-e:experiment'));
assert(!initial.reviewedEvidence.includes('excellence-package-e:experiment'));

const lane = syntheticExcellenceReducer(reviewed, { type: 'set_excellence_lane', excellenceKey: 'excellence-package-e', laneLabel: 'excellence_ready' });
assert.equal(deriveSyntheticExcellenceView(lane).selectedRow.effectiveLaneLabel, 'excellence_ready');

const assigned = syntheticExcellenceReducer(lane, { type: 'assign_owner', excellenceKey: 'excellence-package-e', ownerLabel: 'Excellence Reviewer' });
assert.equal(deriveSyntheticExcellenceView(assigned).selectedRow.effectiveOwnerLabel, 'Excellence Reviewer');

let state = syntheticExcellenceReducer(assigned, { type: 'add_defect_note', excellenceKey: 'excellence-package-e', label: 'Local defect note' });
assert.equal(state.defectNotes[0].label, 'Local defect note');
state = syntheticExcellenceReducer(state, { type: 'add_root_cause_note', excellenceKey: 'excellence-package-e', label: 'Local root-cause note' });
assert.equal(state.rootCauseNotes[0].label, 'Local root-cause note');
state = syntheticExcellenceReducer(state, { type: 'add_action_note', excellenceKey: 'excellence-package-e', label: 'Local action note' });
assert.equal(state.actionNotes[0].label, 'Local action note');
state = syntheticExcellenceReducer(state, { type: 'add_training_note', excellenceKey: 'excellence-package-e', label: 'Local training note' });
assert.equal(state.trainingNotes[0].label, 'Local training note');
state = syntheticExcellenceReducer(state, { type: 'add_playbook_note', excellenceKey: 'excellence-package-e', label: 'Local playbook note' });
assert.equal(state.playbookNotes[0].label, 'Local playbook note');
state = syntheticExcellenceReducer(state, { type: 'add_experiment_note', excellenceKey: 'excellence-package-e', label: 'Local experiment note' });
assert.equal(state.experimentNotes[0].label, 'Local experiment note');

assert.equal(validateExcellenceShellCatalog().ok, true);

console.log('AURA M29 full product module smoke checks passed');
