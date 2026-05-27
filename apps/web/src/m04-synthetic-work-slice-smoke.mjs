import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M04ShellView } from '../app/m04-shell-view.js';
import {
  buildM04SyntheticWorkReport,
  getM04SyntheticWorkScreen,
  getM04SyntheticWorkTask,
  m04SyntheticWorkScenario,
  m04SyntheticWorkScreens,
  validateM04SyntheticWorkSlice
} from './m04-synthetic-work-slice.mjs';
import {
  getWorkRouteShellBySlug,
  workRuntimeRoutes
} from './work-shells.mjs';

const expectedRoutes = Object.freeze([
  '/app/m04/work-queue-board',
  '/app/m04/task-sla-heatmap',
  '/app/m04/workflow-run-inspector',
  '/app/m04/escalation-chain-viewer',
  '/app/m04/temporal-execution-trace'
]);

const forbiddenKeys = new Set([
  'address',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'phone',
  'ssn',
  'token',
  'secret',
  'payloadSnippet',
  'clinicalText',
  'billingText',
  'aiOutput'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `M04 synthetic Work slice exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(m04SyntheticWorkScenario.scenarioId, 'm04-synthetic-work-product-slice');
assert.equal(m04SyntheticWorkScenario.routeCount, 5);
assert.deepEqual(m04SyntheticWorkScreens.map((screen) => screen.route), expectedRoutes);
assert.equal(m04SyntheticWorkScenario.taskRows.length, 4);
assert.equal(m04SyntheticWorkScenario.disabledActionLabels.length, 12);
assert.equal(m04SyntheticWorkScenario.statePack.length, 6);
assert.equal(m04SyntheticWorkScenario.safety.syntheticDataOnly, true);
assert.equal(m04SyntheticWorkScenario.safety.productUiFinalized, true);
assert.equal(m04SyntheticWorkScenario.safety.productBehaviorImplemented, false);
assert.equal(m04SyntheticWorkScenario.safety.callsApi, false);
assert.equal(m04SyntheticWorkScenario.safety.createsTasks, false);
assert.equal(m04SyntheticWorkScenario.safety.assignsTasks, false);
assert.equal(m04SyntheticWorkScenario.safety.escalatesTasks, false);
assert.equal(m04SyntheticWorkScenario.safety.completesTasks, false);
assert.equal(m04SyntheticWorkScenario.safety.startsWorkflowRuns, false);
assert.equal(m04SyntheticWorkScenario.safety.advancesWorkflowRuns, false);
assert.equal(m04SyntheticWorkScenario.safety.evaluatesSlaPolicies, false);
assert.equal(m04SyntheticWorkScenario.safety.evaluatesEscalationRules, false);
assert.equal(m04SyntheticWorkScenario.safety.emitsEvents, false);
assert.equal(m04SyntheticWorkScenario.safety.createsDeadLetters, false);
assert.equal(m04SyntheticWorkScenario.safety.replaysEvents, false);
assert.equal(m04SyntheticWorkScenario.safety.persistsAuditRecords, false);
assert.equal(m04SyntheticWorkScenario.safety.performsDatabaseAccess, false);
assert.equal(m04SyntheticWorkScenario.safety.performsWorkflowRouting, false);
assert.equal(m04SyntheticWorkScenario.safety.performsWriteback, false);
assert.equal(m04SyntheticWorkScenario.safety.sendsPatientCommunications, false);
assert.equal(m04SyntheticWorkScenario.safety.performsClinicalDecisioning, false);
assert.equal(m04SyntheticWorkScenario.safety.performsBillingCodingOrClaimActions, false);
assert.equal(m04SyntheticWorkScenario.safety.performsInfectionControlDecisioning, false);
assert.equal(m04SyntheticWorkScenario.safety.performsAiBehavior, false);

for (const runtimeRoute of workRuntimeRoutes) {
  const shell = getWorkRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `M04 shell should exist for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M04ShellView, { shell }));

  assert(markup.includes('data-m04-product-ui-finalized="true"'));
  assert(markup.includes('Synthetic task queue'));
  assert(markup.includes('Ordered product finalization'));
  assert(markup.includes('Source trace and implementation controls'));
  assert(markup.includes('Disabled Work actions'));
  assert(markup.includes('claim task disabled'));
  assert(markup.includes('start workflow disabled'));
  assert(markup.includes('emit event disabled'));
  assert(markup.includes('create dead letter disabled'));
  assert(markup.includes('replay event disabled'));
  assert(markup.includes('writeback disabled'));
  assert(markup.includes('Product behavior is not implemented'));
  assert(markup.indexOf('Synthetic task queue') < markup.indexOf('Source trace and implementation controls'));
}

assert.equal(getM04SyntheticWorkScreen('M04-S01')?.route, '/app/m04/work-queue-board');
assert.equal(getM04SyntheticWorkScreen('UNKNOWN'), undefined);
assert.equal(getM04SyntheticWorkTask('synthetic-work-task-a')?.ownerLabel, 'MA Pod 1');
assert.equal(getM04SyntheticWorkTask('unknown'), undefined);
assertNoForbiddenKeys(m04SyntheticWorkScenario);

const report = buildM04SyntheticWorkReport();
assert.equal(report.screenCount, 5);
assert.equal(report.routeCount, 5);
assert.equal(report.orderedProductRouteCount, 30);
assert.equal(report.taskCount, 4);
assert.equal(report.disabledActionCount, 12);
assert.deepEqual(report.forbiddenMatches, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.callsApi, false);
assert.equal(report.createsTasks, false);
assert.equal(report.startsWorkflowRuns, false);
assert.equal(report.emitsEvents, false);
assert.equal(report.createsDeadLetters, false);
assert.equal(report.replaysEvents, false);
assert.equal(report.persistsAuditRecords, false);
assert.equal(report.performsDatabaseAccess, false);
assert.equal(report.performsWorkflowRouting, false);
assert.equal(report.performsWriteback, false);
assert.equal(report.sendsPatientCommunications, false);
assert.equal(report.performsClinicalDecisioning, false);
assert.equal(report.performsBillingCodingOrClaimActions, false);
assert.equal(report.performsInfectionControlDecisioning, false);
assert.equal(report.performsAiBehavior, false);
assert.equal(validateM04SyntheticWorkSlice().ok, true);

console.log('AURA M04 synthetic Work product slice smoke checks passed');
