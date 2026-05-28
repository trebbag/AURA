import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M03ReadinessGraphVerticalSliceClient } from '../../app/m03-readiness-graph-vertical-slice-client.js';
import { getReadinessGraphRouteShellBySlug, readinessGraphRuntimeRoutes } from '../readiness-graph-shells.mjs';
import { validateM03ReadinessGraphVerticalSlice } from '../m03-readiness-graph-vertical-slice.mjs';
import {
  buildSyntheticReadinessGraphInitialState,
  deriveSyntheticReadinessGraphView,
  syntheticReadinessGraphReducer,
  syntheticReadinessGraphRuntimeSafety
} from '../state/useSyntheticReadinessGraphStore.js';

const clientSource = readFileSync(new URL('../../app/m03-readiness-graph-vertical-slice-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticReadinessGraphStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M03-S01', ['Visit Readiness Graph Canvas', 'Synthetic readiness dependency spine', 'Dependency graph labels without graph mutation']],
  ['M03-S02', ['Score Dissection Drawer', 'Synthetic readiness score dissection', 'Score breakdown labels without calculation']],
  ['M03-S03', ['Patient-State Timeline', 'Synthetic patient-state timeline', 'Timeline labels without patient history']],
  ['M03-S04', ['Stop and Warning Logic Panel', 'clinical stop logic disabled label', 'payer and infection caveat labels']],
  ['M03-S05', ['Cross-Module Dependency View', 'Synthetic cross-module dependency view', 'Cross-module blocker visibility without workflow routing']]
]);

for (const route of readinessGraphRuntimeRoutes) {
  const shell = getReadinessGraphRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M03ReadinessGraphVerticalSliceClient, { runtimeRoutes: readinessGraphRuntimeRoutes, shell }));

  assert(markup.includes('data-m03-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic readiness card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic readiness card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('graph mutation=false'), `${shell.screenId} missing graph mutation boundary`);
  assert(markup.includes('score calculation=false'), `${shell.screenId} missing score calculation boundary`);
  assert(markup.includes('readiness lock=false'), `${shell.screenId} missing lock boundary`);
  assert(markup.includes('blocker resolution=false'), `${shell.screenId} missing blocker boundary`);
  assert(markup.includes('source validation=false'), `${shell.screenId} missing source validation boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticReadinessGraphRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticReadinessGraphView(buildSyntheticReadinessGraphInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Readiness Graph view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticReadinessGraphInitialState();
const selected = syntheticReadinessGraphReducer(initial, { type: 'select_visit', visitKey: 'readiness-visit-d' });
assert.equal(selected.selectedVisitKey, 'readiness-visit-d');

const reviewed = syntheticReadinessGraphReducer(selected, { type: 'mark_domain_reviewed', visitKey: 'readiness-visit-d', domainKey: 'flow' });
assert(reviewed.reviewedDomains.includes('readiness-visit-d:flow'));
assert(!initial.reviewedDomains.includes('readiness-visit-d:flow'));

const lane = syntheticReadinessGraphReducer(reviewed, { type: 'set_readiness_lane', visitKey: 'readiness-visit-d', readinessLabel: 'readiness_yellow' });
assert.equal(deriveSyntheticReadinessGraphView(lane).selectedVisit.effectiveReadinessLabel, 'readiness_yellow');

const blocker = syntheticReadinessGraphReducer(lane, { type: 'add_blocker', visitKey: 'readiness-visit-d' });
assert.equal(blocker.blockers[0].label, 'Local synthetic readiness blocker label');

const discussed = syntheticReadinessGraphReducer(blocker, { type: 'mark_blocker_discussed', blockerKey: blocker.blockers[0].blockerKey });
assert.equal(discussed.blockers[0].discussed, true);

const assigned = syntheticReadinessGraphReducer(discussed, { type: 'assign_owner', visitKey: 'readiness-visit-d', ownerLabel: 'Flow Captain' });
assert.equal(deriveSyntheticReadinessGraphView(assigned).selectedVisit.effectiveOwnerLabel, 'Flow Captain');

const note = syntheticReadinessGraphReducer(assigned, { type: 'add_source_note', visitKey: 'readiness-visit-d', label: 'Local source note' });
assert.equal(note.sourceNotes[0].label, 'Local source note');

const source = syntheticReadinessGraphReducer(note, { type: 'mark_source_reviewed', visitKey: 'readiness-visit-d', sectionKey: 'np' });
assert(source.reviewedSourceSections.includes('readiness-visit-d:np'));

assert.equal(validateM03ReadinessGraphVerticalSlice().ok, true);

console.log('AURA M03 full product module smoke checks passed');
