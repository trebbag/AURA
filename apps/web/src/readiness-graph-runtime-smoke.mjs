import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M03ShellView } from '../app/m03-shell-view.js';
import {
  getReadinessGraphRouteShellBySlug,
  readinessGraphRuntimeRoutes,
  validateReadinessGraphShellCatalog
} from './readiness-graph-shells.mjs';

const expectedSlugs = [
  'visit-readiness-graph-canvas',
  'score-dissection-drawer',
  'patient-state-timeline',
  'stop-warning-logic-panel',
  'cross-module-dependency-view'
];

assert.equal(readinessGraphRuntimeRoutes.length, 5);
assert.deepEqual(readinessGraphRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of readinessGraphRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M03');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.createsVisitGraphs, false);
  assert.equal(runtimeRoute.mutatesVisitGraphs, false);
  assert.equal(runtimeRoute.calculatesReadinessScores, false);
  assert.equal(runtimeRoute.createsBlockingIssues, false);
  assert.equal(runtimeRoute.addsSourceLinks, false);
  assert.equal(runtimeRoute.calculatesConfidenceScores, false);
  assert.equal(runtimeRoute.createsDecisionNeededRecords, false);
  assert.equal(runtimeRoute.locksReadiness, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.callsExternalIntegrations, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);

  const shell = getReadinessGraphRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M03ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m03-product-ui-finalized="true"'));
  assert(markup.includes('AURA Readiness Graph'));
  assert(markup.includes('Synthetic readiness dependency spine'));
  assert(markup.includes('API calls'));
  assert(markup.includes('graph mutation'));
  assert(markup.includes('score calculation=false'));
  assert(markup.includes('readiness lock=false'));
  assert(markup.includes('blocker resolution=false'));
  assert(markup.includes('source validation=false'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('workflow routing'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('safetyBoundary'));
  assert(markup.includes('Graph state coverage'));
  assert(markup.includes('readiness lock disabled label'));
  assert(markup.includes('calculate readiness disabled'));

  if (shell.screenId === 'M03-S01') {
    assert(markup.includes('Visit Readiness Graph canvas'));
    assert(markup.includes('dependency graph labels without graph mutation'));
  }

  if (shell.screenId === 'M03-S02') {
    assert(markup.includes('Score dissection drawer'));
    assert(markup.includes('score breakdown labels without calculation'));
  }

  if (shell.screenId === 'M03-S03') {
    assert(markup.includes('Patient-state timeline'));
    assert(markup.includes('timeline labels without patient history'));
  }

  if (shell.screenId === 'M03-S04') {
    assert(markup.includes('Stop/warning logic panel'));
    assert(markup.includes('stop/warning labels without stop-rule execution'));
  }

  if (shell.screenId === 'M03-S05') {
    assert(markup.includes('Cross-module dependency view'));
    assert(markup.includes('cross-module blocker visibility without workflow routing'));
  }
}

assert.equal(getReadinessGraphRouteShellBySlug('unknown'), undefined);

const validation = validateReadinessGraphShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Readiness Graph runtime shell smoke checks passed');
