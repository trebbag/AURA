import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M30PlaybookProductClient } from '../../app/m30-playbook-product-client.js';
import { getPlaybookRouteShellBySlug, playbookRuntimeRoutes, validatePlaybookShellCatalog } from '../playbook-shells.mjs';
import {
  buildSyntheticPlaybookInitialState,
  deriveSyntheticPlaybookView,
  syntheticPlaybookReducer,
  syntheticPlaybookRuntimeSafety
} from '../state/useSyntheticPlaybookStore.js';

const clientSource = readFileSync(new URL('../../app/m30-playbook-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticPlaybookStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M30-S01', ['Primary Care Service Playbook Home', 'Synthetic service playbook home', 'Service playbook review without playbook execution']],
  ['M30-S02', ['AWV/IPPE Playbook Builder', 'Synthetic AWV/IPPE playbook builder', 'AWV/IPPE review without checklist completion']],
  ['M30-S03', ['TCM Playbook Command View', 'Synthetic TCM playbook command view', 'TCM review without service-state transition']],
  ['M30-S04', ['Chronic Disease Follow-up Playbook', 'Synthetic chronic follow-up playbook', 'Chronic follow-up review without clinical or billing finalization']],
  ['M30-S05', ['Procedure Vaccine Lab Service Guardrail Board', 'Synthetic service guardrail board', 'Procedure, vaccine, and lab guardrail review without runtime guardrail execution']]
]);

for (const route of playbookRuntimeRoutes) {
  const shell = getPlaybookRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M30PlaybookProductClient, { runtimeRoutes: playbookRuntimeRoutes, shell }));

  assert(markup.includes('data-m30-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M30"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-playbook-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Playbook Package A'), `${shell.screenId} missing synthetic Playbook card`);
  assert(markup.includes('Synthetic Playbook Package E'), `${shell.screenId} missing human-review synthetic Playbook card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Playbook Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('playbook.published'), `${shell.screenId} missing playbook published event trace`);
  assert(markup.includes('m30.service_playbook.changed'), `${shell.screenId} missing service playbook event trace`);
  assert(markup.includes('m30.service_checklist.changed'), `${shell.screenId} missing checklist event trace`);
  assert(markup.includes('m30.service_state.changed'), `${shell.screenId} missing service state event trace`);
  assert(markup.includes('m30.playbook_version.changed'), `${shell.screenId} missing version event trace`);
  assert(markup.includes('m30.service_opportunity.changed'), `${shell.screenId} missing opportunity event trace`);
  assert(markup.includes('Do not execute playbooks, mark services ready, advance service state, complete checklists, calculate billing readiness, or create service opportunities from this shell.'), `${shell.screenId} missing Playbook runtime guardrail`);
  assert(markup.includes('Do not update service playbooks, checklists, service states, opportunity records, guardrails, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Playbook mutation guardrail`);
  assert(markup.includes('Do not call M30 OpenAPI endpoints, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Playbook external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, playbook execution, billing readiness, clinical readiness, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Playbook implementation guardrail`);
  assert(markup.includes('Future Playbook runtime work must define source-backed service rules, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('execute playbooks'), `${shell.screenId} missing playbook disabled label`);
  assert(markup.includes('calculate billing readiness'), `${shell.screenId} missing billing disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('playbook execution=false'), `${shell.screenId} missing playbook execution boundary`);
  assert(markup.includes('service readiness marking=false'), `${shell.screenId} missing service readiness boundary`);
  assert(markup.includes('service-state transition=false'), `${shell.screenId} missing service-state boundary`);
  assert(markup.includes('checklist completion=false'), `${shell.screenId} missing checklist boundary`);
  assert(markup.includes('billing readiness calculation=false'), `${shell.screenId} missing billing readiness boundary`);
  assert(markup.includes('service opportunity creation=false'), `${shell.screenId} missing opportunity boundary`);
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
  for (const forbiddenOutput of ['playbook executed', 'service marked ready', 'service state advanced', 'checklist completed', 'billing readiness calculated', 'service opportunity created', 'playbook published', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Playbook output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticPlaybookRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticPlaybookView(buildSyntheticPlaybookInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Playbook view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticPlaybookInitialState();
const selected = syntheticPlaybookReducer(initial, { type: 'select_playbook', playbookKey: 'playbook-package-e' });
assert.equal(selected.selectedPlaybookKey, 'playbook-package-e');

const reviewed = syntheticPlaybookReducer(selected, { type: 'mark_evidence_reviewed', playbookKey: 'playbook-package-e', itemKey: 'guardrail' });
assert(reviewed.reviewedEvidence.includes('playbook-package-e:guardrail'));
assert(!initial.reviewedEvidence.includes('playbook-package-e:guardrail'));

const lane = syntheticPlaybookReducer(reviewed, { type: 'set_playbook_lane', playbookKey: 'playbook-package-e', laneLabel: 'playbook_ready' });
assert.equal(deriveSyntheticPlaybookView(lane).selectedRow.effectiveLaneLabel, 'playbook_ready');

const assigned = syntheticPlaybookReducer(lane, { type: 'assign_owner', playbookKey: 'playbook-package-e', ownerLabel: 'Playbook Reviewer' });
assert.equal(deriveSyntheticPlaybookView(assigned).selectedRow.effectiveOwnerLabel, 'Playbook Reviewer');

let state = syntheticPlaybookReducer(assigned, { type: 'add_service_line_note', playbookKey: 'playbook-package-e', label: 'Local service-line note' });
assert.equal(state.serviceLineNotes[0].label, 'Local service-line note');
state = syntheticPlaybookReducer(state, { type: 'add_checklist_note', playbookKey: 'playbook-package-e', label: 'Local checklist note' });
assert.equal(state.checklistNotes[0].label, 'Local checklist note');
state = syntheticPlaybookReducer(state, { type: 'add_guardrail_note', playbookKey: 'playbook-package-e', label: 'Local guardrail note' });
assert.equal(state.guardrailNotes[0].label, 'Local guardrail note');
state = syntheticPlaybookReducer(state, { type: 'add_billing_note', playbookKey: 'playbook-package-e', label: 'Local billing-readiness note' });
assert.equal(state.billingNotes[0].label, 'Local billing-readiness note');
state = syntheticPlaybookReducer(state, { type: 'add_clinical_note', playbookKey: 'playbook-package-e', label: 'Local clinical-readiness note' });
assert.equal(state.clinicalNotes[0].label, 'Local clinical-readiness note');
state = syntheticPlaybookReducer(state, { type: 'add_version_note', playbookKey: 'playbook-package-e', label: 'Local version note' });
assert.equal(state.versionNotes[0].label, 'Local version note');

assert.equal(validatePlaybookShellCatalog().ok, true);

console.log('AURA M30 full product module smoke checks passed');
