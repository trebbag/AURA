import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M27VirtualCareProductClient } from '../../app/m27-virtual-care-product-client.js';
import { getVirtualCareRouteShellBySlug, validateVirtualCareShellCatalog, virtualCareRuntimeRoutes } from '../virtualcare-shells.mjs';
import {
  buildSyntheticVirtualCareInitialState,
  deriveSyntheticVirtualCareView,
  syntheticVirtualCareReducer,
  syntheticVirtualCareRuntimeSafety
} from '../state/useSyntheticVirtualCareStore.js';

const clientSource = readFileSync(new URL('../../app/m27-virtual-care-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticVirtualCareStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M27-S01', ['Hybrid Care Board', 'Synthetic hybrid care board', 'Hybrid care review without modality change']],
  ['M27-S02', ['Telehealth Queue', 'Synthetic telehealth queue', 'Telehealth review without video launch']],
  ['M27-S03', ['RPM/RTM Signal Monitor', 'Synthetic RPM RTM signal monitor', 'Remote signal review without reading ingestion']],
  ['M27-S04', ['Remote Escalation Panel', 'Synthetic remote escalation panel', 'Remote escalation review without workflow routing']],
  ['M27-S05', ['Device Onboarding Workflow', 'Synthetic device onboarding workflow', 'Device onboarding review without device assignment']]
]);

for (const route of virtualCareRuntimeRoutes) {
  const shell = getVirtualCareRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M27VirtualCareProductClient, { runtimeRoutes: virtualCareRuntimeRoutes, shell }));

  assert(markup.includes('data-m27-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M27"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-virtual-care-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic VirtualCare card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic VirtualCare card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('telehealth.precheck.completed'), `${shell.screenId} missing telehealth event trace`);
  assert(markup.includes('device.reading.received'), `${shell.screenId} missing reading event trace`);
  assert(markup.includes('remote.alert.created'), `${shell.screenId} missing alert event trace`);
  assert(markup.includes('device.enrolled'), `${shell.screenId} missing device event trace`);
  assert(markup.includes('visit.modality.changed'), `${shell.screenId} missing modality event trace`);
  assert(markup.includes('Do not launch telehealth'), `${shell.screenId} missing telehealth guardrail`);
  assert(markup.includes('send patient messages'), `${shell.screenId} missing message guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('telehealth launch=false'), `${shell.screenId} missing telehealth boundary`);
  assert(markup.includes('virtual rooming completion=false'), `${shell.screenId} missing rooming boundary`);
  assert(markup.includes('remote reading ingestion=false'), `${shell.screenId} missing reading boundary`);
  assert(markup.includes('device assignment=false'), `${shell.screenId} missing device boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing message boundary`);
  assert(markup.includes('remote escalation routing=false'), `${shell.screenId} missing escalation boundary`);
  assert(markup.includes('video session start=false'), `${shell.screenId} missing video boundary`);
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

for (const [key, value] of Object.entries(syntheticVirtualCareRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticVirtualCareView(buildSyntheticVirtualCareInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `VirtualCare view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticVirtualCareInitialState();
const selected = syntheticVirtualCareReducer(initial, { type: 'select_virtual_care_item', virtualCareItemKey: 'virtualcare-context-d' });
assert.equal(selected.selectedVirtualCareItemKey, 'virtualcare-context-d');

const reviewed = syntheticVirtualCareReducer(selected, { type: 'mark_evidence_reviewed', virtualCareItemKey: 'virtualcare-context-d', itemKey: 'escalation' });
assert(reviewed.reviewedEvidence.includes('virtualcare-context-d:escalation'));
assert(!initial.reviewedEvidence.includes('virtualcare-context-d:escalation'));

const lane = syntheticVirtualCareReducer(reviewed, { type: 'set_virtual_care_lane', virtualCareItemKey: 'virtualcare-context-d', laneLabel: 'ready_for_virtual_review' });
assert.equal(deriveSyntheticVirtualCareView(lane).selectedRow.effectiveLaneLabel, 'ready_for_virtual_review');

const assigned = syntheticVirtualCareReducer(lane, { type: 'assign_owner', virtualCareItemKey: 'virtualcare-context-d', ownerLabel: 'Virtual Care Coordinator' });
assert.equal(deriveSyntheticVirtualCareView(assigned).selectedRow.effectiveOwnerLabel, 'Virtual Care Coordinator');

const telehealthNote = syntheticVirtualCareReducer(assigned, { type: 'add_telehealth_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local telehealth note' });
assert.equal(telehealthNote.telehealthNotes[0].label, 'Local telehealth note');

const roomingNote = syntheticVirtualCareReducer(telehealthNote, { type: 'add_rooming_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local virtual rooming note' });
assert.equal(roomingNote.roomingNotes[0].label, 'Local virtual rooming note');

const signalNote = syntheticVirtualCareReducer(roomingNote, { type: 'add_signal_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local signal note' });
assert.equal(signalNote.signalNotes[0].label, 'Local signal note');

const escalationNote = syntheticVirtualCareReducer(signalNote, { type: 'add_escalation_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local escalation note' });
assert.equal(escalationNote.escalationNotes[0].label, 'Local escalation note');

const deviceNote = syntheticVirtualCareReducer(escalationNote, { type: 'add_device_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local device note' });
assert.equal(deviceNote.deviceNotes[0].label, 'Local device note');

const instructionNote = syntheticVirtualCareReducer(deviceNote, { type: 'add_instruction_note', virtualCareItemKey: 'virtualcare-context-d', label: 'Local instruction note' });
assert.equal(instructionNote.instructionNotes[0].label, 'Local instruction note');

const section = syntheticVirtualCareReducer(instructionNote, { type: 'mark_section_reviewed', virtualCareItemKey: 'virtualcare-context-d', sectionKey: 'remote' });
assert(section.reviewedSections.includes('virtualcare-context-d:remote'));

assert.equal(validateVirtualCareShellCatalog().ok, true);

console.log('AURA M27 full product module smoke checks passed');
