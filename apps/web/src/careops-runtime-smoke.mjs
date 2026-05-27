import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M15ShellView } from '../app/m15-shell-view.js';
import {
  getCareOpsRouteShellBySlug,
  careOpsRuntimeRoutes,
  validateCareOpsShellCatalog
} from './careops-shells.mjs';

const expectedSlugs = [
  'careops-eligibility-registry',
  'tcm-command-flow',
  'ccm-apcm-enrollment-panel',
  'rpm-device-board',
  'care-plan-builder'
];

assert.equal(careOpsRuntimeRoutes.length, 5);
assert.deepEqual(careOpsRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of careOpsRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M15');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.detectsCareManagementEligibility, false);
  assert.equal(runtimeRoute.determinesClinicalAppropriateness, false);
  assert.equal(runtimeRoute.determinesPayerCoverage, false);
  assert.equal(runtimeRoute.activatesCarePrograms, false);
  assert.equal(runtimeRoute.capturesConsent, false);
  assert.equal(runtimeRoute.createsCarePlans, false);
  assert.equal(runtimeRoute.approvesCarePlans, false);
  assert.equal(runtimeRoute.tracksMonthlyActivity, false);
  assert.equal(runtimeRoute.tracksTimeThresholds, false);
  assert.equal(runtimeRoute.calculatesBillingReadiness, false);
  assert.equal(runtimeRoute.detectsDuplicateBillingRisk, false);
  assert.equal(runtimeRoute.opensMonthlyServicePeriods, false);
  assert.equal(runtimeRoute.startsTcmWorkflow, false);
  assert.equal(runtimeRoute.assignsRpmDevices, false);
  assert.equal(runtimeRoute.routesCareManagementTasks, false);
  assert.equal(runtimeRoute.performsCareManagementEnrollment, false);
  assert.equal(runtimeRoute.performsPatientOutreach, false);

  const shell = getCareOpsRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M15ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('CareOps synthetic continuity surface'));
  assert(markup.includes('CareOps continuity loop'));
  assert(markup.includes('Connected to 40-route clinic-day workflow / 45-route synthetic continuity'));
  assert(markup.includes('View all 5 CareOps continuity screens'));
  assert(markup.includes('data-careops-route-count="5"'));
  assert(markup.includes('data-connected-clinic-day-route-count="40"'));
  assert(markup.includes('data-combined-continuity-route-count="45"'));
  assert(markup.includes('Source trace and implementation controls'));
  assert(markup.includes('does not determine eligibility'));
  assert(markup.includes('does not determine eligibility') || markup.includes('no eligibility detection'));
  assert(markup.includes('activate care programs'));
  assert(markup.includes('consent capture'));
  assert(markup.includes('care-plan approval'));
  assert(markup.includes('monthly tracking'));
  assert(markup.includes('billing readiness'));
  assert(markup.includes('patient outreach'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Safe degraded states'));
  assert(markup.includes('permission-denied'));
  assert(markup.includes('PHI-safe label only'));

  if (shell.screenId === 'M15-S01') {
    assert(markup.includes('CareOps opportunity registry'));
    assert(markup.includes('detect eligibility disabled'));
    assert(markup.includes('duplicate review'));
  }

  if (shell.screenId === 'M15-S02') {
    assert(markup.includes('TCM command flow review'));
    assert(markup.includes('start TCM workflow disabled'));
  }

  if (shell.screenId === 'M15-S03') {
    assert(markup.includes('Enrollment readiness panel'));
    assert(markup.includes('activate program disabled'));
  }

  if (shell.screenId === 'M15-S04') {
    assert(markup.includes('RPM device readiness board'));
    assert(markup.includes('assign RPM device disabled'));
  }

  if (shell.screenId === 'M15-S05') {
    assert(markup.includes('Care plan draft builder'));
    assert(markup.includes('approve care plan disabled'));
  }
}

assert.equal(getCareOpsRouteShellBySlug('unknown'), undefined);

const validation = validateCareOpsShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA CareOps runtime shell smoke checks passed');
