import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M11ShellView } from '../app/m11-shell-view.js';
import {
  getRevCycleRouteShellBySlug,
  revCycleRuntimeRoutes,
  validateRevCycleShellCatalog
} from './revcycle-shells.mjs';

const expectedSlugs = [
  'revenue-readiness-board',
  'estimate-gfe-workbench',
  'patient-responsibility-panel',
  'payment-plan-assistant',
  'financial-assistance-router'
];

assert.equal(revCycleRuntimeRoutes.length, 5);
assert.deepEqual(revCycleRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of revCycleRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M11');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.performsEligibilityChecks, false);
  assert.equal(runtimeRoute.generatesEstimates, false);
  assert.equal(runtimeRoute.generatesGoodFaithEstimates, false);
  assert.equal(runtimeRoute.collectsPayments, false);
  assert.equal(runtimeRoute.createsPaymentPlans, false);
  assert.equal(runtimeRoute.routesFinancialAssistance, false);
  assert.equal(runtimeRoute.performsPayerNoticeDecisioning, false);
  assert.equal(runtimeRoute.finalizesCharges, false);
  assert.equal(runtimeRoute.submitsClaims, false);
  assert.equal(runtimeRoute.performsCollectionsPressure, false);
  assert.equal(runtimeRoute.deniesCare, false);

  const shell = getRevCycleRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M11ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m11-product-ui-finalized="true"'));
  assert(markup.includes('AURA RevCycle'));
  assert(markup.includes('Synthetic review mode'));
  assert(markup.includes('API calls'));
  assert(markup.includes('eligibility'));
  assert(markup.includes('GFE'));
  assert(markup.includes('payment'));
  assert(markup.includes('financial assistance'));
  assert(markup.includes('finalize charge disabled'));
  assert(markup.includes('submit claim disabled'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not finalize codes'));
  assert(markup.includes('coercive collection'));
  assert(!markup.includes('undefined'));

  if (shell.screenId === 'M11-S01') {
    assert(markup.includes('revenue blockers grouped by owner'));
    assert(markup.includes('Revenue readiness board'));
  }

  if (shell.screenId === 'M11-S03') {
    assert(markup.includes('respectful financial experience boundary'));
    assert(markup.includes('payment and collection controls disabled'));
    assert(markup.includes('no denial-of-care boundary'));
  }

  if (shell.screenId === 'M11-S05') {
    assert(markup.includes('assistance routing context without routing'));
    assert(markup.includes('route financial assistance disabled'));
  }
}

assert.equal(getRevCycleRouteShellBySlug('unknown'), undefined);

const validation = validateRevCycleShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA RevCycle runtime shell smoke checks passed');
