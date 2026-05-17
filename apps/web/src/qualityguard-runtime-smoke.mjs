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
  assert(markup.includes('API calls'));
  assert(markup.includes('measure evaluation'));
  assert(markup.includes('care-gap classification or closure'));
  assert(markup.includes('exclusions'));
  assert(markup.includes('declinations'));
  assert(markup.includes('quality tasks'));
  assert(markup.includes('measure publishing'));
  assert(markup.includes('outcomes calculation'));
  assert(markup.includes('quality reports'));
  assert(markup.includes('clinical appropriateness decisions'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not evaluate HEDIS/STARS'));
  assert(markup.includes('Do not classify, close, exclude'));

  if (shell.screenId === 'M13-S01') {
    assert(markup.includes('Filter bar'));
    assert(markup.includes('Queue board or data grid'));
  }

  if (shell.screenId === 'M13-S03') {
    assert(markup.includes('Left stepper'));
    assert(markup.includes('Publish/submit action panel'));
  }

  if (shell.screenId === 'M13-S05') {
    assert(markup.includes('Visualization canvas'));
    assert(markup.includes('Export/share controls'));
  }
}

assert.equal(getQualityGuardRouteShellBySlug('unknown'), undefined);

const validation = validateQualityGuardShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA QualityGuard runtime shell smoke checks passed');
