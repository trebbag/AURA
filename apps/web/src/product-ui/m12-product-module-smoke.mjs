import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M12AuthProductClient } from '../../app/m12-auth-product-client.js';
import { getAuthRouteShellBySlug, authRuntimeRoutes } from '../auth-shells.mjs';
import { validateM12SyntheticAuthSlice } from '../m12-synthetic-auth-slice.mjs';
import {
  buildSyntheticAuthInitialState,
  deriveSyntheticAuthView,
  syntheticAuthReducer,
  syntheticAuthRuntimeSafety
} from '../state/useSyntheticAuthStore.js';

const clientSource = readFileSync(new URL('../../app/m12-auth-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticAuthStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M12-S01', ['Payer Rules Library', 'Synthetic payer rules library', 'payer rule packets staged for staff review only']],
  ['M12-S02', ['Authorization Workbench', 'Synthetic authorization workbench', 'authorization readiness without submission']],
  ['M12-S03', ['Referral Tracker', 'Synthetic referral tracker', 'referral readiness context without routing']],
  ['M12-S04', ['Medical Necessity Checker', 'Synthetic medical necessity checker', 'medical-necessity human-review boundary']],
  ['M12-S05', ['Denial-Prevention Queue', 'Synthetic denial-prevention watchlist', 'denial-prevention watchlist without decisioning']]
]);

for (const route of authRuntimeRoutes) {
  const shell = getAuthRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M12AuthProductClient, { runtimeRoutes: authRuntimeRoutes, shell }));

  assert(markup.includes('data-m12-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Auth card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing hard-stop synthetic Auth card`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('payer calls=false'), `${shell.screenId} missing payer boundary`);
  assert(markup.includes('payer-rule evaluation=false'), `${shell.screenId} missing payer-rule boundary`);
  assert(markup.includes('authorization submission=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('referral routing=false'), `${shell.screenId} missing referral boundary`);
  assert(markup.includes('medical necessity determination=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('denial decisioning=false'), `${shell.screenId} missing denial decisioning boundary`);
  assert(markup.includes('claim submission=false'), `${shell.screenId} missing claim boundary`);
  assert(markup.includes('care denial=false'), `${shell.screenId} missing care denial boundary`);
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

for (const [key, value] of Object.entries(syntheticAuthRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticAuthView(buildSyntheticAuthInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Auth view contains PHI-like marker ${forbiddenPhi}`);
}

const initial = buildSyntheticAuthInitialState();
const selected = syntheticAuthReducer(initial, { type: 'select_auth_item', authKey: 'synthetic-auth-d' });
assert.equal(selected.selectedAuthKey, 'synthetic-auth-d');

const reviewed = syntheticAuthReducer(selected, { type: 'mark_evidence_reviewed', authKey: 'synthetic-auth-d', itemKey: 'authorization' });
assert(reviewed.reviewedEvidence.includes('synthetic-auth-d:authorization'));
assert(!initial.reviewedEvidence.includes('synthetic-auth-d:authorization'));

const lane = syntheticAuthReducer(reviewed, { type: 'set_auth_lane', authKey: 'synthetic-auth-d', laneLabel: 'auth_review' });
assert.equal(deriveSyntheticAuthView(lane).selectedRow.effectiveLaneLabel, 'auth_review');

const assigned = syntheticAuthReducer(lane, { type: 'assign_owner', authKey: 'synthetic-auth-d', ownerLabel: 'Auth Review Lead' });
assert.equal(deriveSyntheticAuthView(assigned).selectedRow.effectiveOwnerLabel, 'Auth Review Lead');

const authNote = syntheticAuthReducer(assigned, { type: 'add_auth_note', authKey: 'synthetic-auth-d', label: 'Local authorization review note' });
assert.equal(authNote.authNotes[0].label, 'Local authorization review note');

const referralNote = syntheticAuthReducer(authNote, { type: 'add_referral_note', authKey: 'synthetic-auth-d', label: 'Local referral review note' });
assert.equal(referralNote.referralNotes[0].label, 'Local referral review note');

const necessityNote = syntheticAuthReducer(referralNote, { type: 'add_necessity_note', authKey: 'synthetic-auth-d', label: 'Local medical-necessity boundary note' });
assert.equal(necessityNote.necessityNotes[0].label, 'Local medical-necessity boundary note');

const denialWatchNote = syntheticAuthReducer(necessityNote, { type: 'add_denial_watch_note', authKey: 'synthetic-auth-d', label: 'Local denial-prevention watch note' });
assert.equal(denialWatchNote.denialWatchNotes[0].label, 'Local denial-prevention watch note');

const section = syntheticAuthReducer(denialWatchNote, { type: 'mark_section_reviewed', authKey: 'synthetic-auth-d', sectionKey: 'authorization' });
assert(section.reviewedSections.includes('synthetic-auth-d:authorization'));

assert.equal(validateM12SyntheticAuthSlice().ok, true);

console.log('AURA M12 full product module smoke checks passed');
