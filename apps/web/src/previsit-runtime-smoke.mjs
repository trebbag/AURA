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
  assert(markup.includes('API calls'));
  assert(markup.includes('disabled=""'));
  if (shell.screenId === 'M07-S01') {
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('Sticky context header'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('approvalContext'));
    assert(markup.includes('State Behavior Source Map'));
    assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  }
}

assert.equal(getPreVisitRouteShellBySlug('unknown'), undefined);

const validation = validatePreVisitShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA PreVisit runtime shell smoke checks passed');
