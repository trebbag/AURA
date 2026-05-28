import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M18PatientConciergeProductClient } from '../../app/m18-patient-concierge-product-client.js';
import { getPatientConciergeRouteShellBySlug, patientConciergeRuntimeRoutes, validatePatientConciergeShellCatalog } from '../patient-concierge-shells.mjs';
import {
  buildSyntheticPatientConciergeInitialState,
  deriveSyntheticPatientConciergeView,
  syntheticPatientConciergeReducer,
  syntheticPatientConciergeRuntimeSafety
} from '../state/useSyntheticPatientConciergeStore.js';

const clientSource = readFileSync(new URL('../../app/m18-patient-concierge-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticPatientConciergeStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M18-S01', ['Patient Concierge Inbox', 'Synthetic patient concierge inbox', 'Inbox review without message sending']],
  ['M18-S02', ['SMS/Web Campaign Builder', 'Synthetic SMS web campaign builder', 'Campaign draft review without campaign launch']],
  ['M18-S03', ['Digital Forms Portal', 'Synthetic digital forms portal', 'Forms readiness review without form completion']],
  ['M18-S04', ['Wayfinding and Wait-Time Board', 'Synthetic wayfinding wait-time board', 'Wait-time review without wait update sending']],
  ['M18-S05', ['Patient Financial Message Console', 'Synthetic patient financial message console', 'Financial message review without payment message sending']]
]);

for (const route of patientConciergeRuntimeRoutes) {
  const shell = getPatientConciergeRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M18PatientConciergeProductClient, { runtimeRoutes: patientConciergeRuntimeRoutes, shell }));

  assert(markup.includes('data-m18-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M18"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-patient-concierge-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Patient Concierge card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic Patient Concierge card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('message.sent'), `${shell.screenId} missing message event trace`);
  assert(markup.includes('form.completed'), `${shell.screenId} missing form event trace`);
  assert(markup.includes('patient.reply.received'), `${shell.screenId} missing reply event trace`);
  assert(markup.includes('wait.update.sent'), `${shell.screenId} missing wait update event trace`);
  assert(markup.includes('digital.barrier.logged'), `${shell.screenId} missing digital barrier event trace`);
  assert(markup.includes('Do not send patient messages'), `${shell.screenId} missing message guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing message boundary`);
  assert(markup.includes('reply processing=false'), `${shell.screenId} missing reply boundary`);
  assert(markup.includes('SMS/web campaign launch=false'), `${shell.screenId} missing campaign boundary`);
  assert(markup.includes('digital form completion=false'), `${shell.screenId} missing form boundary`);
  assert(markup.includes('wait update sending=false'), `${shell.screenId} missing wait boundary`);
  assert(markup.includes('financial message sending=false'), `${shell.screenId} missing financial boundary`);
  assert(markup.includes('patient portal calls=false'), `${shell.screenId} missing portal boundary`);
  assert(markup.includes('payment system calls=false'), `${shell.screenId} missing payment boundary`);
  assert(markup.includes('payer calls=false'), `${shell.screenId} missing payer boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing copilot context source field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticPatientConciergeRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticPatientConciergeView(buildSyntheticPatientConciergeInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Patient Concierge view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticPatientConciergeInitialState();
const selected = syntheticPatientConciergeReducer(initial, { type: 'select_concierge_item', conciergeItemKey: 'concierge-context-d' });
assert.equal(selected.selectedConciergeItemKey, 'concierge-context-d');

const reviewed = syntheticPatientConciergeReducer(selected, { type: 'mark_evidence_reviewed', conciergeItemKey: 'concierge-context-d', itemKey: 'financial' });
assert(reviewed.reviewedEvidence.includes('concierge-context-d:financial'));
assert(!initial.reviewedEvidence.includes('concierge-context-d:financial'));

const lane = syntheticPatientConciergeReducer(reviewed, { type: 'set_concierge_lane', conciergeItemKey: 'concierge-context-d', laneLabel: 'ready_for_concierge_review' });
assert.equal(deriveSyntheticPatientConciergeView(lane).selectedRow.effectiveLaneLabel, 'ready_for_concierge_review');

const assigned = syntheticPatientConciergeReducer(lane, { type: 'assign_owner', conciergeItemKey: 'concierge-context-d', ownerLabel: 'Concierge Coordinator' });
assert.equal(deriveSyntheticPatientConciergeView(assigned).selectedRow.effectiveOwnerLabel, 'Concierge Coordinator');

const inboxNote = syntheticPatientConciergeReducer(assigned, { type: 'add_inbox_note', conciergeItemKey: 'concierge-context-d', label: 'Local inbox note' });
assert.equal(inboxNote.inboxNotes[0].label, 'Local inbox note');

const campaignNote = syntheticPatientConciergeReducer(inboxNote, { type: 'add_campaign_note', conciergeItemKey: 'concierge-context-d', label: 'Local campaign note' });
assert.equal(campaignNote.campaignNotes[0].label, 'Local campaign note');

const formNote = syntheticPatientConciergeReducer(campaignNote, { type: 'add_form_note', conciergeItemKey: 'concierge-context-d', label: 'Local form note' });
assert.equal(formNote.formNotes[0].label, 'Local form note');

const waitNote = syntheticPatientConciergeReducer(formNote, { type: 'add_wait_note', conciergeItemKey: 'concierge-context-d', label: 'Local wait note' });
assert.equal(waitNote.waitNotes[0].label, 'Local wait note');

const financialNote = syntheticPatientConciergeReducer(waitNote, { type: 'add_financial_note', conciergeItemKey: 'concierge-context-d', label: 'Local financial note' });
assert.equal(financialNote.financialNotes[0].label, 'Local financial note');

const barrierNote = syntheticPatientConciergeReducer(financialNote, { type: 'add_barrier_note', conciergeItemKey: 'concierge-context-d', label: 'Local barrier note' });
assert.equal(barrierNote.barrierNotes[0].label, 'Local barrier note');

const section = syntheticPatientConciergeReducer(barrierNote, { type: 'mark_section_reviewed', conciergeItemKey: 'concierge-context-d', sectionKey: 'financial' });
assert(section.reviewedSections.includes('concierge-context-d:financial'));

assert.equal(validatePatientConciergeShellCatalog().ok, true);

console.log('AURA M18 full product module smoke checks passed');
