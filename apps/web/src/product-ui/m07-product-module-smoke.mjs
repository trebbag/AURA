import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M07PreVisitProductModuleClient } from '../../app/m07-previsit-command-center-product-client.js';
import { preVisitHandoffs } from '../fixtures/previsit-handoffs.js';
import { preVisitHuddleItems } from '../fixtures/previsit-huddle-items.js';
import { preVisitReadinessScores } from '../fixtures/previsit-readiness-scores.js';
import { preVisitSyntheticTasks } from '../fixtures/previsit-synthetic-tasks.js';
import { preVisitSyntheticVisits } from '../fixtures/previsit-synthetic-visits.js';
import { validateM07DevRuntimeBridge } from '../m07-dev-runtime-bridge.mjs';
import { getPreVisitRouteShellBySlug, preVisitRuntimeRoutes } from '../previsit-shells.mjs';
import {
  buildSyntheticPreVisitInitialState,
  derivePreVisitCommandCenterView,
  syntheticPreVisitReducer,
  syntheticPreVisitRuntimeSafety
} from '../state/useSyntheticPreVisitStore.js';

const clientSource = readFileSync(new URL('../../app/m07-previsit-command-center-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticPreVisitStore.js', import.meta.url), 'utf8');
const fixtureSource = JSON.stringify({
  preVisitSyntheticVisits,
  preVisitSyntheticTasks,
  preVisitReadinessScores,
  preVisitHuddleItems,
  preVisitHandoffs
});

const requiredBySlug = new Map([
  [
    'pre-visit-command-center',
    ['Pre-Visit Command Center', 'Synthetic patient visit cards', 'Readiness score breakdown', 'Huddle exceptions', 'One-page NP handoff preview']
  ],
  [
    'day-before-scrub-board',
    ['Tomorrow Scrub Board', 'Green: ready', 'Yellow: rooming-completable', 'Red: needs pre-visit action', 'Black: hard stop / decision needed']
  ],
  [
    'huddle-board',
    ['Morning Huddle Board', 'Exception-only huddle list', 'Same-day plan', 'Bottleneck forecast', 'Supervised NP review']
  ],
  [
    'readiness-lock-console',
    ['Readiness Lock Console', 'Readiness lock state', 'Hard stop / soft warning list', 'Override request panel', 'Readiness score breakdown']
  ],
  [
    'np-handoff-builder',
    ['NP Handoff Builder', 'One-page NP handoff preview', 'Patient context', 'Staff-completed tasks', 'NP decisions needed']
  ]
]);

for (const runtimeRoute of preVisitRuntimeRoutes) {
  const shell = getPreVisitRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing M07 shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M07PreVisitProductModuleClient, { shell }));

  assert(markup.includes('data-m07-product-module-ui="true"'), `${shell.screenId} must render the product module surface`);
  assert(markup.includes('AURA ClinicOS'), `${shell.screenId} missing app shell`);
  assert(markup.includes('Demo Patient A'), `${shell.screenId} missing synthetic patient cards`);
  assert(markup.includes('Demo Patient F'), `${shell.screenId} missing full synthetic schedule`);
  assert(markup.includes('Developer traceability'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.includes('data-source-trace-primary="false"'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing nav landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('No API calls'), `${shell.screenId} missing runtime boundary footer`);
  assert(markup.includes('No event emission'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('No database writes'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('No writeback'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('No AI execution'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('data-m07-dev-runtime-bridge="true"'), `${shell.screenId} missing M07 dev runtime bridge indicator`);
  assert(markup.includes('Dev-only task-state route'), `${shell.screenId} missing dev task-state route label`);
  assert(markup.includes('/__aura/dev/m07/synthetic-task-state-db'), `${shell.screenId} missing dev task-state DB route path`);
  assert(markup.includes('Local fallback active'), `${shell.screenId} missing local fallback status`);
  assert(markup.includes('No browser network call configured'), `${shell.screenId} missing browser transport boundary`);

  for (const marker of requiredBySlug.get(runtimeRoute.screenSlug) ?? []) {
    assert(markup.includes(marker), `${shell.screenId} missing product marker ${marker}`);
  }

  const patientIndex = markup.indexOf('Demo Patient A');
  const traceIndex = markup.indexOf('Developer traceability');
  assert(patientIndex > -1);
  assert(traceIndex > patientIndex, `${shell.screenId} must render product content before traceability`);

  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'Product behavior is not implemented', 'source-specified-static-detail']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const color of ['green', 'yellow', 'red', 'black']) {
  assert(preVisitReadinessScores.some((score) => score.color === color), `${color} readiness fixture is missing`);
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
assert.equal(initialState.devRuntimeBridge.routePath, '/__aura/dev/m07/synthetic-task-state-db');
assert.equal(initialState.devRuntimeBridge.disabledBehaviorFlags.performsNetworkCalls, false);
assert.equal(initialState.devRuntimeBridge.disabledBehaviorFlags.performsDatabaseAccess, false);
const selectedState = syntheticPreVisitReducer(initialState, { type: 'select_visit', visitKey: 'demo-visit-d' });
assert.equal(selectedState.selectedVisitKey, 'demo-visit-d');

const completedState = syntheticPreVisitReducer(selectedState, { type: 'complete_task', taskKey: 'task-d-stop' });
assert.equal(completedState.tasks.find((task) => task.taskKey === 'task-d-stop')?.completed, true);
assert.equal(initialState.tasks.find((task) => task.taskKey === 'task-d-stop')?.completed, false);

const ownerState = syntheticPreVisitReducer(completedState, { type: 'assign_owner', taskKey: 'task-d-stop', ownerLabel: 'Supervised NP 3' });
assert.equal(ownerState.tasks.find((task) => task.taskKey === 'task-d-stop')?.ownerLabel, 'Supervised NP 3');

const movedState = syntheticPreVisitReducer(ownerState, { type: 'move_readiness', visitKey: 'demo-visit-d', color: 'yellow' });
assert.equal(derivePreVisitCommandCenterView(movedState).scoreByVisit.get('demo-visit-d')?.color, 'yellow');

const discussedState = syntheticPreVisitReducer(movedState, { type: 'mark_huddle_discussed', huddleKey: 'huddle-d-black-stop' });
assert.equal(discussedState.huddleItems.find((item) => item.huddleKey === 'huddle-d-black-stop')?.discussed, true);

const planState = syntheticPreVisitReducer(discussedState, {
  type: 'set_same_day_plan',
  huddleKey: 'huddle-d-black-stop',
  planLabel: 'MA owner follows before rooming'
});
assert.equal(planState.huddlePlans['huddle-d-black-stop'], 'MA owner follows before rooming');

const lockState = syntheticPreVisitReducer(planState, { type: 'lock_readiness' });
assert.equal(lockState.readinessLockStatus, 'synthetic_lock_requested_human_review_required');

const overrideState = syntheticPreVisitReducer(lockState, { type: 'request_override' });
assert.equal(overrideState.overrideRequested, true);

const overrideReasonState = syntheticPreVisitReducer(overrideState, { type: 'set_override_reason', reasonLabel: 'human review required' });
assert.equal(overrideReasonState.overrideReason, 'human review required');

const handoffState = syntheticPreVisitReducer(overrideReasonState, { type: 'add_handoff_item', visitKey: 'demo-visit-d' });
assert.equal(handoffState.handoffs[0].sectionLabel, 'Local synthetic handoff item');

const verifiedState = syntheticPreVisitReducer(handoffState, { type: 'mark_handoff_verified', handoffKey: handoffState.handoffs[0].handoffKey });
assert(verifiedState.verifiedHandoffSections.includes(handoffState.handoffs[0].handoffKey));

const decisionState = syntheticPreVisitReducer(verifiedState, { type: 'flag_np_decision_needed', visitKey: 'demo-visit-d' });
assert.equal(decisionState.handoffs[0].sectionLabel, 'NP decisions needed');

console.log('AURA M07 full product module smoke checks passed');
