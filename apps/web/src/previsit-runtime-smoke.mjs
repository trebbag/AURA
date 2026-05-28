import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M07ShellView } from '../app/m07-shell-view.js';
import {
  getPreVisitRouteShellBySlug,
  preVisitRuntimeRoutes,
  validatePreVisitShellCatalog
} from './previsit-shells.mjs';

const expectedSlugs = [
  'pre-visit-command-center',
  'day-before-scrub-board',
  'huddle-board',
  'readiness-lock-console',
  'np-handoff-builder'
];

assert.equal(preVisitRuntimeRoutes.length, 5);
assert.deepEqual(preVisitRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of preVisitRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M07');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);

  const shell = getPreVisitRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M07ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m07-runtime-network-calls="false"'));
  assert(markup.includes('no browser network request'));
  assert(markup.includes('disabled=""'));
  if (shell.screenId === 'M07-S01') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Sticky context header'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('approvalContext'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  }
  if (shell.screenId === 'M07-S02') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Filter bar with role'));
    assert(markup.includes('Queue board or data grid'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('selectedItem'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('offline-degraded: Allow read-only cached views'));
  }
  if (shell.screenId === 'M07-S03') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Escalation and handoff panel'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('approvalContext'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('ready: Show all permitted primary actions'));
  }
  if (shell.screenId === 'M07-S04') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Metric tile row'));
    assert(markup.includes('Bottom audit/event stream'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('summaryMetrics'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('needs-review: Display review banner'));
  }
  if (shell.screenId === 'M07-S05') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Left stepper or section rail'));
    assert(markup.includes('Publish/submit action panel'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('copilotContext'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('human-review-required: Show the draft action'));
  }
}

assert.equal(getPreVisitRouteShellBySlug('unknown'), undefined);

const validation = validatePreVisitShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA PreVisit runtime shell smoke checks passed');
