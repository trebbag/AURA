import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M05PanelProductClient } from '../../app/m05-panel-product-client.js';
import { getPanelRouteShellBySlug, panelRuntimeRoutes, validatePanelShellCatalog } from '../panel-shells.mjs';
import {
  buildSyntheticPanelInitialState,
  deriveSyntheticPanelView,
  syntheticPanelReducer,
  syntheticPanelRuntimeSafety
} from '../state/useSyntheticPanelStore.js';

const clientSource = readFileSync(new URL('../../app/m05-panel-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticPanelStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M05-S01', ['Panel Risk Registry', 'Synthetic panel risk registry', 'Panel risk review without scoring']],
  ['M05-S02', ['Outreach Campaign Builder', 'Synthetic outreach campaign builder', 'Outreach review without campaign launch']],
  ['M05-S03', ['Recall Gap Board', 'Synthetic recall gap board', 'Recall review without gap closure']],
  ['M05-S04', ['No-Show Risk Segmenter', 'Synthetic no-show risk segmenter', 'No-show review without segmentation']],
  ['M05-S05', ['Value-Based Opportunity Explorer', 'Synthetic value-based opportunity explorer', 'Opportunity review without scheduling']]
]);

for (const route of panelRuntimeRoutes) {
  const shell = getPanelRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M05PanelProductClient, { runtimeRoutes: panelRuntimeRoutes, shell }));

  assert(markup.includes('data-m05-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M05"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-panel-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Panel card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic Panel card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('panel.refreshed'), `${shell.screenId} missing panel refreshed event trace`);
  assert(markup.includes('outreach.candidate.created'), `${shell.screenId} missing outreach candidate event trace`);
  assert(markup.includes('campaign.launched'), `${shell.screenId} missing campaign event trace`);
  assert(markup.includes('outreach.completed'), `${shell.screenId} missing outreach completed event trace`);
  assert(markup.includes('patient.scheduled'), `${shell.screenId} missing patient scheduled event trace`);
  assert(markup.includes('Do not calculate panel risk tiers'), `${shell.screenId} missing Panel guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('panel risk scoring=false'), `${shell.screenId} missing panel scoring boundary`);
  assert(markup.includes('outreach candidate creation=false'), `${shell.screenId} missing outreach candidate boundary`);
  assert(markup.includes('campaign launch=false'), `${shell.screenId} missing campaign boundary`);
  assert(markup.includes('recall gap closure=false'), `${shell.screenId} missing recall boundary`);
  assert(markup.includes('no-show segmentation=false'), `${shell.screenId} missing no-show boundary`);
  assert(markup.includes('patient scheduling=false'), `${shell.screenId} missing scheduling boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('copilotContext'), `${shell.screenId} missing copilot context source field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticPanelRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticPanelView(buildSyntheticPanelInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Panel view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticPanelInitialState();
const selected = syntheticPanelReducer(initial, { type: 'select_panel', panelKey: 'panel-context-d' });
assert.equal(selected.selectedPanelKey, 'panel-context-d');

const reviewed = syntheticPanelReducer(selected, { type: 'mark_evidence_reviewed', panelKey: 'panel-context-d', itemKey: 'outreach' });
assert(reviewed.reviewedEvidence.includes('panel-context-d:outreach'));
assert(!initial.reviewedEvidence.includes('panel-context-d:outreach'));

const lane = syntheticPanelReducer(reviewed, { type: 'set_panel_lane', panelKey: 'panel-context-d', laneLabel: 'panel_ready' });
assert.equal(deriveSyntheticPanelView(lane).selectedRow.effectiveLaneLabel, 'panel_ready');

const assigned = syntheticPanelReducer(lane, { type: 'assign_owner', panelKey: 'panel-context-d', ownerLabel: 'Panel Coordinator' });
assert.equal(deriveSyntheticPanelView(assigned).selectedRow.effectiveOwnerLabel, 'Panel Coordinator');

let state = syntheticPanelReducer(assigned, { type: 'add_outreach_note', panelKey: 'panel-context-d', label: 'Local outreach note' });
assert.equal(state.outreachNotes[0].label, 'Local outreach note');
state = syntheticPanelReducer(state, { type: 'add_recall_note', panelKey: 'panel-context-d', label: 'Local recall note' });
assert.equal(state.recallNotes[0].label, 'Local recall note');
state = syntheticPanelReducer(state, { type: 'add_no_show_note', panelKey: 'panel-context-d', label: 'Local no-show note' });
assert.equal(state.noShowNotes[0].label, 'Local no-show note');
state = syntheticPanelReducer(state, { type: 'add_opportunity_note', panelKey: 'panel-context-d', label: 'Local opportunity note' });
assert.equal(state.opportunityNotes[0].label, 'Local opportunity note');
state = syntheticPanelReducer(state, { type: 'add_scheduling_note', panelKey: 'panel-context-d', label: 'Local scheduling note' });
assert.equal(state.schedulingNotes[0].label, 'Local scheduling note');

assert.equal(validatePanelShellCatalog().ok, true);

console.log('AURA M05 full product module smoke checks passed');
