import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M28RulesStudioProductClient } from '../../app/m28-rules-studio-product-client.js';
import { getRulesStudioRouteShellBySlug, rulesStudioRuntimeRoutes, validateRulesStudioShellCatalog } from '../rules-studio-shells.mjs';
import {
  buildSyntheticRulesStudioInitialState,
  deriveSyntheticRulesStudioView,
  syntheticRulesStudioReducer,
  syntheticRulesStudioRuntimeSafety
} from '../state/useSyntheticRulesStudioStore.js';

const clientSource = readFileSync(new URL('../../app/m28-rules-studio-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticRulesStudioStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M28-S01', ['Rules Studio', 'Synthetic rules studio', 'Rules Studio review without rule execution']],
  ['M28-S02', ['Standing Order Builder', 'Synthetic standing order builder', 'Standing order review without activation']],
  ['M28-S03', ['Payer Rule Editor', 'Synthetic payer rule editor', 'Payer rule review without evaluation']],
  ['M28-S04', ['Stop Logic Matrix', 'Synthetic stop logic matrix', 'Stop logic review without policy enforcement']],
  ['M28-S05', ['Simulation Test Harness', 'Synthetic simulation test harness', 'Simulation review without simulation execution']]
]);

for (const route of rulesStudioRuntimeRoutes) {
  const shell = getRulesStudioRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M28RulesStudioProductClient, { runtimeRoutes: rulesStudioRuntimeRoutes, shell }));

  assert(markup.includes('data-m28-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M28"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-rules-studio-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Rules Package A'), `${shell.screenId} missing synthetic Rules card`);
  assert(markup.includes('Synthetic Rules Package E'), `${shell.screenId} missing human-review synthetic Rules card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Rules Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('rule.drafted'), `${shell.screenId} missing rule drafted event trace`);
  assert(markup.includes('rule.simulated'), `${shell.screenId} missing rule simulated event trace`);
  assert(markup.includes('rule.approved'), `${shell.screenId} missing rule approved event trace`);
  assert(markup.includes('rule.published'), `${shell.screenId} missing rule published event trace`);
  assert(markup.includes('rule.rollback'), `${shell.screenId} missing rule rollback event trace`);
  assert(markup.includes('Do not execute rule authoring, run rule simulation, approve rules, activate rules, roll back rules, or enforce policies from this shell.'), `${shell.screenId} missing Rules runtime guardrail`);
  assert(markup.includes('Do not update rule sets, rules, conditions, actions, rule test cases, policy sources, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Rules mutation guardrail`);
  assert(markup.includes('Do not call M28 OpenAPI endpoints, policy engines, payer systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Rules external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, rules evaluation, rules activation, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Rules implementation guardrail`);
  assert(markup.includes('Future Rules Studio runtime work must define source-backed rule grammar, approval workflow, RBAC/ABAC, audit payloads, idempotency, rollback handling, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('execute rule authoring'), `${shell.screenId} missing authoring disabled label`);
  assert(markup.includes('run rule simulation'), `${shell.screenId} missing simulation disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('rule authoring execution=false'), `${shell.screenId} missing rule authoring boundary`);
  assert(markup.includes('rule simulation=false'), `${shell.screenId} missing simulation boundary`);
  assert(markup.includes('rule approval=false'), `${shell.screenId} missing approval boundary`);
  assert(markup.includes('rule activation=false'), `${shell.screenId} missing activation boundary`);
  assert(markup.includes('rule rollback=false'), `${shell.screenId} missing rollback boundary`);
  assert(markup.includes('policy enforcement=false'), `${shell.screenId} missing policy boundary`);
  assert(markup.includes('standing-order activation=false'), `${shell.screenId} missing standing-order boundary`);
  assert(markup.includes('payer-rule evaluation=false'), `${shell.screenId} missing payer-rule boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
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
  for (const forbiddenOutput of ['rule authored', 'rule simulated successfully', 'rule approved', 'rule activated', 'rule rolled back', 'policy enforced', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Rules output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticRulesStudioRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticRulesStudioView(buildSyntheticRulesStudioInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Rules view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticRulesStudioInitialState();
const selected = syntheticRulesStudioReducer(initial, { type: 'select_rules', rulesKey: 'rules-package-e' });
assert.equal(selected.selectedRulesKey, 'rules-package-e');

const reviewed = syntheticRulesStudioReducer(selected, { type: 'mark_evidence_reviewed', rulesKey: 'rules-package-e', itemKey: 'simulation' });
assert(reviewed.reviewedEvidence.includes('rules-package-e:simulation'));
assert(!initial.reviewedEvidence.includes('rules-package-e:simulation'));

const lane = syntheticRulesStudioReducer(reviewed, { type: 'set_rules_lane', rulesKey: 'rules-package-e', laneLabel: 'rules_ready' });
assert.equal(deriveSyntheticRulesStudioView(lane).selectedRow.effectiveLaneLabel, 'rules_ready');

const assigned = syntheticRulesStudioReducer(lane, { type: 'assign_owner', rulesKey: 'rules-package-e', ownerLabel: 'Rules Reviewer' });
assert.equal(deriveSyntheticRulesStudioView(assigned).selectedRow.effectiveOwnerLabel, 'Rules Reviewer');

let state = syntheticRulesStudioReducer(assigned, { type: 'add_rule_set_note', rulesKey: 'rules-package-e', label: 'Local rule-set note' });
assert.equal(state.ruleSetNotes[0].label, 'Local rule-set note');
state = syntheticRulesStudioReducer(state, { type: 'add_condition_note', rulesKey: 'rules-package-e', label: 'Local condition note' });
assert.equal(state.conditionNotes[0].label, 'Local condition note');
state = syntheticRulesStudioReducer(state, { type: 'add_action_note', rulesKey: 'rules-package-e', label: 'Local action note' });
assert.equal(state.actionNotes[0].label, 'Local action note');
state = syntheticRulesStudioReducer(state, { type: 'add_payer_rule_note', rulesKey: 'rules-package-e', label: 'Local payer-rule note' });
assert.equal(state.payerRuleNotes[0].label, 'Local payer-rule note');
state = syntheticRulesStudioReducer(state, { type: 'add_stop_logic_note', rulesKey: 'rules-package-e', label: 'Local stop-logic note' });
assert.equal(state.stopLogicNotes[0].label, 'Local stop-logic note');
state = syntheticRulesStudioReducer(state, { type: 'add_simulation_note', rulesKey: 'rules-package-e', label: 'Local simulation note' });
assert.equal(state.simulationNotes[0].label, 'Local simulation note');

assert.equal(validateRulesStudioShellCatalog().ok, true);

console.log('AURA M28 full product module smoke checks passed');
