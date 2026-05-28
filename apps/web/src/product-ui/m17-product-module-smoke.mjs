import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M17NpCockpitClient } from '../../app/m17-np-cockpit-client.js';
import { getNpCockpitRouteShellBySlug, npCockpitRuntimeRoutes } from '../np-cockpit-shells.mjs';
import { validateM17SyntheticNpCockpitReadOnlyWorkbench } from '../m16-m17-synthetic-workflows.mjs';
import {
  buildSyntheticNpCockpitInitialState,
  deriveNpCockpitProductView,
  syntheticNpCockpitReducer,
  syntheticNpCockpitRuntimeSafety
} from '../state/useSyntheticNpCockpitStore.js';

const clientSource = readFileSync(new URL('../../app/m17-np-cockpit-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticNpCockpitStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M17-S01', ['NP Decision Cockpit', 'NP Cockpit operational summary', 'Synthetic NP Cockpit patient cards', 'NP decisions-needed queue']],
  ['M17-S02', ['Clinical Agenda Panel', 'Clinical agenda preview labels', 'No clinical free text', 'no diagnosis order or plan text generated']],
  ['M17-S03', ['Decision-Required List', 'Decision-required list', 'No prompt acknowledgement', 'Human review required']],
  ['M17-S04', ['Source-Linked Handoff Viewer', 'Source-linked handoff viewer', 'Staff-completed prep', 'NP decisions needed']],
  ['M17-S05', ['Supervision Review Queue', 'Supervision review queue', 'No chart review completion', 'Supervision labels only']]
]);

for (const route of npCockpitRuntimeRoutes) {
  const shell = getNpCockpitRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M17NpCockpitClient, { runtimeRoutes: npCockpitRuntimeRoutes, shell }));

  assert(markup.includes('data-m17-product-module-ui="true"'), `${shell.screenId} missing M17 product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-workbench-id="m17-readonly-np-cockpit-workbench"'), `${shell.screenId} missing workbench id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic NP cards`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic NP card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('No API calls'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('No clinical decision support'), `${shell.screenId} missing decision-support boundary`);
  assert(markup.includes('No prompt acknowledgement'), `${shell.screenId} missing prompt boundary`);
  assert(markup.includes('No encounter completion'), `${shell.screenId} missing encounter completion boundary`);
  assert(markup.includes('No chart review completion'), `${shell.screenId} missing chart-review boundary`);
  assert(markup.includes('No order creation'), `${shell.screenId} missing order boundary`);
  assert(markup.includes('No diagnosis finalization'), `${shell.screenId} missing diagnosis boundary`);
  assert(markup.includes('No coding or charges'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('No writeback'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('No AI execution'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  if (shell.screenId === 'M17-S04') assert(markup.includes('data-bridge-id="m07-m16-m17-synthetic-handoff-bridge"'), 'M17-S04 missing handoff bridge marker');

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'Product behavior is not implemented', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticNpCockpitRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveNpCockpitProductView(buildSyntheticNpCockpitInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `NP cockpit view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticNpCockpitInitialState();
const selected = syntheticNpCockpitReducer(initial, { type: 'select_visit', visitKey: 'synthetic-visit-d' });
assert.equal(selected.selectedVisitKey, 'synthetic-visit-d');

const reviewed = syntheticNpCockpitReducer(selected, { type: 'mark_item_reviewed', visitKey: 'synthetic-visit-d', itemKey: 'supervision' });
assert(reviewed.reviewedItems.includes('synthetic-visit-d:supervision'));
assert(!initial.reviewedItems.includes('synthetic-visit-d:supervision'));

const lane = syntheticNpCockpitReducer(reviewed, { type: 'set_agenda_lane', visitKey: 'synthetic-visit-d', lane: 'needs_review' });
assert.equal(deriveNpCockpitProductView(lane).selectedVisit.effectiveLane, 'needs_review');

const decision = syntheticNpCockpitReducer(lane, { type: 'add_decision_item', visitKey: 'synthetic-visit-d' });
assert.equal(decision.decisionItems[0].label, 'Local synthetic NP decision-needed item');

const discussed = syntheticNpCockpitReducer(decision, { type: 'mark_decision_discussed', decisionKey: decision.decisionItems[0].decisionKey });
assert.equal(discussed.decisionItems[0].discussed, true);

const assigned = syntheticNpCockpitReducer(discussed, { type: 'assign_owner', visitKey: 'synthetic-visit-d', ownerLabel: 'Supervised NP 3' });
assert.equal(deriveNpCockpitProductView(assigned).selectedVisit.effectiveOwnerLabel, 'Supervised NP 3');

const note = syntheticNpCockpitReducer(assigned, { type: 'add_handoff_note', visitKey: 'synthetic-visit-d', label: 'Local NP handoff note' });
assert.equal(note.handoffNotes[0].label, 'Local NP handoff note');

const verified = syntheticNpCockpitReducer(note, { type: 'mark_section_verified', visitKey: 'synthetic-visit-d', sectionKey: 'np-handoff' });
assert(verified.verifiedSections.includes('synthetic-visit-d:np-handoff'));

assert.equal(validateM17SyntheticNpCockpitReadOnlyWorkbench().ok, true);

console.log('AURA M17 full product module smoke checks passed');
