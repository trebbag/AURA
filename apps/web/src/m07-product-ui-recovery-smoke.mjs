import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  m07SyntheticTaskStateRuntimePolicy as m07ApiSyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateRuntimeSafety as m07ApiSyntheticTaskStateRuntimeSafety,
  validateM07SyntheticTaskStateRuntime as validateApiM07SyntheticTaskStateRuntime
} from '../../api/src/m07-synthetic-task-state-runtime.mjs';
import { M07ShellView } from '../app/m07-shell-view.js';
import {
  buildM07SyntheticPreVisitReport,
  m07SyntheticPreVisitScenario,
  m07SyntheticPreVisitSliceSafety,
  validateM07SyntheticPreVisitSlice
} from './m07-synthetic-previsit-slice.mjs';
import {
  buildInitialM07SyntheticTaskState,
  buildM07SyntheticTaskStateRuntimeReport,
  M07_SYNTHETIC_TASK_STATE_MEMORY_SCOPE,
  markM07SyntheticTaskReviewed,
  serializeM07SyntheticTaskState,
  validateM07SyntheticTaskStateRuntime
} from './m07-task-state-runtime.mjs';
import { getPreVisitScreenShell, preVisitRuntimeRoutes } from './previsit-shells.mjs';

const requiredProductMarkers = [
  'M07 PreVisit clinic-day readiness',
  'Tomorrow clinic day workbench',
  'data-workflow-variant="compact"',
  'PreVisit feeds rooming and NP review',
  'Synthetic patient cards',
  'Readiness score',
  'Reference service mix',
  'Tomorrow / day-before scrub board',
  'Source status',
  'Payer / auth / estimate',
  'Quality gaps',
  'Medication issues',
  'Records status',
  'Care-management opportunity',
  'Infection / rooming caveat',
  'Draft NP handoff preview',
  'Actions disabled in synthetic sprint',
  'In-memory synthetic task state',
  'Import-only process-local runtime foundation available',
  'process_local_in_memory_synthetic_store',
  'no browser network request',
  'Mark reviewed locally',
  'Reset local task state'
];

const requiredFixtureMarkers = [
  'Synthetic Patient A',
  'Synthetic Patient B',
  'Synthetic Patient C',
  'Synthetic Patient D',
  'NP Owner',
  'Supervised NP 1',
  'Supervised NP 2',
  'Supervised NP 3',
  'MA Pod 1',
  'MA Pod 2',
  'MA Pod 3',
  'MA Pod 4',
  'AWV',
  'TCM',
  'chronic follow-up',
  'preventive + E/M',
  'care-management',
  'RPM',
  'labs',
  'vaccines',
  'telehealth',
  'urgent/same-day'
];

const forbiddenRuntimeMarkers = [
  'fetch(',
  'XMLHttpRequest',
  'localStorage.setItem',
  'navigator.sendBeacon',
  'EventSource',
  'WebSocket',
  'submit claim',
  'finalize diagnosis',
  'finalize code',
  'place order',
  'send message'
];

const forbiddenPhiMarkers = ['MRN', 'DOB', 'SSN', 'phone', 'email', 'address', 'member ID', 'claim ID'];
const m07OperationalClientSource = readFileSync(new URL('../app/m07-operational-slice-client.js', import.meta.url), 'utf8');

assert(!m07OperationalClientSource.includes('localStorage'), 'M07 visible product UI must not use browser storage in the recovery sprint');
assert(!m07OperationalClientSource.includes('fetch('), 'M07 visible product UI must not call browser fetch');
assert(!m07OperationalClientSource.includes('XMLHttpRequest'), 'M07 visible product UI must not use XMLHttpRequest');
assert(!m07OperationalClientSource.includes('WebSocket'), 'M07 visible product UI must not open sockets');
assert(fileURLToPath(new URL('../app/m07-operational-slice-client.js', import.meta.url)).endsWith('m07-operational-slice-client.js'));

assert.equal(m07SyntheticPreVisitSliceSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticPreVisitSliceSafety.productUiRecoveryImplemented, true);
assert.equal(m07SyntheticPreVisitSliceSafety.traceabilityPrimarySurface, false);
assert.equal(m07SyntheticPreVisitSliceSafety.productBehaviorImplemented, false);
assert.equal(m07SyntheticPreVisitSliceSafety.callsApi, false);
assert.equal(m07SyntheticPreVisitSliceSafety.emitsEvents, false);
assert.equal(m07SyntheticPreVisitSliceSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsWriteback, false);
assert.equal(m07SyntheticPreVisitSliceSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticPreVisitSliceSafety.performsAiBehavior, false);

const report = buildM07SyntheticPreVisitReport();
assert.equal(report.productUiRecoveryImplemented, true);
assert.equal(report.traceabilityPrimarySurface, false);
assert.equal(report.serviceMixCount, 10);
assert.equal(report.hasReadinessScoreBreakdown, true);
assert.equal(validateM07SyntheticPreVisitSlice().ok, true);

const taskRuntimeReport = buildM07SyntheticTaskStateRuntimeReport();
assert.equal(validateM07SyntheticTaskStateRuntime().ok, true);
assert.equal(taskRuntimeReport.specGapId, 'SPEC_GAP-0990');
assert.equal(taskRuntimeReport.stateScope, M07_SYNTHETIC_TASK_STATE_MEMORY_SCOPE);
assert.equal(taskRuntimeReport.taskCount, m07SyntheticPreVisitScenario.tasks.length);
assert.equal(taskRuntimeReport.reviewedTaskCountAfterMark, 1);
assert.equal(taskRuntimeReport.unknownTaskKeysIgnored, true);
assert.deepEqual(taskRuntimeReport.forbiddenMatches, []);
assert.equal(taskRuntimeReport.safety.browserLocalPersistenceImplemented, false);
assert.equal(taskRuntimeReport.safety.persistsSyntheticTaskState, false);
assert.equal(taskRuntimeReport.safety.storageMedium, 'react_in_memory_state');
assert.equal(m07ApiSyntheticTaskStateRuntimePolicy.status, 'resolved');
assert.equal(m07ApiSyntheticTaskStateRuntimePolicy.specGapRange, 'SPEC_GAP-0991..SPEC_GAP-1030');
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.startsServer, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.performsHttpRequests, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.performsDatabaseAccess, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.persistsAuditRecords, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.emitsEvents, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.performsWorkflowRouting, false);
assert.equal(m07ApiSyntheticTaskStateRuntimeSafety.productBehaviorImplemented, false);
assert.equal(validateApiM07SyntheticTaskStateRuntime().ok, true);

const initialTaskState = buildInitialM07SyntheticTaskState();
const reviewedTaskState = markM07SyntheticTaskReviewed(initialTaskState, m07SyntheticPreVisitScenario.tasks[0].taskKey);
const serializedTaskState = serializeM07SyntheticTaskState(reviewedTaskState);
assert(serializedTaskState.includes('locally_reviewed'));
assert(!serializedTaskState.includes('Synthetic Patient'));
assert(!serializedTaskState.includes('MRN'));
assert(!serializedTaskState.includes('DOB'));
assert(!serializedTaskState.includes('diagnosis'));
assert(!serializedTaskState.includes('billing'));
assert(!serializedTaskState.includes('medication'));

for (const visit of m07SyntheticPreVisitScenario.visits) {
  assert.equal(typeof visit.fixturePatientLabel, 'string');
  assert(visit.fixturePatientLabel.startsWith('Synthetic Patient '));
  assert.equal(typeof visit.readinessScore, 'number');
  assert(visit.scoreBreakdown.length >= 5);
  assert(visit.sourceStatusLabel.length > 0);
  assert(visit.payerAuthEstimateStatus.length > 0);
  assert(visit.qualityGapLabels.length > 0);
  assert(visit.medicationIssueLabels.length > 0);
  assert(visit.recordsStatusLabel.length > 0);
  assert(visit.careManagementOpportunityLabel.length > 0);
  assert(visit.infectionRoomingCaveatLabel.length > 0);
  assert(visit.huddleExceptionLabel.length > 0);
  assert(visit.finalHandoffPreview.length > 0);
}

for (const runtimeRoute of preVisitRuntimeRoutes) {
  const shell = getPreVisitScreenShell(runtimeRoute.screenId);
  assert(shell, `Missing shell for ${runtimeRoute.screenId}`);
  const markup = renderToStaticMarkup(React.createElement(M07ShellView, { shell }));

  assert(markup.includes('data-product-ui-recovery="true"'));
  assert(markup.includes('data-source-trace-primary="false"'));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-workflow-route-count="40"'));
  assert(markup.includes('data-traceability-placement="developer-drawer"'));
  assert(markup.includes('data-m07-task-state-persistence="none_react_memory_only"'));
  assert(markup.includes('data-m07-process-local-runtime-foundation="resolved"'));
  assert(markup.includes('data-m07-runtime-network-calls="false"'));
  assert(markup.includes('data-m07-reviewed-task-count="0"'));
  assert(markup.includes('Developer traceability and implementation controls'));

  for (const marker of requiredProductMarkers) assert(markup.includes(marker), `${runtimeRoute.screenId} missing product marker ${marker}`);
  for (const marker of requiredFixtureMarkers) assert(markup.includes(marker), `${runtimeRoute.screenId} missing fixture marker ${marker}`);
  for (const marker of forbiddenRuntimeMarkers) assert(!markup.includes(marker), `${runtimeRoute.screenId} exposes forbidden runtime marker ${marker}`);
  for (const marker of forbiddenPhiMarkers) assert(!markup.includes(marker), `${runtimeRoute.screenId} exposes forbidden PHI marker ${marker}`);
  assert(!markup.includes('undefined'), `${runtimeRoute.screenId} exposes undefined UI text`);

  const patientCardIndex = markup.indexOf('Synthetic patient cards');
  const scoreIndex = markup.indexOf('Readiness score');
  const compactRailIndex = markup.indexOf('PreVisit feeds rooming and NP review');
  const traceIndex = markup.indexOf('Developer traceability and implementation controls');
  assert(patientCardIndex > -1);
  assert(scoreIndex > -1);
  assert(compactRailIndex > -1);
  assert(traceIndex > -1);
  assert(compactRailIndex < patientCardIndex, `${runtimeRoute.screenId} should render compact workflow context before patient cards`);
  assert(patientCardIndex < traceIndex, `${runtimeRoute.screenId} should render patient cards before traceability`);
  assert(scoreIndex < traceIndex, `${runtimeRoute.screenId} should render readiness score before traceability`);
  assert(!markup.includes('Product behavior is not implemented'), `${runtimeRoute.screenId} still presents generic static-shell copy`);
}

console.log('AURA M07 product UI recovery smoke checks passed');
