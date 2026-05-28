import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M26DataProductClient } from '../../app/m26-data-product-client.js';
import { dataRuntimeRoutes, getDataRouteShellBySlug, validateDataShellCatalog } from '../data-shells.mjs';
import {
  buildSyntheticDataInitialState,
  deriveSyntheticDataView,
  syntheticDataReducer,
  syntheticDataRuntimeSafety
} from '../state/useSyntheticDataStore.js';

const clientSource = readFileSync(new URL('../../app/m26-data-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticDataStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M26-S01', ['Data Cloud Console', 'Synthetic Data Cloud console', 'Data Cloud review without database access']],
  ['M26-S02', ['Knowledge Graph Explorer', 'Synthetic knowledge graph explorer', 'Knowledge graph review without graph mutation']],
  ['M26-S03', ['Search/Vector Admin', 'Synthetic search/vector admin', 'Search and vector review without indexing']],
  ['M26-S04', ['Retention Policy Board', 'Synthetic retention policy board', 'Retention review without retention execution']],
  ['M26-S05', ['Data Quality Monitor', 'Synthetic data quality monitor', 'Data quality review without quality jobs']]
]);

for (const route of dataRuntimeRoutes) {
  const shell = getDataRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M26DataProductClient, { runtimeRoutes: dataRuntimeRoutes, shell }));

  assert(markup.includes('data-m26-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M26"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-data-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Data Package A'), `${shell.screenId} missing synthetic Data card`);
  assert(markup.includes('Synthetic Data Package E'), `${shell.screenId} missing human-review synthetic Data card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Data Package A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('data.lineage.recorded'), `${shell.screenId} missing lineage event trace`);
  assert(markup.includes('index.updated'), `${shell.screenId} missing index event trace`);
  assert(markup.includes('retention.policy.applied'), `${shell.screenId} missing retention event trace`);
  assert(markup.includes('graph.edge.created'), `${shell.screenId} missing graph event trace`);
  assert(markup.includes('warehouse.load.completed'), `${shell.screenId} missing warehouse event trace`);
  assert(markup.includes('Do not access databases, run data quality jobs, mutate knowledge graph records, update search or vector indexes, execute retention policies, or load warehouses from this shell.'), `${shell.screenId} missing Data runtime guardrail`);
  assert(markup.includes('Do not update canonical entities, graph nodes, graph edges, indexes, retention policy records, data quality issues, audit records, events, workflow state, or writeback targets from this shell.'), `${shell.screenId} missing Data mutation guardrail`);
  assert(markup.includes('Do not call M26 OpenAPI endpoints, operational databases, warehouses, search services, vector stores, storage accounts, event buses, workflow engines, model gateways, or external integrations from this shell.'), `${shell.screenId} missing Data external-call guardrail`);
  assert(markup.includes('Do not implement RBAC enforcement, ABAC decisions, data persistence, retention execution, audit behavior, workflow routing, or product behavior in this static shell.'), `${shell.screenId} missing Data implementation guardrail`);
  assert(markup.includes('Future Data runtime work must define source-backed storage boundaries, tenant isolation, retention/redaction rules, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.'), `${shell.screenId} missing future-runtime guardrail`);
  assert(markup.includes('access databases'), `${shell.screenId} missing database disabled label`);
  assert(markup.includes('load warehouses'), `${shell.screenId} missing warehouse disabled label`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('data quality jobs=false'), `${shell.screenId} missing quality job boundary`);
  assert(markup.includes('knowledge graph mutation=false'), `${shell.screenId} missing graph boundary`);
  assert(markup.includes('search index updates=false'), `${shell.screenId} missing search boundary`);
  assert(markup.includes('vector store queries=false'), `${shell.screenId} missing vector boundary`);
  assert(markup.includes('retention execution=false'), `${shell.screenId} missing retention boundary`);
  assert(markup.includes('warehouse loads=false'), `${shell.screenId} missing warehouse boundary`);
  assert(markup.includes('lineage mutation=false'), `${shell.screenId} missing lineage boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('event consumption=false'), `${shell.screenId} missing event consumption boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('authorization=false'), `${shell.screenId} missing authorization boundary`);
  assert(markup.includes('RBAC enforcement=false'), `${shell.screenId} missing RBAC boundary`);
  assert(markup.includes('ABAC enforcement=false'), `${shell.screenId} missing ABAC boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('patient messages=false'), `${shell.screenId} missing patient-message boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
  assert(markup.includes('billing/coding/claim actions=false'), `${shell.screenId} missing billing boundary`);
  assert(markup.includes('medical necessity decisions=false'), `${shell.screenId} missing medical necessity boundary`);
  assert(markup.includes('infection-control overrides=false'), `${shell.screenId} missing infection-control boundary`);
  assert(markup.includes('AI behavior=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('auditRef:not_persisted'), `${shell.screenId} missing not-persisted audit label`);
  assert(markup.includes('Required Layout Zones'), `${shell.screenId} missing preserved source detail`);
  assert(markup.includes('View Model Fields'), `${shell.screenId} missing source field detail`);
  assert(markup.includes('safetyBoundary'), `${shell.screenId} missing safety boundary field`);
  assert(markup.includes('State Behavior Source Map'), `${shell.screenId} missing source state detail`);
  assert(markup.includes('Guardrails Kept Disabled'), `${shell.screenId} missing disabled guardrails`);
  assert(markup.includes('permission-denied: Show a non-PHI denial message'), `${shell.screenId} missing permission-denied source behavior`);
  assert(markup.match(/human review/i), `${shell.screenId} missing human-review marker`);

  for (const marker of requiredByScreen.get(shell.screenId) ?? []) assert(markup.includes(marker), `${shell.screenId} missing ${marker}`);
  for (const forbiddenPrimary of ['Controlled Runtime Shell Routes', 'Static source-trace route shell', 'generated contract dump']) {
    assert(!markup.includes(forbiddenPrimary), `${shell.screenId} still exposes static-shell primary language: ${forbiddenPrimary}`);
  }
  for (const forbiddenOutput of ['database accessed', 'data quality job ran', 'graph mutated', 'search index updated', 'vector store queried', 'retention executed', 'warehouse loaded', 'audit persisted']) {
    assert(!markup.includes(forbiddenOutput), `${shell.screenId} exposes unsafe Data output text: ${forbiddenOutput}`);
  }
  assert(!markup.includes('undefined'), `${shell.screenId} exposes undefined UI text`);
}

for (const [key, value] of Object.entries(syntheticDataRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticDataView(buildSyntheticDataInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'patient name', 'secret value', 'token', 'payload snippet', 'coordinates', 'external ID']) {
  assert(!serializedView.includes(forbiddenPhi), `Data view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticDataInitialState();
const selected = syntheticDataReducer(initial, { type: 'select_data', dataKey: 'data-package-e' });
assert.equal(selected.selectedDataKey, 'data-package-e');

const reviewed = syntheticDataReducer(selected, { type: 'mark_evidence_reviewed', dataKey: 'data-package-e', itemKey: 'quality' });
assert(reviewed.reviewedEvidence.includes('data-package-e:quality'));
assert(!initial.reviewedEvidence.includes('data-package-e:quality'));

const lane = syntheticDataReducer(reviewed, { type: 'set_data_lane', dataKey: 'data-package-e', laneLabel: 'data_ready' });
assert.equal(deriveSyntheticDataView(lane).selectedRow.effectiveLaneLabel, 'data_ready');

const assigned = syntheticDataReducer(lane, { type: 'assign_owner', dataKey: 'data-package-e', ownerLabel: 'Data Reviewer' });
assert.equal(deriveSyntheticDataView(assigned).selectedRow.effectiveOwnerLabel, 'Data Reviewer');

let state = syntheticDataReducer(assigned, { type: 'add_entity_note', dataKey: 'data-package-e', label: 'Local entity note' });
assert.equal(state.entityNotes[0].label, 'Local entity note');
state = syntheticDataReducer(state, { type: 'add_graph_note', dataKey: 'data-package-e', label: 'Local graph note' });
assert.equal(state.graphNotes[0].label, 'Local graph note');
state = syntheticDataReducer(state, { type: 'add_search_note', dataKey: 'data-package-e', label: 'Local search note' });
assert.equal(state.searchNotes[0].label, 'Local search note');
state = syntheticDataReducer(state, { type: 'add_retention_note', dataKey: 'data-package-e', label: 'Local retention note' });
assert.equal(state.retentionNotes[0].label, 'Local retention note');
state = syntheticDataReducer(state, { type: 'add_lineage_note', dataKey: 'data-package-e', label: 'Local lineage note' });
assert.equal(state.lineageNotes[0].label, 'Local lineage note');
state = syntheticDataReducer(state, { type: 'add_quality_note', dataKey: 'data-package-e', label: 'Local quality note' });
assert.equal(state.qualityNotes[0].label, 'Local quality note');

assert.equal(validateDataShellCatalog().ok, true);

console.log('AURA M26 full product module smoke checks passed');
