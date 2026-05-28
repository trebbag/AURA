import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M33ValueStudioProductClient } from '../../app/m33-value-studio-product-client.js';
import { getValueBasedRouteShellBySlug, valueBasedRuntimeRoutes } from '../value-based-shells.mjs';
import { validateM33SyntheticValueStudioSlice } from '../m33-synthetic-value-studio-slice.mjs';
import {
  buildSyntheticValueStudioInitialState,
  deriveSyntheticValueStudioView,
  syntheticValueStudioReducer,
  syntheticValueStudioRuntimeSafety
} from '../state/useSyntheticValueStudioStore.js';

const clientSource = readFileSync(new URL('../../app/m33-value-studio-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticValueStudioStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M33-S01', ['Value-Based Contract Cockpit', 'Synthetic value-based contract cockpit', 'Contract review without import or calculation']],
  ['M33-S02', ['Stars and HEDIS Performance Studio', 'Synthetic Stars and HEDIS performance studio', 'Stars HEDIS review without quality publication']],
  ['M33-S03', ['Risk Adjustment Review Board', 'Synthetic risk adjustment review board', 'Risk review item 1']],
  ['M33-S04', ['Payer Attribution Explorer', 'Synthetic payer attribution explorer', 'Attribution review without updates']],
  ['M33-S05', ['Incentive Opportunity Modeler', 'Synthetic incentive opportunity modeler', 'Incentive opportunity without modeling']]
]);

for (const route of valueBasedRuntimeRoutes) {
  const shell = getValueBasedRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M33ValueStudioProductClient, { runtimeRoutes: valueBasedRuntimeRoutes, shell }));

  assert(markup.includes('data-m33-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M33"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Value Studio card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Value Studio card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('contract import=false'), `${shell.screenId} missing contract import boundary`);
  assert(markup.includes('contract performance calculation=false'), `${shell.screenId} missing performance calculation boundary`);
  assert(markup.includes('Stars HEDIS publication=false'), `${shell.screenId} missing quality publication boundary`);
  assert(markup.includes('quality gap closure=false'), `${shell.screenId} missing gap closure boundary`);
  assert(markup.includes('risk adjustment actions=false'), `${shell.screenId} missing risk adjustment boundary`);
  assert(markup.includes('risk adjustment finalization=false'), `${shell.screenId} missing risk finalization boundary`);
  assert(markup.includes('attribution updates=false'), `${shell.screenId} missing attribution boundary`);
  assert(markup.includes('payer export=false'), `${shell.screenId} missing payer export boundary`);
  assert(markup.includes('incentive modeling=false'), `${shell.screenId} missing incentive boundary`);
  assert(markup.includes('payer submission=false'), `${shell.screenId} missing payer submission boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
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

for (const [key, value] of Object.entries(syntheticValueStudioRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticValueStudioView(buildSyntheticValueStudioInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Value Studio view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticValueStudioInitialState();
const selected = syntheticValueStudioReducer(initial, { type: 'select_value_item', valueItemKey: 'value-studio-context-4' });
assert.equal(selected.selectedValueItemKey, 'value-studio-context-4');

const reviewed = syntheticValueStudioReducer(selected, { type: 'mark_evidence_reviewed', valueItemKey: 'value-studio-context-4', itemKey: 'contract' });
assert(reviewed.reviewedEvidence.includes('value-studio-context-4:contract'));
assert(!initial.reviewedEvidence.includes('value-studio-context-4:contract'));

const lane = syntheticValueStudioReducer(reviewed, { type: 'set_value_lane', valueItemKey: 'value-studio-context-4', laneLabel: 'ready_for_staff_review' });
assert.equal(deriveSyntheticValueStudioView(lane).selectedRow.effectiveLaneLabel, 'ready_for_staff_review');

const assigned = syntheticValueStudioReducer(lane, { type: 'assign_owner', valueItemKey: 'value-studio-context-4', ownerLabel: 'Value contract lead' });
assert.equal(deriveSyntheticValueStudioView(assigned).selectedRow.effectiveOwnerLabel, 'Value contract lead');

const contractNote = syntheticValueStudioReducer(assigned, { type: 'add_contract_note', valueItemKey: 'value-studio-context-4', label: 'Local contract review note' });
assert.equal(contractNote.contractNotes[0].label, 'Local contract review note');

const qualityNote = syntheticValueStudioReducer(contractNote, { type: 'add_quality_note', valueItemKey: 'value-studio-context-4', label: 'Local Stars HEDIS note' });
assert.equal(qualityNote.qualityNotes[0].label, 'Local Stars HEDIS note');

const riskNote = syntheticValueStudioReducer(qualityNote, { type: 'add_risk_note', valueItemKey: 'value-studio-context-4', label: 'Local risk review note' });
assert.equal(riskNote.riskNotes[0].label, 'Local risk review note');

const attributionNote = syntheticValueStudioReducer(riskNote, { type: 'add_attribution_note', valueItemKey: 'value-studio-context-4', label: 'Local attribution review note' });
assert.equal(attributionNote.attributionNotes[0].label, 'Local attribution review note');

const incentiveNote = syntheticValueStudioReducer(attributionNote, { type: 'add_incentive_note', valueItemKey: 'value-studio-context-4', label: 'Local incentive review note' });
assert.equal(incentiveNote.incentiveNotes[0].label, 'Local incentive review note');

const section = syntheticValueStudioReducer(incentiveNote, { type: 'mark_section_reviewed', valueItemKey: 'value-studio-context-4', sectionKey: 'incentive' });
assert(section.reviewedSections.includes('value-studio-context-4:incentive'));

assert.equal(validateM33SyntheticValueStudioSlice().ok, true);

console.log('AURA M33 full product module smoke checks passed');
