import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M13QualityGuardProductClient } from '../../app/m13-qualityguard-product-client.js';
import { getQualityGuardRouteShellBySlug, qualityGuardRuntimeRoutes } from '../qualityguard-shells.mjs';
import { validateM13SyntheticQualityGuardSlice } from '../m13-synthetic-qualityguard-slice.mjs';
import {
  buildSyntheticQualityGuardInitialState,
  deriveSyntheticQualityGuardView,
  syntheticQualityGuardReducer,
  syntheticQualityGuardRuntimeSafety
} from '../state/useSyntheticQualityGuardStore.js';

const clientSource = readFileSync(new URL('../../app/m13-qualityguard-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticQualityGuardStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M13-S01', ['QualityGuard Registry', 'Synthetic QualityGuard registry', 'measure context registry without determination']],
  ['M13-S02', ['Care-Gap Workbench', 'Synthetic care-gap workbench', 'care-gap review without classification']],
  ['M13-S03', ['Measure Definition Studio', 'Synthetic measure definition studio', 'measure draft boundary']],
  ['M13-S04', ['Structured Exclusion Panel', 'Synthetic structured exclusion review', 'exclusion placeholder without recording']],
  ['M13-S05', ['Outcome Trend Explorer', 'Synthetic outcome trend explorer', 'trend scaffold without outcome calculation']]
]);

for (const route of qualityGuardRuntimeRoutes) {
  const shell = getQualityGuardRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M13QualityGuardProductClient, { runtimeRoutes: qualityGuardRuntimeRoutes, shell }));

  assert(markup.includes('data-m13-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic QualityGuard card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic QualityGuard card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('measure evaluation=false'), `${shell.screenId} missing measure evaluation boundary`);
  assert(markup.includes('care-gap classification=false'), `${shell.screenId} missing care-gap classification boundary`);
  assert(markup.includes('exclusion recording=false'), `${shell.screenId} missing exclusion boundary`);
  assert(markup.includes('quality score calculation=false'), `${shell.screenId} missing quality score boundary`);
  assert(markup.includes('quality report submission=false'), `${shell.screenId} missing quality report boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing source copilot context detail`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source state`);
  assert(markup.includes('Do not evaluate HEDIS/STARS'), `${shell.screenId} missing measure evaluation guardrail`);
  assert(markup.includes('Do not classify, close, exclude'), `${shell.screenId} missing care-gap guardrail`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticQualityGuardRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticQualityGuardView(buildSyntheticQualityGuardInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `QualityGuard view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticQualityGuardInitialState();
const selected = syntheticQualityGuardReducer(initial, { type: 'select_quality_item', qualityKey: 'synthetic-quality-d' });
assert.equal(selected.selectedQualityKey, 'synthetic-quality-d');

const reviewed = syntheticQualityGuardReducer(selected, { type: 'mark_evidence_reviewed', qualityKey: 'synthetic-quality-d', itemKey: 'measure' });
assert(reviewed.reviewedEvidence.includes('synthetic-quality-d:measure'));
assert(!initial.reviewedEvidence.includes('synthetic-quality-d:measure'));

const lane = syntheticQualityGuardReducer(reviewed, { type: 'set_quality_lane', qualityKey: 'synthetic-quality-d', laneLabel: 'gap_review' });
assert.equal(deriveSyntheticQualityGuardView(lane).selectedRow.effectiveLaneLabel, 'gap_review');

const assigned = syntheticQualityGuardReducer(lane, { type: 'assign_owner', qualityKey: 'synthetic-quality-d', ownerLabel: 'Quality Lead' });
assert.equal(deriveSyntheticQualityGuardView(assigned).selectedRow.effectiveOwnerLabel, 'Quality Lead');

const gapNote = syntheticQualityGuardReducer(assigned, { type: 'add_gap_note', qualityKey: 'synthetic-quality-d', label: 'Local care-gap review note' });
assert.equal(gapNote.gapNotes[0].label, 'Local care-gap review note');

const measureNote = syntheticQualityGuardReducer(gapNote, { type: 'add_measure_note', qualityKey: 'synthetic-quality-d', label: 'Local measure boundary note' });
assert.equal(measureNote.measureNotes[0].label, 'Local measure boundary note');

const exclusionNote = syntheticQualityGuardReducer(measureNote, { type: 'add_exclusion_note', qualityKey: 'synthetic-quality-d', label: 'Local exclusion review note' });
assert.equal(exclusionNote.exclusionNotes[0].label, 'Local exclusion review note');

const trendNote = syntheticQualityGuardReducer(exclusionNote, { type: 'add_trend_note', qualityKey: 'synthetic-quality-d', label: 'Local trend review note' });
assert.equal(trendNote.trendNotes[0].label, 'Local trend review note');

const section = syntheticQualityGuardReducer(trendNote, { type: 'mark_section_reviewed', qualityKey: 'synthetic-quality-d', sectionKey: 'measure' });
assert(section.reviewedSections.includes('synthetic-quality-d:measure'));

assert.equal(validateM13SyntheticQualityGuardSlice().ok, true);

console.log('AURA M13 full product module smoke checks passed');
