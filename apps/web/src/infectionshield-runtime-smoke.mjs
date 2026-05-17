import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M14ShellView } from '../app/m14-shell-view.js';
import {
  getInfectionShieldRouteShellBySlug,
  infectionShieldRuntimeRoutes,
  validateInfectionShieldShellCatalog
} from './infectionshield-shells.mjs';

const expectedSlugs = [
  'infectionshield-room-board',
  'ppe-readiness-panel',
  'cleaning-task-board',
  'exposure-reconstruction-graph',
  'equipment-contamination-queue'
];

assert.equal(infectionShieldRuntimeRoutes.length, 5);
assert.deepEqual(infectionShieldRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of infectionShieldRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M14');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.performsInfectionRiskScreening, false);
  assert.equal(runtimeRoute.performsDirectRoomingDecisioning, false);
  assert.equal(runtimeRoute.performsRoomAssignment, false);
  assert.equal(runtimeRoute.releasesRooms, false);
  assert.equal(runtimeRoute.createsCleaningTasks, false);
  assert.equal(runtimeRoute.verifiesRoomCleanState, false);
  assert.equal(runtimeRoute.startsContactTimeTimers, false);
  assert.equal(runtimeRoute.completesContactTime, false);
  assert.equal(runtimeRoute.confirmsPpeReadiness, false);
  assert.equal(runtimeRoute.updatesPpeInventory, false);
  assert.equal(runtimeRoute.recordsEquipmentCleaning, false);
  assert.equal(runtimeRoute.performsExposureReconstruction, false);
  assert.equal(runtimeRoute.calculatesExposureWindows, false);
  assert.equal(runtimeRoute.usesStaffLocationAnalytics, false);
  assert.equal(runtimeRoute.sendsPatientArrivalInstructions, false);
  assert.equal(runtimeRoute.overridesInfectionControlPolicy, false);
  assert.equal(runtimeRoute.determinesClinicalAppropriateness, false);

  const shell = getInfectionShieldRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M14ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('infection-risk screening'));
  assert(markup.includes('direct-rooming decisions'));
  assert(markup.includes('room assignment'));
  assert(markup.includes('room release'));
  assert(markup.includes('cleaning task creation'));
  assert(markup.includes('contact-time timers'));
  assert(markup.includes('PPE confirmation'));
  assert(markup.includes('equipment cleaning'));
  assert(markup.includes('exposure reconstruction'));
  assert(markup.includes('infection-control policy overrides'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('copilotContext'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('permission-denied: Show a non-PHI denial message'));
  assert(markup.includes('Do not screen infection risk'));
  assert(markup.includes('Do not reconstruct exposure windows'));

  if (shell.screenId === 'M14-S01') {
    assert(markup.includes('Filter bar'));
    assert(markup.includes('Queue board or data grid'));
  }

  if (shell.screenId === 'M14-S03') {
    assert(markup.includes('Filter bar'));
    assert(markup.includes('create cleaning task'));
  }

  if (shell.screenId === 'M14-S04') {
    assert(markup.includes('Visualization canvas'));
    assert(markup.includes('Export/share controls'));
  }

  if (shell.screenId === 'M14-S05') {
    assert(markup.includes('Equipment contamination queue'));
    assert(markup.includes('block unsafe room release'));
  }
}

assert.equal(getInfectionShieldRouteShellBySlug('unknown'), undefined);

const validation = validateInfectionShieldShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA InfectionShield runtime shell smoke checks passed');
