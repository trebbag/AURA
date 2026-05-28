import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M11RevCycleProductClient } from '../../app/m11-revcycle-product-client.js';
import { getRevCycleRouteShellBySlug, revCycleRuntimeRoutes } from '../revcycle-shells.mjs';
import { validateM11SyntheticRevCycleSlice } from '../m11-synthetic-revcycle-slice.mjs';
import {
  buildSyntheticRevCycleInitialState,
  deriveSyntheticRevCycleView,
  syntheticRevCycleReducer,
  syntheticRevCycleRuntimeSafety
} from '../state/useSyntheticRevCycleStore.js';

const clientSource = readFileSync(new URL('../../app/m11-revcycle-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticRevCycleStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M11-S01', ['Revenue Readiness Board', 'Synthetic revenue readiness board', 'revenue blockers grouped by owner']],
  ['M11-S02', ['Estimate and GFE Workbench', 'Synthetic estimate and GFE readiness', 'estimate readiness context without calculation']],
  ['M11-S03', ['Patient Responsibility Panel', 'Patient responsibility prep without pressure', 'no denial-of-care boundary']],
  ['M11-S04', ['Payment-Plan Assistant', 'Synthetic payment-plan assistant', 'Payment-plan draft boundary']],
  ['M11-S05', ['Financial-Assistance Router', 'Synthetic financial-assistance routing context', 'assistance routing context without routing']]
]);

for (const route of revCycleRuntimeRoutes) {
  const shell = getRevCycleRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M11RevCycleProductClient, { runtimeRoutes: revCycleRuntimeRoutes, shell }));

  assert(markup.includes('data-m11-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic revenue card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic revenue card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('payer calls=false'), `${shell.screenId} missing payer boundary`);
  assert(markup.includes('eligibility checks=false'), `${shell.screenId} missing eligibility boundary`);
  assert(markup.includes('estimate generation=false'), `${shell.screenId} missing estimate boundary`);
  assert(markup.includes('GFE generation=false'), `${shell.screenId} missing GFE boundary`);
  assert(markup.includes('payment collection=false'), `${shell.screenId} missing payment boundary`);
  assert(markup.includes('claim submission=false'), `${shell.screenId} missing claim boundary`);
  assert(markup.includes('collections pressure=false'), `${shell.screenId} missing collection boundary`);
  assert(markup.includes('care denial=false'), `${shell.screenId} missing denial boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticRevCycleRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticRevCycleView(buildSyntheticRevCycleInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `RevCycle view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticRevCycleInitialState();
const selected = syntheticRevCycleReducer(initial, { type: 'select_revenue_item', revenueKey: 'synthetic-revenue-d' });
assert.equal(selected.selectedRevenueKey, 'synthetic-revenue-d');

const reviewed = syntheticRevCycleReducer(selected, { type: 'mark_evidence_reviewed', revenueKey: 'synthetic-revenue-d', itemKey: 'estimate' });
assert(reviewed.reviewedEvidence.includes('synthetic-revenue-d:estimate'));
assert(!initial.reviewedEvidence.includes('synthetic-revenue-d:estimate'));

const lane = syntheticRevCycleReducer(reviewed, { type: 'set_revenue_lane', revenueKey: 'synthetic-revenue-d', laneLabel: 'estimate_review' });
assert.equal(deriveSyntheticRevCycleView(lane).selectedRow.effectiveLaneLabel, 'estimate_review');

const assigned = syntheticRevCycleReducer(lane, { type: 'assign_owner', revenueKey: 'synthetic-revenue-d', ownerLabel: 'Revenue Lead' });
assert.equal(deriveSyntheticRevCycleView(assigned).selectedRow.effectiveOwnerLabel, 'Revenue Lead');

const estimateNote = syntheticRevCycleReducer(assigned, { type: 'add_estimate_note', revenueKey: 'synthetic-revenue-d', label: 'Local estimate review note' });
assert.equal(estimateNote.estimateNotes[0].label, 'Local estimate review note');

const assistanceNote = syntheticRevCycleReducer(estimateNote, { type: 'add_assistance_note', revenueKey: 'synthetic-revenue-d', label: 'Local assistance review note' });
assert.equal(assistanceNote.assistanceNotes[0].label, 'Local assistance review note');

const section = syntheticRevCycleReducer(assistanceNote, { type: 'mark_section_reviewed', revenueKey: 'synthetic-revenue-d', sectionKey: 'payment-plan' });
assert(section.reviewedSections.includes('synthetic-revenue-d:payment-plan'));

assert.equal(validateM11SyntheticRevCycleSlice().ok, true);

console.log('AURA M11 full product module smoke checks passed');
