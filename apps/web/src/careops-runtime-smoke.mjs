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
  assert(markup.includes('API calls'));
  assert(markup.includes('care-management eligibility detection'));
  assert(markup.includes('clinical appropriateness decisions'));
  assert(markup.includes('payer coverage decisions'));
  assert(markup.includes('care program activation'));
  assert(markup.includes('consent capture'));
  assert(markup.includes('care-plan creation or approval'));
  assert(markup.includes('monthly time/activity tracking'));
  assert(markup.includes('billing readiness'));
  assert(markup.includes('duplicate-billing decisions'));
  assert(markup.includes('TCM workflow starts'));
  assert(markup.includes('RPM device assignment'));
  assert(markup.includes('patient outreach'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not detect care-management eligibility'));
  assert(markup.includes('Do not let staff or AI decide final billing'));

  if (shell.screenId === 'M15-S01') {
    assert(markup.includes('Filter bar'));
    assert(markup.includes('Queue board or data grid'));
  }

  if (shell.screenId === 'M15-S02') {
    assert(markup.includes('Workflow context header'));
    assert(markup.includes('prepare contact task'));
  }

  if (shell.screenId === 'M15-S03') {
    assert(markup.includes('CCM/APCM enrollment panel'));
    assert(markup.includes('prepare consent'));
  }

  if (shell.screenId === 'M15-S04') {
    assert(markup.includes('RPM device board'));
    assert(markup.includes('Future RPM/RTM behavior'));
  }

  if (shell.screenId === 'M15-S05') {
    assert(markup.includes('Care plan builder'));
    assert(markup.includes('request approval'));
  }
}

assert.equal(getCareOpsRouteShellBySlug('unknown'), undefined);

const validation = validateCareOpsShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA CareOps runtime shell smoke checks passed');
