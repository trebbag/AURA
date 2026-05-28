import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M08FrontDeskVerticalSliceClient } from '../../app/m08-frontdesk-vertical-slice-client.js';
import { frontDeskRuntimeRoutes, getFrontDeskRouteShellBySlug } from '../frontdesk-shells.mjs';
import { m08SyntheticFrontDeskScenario, validateM08SyntheticFrontDeskSlice } from '../m08-synthetic-frontdesk-slice.mjs';
import {
  buildSyntheticFrontDeskInitialState,
  deriveFrontDeskProductView,
  syntheticFrontDeskReducer,
  syntheticFrontDeskRuntimeSafety
} from '../state/useSyntheticFrontDeskStore.js';

const clientSource = readFileSync(new URL('../../app/m08-frontdesk-vertical-slice-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticFrontDeskStore.js', import.meta.url), 'utf8');
const fixtureSource = JSON.stringify(m08SyntheticFrontDeskScenario);

const requiredByScreen = new Map([
  ['M08-S01', ['Front Desk Cockpit', 'FrontDesk operational summary', 'Synthetic FrontDesk patient arrival cards', 'front-desk exception handling']],
  ['M08-S02', ['Identity Verification Panel', 'Identity and consent readiness', 'caregiver_permission_review_label', 'disabled_identity_system_call']],
  ['M08-S03', ['Eligibility Exception Drawer', 'Eligibility exception drawer', 'No payer call', 'Estimate dependency']],
  ['M08-S04', ['Financial Script Assistant', 'Respectful script boundary', 'No collection pressure', 'No payment capture']],
  ['M08-S05', ['Check-In Queue', 'Check-in queue grouped by arrival lane', 'Ready for rooming', 'Hard stop / human review']]
]);

for (const route of frontDeskRuntimeRoutes) {
  const shell = getFrontDeskRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M08FrontDeskVerticalSliceClient, { runtimeRoutes: frontDeskRuntimeRoutes, shell }));

  assert(markup.includes('data-m08-product-module-ui="true"'), `${shell.screenId} missing M08 product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic arrival cards`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing blocked synthetic arrival`);
  assert(markup.includes('Developer traceability'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Developer traceability'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('No API calls'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('No payer calls'), `${shell.screenId} missing payer boundary`);
  assert(markup.includes('No identity-system calls'), `${shell.screenId} missing identity boundary`);
  assert(markup.includes('No patient messages'), `${shell.screenId} missing messaging boundary`);
  assert(markup.includes('No check-in completion'), `${shell.screenId} missing check-in boundary`);
  assert(markup.includes('No writeback'), `${shell.screenId} missing writeback boundary`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'Product behavior is not implemented', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticFrontDeskRuntimeSafety)) {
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

const initial = buildSyntheticFrontDeskInitialState();
const selected = syntheticFrontDeskReducer(initial, { type: 'select_visit', visitKey: 'frontdesk-visit-d' });
assert.equal(selected.selectedVisitKey, 'frontdesk-visit-d');

const reviewed = syntheticFrontDeskReducer(selected, { type: 'mark_item_reviewed', visitKey: 'frontdesk-visit-d', itemKey: 'identity' });
assert(reviewed.reviewedItems.includes('frontdesk-visit-d:identity'));
assert(!initial.reviewedItems.includes('frontdesk-visit-d:identity'));

const lane = syntheticFrontDeskReducer(reviewed, { type: 'set_arrival_lane', visitKey: 'frontdesk-visit-d', lane: 'yellow' });
assert.equal(deriveFrontDeskProductView(lane).selectedColor, 'yellow');

const exception = syntheticFrontDeskReducer(lane, { type: 'add_exception', visitKey: 'frontdesk-visit-d' });
assert.equal(exception.exceptions[0].label, 'Local synthetic front-desk exception');

const discussed = syntheticFrontDeskReducer(exception, { type: 'mark_exception_discussed', exceptionKey: exception.exceptions[0].exceptionKey });
assert.equal(discussed.exceptions[0].discussed, true);

const assigned = syntheticFrontDeskReducer(discussed, { type: 'assign_owner', exceptionKey: discussed.exceptions[0].exceptionKey, ownerLabel: 'Financial Counselor' });
assert.equal(assigned.exceptions[0].ownerLabel, 'Financial Counselor');

const script = syntheticFrontDeskReducer(assigned, { type: 'add_script_note', visitKey: 'frontdesk-visit-d', label: 'Local assistance routing note' });
assert.equal(script.scriptNotes[0].label, 'Local assistance routing note');

const verified = syntheticFrontDeskReducer(script, { type: 'mark_section_verified', visitKey: 'frontdesk-visit-d', sectionKey: 'consent' });
assert(verified.verifiedSections.includes('frontdesk-visit-d:consent'));

assert.equal(validateM08SyntheticFrontDeskSlice().ok, true);

console.log('AURA M08 full product module smoke checks passed');
