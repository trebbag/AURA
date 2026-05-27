import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M05ShellView } from '../app/m05-shell-view.js';
import { M06ShellView } from '../app/m06-shell-view.js';
import { M09ShellView } from '../app/m09-shell-view.js';
import { M10ShellView } from '../app/m10-shell-view.js';
import { M12ShellView } from '../app/m12-shell-view.js';
import { accessRuntimeRoutes, getAccessRouteShellBySlug } from './access-shells.mjs';
import { authRuntimeRoutes, getAuthRouteShellBySlug } from './auth-shells.mjs';
import { getMedicationSentinelRouteShellBySlug, medicationSentinelRuntimeRoutes } from './medication-sentinel-shells.mjs';
import { getPanelRouteShellBySlug, panelRuntimeRoutes } from './panel-shells.mjs';
import {
  buildPreVisitSupportVerticalSlicesReport,
  m05SyntheticPanelScenario,
  m06SyntheticAccessScenario,
  m09SyntheticRecordsScenario,
  m10SyntheticMedicationSentinelScenario,
  m12SyntheticAuthScenario,
  validatePreVisitSupportVerticalSlices
} from './previsit-support-vertical-slices.mjs';
import { getRecordsRouteShellBySlug, recordsRuntimeRoutes } from './records-shells.mjs';

const modules = Object.freeze([
  ['M05', panelRuntimeRoutes, getPanelRouteShellBySlug, M05ShellView, m05SyntheticPanelScenario, 'data-m05-product-ui-finalized="true"', 'AURA Panel'],
  ['M06', accessRuntimeRoutes, getAccessRouteShellBySlug, M06ShellView, m06SyntheticAccessScenario, 'data-m06-product-ui-finalized="true"', 'AURA Access'],
  ['M09', recordsRuntimeRoutes, getRecordsRouteShellBySlug, M09ShellView, m09SyntheticRecordsScenario, 'data-m09-product-ui-finalized="true"', 'AURA Records'],
  ['M10', medicationSentinelRuntimeRoutes, getMedicationSentinelRouteShellBySlug, M10ShellView, m10SyntheticMedicationSentinelScenario, 'data-m10-product-ui-finalized="true"', 'AURA Medication Sentinel'],
  ['M12', authRuntimeRoutes, getAuthRouteShellBySlug, M12ShellView, m12SyntheticAuthScenario, 'data-m12-product-ui-finalized="true"', 'AURA Auth']
]);

const validation = validatePreVisitSupportVerticalSlices();
assert.equal(validation.ok, true, JSON.stringify(validation, null, 2));

const report = buildPreVisitSupportVerticalSlicesReport();
assert.equal(report.specGapId, 'SPEC_GAP-0967');
assert.equal(report.moduleCount, 5);
assert.equal(report.routeCount, 25);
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

assert.equal(renderedRouteCount, 25);

console.log('AURA PreVisit support vertical slices smoke checks passed');
