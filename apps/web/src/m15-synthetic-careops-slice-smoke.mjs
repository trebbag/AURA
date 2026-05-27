import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M15ShellView } from '../app/m15-shell-view.js';
import { careOpsRuntimeRoutes, getCareOpsRouteShellBySlug } from './careops-shells.mjs';
import {
  buildM15SyntheticCareOpsReport,
  m15SyntheticCareOpsScenario,
  m15SyntheticCareOpsSafety,
  validateM15SyntheticCareOpsSlice
} from './m15-synthetic-careops-slice.mjs';

const expectedRoutes = [
  '/app/m15/careops-eligibility-registry',
  '/app/m15/tcm-command-flow',
  '/app/m15/ccm-apcm-enrollment-panel',
  '/app/m15/rpm-device-board',
  '/app/m15/care-plan-builder'
];
const expectedDisabledLabels = [
  'eligibility detection blocked',
  'program activation blocked',
  'consent capture blocked',
  'care-plan approval blocked',
  'monthly time tracking blocked',
  'billing readiness calculation blocked',
  'duplicate-billing clearance blocked',
  'TCM workflow start blocked',
  'RPM device assignment blocked',
  'patient outreach blocked'
];
const allowedTrueFlags = new Set(['syntheticDataOnly', 'browserVisibleProductSurface', 'careOpsContinuityImplemented', 'designFigmaReady', 'localSelectionOnly']);

assert.equal(m15SyntheticCareOpsScenario.routeCount, 5);
assert.equal(m15SyntheticCareOpsScenario.connectedClinicDayRouteCount, 40);
assert.equal(m15SyntheticCareOpsScenario.combinedContinuityRouteCount, 45);
assert.equal(m15SyntheticCareOpsScenario.contexts.length, 4);
assert.deepEqual(
  m15SyntheticCareOpsScenario.screens.map((screen) => screen.route),
  expectedRoutes
);

for (const [key, value] of Object.entries(m15SyntheticCareOpsSafety)) {
  if (allowedTrueFlags.has(key)) {
    assert.equal(value, true, `${key} should remain true`);
  } else {
    assert.equal(value, false, `${key} should remain false`);
  }
}

for (const disabledLabel of expectedDisabledLabels) {
  assert(m15SyntheticCareOpsScenario.disabledRuntimeExpansionLabels.includes(disabledLabel), `Missing disabled label ${disabledLabel}`);
}

for (const route of careOpsRuntimeRoutes) {
  const shell = getCareOpsRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M15ShellView, { shell }));

  assert(markup.includes('CareOps synthetic continuity surface'));
  assert(markup.includes('CareOps continuity loop'));
  assert(markup.includes('Connected to 40-route clinic-day workflow / 45-route synthetic continuity'));
  assert(markup.includes('View all 5 CareOps continuity screens'));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-careops-route-count="5"'));
  assert(markup.includes('data-connected-clinic-day-route-count="40"'));
  assert(markup.includes('data-combined-continuity-route-count="45"'));
  assert(markup.includes('Source trace and implementation controls'));
  assert(markup.includes('no eligibility detection'));
  assert(markup.includes('no enrollment'));
  assert(markup.includes('no consent capture'));
  assert(markup.includes('no care-plan approval'));
  assert(markup.includes('no monthly tracking'));
  assert(markup.includes('no billing readiness'));
  assert(markup.includes('no patient outreach'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Safe degraded states'));
  assert(markup.includes('permission-denied'));

  if (shell.screenId === 'M15-S01') {
    assert(markup.includes('CareOps opportunity registry'));
    assert(markup.includes('no eligibility detection'));
    assert(markup.includes('detect eligibility disabled'));
  }
  if (shell.screenId === 'M15-S02') {
    assert(markup.includes('TCM command flow review'));
    assert(markup.includes('no TCM workflow start'));
    assert(markup.includes('start TCM workflow disabled'));
  }
  if (shell.screenId === 'M15-S03') {
    assert(markup.includes('Enrollment readiness panel'));
    assert(markup.includes('no program activation'));
    assert(markup.includes('activate program disabled'));
  }
  if (shell.screenId === 'M15-S04') {
    assert(markup.includes('RPM device readiness board'));
    assert(markup.includes('no device assignment'));
    assert(markup.includes('assign RPM device disabled'));
  }
  if (shell.screenId === 'M15-S05') {
    assert(markup.includes('Care plan draft builder'));
    assert(markup.includes('no approval'));
    assert(markup.includes('approve care plan disabled'));
  }
}

const report = buildM15SyntheticCareOpsReport();
assert.equal(report.routeCount, 5);
assert.equal(report.connectedClinicDayRouteCount, 40);
assert.equal(report.combinedContinuityRouteCount, 45);
assert.deepEqual(report.falseFlagViolations, []);
assert.deepEqual(report.trueFlagViolations, []);
assert.deepEqual(report.forbiddenMatches, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.sourceShellProductBehaviorImplemented, false);

const validation = validateM15SyntheticCareOpsSlice();
assert.equal(validation.ok, true);
assert.deepEqual(validation.errors, []);

console.log('AURA M15 synthetic CareOps continuity slice smoke checks passed');
