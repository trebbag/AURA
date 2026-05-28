import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M04WorkOrchestrationClient } from '../../app/m04-work-orchestration-client.js';
import { getWorkRouteShellBySlug, workRuntimeRoutes } from '../work-shells.mjs';
import { validateM04SyntheticWorkSlice } from '../m04-synthetic-work-slice.mjs';
import {
  buildSyntheticWorkQueueInitialState,
  deriveSyntheticWorkQueueView,
  syntheticWorkQueueReducer,
  syntheticWorkQueueRuntimeSafety
} from '../state/useSyntheticWorkQueueStore.js';

const clientSource = readFileSync(new URL('../../app/m04-work-orchestration-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticWorkQueueStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M04-S01', ['Work Queue Board', 'Synthetic task queue', 'Queue visibility / no task mutation']],
  ['M04-S02', ['Task SLA Heatmap', 'Synthetic task SLA heatmap', 'SLA visibility only']],
  ['M04-S03', ['Workflow Run Inspector', 'Synthetic workflow run inspector', 'No workflow execution']],
  ['M04-S04', ['Escalation Chain Viewer', 'Synthetic escalation chain viewer', 'No escalation routing']],
  ['M04-S05', ['Temporal Execution Trace', 'Synthetic Temporal execution trace', 'No workers, replay, or dead letters']]
]);

for (const route of workRuntimeRoutes) {
  const shell = getWorkRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M04WorkOrchestrationClient, { runtimeRoutes: workRuntimeRoutes, shell }));

  assert(markup.includes('data-m04-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic patient/task context`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing blocked synthetic patient/task context`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('task mutation=false'), `${shell.screenId} missing task mutation boundary`);
  assert(markup.includes('workflow execution=false'), `${shell.screenId} missing workflow execution boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('dead-letter=false'), `${shell.screenId} missing dead-letter boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticWorkQueueRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticWorkQueueView(buildSyntheticWorkQueueInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Work queue view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticWorkQueueInitialState();
const selected = syntheticWorkQueueReducer(initial, { type: 'select_task', taskKey: 'synthetic-work-task-d' });
assert.equal(selected.selectedTaskKey, 'synthetic-work-task-d');

const reviewed = syntheticWorkQueueReducer(selected, { type: 'mark_item_reviewed', taskKey: 'synthetic-work-task-d', itemKey: 'workflow' });
assert(reviewed.reviewedItems.includes('synthetic-work-task-d:workflow'));
assert(!initial.reviewedItems.includes('synthetic-work-task-d:workflow'));

const sla = syntheticWorkQueueReducer(reviewed, { type: 'set_sla_lane', taskKey: 'synthetic-work-task-d', slaLabel: 'due_soon' });
assert.equal(deriveSyntheticWorkQueueView(sla).selectedTask.effectiveSlaLabel, 'due_soon');

const blocker = syntheticWorkQueueReducer(sla, { type: 'add_blocker', taskKey: 'synthetic-work-task-d' });
assert.equal(blocker.blockers[0].label, 'Local synthetic blocker label');

const discussed = syntheticWorkQueueReducer(blocker, { type: 'mark_blocker_discussed', blockerKey: blocker.blockers[0].blockerKey });
assert.equal(discussed.blockers[0].discussed, true);

const assigned = syntheticWorkQueueReducer(discussed, { type: 'assign_owner', taskKey: 'synthetic-work-task-d', ownerLabel: 'Flow Captain' });
assert.equal(deriveSyntheticWorkQueueView(assigned).selectedTask.effectiveOwnerLabel, 'Flow Captain');

const note = syntheticWorkQueueReducer(assigned, { type: 'add_trace_note', taskKey: 'synthetic-work-task-d', label: 'Local trace note' });
assert.equal(note.traceNotes[0].label, 'Local trace note');

const trace = syntheticWorkQueueReducer(note, { type: 'mark_trace_reviewed', taskKey: 'synthetic-work-task-d', sectionKey: 'workflow' });
assert(trace.reviewedTraceSections.includes('synthetic-work-task-d:workflow'));

assert.equal(validateM04SyntheticWorkSlice().ok, true);

console.log('AURA M04 full product module smoke checks passed');
