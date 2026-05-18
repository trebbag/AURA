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
  assert(markup.includes('API calls'));
  assert(markup.includes('graph creation'));
  assert(markup.includes('graph mutation'));
  assert(markup.includes('readiness-score creation or calculation'));
  assert(markup.includes('blocking-issue creation or resolution'));
  assert(markup.includes('source-link creation or validation'));
  assert(markup.includes('confidence-score calculation'));
  assert(markup.includes('readiness locking'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('event emission'));
  assert(markup.includes('workflow routing'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('safetyBoundary'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('source-link-missing: Show missing source-link field paths'));
  assert(markup.includes('readiness-lock-disabled: Show readiness lock is unavailable'));
  assert(markup.includes('Do not create, update, score'));
  assert(markup.includes('Do not compute readiness scores'));

  if (shell.screenId === 'M03-S01') {
    assert(markup.includes('Visit Readiness Graph canvas'));
    assert(markup.includes('Read-only graph or timeline canvas'));
  }

  if (shell.screenId === 'M03-S02') {
    assert(markup.includes('Score dissection drawer'));
    assert(markup.includes('inspect score basis'));
  }

  if (shell.screenId === 'M03-S03') {
    assert(markup.includes('Patient-state timeline'));
    assert(markup.includes('Read-only graph or timeline canvas'));
  }

  if (shell.screenId === 'M03-S04') {
    assert(markup.includes('Stop/warning logic panel'));
    assert(markup.includes('open disabled readiness lock'));
  }

  if (shell.screenId === 'M03-S05') {
    assert(markup.includes('Cross-module dependency view'));
    assert(markup.includes('Dependency board'));
  }
}

assert.equal(getReadinessGraphRouteShellBySlug('unknown'), undefined);

const validation = validateReadinessGraphShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Readiness Graph runtime shell smoke checks passed');
