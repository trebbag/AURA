import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M21ShellView } from '../app/m21-shell-view.js';
import { chargeIntegrityRuntimeRoutes, getChargeIntegrityRouteShellBySlug } from './charge-integrity-shells.mjs';
import {
  buildM21SyntheticChargeIntegrityReport,
  m21SyntheticChargeIntegrityScenario,
  m21SyntheticChargeIntegritySafety,
  validateM21SyntheticChargeIntegritySlice
} from './m21-synthetic-charge-integrity-slice.mjs';

const expectedRoutes = [
  '/app/m21/claimguard-prebill-board',
  '/app/m21/charge-candidate-queue',
  '/app/m21/documentation-gap-panel',
  '/app/m21/risk-adjustment-evidence-viewer',
  '/app/m21/denial-learning-console'
];
const expectedDisabledLabels = [
  'claim readiness scoring blocked',
  'charge creation blocked',
  'documentation hold creation blocked',
  'coding review completion blocked',
  'medical necessity finalization blocked',
  'risk adjustment finalization blocked',
  'denial root-cause logging blocked',
  'claim submission blocked',
  'payer submission blocked',
  'collections pressure blocked'
];
const allowedTrueFlags = new Set(['syntheticDataOnly', 'browserVisibleProductSurface', 'chargeIntegrityReviewImplemented', 'designFigmaReady', 'localSelectionOnly']);

assert.equal(m21SyntheticChargeIntegrityScenario.routeCount, 5);
assert.equal(m21SyntheticChargeIntegrityScenario.connectedContinuityRouteCount, 45);
assert.equal(m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount, 50);
assert.equal(m21SyntheticChargeIntegrityScenario.contexts.length, 4);
assert.deepEqual(
  m21SyntheticChargeIntegrityScenario.screens.map((screen) => screen.route),
  expectedRoutes
);

for (const [key, value] of Object.entries(m21SyntheticChargeIntegritySafety)) {
  if (allowedTrueFlags.has(key)) {
    assert.equal(value, true, `${key} should remain true`);
  } else {
    assert.equal(value, false, `${key} should remain false`);
  }
}

for (const disabledLabel of expectedDisabledLabels) {
  assert(m21SyntheticChargeIntegrityScenario.disabledRuntimeExpansionLabels.includes(disabledLabel), `Missing disabled label ${disabledLabel}`);
}

for (const route of chargeIntegrityRuntimeRoutes) {
  const shell = getChargeIntegrityRouteShellBySlug(route.screenSlug);
  assert(shell, `Missing shell for ${route.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M21ShellView, { shell }));

  assert(markup.includes('Charge Integrity synthetic review surface'));
  assert(markup.includes('Charge Integrity review loop'));
  assert(markup.includes('Connected to 45-route synthetic continuity / 50-route revenue review'));
  assert(markup.includes('View all 5 Charge Integrity review screens'));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-charge-integrity-route-count="5"'));
  assert(markup.includes('data-connected-continuity-route-count="45"'));
  assert(markup.includes('data-combined-revenue-route-count="50"'));
  assert(markup.includes('Source trace and implementation controls'));
  assert(markup.includes('no claim scoring'));
  assert(markup.includes('no charge creation'));
  assert(markup.includes('no coding completion'));
  assert(markup.includes('no medical-necessity finalization'));
  assert(markup.includes('no risk adjustment'));
  assert(markup.includes('no claim submission'));
  assert(markup.includes('no payer submission'));
  assert(markup.includes('no collections pressure'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Safe degraded states'));
  assert(markup.includes('permission-denied'));

  if (shell.screenId === 'M21-S01') {
    assert(markup.includes('ClaimGuard prebill review board'));
    assert(markup.includes('score claim readiness disabled'));
  }
  if (shell.screenId === 'M21-S02') {
    assert(markup.includes('Charge candidate review queue'));
    assert(markup.includes('create charge candidate disabled'));
  }
  if (shell.screenId === 'M21-S03') {
    assert(markup.includes('Documentation gap review panel'));
    assert(markup.includes('finalize medical necessity disabled'));
  }
  if (shell.screenId === 'M21-S04') {
    assert(markup.includes('Risk-adjustment evidence viewer'));
    assert(markup.includes('evaluate risk evidence disabled'));
  }
  if (shell.screenId === 'M21-S05') {
    assert(markup.includes('Denial learning review console'));
    assert(markup.includes('log denial root cause disabled'));
  }
}

const report = buildM21SyntheticChargeIntegrityReport();
assert.equal(report.routeCount, 5);
assert.equal(report.connectedContinuityRouteCount, 45);
assert.equal(report.combinedRevenueRouteCount, 50);
assert.deepEqual(report.falseFlagViolations, []);
assert.deepEqual(report.trueFlagViolations, []);
assert.deepEqual(report.forbiddenMatches, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.sourceShellProductBehaviorImplemented, false);

const validation = validateM21SyntheticChargeIntegritySlice();
assert.equal(validation.ok, true);
assert.deepEqual(validation.errors, []);

console.log('AURA M21 synthetic Charge Integrity review slice smoke checks passed');
