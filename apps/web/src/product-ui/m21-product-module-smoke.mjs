import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M21ChargeIntegrityProductClient } from '../../app/m21-charge-integrity-product-client.js';
import { chargeIntegrityRuntimeRoutes, getChargeIntegrityRouteShellBySlug } from '../charge-integrity-shells.mjs';
import { validateM21SyntheticChargeIntegritySlice } from '../m21-synthetic-charge-integrity-slice.mjs';
import {
  buildSyntheticChargeIntegrityInitialState,
  deriveSyntheticChargeIntegrityView,
  syntheticChargeIntegrityReducer,
  syntheticChargeIntegrityRuntimeSafety
} from '../state/useSyntheticChargeIntegrityStore.js';

const clientSource = readFileSync(new URL('../../app/m21-charge-integrity-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticChargeIntegrityStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M21-S01', ['ClaimGuard Prebill Board', 'Synthetic ClaimGuard prebill review board', 'Synthetic prebill labels without scoring']],
  ['M21-S02', ['Charge Candidate Queue', 'Synthetic charge candidate review queue', 'Charge candidate labels without creation']],
  ['M21-S03', ['Documentation Gap Panel', 'Synthetic documentation gap review panel', 'Documentation gaps without sufficiency decisions']],
  ['M21-S04', ['Risk-Adjustment Evidence Viewer', 'Synthetic risk-adjustment evidence viewer', 'Risk evidence item 1']],
  ['M21-S05', ['Denial Learning Console', 'Synthetic denial learning review console', 'Denial learning without automation']]
]);

for (const route of chargeIntegrityRuntimeRoutes) {
  const shell = getChargeIntegrityRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M21ChargeIntegrityProductClient, { runtimeRoutes: chargeIntegrityRuntimeRoutes, shell }));

  assert(markup.includes('data-m21-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Charge Integrity card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Charge Integrity card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('claim readiness scoring=false'), `${shell.screenId} missing claim-readiness boundary`);
  assert(markup.includes('charge creation=false'), `${shell.screenId} missing charge creation boundary`);
  assert(markup.includes('documentation hold creation=false'), `${shell.screenId} missing documentation hold boundary`);
  assert(markup.includes('coding review completion=false'), `${shell.screenId} missing coding boundary`);
  assert(markup.includes('medical necessity finalization=false'), `${shell.screenId} missing medical-necessity boundary`);
  assert(markup.includes('risk adjustment finalization=false'), `${shell.screenId} missing risk adjustment boundary`);
  assert(markup.includes('denial root-cause logging=false'), `${shell.screenId} missing denial learning boundary`);
  assert(markup.includes('claim submission=false'), `${shell.screenId} missing claim submission boundary`);
  assert(markup.includes('payer submission=false'), `${shell.screenId} missing payer submission boundary`);
  assert(markup.includes('collections pressure=false'), `${shell.screenId} missing collections boundary`);
  assert(markup.includes('care denial=false'), `${shell.screenId} missing care denial boundary`);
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

for (const [key, value] of Object.entries(syntheticChargeIntegrityRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticChargeIntegrityView(buildSyntheticChargeIntegrityInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Charge Integrity view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticChargeIntegrityInitialState();
const selected = syntheticChargeIntegrityReducer(initial, { type: 'select_charge_item', chargeItemKey: 'charge-integrity-context-4' });
assert.equal(selected.selectedChargeItemKey, 'charge-integrity-context-4');

const reviewed = syntheticChargeIntegrityReducer(selected, { type: 'mark_evidence_reviewed', chargeItemKey: 'charge-integrity-context-4', itemKey: 'candidate' });
assert(reviewed.reviewedEvidence.includes('charge-integrity-context-4:candidate'));
assert(!initial.reviewedEvidence.includes('charge-integrity-context-4:candidate'));

const lane = syntheticChargeIntegrityReducer(reviewed, { type: 'set_charge_lane', chargeItemKey: 'charge-integrity-context-4', laneLabel: 'ready_for_staff_review' });
assert.equal(deriveSyntheticChargeIntegrityView(lane).selectedRow.effectiveLaneLabel, 'ready_for_staff_review');

const assigned = syntheticChargeIntegrityReducer(lane, { type: 'assign_owner', chargeItemKey: 'charge-integrity-context-4', ownerLabel: 'Billing lead' });
assert.equal(deriveSyntheticChargeIntegrityView(assigned).selectedRow.effectiveOwnerLabel, 'Billing lead');

const prebillNote = syntheticChargeIntegrityReducer(assigned, { type: 'add_prebill_note', chargeItemKey: 'charge-integrity-context-4', label: 'Local prebill review note' });
assert.equal(prebillNote.prebillNotes[0].label, 'Local prebill review note');

const candidateNote = syntheticChargeIntegrityReducer(prebillNote, { type: 'add_candidate_note', chargeItemKey: 'charge-integrity-context-4', label: 'Local candidate review note' });
assert.equal(candidateNote.candidateNotes[0].label, 'Local candidate review note');

const documentationNote = syntheticChargeIntegrityReducer(candidateNote, { type: 'add_documentation_note', chargeItemKey: 'charge-integrity-context-4', label: 'Local documentation review note' });
assert.equal(documentationNote.documentationNotes[0].label, 'Local documentation review note');

const riskNote = syntheticChargeIntegrityReducer(documentationNote, { type: 'add_risk_note', chargeItemKey: 'charge-integrity-context-4', label: 'Local risk evidence note' });
assert.equal(riskNote.riskNotes[0].label, 'Local risk evidence note');

const denialNote = syntheticChargeIntegrityReducer(riskNote, { type: 'add_denial_note', chargeItemKey: 'charge-integrity-context-4', label: 'Local denial learning note' });
assert.equal(denialNote.denialNotes[0].label, 'Local denial learning note');

const section = syntheticChargeIntegrityReducer(denialNote, { type: 'mark_section_reviewed', chargeItemKey: 'charge-integrity-context-4', sectionKey: 'denial-learning' });
assert(section.reviewedSections.includes('charge-integrity-context-4:denial-learning'));

assert.equal(validateM21SyntheticChargeIntegritySlice().ok, true);

console.log('AURA M21 full product module smoke checks passed');
