import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M22IntelligenceProductClient } from '../../app/m22-intelligence-product-client.js';
import { getIntelligenceRouteShellBySlug, intelligenceRuntimeRoutes, validateIntelligenceShellCatalog } from '../intelligence-shells.mjs';
import {
  buildSyntheticIntelligenceInitialState,
  deriveSyntheticIntelligenceView,
  syntheticIntelligenceReducer,
  syntheticIntelligenceRuntimeSafety
} from '../state/useSyntheticIntelligenceStore.js';

const clientSource = readFileSync(new URL('../../app/m22-intelligence-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticIntelligenceStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M22-S01', ['Executive Intelligence Dashboard', 'Synthetic executive intelligence dashboard', 'Executive dashboard review without metric refresh']],
  ['M22-S02', ['Quality/Revenue/Outcomes Cockpit', 'Synthetic quality revenue outcomes cockpit', 'Quality, revenue, and outcomes review without computation']],
  ['M22-S03', ['Equity Stratification Explorer', 'Synthetic equity stratification explorer', 'Equity review without stratifier execution']],
  ['M22-S04', ['Forecasting Studio', 'Synthetic forecasting studio', 'Forecast review without forecasting run']],
  ['M22-S05', ['Metric Drilldown Workbench', 'Synthetic metric drilldown workbench', 'Metric drilldown review without export']]
]);

for (const route of intelligenceRuntimeRoutes) {
  const shell = getIntelligenceRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M22IntelligenceProductClient, { runtimeRoutes: intelligenceRuntimeRoutes, shell }));

  assert(markup.includes('data-m22-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M22"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-intelligence-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Cohort A'), `${shell.screenId} missing synthetic Intelligence card`);
  assert(markup.includes('Synthetic Cohort D'), `${shell.screenId} missing human-review synthetic Intelligence card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Cohort A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('metric.refreshed'), `${shell.screenId} missing metric refreshed event trace`);
  assert(markup.includes('insight.generated'), `${shell.screenId} missing insight generated event trace`);
  assert(markup.includes('dashboard.viewed'), `${shell.screenId} missing dashboard viewed event trace`);
  assert(markup.includes('control.limit.breached'), `${shell.screenId} missing control limit event trace`);
  assert(markup.includes('improvement.workflow.started'), `${shell.screenId} missing improvement workflow event trace`);
  assert(markup.includes('Do not compute analytics'), `${shell.screenId} missing Intelligence guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('analytics computation=false'), `${shell.screenId} missing analytics boundary`);
  assert(markup.includes('metric refresh=false'), `${shell.screenId} missing metric refresh boundary`);
  assert(markup.includes('insight generation=false'), `${shell.screenId} missing insight boundary`);
  assert(markup.includes('forecasting=false'), `${shell.screenId} missing forecasting boundary`);
  assert(markup.includes('dashboard export=false'), `${shell.screenId} missing export boundary`);
  assert(markup.includes('improvement workflow launch=false'), `${shell.screenId} missing workflow launch boundary`);
  assert(markup.includes('analytics warehouse calls=false'), `${shell.screenId} missing warehouse boundary`);
  assert(markup.includes('metric snapshot publication=false'), `${shell.screenId} missing snapshot boundary`);
  assert(markup.includes('predictive model runs=false'), `${shell.screenId} missing model boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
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

for (const [key, value] of Object.entries(syntheticIntelligenceRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticIntelligenceView(buildSyntheticIntelligenceInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Intelligence view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticIntelligenceInitialState();
const selected = syntheticIntelligenceReducer(initial, { type: 'select_intelligence', intelligenceKey: 'intelligence-context-d' });
assert.equal(selected.selectedIntelligenceKey, 'intelligence-context-d');

const reviewed = syntheticIntelligenceReducer(selected, { type: 'mark_evidence_reviewed', intelligenceKey: 'intelligence-context-d', itemKey: 'metric' });
assert(reviewed.reviewedEvidence.includes('intelligence-context-d:metric'));
assert(!initial.reviewedEvidence.includes('intelligence-context-d:metric'));

const lane = syntheticIntelligenceReducer(reviewed, { type: 'set_intelligence_lane', intelligenceKey: 'intelligence-context-d', laneLabel: 'intelligence_ready' });
assert.equal(deriveSyntheticIntelligenceView(lane).selectedRow.effectiveLaneLabel, 'intelligence_ready');

const assigned = syntheticIntelligenceReducer(lane, { type: 'assign_owner', intelligenceKey: 'intelligence-context-d', ownerLabel: 'Executive Leader' });
assert.equal(deriveSyntheticIntelligenceView(assigned).selectedRow.effectiveOwnerLabel, 'Executive Leader');

let state = syntheticIntelligenceReducer(assigned, { type: 'add_metric_note', intelligenceKey: 'intelligence-context-d', label: 'Local metric note' });
assert.equal(state.metricNotes[0].label, 'Local metric note');
state = syntheticIntelligenceReducer(state, { type: 'add_quality_note', intelligenceKey: 'intelligence-context-d', label: 'Local quality note' });
assert.equal(state.qualityNotes[0].label, 'Local quality note');
state = syntheticIntelligenceReducer(state, { type: 'add_equity_note', intelligenceKey: 'intelligence-context-d', label: 'Local equity note' });
assert.equal(state.equityNotes[0].label, 'Local equity note');
state = syntheticIntelligenceReducer(state, { type: 'add_forecast_note', intelligenceKey: 'intelligence-context-d', label: 'Local forecast note' });
assert.equal(state.forecastNotes[0].label, 'Local forecast note');
state = syntheticIntelligenceReducer(state, { type: 'add_drilldown_note', intelligenceKey: 'intelligence-context-d', label: 'Local drilldown note' });
assert.equal(state.drilldownNotes[0].label, 'Local drilldown note');

assert.equal(validateIntelligenceShellCatalog().ok, true);

console.log('AURA M22 full product module smoke checks passed');
