import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M16ShellView } from '../app/m16-shell-view.js';
import {
  getRoomingRouteShellBySlug,
  roomingRuntimeRoutes,
  validateRoomingShellCatalog
} from './rooming-shells.mjs';

const expectedSlugs = [
  'ma-rooming-cockpit',
  'telehealth-pre-rooming-panel',
  'vitals-protocol-assistant',
  'standing-order-panel',
  'final-handoff-screen'
];

assert.equal(roomingRuntimeRoutes.length, 5);
assert.deepEqual(roomingRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of roomingRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M16');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.recordsVitals, false);
  assert.equal(runtimeRoute.performsScreening, false);
  assert.equal(runtimeRoute.performsStandingOrders, false);
  assert.equal(runtimeRoute.performsTelehealthPreRooming, false);
  assert.equal(runtimeRoute.performsRoomingCompletion, false);
  assert.equal(runtimeRoute.finalizesHandoff, false);

  const shell = getRoomingRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M16ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('vitals recording'));
  assert(markup.includes('rooming completion'));
  assert(markup.includes('handoff finalization'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not complete rooming'));

  if (shell.screenId === 'M16-S01') {
    assert(markup.includes('Sticky context header'));
    assert(markup.includes('Metric tile row'));
  }

  if (shell.screenId === 'M16-S02') {
    assert(markup.includes('Compact header'));
    assert(markup.includes('Audit mini-timeline'));
  }

  if (shell.screenId === 'M16-S05') {
    assert(markup.includes('Audit trail and CopilotSidecar'));
    assert(markup.includes('refresh data'));
  }
}

assert.equal(getRoomingRouteShellBySlug('unknown'), undefined);

const validation = validateRoomingShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Rooming runtime shell smoke checks passed');
