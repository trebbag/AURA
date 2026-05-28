import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M09RecordsProductClient } from '../../app/m09-records-product-client.js';
import { getRecordsRouteShellBySlug, recordsRuntimeRoutes, validateRecordsShellCatalog } from '../records-shells.mjs';
import {
  buildSyntheticRecordsInitialState,
  deriveSyntheticRecordsView,
  syntheticRecordsReducer,
  syntheticRecordsRuntimeSafety
} from '../state/useSyntheticRecordsStore.js';

const clientSource = readFileSync(new URL('../../app/m09-records-product-client.js', import.meta.url), 'utf8');
const storeSource = readFileSync(new URL('../state/useSyntheticRecordsStore.js', import.meta.url), 'utf8');

const requiredByScreen = new Map([
  ['M09-S01', ['Records Retrieval Workbench', 'Synthetic records retrieval workbench', 'Records retrieval review without external retrieval']],
  ['M09-S02', ['ADT Event Feed', 'Synthetic ADT event feed', 'ADT review without feed consumption']],
  ['M09-S03', ['Outside Document Summarizer', 'Synthetic outside document summarizer', 'Document summary review without AI execution']],
  ['M09-S04', ['Missing Data Queue', 'Synthetic missing data queue', 'Missing-data review without task creation']],
  ['M09-S05', ['Source Provenance Viewer', 'Synthetic source provenance viewer', 'Provenance review without validation runtime']]
]);

for (const route of recordsRuntimeRoutes) {
  const shell = getRecordsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M09RecordsProductClient, { runtimeRoutes: recordsRuntimeRoutes, shell }));

  assert(markup.includes('data-m09-product-ui-finalized="true"'), `${shell.screenId} missing product marker`);
  assert(markup.includes('data-synthetic-full-module-ui="true"'), `${shell.screenId} missing synthetic full-module marker`);
  assert(markup.includes('data-module-depth-client="M09"'), `${shell.screenId} missing module-depth marker`);
  assert(markup.includes('data-product-depth-level="synthetic_full_module"'), `${shell.screenId} missing product depth level`);
  assert(markup.includes('data-static-shell-primary="false"'), `${shell.screenId} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
  assert(markup.includes('data-records-runtime-enabled="false"'), `${shell.screenId} runtime must stay disabled`);
  assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} missing module id`);
  assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} missing screen id`);
  assert(markup.includes('<header'), `${shell.screenId} missing header landmark`);
  assert(markup.includes('<nav'), `${shell.screenId} missing navigation landmark`);
  assert(markup.includes('<main'), `${shell.screenId} missing main landmark`);
  assert(markup.includes('Synthetic Patient A'), `${shell.screenId} missing synthetic Records card`);
  assert(markup.includes('Synthetic Patient D'), `${shell.screenId} missing human-review synthetic Records card`);
  assert(markup.includes('Product users'), `${shell.screenId} missing product users`);
  assert(markup.includes('Readiness domains'), `${shell.screenId} missing readiness domains`);
  assert(markup.includes('synthetic full-module operating flow'), `${shell.screenId} missing full-module flow marker`);
  assert(markup.includes('Synthetic readiness'), `${shell.screenId} missing synthetic readiness`);
  assert(markup.includes('Stage 1'), `${shell.screenId} missing stage marker`);
  assert(markup.includes('Local UI state only'), `${shell.screenId} missing local-state boundary`);
  assert(markup.includes('route-specific product cards'), `${shell.screenId} missing route-specific workbench marker`);
  assert(markup.includes('Source trace and implementation controls'), `${shell.screenId} missing dev trace drawer`);
  assert(markup.indexOf('Synthetic Patient A') < markup.indexOf('Source trace and implementation controls'), `${shell.screenId} traceability must be secondary`);
  assert(markup.includes('adt.received'), `${shell.screenId} missing ADT event trace`);
  assert(markup.includes('external.record.requested'), `${shell.screenId} missing record request event trace`);
  assert(markup.includes('record.received'), `${shell.screenId} missing record received event trace`);
  assert(markup.includes('urgent.result.flagged'), `${shell.screenId} missing urgent result event trace`);
  assert(markup.includes('source.summary.verified'), `${shell.screenId} missing source summary event trace`);
  assert(markup.includes('Do not request external records'), `${shell.screenId} missing Records guardrail`);
  assert(markup.includes('API calls=false'), `${shell.screenId} missing API boundary`);
  assert(markup.includes('external record requests=false'), `${shell.screenId} missing retrieval boundary`);
  assert(markup.includes('ADT feed consumption=false'), `${shell.screenId} missing ADT boundary`);
  assert(markup.includes('document summarization=false'), `${shell.screenId} missing summary boundary`);
  assert(markup.includes('missing-data task creation=false'), `${shell.screenId} missing missing-data boundary`);
  assert(markup.includes('source provenance validation=false'), `${shell.screenId} missing provenance boundary`);
  assert(markup.includes('HIE network calls=false'), `${shell.screenId} missing HIE boundary`);
  assert(markup.includes('EHR/PM calls=false'), `${shell.screenId} missing EHR boundary`);
  assert(markup.includes('diagnostic interface calls=false'), `${shell.screenId} missing diagnostic boundary`);
  assert(markup.includes('event emission=false'), `${shell.screenId} missing event boundary`);
  assert(markup.includes('audit persistence=false'), `${shell.screenId} missing audit boundary`);
  assert(markup.includes('database access=false'), `${shell.screenId} missing database boundary`);
  assert(markup.includes('workflow routing=false'), `${shell.screenId} missing workflow boundary`);
  assert(markup.includes('writeback=false'), `${shell.screenId} missing writeback boundary`);
  assert(markup.includes('AI execution=false'), `${shell.screenId} missing AI boundary`);
  assert(markup.includes('clinical decisions=false'), `${shell.screenId} missing clinical boundary`);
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

for (const [key, value] of Object.entries(syntheticRecordsRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'inMemoryOnly') assert.equal(value, true);
  else assert.equal(value, false, `${key} must remain false`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'localStorage', 'indexedDB']) {
  assert(!clientSource.includes(forbiddenRuntime), `client source contains forbidden runtime marker ${forbiddenRuntime}`);
  assert(!storeSource.includes(forbiddenRuntime), `store source contains forbidden runtime marker ${forbiddenRuntime}`);
}

const serializedView = JSON.stringify(deriveSyntheticRecordsView(buildSyntheticRecordsInitialState()));
for (const forbiddenPhi of ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID', 'payer ID', 'chart ID', 'secret value', 'token', 'payload snippet']) {
  assert(!serializedView.includes(forbiddenPhi), `Records view contains PHI/security-sensitive marker ${forbiddenPhi}`);
}

const initial = buildSyntheticRecordsInitialState();
const selected = syntheticRecordsReducer(initial, { type: 'select_record', recordKey: 'records-context-d' });
assert.equal(selected.selectedRecordKey, 'records-context-d');

const reviewed = syntheticRecordsReducer(selected, { type: 'mark_evidence_reviewed', recordKey: 'records-context-d', itemKey: 'provenance' });
assert(reviewed.reviewedEvidence.includes('records-context-d:provenance'));
assert(!initial.reviewedEvidence.includes('records-context-d:provenance'));

const lane = syntheticRecordsReducer(reviewed, { type: 'set_record_lane', recordKey: 'records-context-d', laneLabel: 'source_provenance_ready' });
assert.equal(deriveSyntheticRecordsView(lane).selectedRow.effectiveLaneLabel, 'source_provenance_ready');

const assigned = syntheticRecordsReducer(lane, { type: 'assign_owner', recordKey: 'records-context-d', ownerLabel: 'Records Coordinator' });
assert.equal(deriveSyntheticRecordsView(assigned).selectedRow.effectiveOwnerLabel, 'Records Coordinator');

let state = syntheticRecordsReducer(assigned, { type: 'add_retrieval_note', recordKey: 'records-context-d', label: 'Local retrieval note' });
assert.equal(state.retrievalNotes[0].label, 'Local retrieval note');
state = syntheticRecordsReducer(state, { type: 'add_adt_note', recordKey: 'records-context-d', label: 'Local ADT note' });
assert.equal(state.adtNotes[0].label, 'Local ADT note');
state = syntheticRecordsReducer(state, { type: 'add_document_note', recordKey: 'records-context-d', label: 'Local document note' });
assert.equal(state.documentNotes[0].label, 'Local document note');
state = syntheticRecordsReducer(state, { type: 'add_diagnostic_note', recordKey: 'records-context-d', label: 'Local diagnostic note' });
assert.equal(state.diagnosticNotes[0].label, 'Local diagnostic note');
state = syntheticRecordsReducer(state, { type: 'add_missing_data_note', recordKey: 'records-context-d', label: 'Local missing-data note' });
assert.equal(state.missingDataNotes[0].label, 'Local missing-data note');
state = syntheticRecordsReducer(state, { type: 'add_provenance_note', recordKey: 'records-context-d', label: 'Local provenance note' });
assert.equal(state.provenanceNotes[0].label, 'Local provenance note');

assert.equal(validateRecordsShellCatalog().ok, true);

console.log('AURA M09 full product module smoke checks passed');
