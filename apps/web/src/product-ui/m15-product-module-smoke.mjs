import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M15CareOpsProductClient } from '../../app/m15-careops-product-client.js';
import { careOpsRuntimeRoutes, getCareOpsRouteShellBySlug } from '../careops-shells.mjs';
import { validateM15SyntheticCareOpsSlice } from '../m15-synthetic-careops-slice.mjs';
import {
  buildSyntheticCareOpsInitialState,
  deriveSyntheticCareOpsView,
  syntheticCareOpsReducer,
  syntheticCareOpsRuntimeSafety
} from '../state/useSyntheticCareOpsStore.js';

const clientSource = readFileSync(new URL('../../app/m15-careops-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticCareOpsStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M15-S01', ['CareOps Eligibility Registry', 'Synthetic CareOps opportunity registry', 'Program opportunity labels without eligibility detection']],
  ['M15-S02', ['TCM Command Flow', 'Synthetic TCM command flow', 'Transition continuity without TCM workflow start']],
  ['M15-S03', ['CCM/APCM Enrollment Panel', 'Synthetic enrollment readiness panel', 'CCM/APCM enrollment readiness without activation']],
  ['M15-S04', ['RPM Device Board', 'Synthetic RPM device readiness board', 'device fit label / no assignment']],
  ['M15-S05', ['Care Plan Builder', 'Synthetic care-plan draft builder', 'Care-plan draft preview without approval']]
]);

for (const route of careOpsRuntimeRoutes) {
  const shell = getCareOpsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M15CareOpsProductClient, { runtimeRoutes: careOpsRuntimeRoutes, shell }));

  assert(markup.includes('data-m15-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic CareOps card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic CareOps card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('eligibility detection=false'), `${shell.screenId} missing eligibility boundary`);
  assert(markup.includes('program activation=false'), `${shell.screenId} missing activation boundary`);
  assert(markup.includes('care management enrollment=false'), `${shell.screenId} missing enrollment boundary`);
  assert(markup.includes('consent capture=false'), `${shell.screenId} missing consent boundary`);
  assert(markup.includes('care plan approval=false'), `${shell.screenId} missing care-plan approval boundary`);
  assert(markup.includes('monthly activity tracking=false'), `${shell.screenId} missing monthly tracking boundary`);
  assert(markup.includes('billing readiness calculation=false'), `${shell.screenId} missing billing readiness boundary`);
  assert(markup.includes('TCM workflow start=false'), `${shell.screenId} missing TCM workflow boundary`);
  assert(markup.includes('RPM device assignment=false'), `${shell.screenId} missing RPM boundary`);
  assert(markup.includes('patient outreach=false'), `${shell.screenId} missing outreach boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied'), `${shell.screenId} missing permission-denied state`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticCareOpsRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticCareOpsView(buildSyntheticCareOpsInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `CareOps view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticCareOpsInitialState();
const selected = syntheticCareOpsReducer(initial, { type: 'select_careops_item', careOpsKey: 'careops-context-4' });
assert.equal(selected.selectedCareOpsKey, 'careops-context-4');

const reviewed = syntheticCareOpsReducer(selected, { type: 'mark_evidence_reviewed', careOpsKey: 'careops-context-4', itemKey: 'program' });
assert(reviewed.reviewedEvidence.includes('careops-context-4:program'));
assert(!initial.reviewedEvidence.includes('careops-context-4:program'));

const lane = syntheticCareOpsReducer(reviewed, { type: 'set_careops_lane', careOpsKey: 'careops-context-4', laneLabel: 'care_plan_review' });
assert.equal(deriveSyntheticCareOpsView(lane).selectedRow.effectiveLaneLabel, 'care_plan_review');

const assigned = syntheticCareOpsReducer(lane, { type: 'assign_owner', careOpsKey: 'careops-context-4', ownerLabel: 'Care manager' });
assert.equal(deriveSyntheticCareOpsView(assigned).selectedRow.effectiveOwnerLabel, 'Care manager');

const opportunityNote = syntheticCareOpsReducer(assigned, { type: 'add_opportunity_note', careOpsKey: 'careops-context-4', label: 'Local opportunity review note' });
assert.equal(opportunityNote.opportunityNotes[0].label, 'Local opportunity review note');

const transitionNote = syntheticCareOpsReducer(opportunityNote, { type: 'add_transition_note', careOpsKey: 'careops-context-4', label: 'Local TCM continuity note' });
assert.equal(transitionNote.transitionNotes[0].label, 'Local TCM continuity note');

const enrollmentNote = syntheticCareOpsReducer(transitionNote, { type: 'add_enrollment_note', careOpsKey: 'careops-context-4', label: 'Local enrollment boundary note' });
assert.equal(enrollmentNote.enrollmentNotes[0].label, 'Local enrollment boundary note');

const deviceNote = syntheticCareOpsReducer(enrollmentNote, { type: 'add_device_note', careOpsKey: 'careops-context-4', label: 'Local RPM device-readiness note' });
assert.equal(deviceNote.deviceNotes[0].label, 'Local RPM device-readiness note');

const carePlanNote = syntheticCareOpsReducer(deviceNote, { type: 'add_care_plan_note', careOpsKey: 'careops-context-4', label: 'Local care-plan draft note' });
assert.equal(carePlanNote.carePlanNotes[0].label, 'Local care-plan draft note');

const section = syntheticCareOpsReducer(carePlanNote, { type: 'mark_section_reviewed', careOpsKey: 'careops-context-4', sectionKey: 'care-plan' });
assert(section.reviewedSections.includes('careops-context-4:care-plan'));

assert.equal(validateM15SyntheticCareOpsSlice().ok, true);

console.log('AURA M15 full product module smoke checks passed');
