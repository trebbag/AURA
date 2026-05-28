import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M19CommandCenterProductClient } from '../../app/m19-command-center-product-client.js';
import { commandCenterRuntimeRoutes, getCommandCenterRouteShellBySlug } from '../command-center-shells.mjs';
import { validateM19SyntheticCommandCenterSlice } from '../m19-synthetic-command-center-slice.mjs';
import {
  buildSyntheticCommandCenterInitialState,
  deriveSyntheticCommandCenterView,
  syntheticCommandCenterReducer,
  syntheticCommandCenterRuntimeSafety
} from '../state/useSyntheticCommandCenterStore.js';

const clientSource = readFileSync(new URL('../../app/m19-command-center-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticCommandCenterStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M19-S01', ['Flow Command Center', 'Synthetic flow command center', 'Flow rollup without intervention']],
  ['M19-S02', ['Dynamic Sequence Optimizer', 'Synthetic dynamic sequence optimizer', 'Sequence review without optimization']],
  ['M19-S03', ['Staff Load Map', 'Synthetic staff load map', 'Staff load review without assignment']],
  ['M19-S04', ['Bottleneck Root-Cause Card', 'Synthetic bottleneck root-cause card', 'Bottleneck root-cause without calculation']],
  ['M19-S05', ['Autopilot Recommendation Queue', 'Synthetic autopilot recommendation queue', 'Autopilot review without execution']]
]);

for (const route of commandCenterRuntimeRoutes) {
  const shell = getCommandCenterRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M19CommandCenterProductClient, { runtimeRoutes: commandCenterRuntimeRoutes, shell }));

  assert(markup.includes('data-m19-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing depth marker`);
  assert(markup.includes('data-module-depth-client="M19"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-next-clinic-day-vertical-slice-id="m19-synthetic-command-center-vertical-slice"'), `${shell.screenId} missing legacy next-clinic marker`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Command Center card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Command Center card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing synthetic full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('flow.snapshot.updated'), `${shell.screenId} missing event trace`);
  assert(markup.includes('optimization.recommended'), `${shell.screenId} missing optimization event trace`);
  assert(markup.includes('Do not predict delays'), `${shell.screenId} missing preserved guardrail text`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('live RTLS ingestion=false'), `${shell.screenId} missing RTLS boundary`);
  assert(markup.includes('delay prediction=false'), `${shell.screenId} missing delay prediction boundary`);
  assert(markup.includes('wait-time calculation=false'), `${shell.screenId} missing wait-time boundary`);
  assert(markup.includes('optimization recommendation=false'), `${shell.screenId} missing optimization boundary`);
  assert(markup.includes('intervention approval=false'), `${shell.screenId} missing intervention boundary`);
  assert(markup.includes('sequence changes=false'), `${shell.screenId} missing sequence boundary`);
  assert(markup.includes('staff load updates=false'), `${shell.screenId} missing staff boundary`);
  assert(markup.includes('room assignment=false'), `${shell.screenId} missing room boundary`);
  assert(markup.includes('autopilot execution=false'), `${shell.screenId} missing autopilot boundary`);
  assert(markup.includes('wait-time messaging=false'), `${shell.screenId} missing messaging boundary`);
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
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticCommandCenterRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticCommandCenterView(buildSyntheticCommandCenterInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'coordinates']) {
  assert(!serializedView.includes(forbiddenPhi), `Command Center view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticCommandCenterInitialState();
const selected = syntheticCommandCenterReducer(initial, { type: 'select_command_item', commandItemKey: 'command-center-context-4' });
assert.equal(selected.selectedCommandItemKey, 'command-center-context-4');

const reviewed = syntheticCommandCenterReducer(selected, { type: 'mark_evidence_reviewed', commandItemKey: 'command-center-context-4', itemKey: 'schedule' });
assert(reviewed.reviewedEvidence.includes('command-center-context-4:schedule'));
assert(!initial.reviewedEvidence.includes('command-center-context-4:schedule'));

const lane = syntheticCommandCenterReducer(reviewed, { type: 'set_flow_lane', commandItemKey: 'command-center-context-4', laneLabel: 'ready_for_huddle_review' });
assert.equal(deriveSyntheticCommandCenterView(lane).selectedRow.effectiveLaneLabel, 'ready_for_huddle_review');

const assigned = syntheticCommandCenterReducer(lane, { type: 'assign_owner', commandItemKey: 'command-center-context-4', ownerLabel: 'Flow Captain' });
assert.equal(deriveSyntheticCommandCenterView(assigned).selectedRow.effectiveOwnerLabel, 'Flow Captain');

const recoveryNote = syntheticCommandCenterReducer(assigned, { type: 'add_recovery_note', commandItemKey: 'command-center-context-4', label: 'Local recovery review note' });
assert.equal(recoveryNote.recoveryNotes[0].label, 'Local recovery review note');

const staffNote = syntheticCommandCenterReducer(recoveryNote, { type: 'add_staff_note', commandItemKey: 'command-center-context-4', label: 'Local staff load note' });
assert.equal(staffNote.staffNotes[0].label, 'Local staff load note');

const bottleneckNote = syntheticCommandCenterReducer(staffNote, { type: 'add_bottleneck_note', commandItemKey: 'command-center-context-4', label: 'Local bottleneck note' });
assert.equal(bottleneckNote.bottleneckNotes[0].label, 'Local bottleneck note');

const autopilotNote = syntheticCommandCenterReducer(bottleneckNote, { type: 'add_autopilot_note', commandItemKey: 'command-center-context-4', label: 'Local autopilot governance note' });
assert.equal(autopilotNote.autopilotNotes[0].label, 'Local autopilot governance note');

const section = syntheticCommandCenterReducer(autopilotNote, { type: 'mark_section_reviewed', commandItemKey: 'command-center-context-4', sectionKey: 'autopilot' });
assert(section.reviewedSections.includes('command-center-context-4:autopilot'));

assert.equal(validateM19SyntheticCommandCenterSlice().ok, true);

console.log('AURA M19 full product module smoke checks passed');
