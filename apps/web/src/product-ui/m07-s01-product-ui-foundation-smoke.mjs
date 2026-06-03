import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M07PreVisitCommandCenterProductClient } from '../../app/m07-previsit-command-center-product-client.js';
import { preVisitHandoffs } from '../fixtures/previsit-handoffs.js';
import { preVisitHuddleItems } from '../fixtures/previsit-huddle-items.js';
import { preVisitReadinessScores } from '../fixtures/previsit-readiness-scores.js';
import { preVisitSyntheticTasks } from '../fixtures/previsit-synthetic-tasks.js';
import { preVisitSyntheticVisits } from '../fixtures/previsit-synthetic-visits.js';
import { buildM07BrowserDbBackedReviewPathReport, validateM07BrowserDbBackedReviewPath, validateM07DevRuntimeBridge } from '../m07-dev-runtime-bridge.mjs';
import { getPreVisitRouteShellBySlug } from '../previsit-shells.mjs';
import {
  buildSyntheticPreVisitInitialState,
  derivePreVisitCommandCenterView,
  syntheticPreVisitReducer,
  syntheticPreVisitRuntimeSafety
} from '../state/useSyntheticPreVisitStore.js';

const shell = getPreVisitRouteShellBySlug('pre-visit-command-center');
const markup = renderToStaticMarkup(React.createElement(M07PreVisitCommandCenterProductClient, { shell }));
const clientSource = readFileSync(new URL('../../app/m07-previsit-command-center-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticPreVisitStore.js', import.meta.url), 'utf8');
const fixtureSource = JSON.stringify({
  preVisitSyntheticVisits,
  preVisitSyntheticTasks,
  preVisitReadinessScores,
  preVisitHuddleItems,
  preVisitHandoffs
});

assert(shell);
assert(markup.includes('data-m07-s01-product-ui="true"'));
assert(markup.includes('Pre-Visit Command Center'));
assert(markup.includes('AURA ClinicOS'));
assert(markup.includes('Owner NP'));
assert(markup.includes('MA Pod 1'));
assert(markup.includes('Demo Patient A'));
assert(markup.includes('Demo Patient F'));
assert(markup.includes('Synthetic patient visit cards'));
assert(markup.includes('Readiness score breakdown'));
assert(markup.includes('Huddle exceptions'));
assert(markup.includes('One-page NP handoff preview'));
assert(markup.includes('Developer traceability'));
assert(markup.includes('data-dev-trace-drawer="true"'));
assert(markup.includes('data-source-trace-primary="false"'));
assert(markup.includes('data-m07-dev-runtime-bridge="true"'));
assert(markup.includes('Dev-only task-state route'));
assert(markup.includes('/__aura/dev/m07/synthetic-task-state-db'));
assert(markup.includes('Local fallback active'));
assert(markup.includes('No browser network call configured'));
assert(markup.includes('<header'));
assert(markup.includes('<nav'));
assert(markup.includes('<main'));
assert(markup.includes('aria-label="PreVisit readiness summary"'));
assert(markup.includes('aria-label="Synthetic patient visit cards"'));

const patientIndex = markup.indexOf('Demo Patient A');
const traceIndex = markup.indexOf('Developer traceability');
assert(patientIndex > -1);
assert(traceIndex > patientIndex, 'developer traceability must render after product content');

for (const color of ['green', 'yellow', 'red', 'black']) {
  assert(markup.includes(`data-readiness-color="${color}"`), `${color} readiness is missing`);
  assert(preVisitReadinessScores.some((score) => score.color === color), `${color} readiness fixture is missing`);
}

for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Product behavior is not implemented', 'source-specified-static-detail']) {
  assert(!markup.includes(forbiddenPrimary), `M07-S01 still exposes static-shell primary language: ${forbiddenPrimary}`);
}

for (const [key, value] of Object.entries(syntheticPreVisitRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!fixtureSource.includes(forbiddenPhi), `fixture source contains PHI-like marker ${forbiddenPhi}`);
}

const initialState = buildSyntheticPreVisitInitialState();
assert.equal(validateM07DevRuntimeBridge().ok, true);
const dbBackedReviewPathReport = buildM07BrowserDbBackedReviewPathReport();
assert.equal(validateM07BrowserDbBackedReviewPath().ok, true);
assert.equal(dbBackedReviewPathReport.policy.specGapId, 'SPEC_GAP-1160');
assert.equal(dbBackedReviewPathReport.routePath, '/__aura/dev/m07/synthetic-task-state-db');
assert.equal(dbBackedReviewPathReport.requestPreview.previewOnly, true);
assert.equal(dbBackedReviewPathReport.disabledBehaviorFlags.browserTransportConfigured, false);
assert.equal(dbBackedReviewPathReport.disabledBehaviorFlags.performsNetworkCalls, false);
assert.equal(dbBackedReviewPathReport.disabledBehaviorFlags.callsApi, false);
assert.equal(dbBackedReviewPathReport.disabledBehaviorFlags.performsDatabaseAccess, false);
assert.equal(dbBackedReviewPathReport.auditRef, 'not_persisted');
assert.equal(dbBackedReviewPathReport.permissions.enforcesRbac, false);
assert.equal(initialState.devRuntimeBridge.routePath, '/__aura/dev/m07/synthetic-task-state-db');
assert.equal(initialState.devRuntimeBridge.disabledBehaviorFlags.performsNetworkCalls, false);
assert.equal(initialState.devRuntimeBridge.disabledBehaviorFlags.performsDatabaseAccess, false);
const selectedState = syntheticPreVisitReducer(initialState, { type: 'select_visit', visitKey: 'demo-visit-b' });
assert.equal(selectedState.selectedVisitKey, 'demo-visit-b');

const completedState = syntheticPreVisitReducer(selectedState, { type: 'complete_task', taskKey: 'task-b-records' });
assert.equal(completedState.tasks.find((task) => task.taskKey === 'task-b-records')?.completed, true);
assert.equal(initialState.tasks.find((task) => task.taskKey === 'task-b-records')?.completed, false);

const assignedState = syntheticPreVisitReducer(completedState, {
  type: 'assign_owner',
  taskKey: 'task-b-records',
  ownerLabel: 'Supervised NP 1'
});
assert.equal(assignedState.tasks.find((task) => task.taskKey === 'task-b-records')?.ownerLabel, 'Supervised NP 1');

const huddleState = syntheticPreVisitReducer(assignedState, { type: 'add_huddle_item', visitKey: 'demo-visit-b' });
assert.equal(huddleState.huddleItems[0].label, 'Local synthetic huddle item added');

const handoffState = syntheticPreVisitReducer(huddleState, { type: 'add_handoff_item', visitKey: 'demo-visit-b' });
assert.equal(handoffState.handoffs[0].sectionLabel, 'Local synthetic handoff item');

const filteredState = syntheticPreVisitReducer(handoffState, { type: 'set_readiness_filter', readinessFilter: 'black' });
const filteredView = derivePreVisitCommandCenterView(filteredState);
assert.equal(filteredView.visits.length, 1);
assert.equal(filteredView.visits[0].patientDisplayName, 'Demo Patient D');

console.log('AURA M07-S01 product UI foundation smoke checks passed');
