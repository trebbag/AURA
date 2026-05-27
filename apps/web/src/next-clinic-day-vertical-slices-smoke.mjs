import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M11ShellView } from '../app/m11-shell-view.js';
import { M13ShellView } from '../app/m13-shell-view.js';
import { M19ShellView } from '../app/m19-shell-view.js';
import { commandCenterRuntimeRoutes, getCommandCenterRouteShellBySlug } from './command-center-shells.mjs';
import {
  buildNextClinicDayVerticalSlicesReport,
  m11SyntheticRevCycleScenario,
  m13SyntheticQualityGuardScenario,
  m19SyntheticCommandCenterScenario,
  validateNextClinicDayVerticalSlices
} from './next-clinic-day-vertical-slices.mjs';
import { getQualityGuardRouteShellBySlug, qualityGuardRuntimeRoutes } from './qualityguard-shells.mjs';
import { getRevCycleRouteShellBySlug, revCycleRuntimeRoutes } from './revcycle-shells.mjs';

const modules = Object.freeze([
  ['M11', revCycleRuntimeRoutes, getRevCycleRouteShellBySlug, M11ShellView, m11SyntheticRevCycleScenario, 'data-m11-product-ui-finalized="true"', 'AURA RevCycle'],
  ['M13', qualityGuardRuntimeRoutes, getQualityGuardRouteShellBySlug, M13ShellView, m13SyntheticQualityGuardScenario, 'data-m13-product-ui-finalized="true"', 'AURA QualityGuard'],
  ['M19', commandCenterRuntimeRoutes, getCommandCenterRouteShellBySlug, M19ShellView, m19SyntheticCommandCenterScenario, 'data-m19-product-ui-finalized="true"', 'AURA Command Center']
]);

const validation = validateNextClinicDayVerticalSlices();
assert.equal(validation.ok, true, JSON.stringify(validation, null, 2));

const report = buildNextClinicDayVerticalSlicesReport();
assert.equal(report.specGapId, 'SPEC_GAP-0966');
assert.equal(report.moduleCount, 3);
assert.equal(report.routeCount, 15);
assert.equal(report.visitCount, 4);
assert.deepEqual(report.forbiddenHits, []);
assert.equal(report.productBehaviorImplemented, false);
assert.equal(report.callsApi, false);
assert.equal(report.performsWorkflowRouting, false);
assert.equal(report.performsBillingCodingOrClaimActions, false);
assert.equal(report.performsClinicalDecisioning, false);

let renderedRouteCount = 0;

for (const [moduleId, routes, getShellBySlug, Component, scenario, dataMarker, titleMarker] of modules) {
  assert.equal(routes.length, 5, `${moduleId} should have five source-backed routes`);
  assert.equal(scenario.routeCount, 5);
  assert.equal(scenario.visitRows.length, 4);
  assert.equal(scenario.safety.productBehaviorImplemented, false);
  assert.equal(scenario.safety.callsApi, false);
  assert.equal(scenario.safety.performsWorkflowRouting, false);

  for (const route of routes) {
    const shell = getShellBySlug(route.screenSlug);
    assert(shell, `Missing shell for ${route.route}`);
    const html = renderToStaticMarkup(React.createElement(Component, { shell, stateKey: 'ready' }));
    renderedRouteCount += 1;

    assert.match(html, new RegExp(dataMarker), `${moduleId} ${route.screenId} missing finalized product marker`);
    assert.match(html, new RegExp(titleMarker), `${moduleId} ${route.screenId} missing title marker`);
    assert.match(html, /data-product-behavior-implemented="false"/);
    assert.match(html, /Synthetic review mode/);
    assert.match(html, /Source trace and implementation controls/);
    assert.match(html, /not_persisted/);
    assert.match(html, /disabled/i);
    assert.match(html, /Required Layout Zones/);
    assert.match(html, /View Model Fields/);
    assert.match(html, /human review/i);
    assert.doesNotMatch(html, /undefined/);
    assert.doesNotMatch(html, /MRN|DOB|SSN|member ID|claim ID|chart ID|payer ID|payload snippet/i);

    const productIndex = html.indexOf(titleMarker);
    const traceIndex = html.indexOf('Source trace and implementation controls');
    assert.ok(productIndex >= 0 && traceIndex > productIndex, `${moduleId} ${route.screenId} should render product content before traceability`);
  }
}

assert.equal(renderedRouteCount, 15);

console.log('AURA next clinic-day vertical slices smoke checks passed');
