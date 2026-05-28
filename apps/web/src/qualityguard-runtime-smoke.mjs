import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M13ShellView } from '../app/m13-shell-view.js';
import {
  getQualityGuardRouteShellBySlug,
  qualityGuardRuntimeRoutes,
  validateQualityGuardShellCatalog
} from './qualityguard-shells.mjs';

const expectedSlugs = [
  'qualityguard-registry',
  'care-gap-workbench',
  'measure-definition-studio',
  'structured-exclusion-panel',
  'outcome-trend-explorer'
];

assert.equal(qualityGuardRuntimeRoutes.length, 5);
assert.deepEqual(qualityGuardRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of qualityGuardRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M13');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.performsMeasureEvaluation, false);
  assert.equal(runtimeRoute.classifiesCareGaps, false);
  assert.equal(runtimeRoute.createsQualityTasks, false);
  assert.equal(runtimeRoute.recordsExclusions, false);
  assert.equal(runtimeRoute.recordsDeclinations, false);
  assert.equal(runtimeRoute.closesCareGaps, false);
  assert.equal(runtimeRoute.publishesMeasureVersions, false);
  assert.equal(runtimeRoute.refreshesOutcomeMetrics, false);
  assert.equal(runtimeRoute.calculatesQualityScores, false);
  assert.equal(runtimeRoute.exportsRegistryReports, false);
  assert.equal(runtimeRoute.submitsQualityReports, false);
  assert.equal(runtimeRoute.sendsQualityOutreach, false);
  assert.equal(runtimeRoute.performsStandingOrderDetection, false);
  assert.equal(runtimeRoute.determinesClinicalAppropriateness, false);

  const shell = getQualityGuardRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M13ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m13-product-ui-finalized="true"'));
  assert(markup.includes('AURA QualityGuard'));
  assert(markup.includes('Synthetic review mode'));
  assert(markup.includes('API calls'));
  assert(markup.includes('evaluate measure disabled'));
  assert(markup.includes('care-gap'));
  assert(markup.includes('record exclusion disabled'));
  assert(markup.includes('classify gap disabled'));
  assert(markup.includes('close care gap disabled'));
  assert(markup.includes('publish measure disabled'));
  assert(markup.includes('export quality report disabled'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not evaluate HEDIS/STARS'));
  assert(markup.includes('Do not classify, close, exclude'));
  assert(!markup.includes('undefined'));

  if (shell.screenId === 'M13-S01') {
    assert(markup.includes('measure context registry without determination'));
    assert(markup.includes('QualityGuard registry'));
  }

  if (shell.screenId === 'M13-S03') {
    assert(markup.includes('measure draft boundary'));
    assert(markup.includes('publish measure disabled'));
  }

  if (shell.screenId === 'M13-S05') {
    assert(markup.includes('trend scaffold without outcome calculation'));
    assert(markup.includes('export report disabled'));
  }
}

assert.equal(getQualityGuardRouteShellBySlug('unknown'), undefined);

const validation = validateQualityGuardShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA QualityGuard runtime shell smoke checks passed');
