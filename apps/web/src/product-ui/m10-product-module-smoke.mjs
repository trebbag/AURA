import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M10MedicationSentinelProductClient } from '../../app/m10-medication-sentinel-product-client.js';
import { getMedicationSentinelRouteShellBySlug, medicationSentinelRuntimeRoutes, validateMedicationSentinelShellCatalog } from '../medication-sentinel-shells.mjs';
import {
  buildSyntheticMedicationSentinelInitialState,
  deriveSyntheticMedicationSentinelView,
  syntheticMedicationSentinelReducer,
  syntheticMedicationSentinelRuntimeSafety
} from '../state/useSyntheticMedicationSentinelStore.js';

const clientSource = readFileSync(new URL('../../app/m10-medication-sentinel-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticMedicationSentinelStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M10-S01', ['Medication Review Workbench', 'Synthetic medication review workbench', 'Medication review without reconciliation']],
  ['M10-S02', ['Fill History Timeline', 'Synthetic fill history timeline', 'Fill-history review without interpretation']],
  ['M10-S03', ['Formulary Barrier Queue', 'Synthetic formulary barrier queue', 'Formulary review without payer action']],
  ['M10-S04', ['PDMP Workflow Tracker', 'Synthetic PDMP workflow tracker', 'PDMP review without query']],
  ['M10-S05', ['Refill Synchronization Panel', 'Synthetic refill synchronization panel', 'Refill review without synchronization']]
]);

for (const route of medicationSentinelRuntimeRoutes) {
  const shell = getMedicationSentinelRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M10MedicationSentinelProductClient, { runtimeRoutes: medicationSentinelRuntimeRoutes, shell }));

  assert(markup.includes('data-m10-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M10"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-medication-sentinel-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Medication Sentinel card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic Medication Sentinel card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('med.profile.updated'), `${shell.screenId} missing med profile event trace`);
  assert(markup.includes('med.discrepancy.created'), `${shell.screenId} missing discrepancy event trace`);
  assert(markup.includes('adherence.risk.detected'), `${shell.screenId} missing adherence event trace`);
  assert(markup.includes('formulary.barrier.detected'), `${shell.screenId} missing formulary event trace`);
  assert(markup.includes('med.risk.escalated'), `${shell.screenId} missing med risk event trace`);
  assert(markup.includes('Do not reconcile medications'), `${shell.screenId} missing Medication Sentinel guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('medication reconciliation=false'), `${shell.screenId} missing reconciliation boundary`);
  assert(markup.includes('medication discrepancy creation=false'), `${shell.screenId} missing discrepancy boundary`);
  assert(markup.includes('adherence risk detection=false'), `${shell.screenId} missing adherence boundary`);
  assert(markup.includes('formulary barrier checks=false'), `${shell.screenId} missing formulary boundary`);
  assert(markup.includes('PDMP queries=false'), `${shell.screenId} missing PDMP boundary`);
  assert(markup.includes('refill synchronization=false'), `${shell.screenId} missing refill boundary`);
  assert(markup.includes('pharmacy calls=false'), `${shell.screenId} missing pharmacy boundary`);
  assert(markup.includes('orders=false'), `${shell.screenId} missing order boundary`);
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

for (const [key, value] of Object.entries(syntheticMedicationSentinelRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticMedicationSentinelView(buildSyntheticMedicationSentinelInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Medication Sentinel view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticMedicationSentinelInitialState();
const selected = syntheticMedicationSentinelReducer(initial, { type: 'select_medication', medicationKey: 'medication-context-d' });
assert.equal(selected.selectedMedicationKey, 'medication-context-d');

const reviewed = syntheticMedicationSentinelReducer(selected, { type: 'mark_evidence_reviewed', medicationKey: 'medication-context-d', itemKey: 'pdmp' });
assert(reviewed.reviewedEvidence.includes('medication-context-d:pdmp'));
assert(!initial.reviewedEvidence.includes('medication-context-d:pdmp'));

const lane = syntheticMedicationSentinelReducer(reviewed, { type: 'set_medication_lane', medicationKey: 'medication-context-d', laneLabel: 'source_ready' });
assert.equal(deriveSyntheticMedicationSentinelView(lane).selectedRow.effectiveLaneLabel, 'source_ready');

const assigned = syntheticMedicationSentinelReducer(lane, { type: 'assign_owner', medicationKey: 'medication-context-d', ownerLabel: 'Pharmacy Tech' });
assert.equal(deriveSyntheticMedicationSentinelView(assigned).selectedRow.effectiveOwnerLabel, 'Pharmacy Tech');

let state = syntheticMedicationSentinelReducer(assigned, { type: 'add_source_note', medicationKey: 'medication-context-d', label: 'Local source note' });
assert.equal(state.sourceNotes[0].label, 'Local source note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_fill_note', medicationKey: 'medication-context-d', label: 'Local fill note' });
assert.equal(state.fillNotes[0].label, 'Local fill note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_adherence_note', medicationKey: 'medication-context-d', label: 'Local adherence note' });
assert.equal(state.adherenceNotes[0].label, 'Local adherence note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_formulary_note', medicationKey: 'medication-context-d', label: 'Local formulary note' });
assert.equal(state.formularyNotes[0].label, 'Local formulary note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_pdmp_note', medicationKey: 'medication-context-d', label: 'Local PDMP note' });
assert.equal(state.pdmpNotes[0].label, 'Local PDMP note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_refill_note', medicationKey: 'medication-context-d', label: 'Local refill note' });
assert.equal(state.refillNotes[0].label, 'Local refill note');
state = syntheticMedicationSentinelReducer(state, { type: 'add_pharmacy_note', medicationKey: 'medication-context-d', label: 'Local pharmacy note' });
assert.equal(state.pharmacyNotes[0].label, 'Local pharmacy note');

assert.equal(validateMedicationSentinelShellCatalog().ok, true);

console.log('AURA M10 full product module smoke checks passed');
