import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M03ShellView } from '../app/m03-shell-view.js';
import { M04ShellView } from '../app/m04-shell-view.js';
import { M07ShellView } from '../app/m07-shell-view.js';
import { M08ShellView } from '../app/m08-shell-view.js';
import { M16ShellView } from '../app/m16-shell-view.js';
import { M17ShellView } from '../app/m17-shell-view.js';
import {
  buildM07M16M17SyntheticClinicWorkflowReport,
  validateM07M16M17SyntheticClinicWorkflow
} from './m07-m16-m17-synthetic-clinic-workflow.mjs';
import {
  buildM04SyntheticWorkReport,
  m04SyntheticWorkScreens,
  validateM04SyntheticWorkSlice
} from './m04-synthetic-work-slice.mjs';
import {
  buildSyntheticClinicDayReadinessReport,
  getSyntheticClinicDayModuleRoutes,
  validateSyntheticClinicDayReadiness
} from './synthetic-clinic-day-readiness.mjs';
import { getReadinessGraphRouteShellBySlug, readinessGraphRuntimeRoutes } from './readiness-graph-shells.mjs';
import { getWorkRouteShellBySlug, workRuntimeRoutes } from './work-shells.mjs';
import { getPreVisitRouteShellBySlug, preVisitRuntimeRoutes } from './previsit-shells.mjs';
import { getFrontDeskRouteShellBySlug, frontDeskRuntimeRoutes } from './frontdesk-shells.mjs';
import { getRoomingRouteShellBySlug, roomingRuntimeRoutes } from './rooming-shells.mjs';
import { getNpCockpitRouteShellBySlug, npCockpitRuntimeRoutes } from './np-cockpit-shells.mjs';

const orderedModules = Object.freeze(['M07', 'M08', 'M16', 'M17', 'M04', 'M03']);
const expectedRouteCount = 30;

function renderRoutes(runtimeRoutes, getShellBySlug, Component, productMarkers) {
  for (const runtimeRoute of runtimeRoutes) {
    const shell = getShellBySlug(runtimeRoute.screenSlug);
    assert(shell, `Missing shell for ${runtimeRoute.route}`);
    const markup = renderToStaticMarkup(React.createElement(Component, { shell }));
    const matchingProductMarker = productMarkers.find((marker) => markup.includes(marker));
    assert(markup.includes(`data-module-id="${shell.moduleId}"`), `${shell.screenId} should expose module id`);
    assert(markup.includes(`data-screen-id="${shell.screenId}"`), `${shell.screenId} should expose screen id`);
    assert(markup.includes('data-product-behavior-implemented="false"'), `${shell.screenId} must keep product behavior disabled`);
    assert(matchingProductMarker, `${shell.screenId} should render one product marker from ${productMarkers.join(' / ')}`);
    const traceabilityIndex = markup.includes('Source trace and implementation controls')
      ? markup.indexOf('Source trace and implementation controls')
      : markup.indexOf('Developer traceability and implementation controls');
    assert(traceabilityIndex > -1, `${shell.screenId} should keep traceability in a drawer`);
    assert(markup.indexOf(matchingProductMarker) < traceabilityIndex, `${shell.screenId} should render product content before traceability`);
    assert(!markup.includes('undefined'), `${shell.screenId} should not render undefined text`);
  }
}

assert.equal(validateM07M16M17SyntheticClinicWorkflow().ok, true);
assert.equal(validateSyntheticClinicDayReadiness().ok, true);
assert.equal(validateM04SyntheticWorkSlice().ok, true);

const firstWorkflowReport = buildM07M16M17SyntheticClinicWorkflowReport();
const clinicDayReport = buildSyntheticClinicDayReadinessReport();
const m04Report = buildM04SyntheticWorkReport();

assert.equal(firstWorkflowReport.routeCount, 15);
assert.equal(clinicDayReport.m08RouteCount, 5);
assert.equal(clinicDayReport.m03RouteCount, 5);
assert.equal(m04Report.routeCount, 5);
assert.equal(firstWorkflowReport.routeCount + clinicDayReport.m08RouteCount + m04Report.routeCount + clinicDayReport.m03RouteCount, expectedRouteCount);
assert.deepEqual(orderedModules, ['M07', 'M08', 'M16', 'M17', 'M04', 'M03']);
assert.equal(getSyntheticClinicDayModuleRoutes('M08').length, 5);
assert.equal(getSyntheticClinicDayModuleRoutes('M03').length, 5);
assert.equal(m04SyntheticWorkScreens.length, 5);

renderRoutes(preVisitRuntimeRoutes, getPreVisitRouteShellBySlug, M07ShellView, ['data-product-ui-recovery="true"']);
renderRoutes(frontDeskRuntimeRoutes, getFrontDeskRouteShellBySlug, M08ShellView, ['data-m08-product-ui-finalized="true"']);
renderRoutes(roomingRuntimeRoutes, getRoomingRouteShellBySlug, M16ShellView, ['synthetic rooming workbench', 'synthetic handoff bridge']);
renderRoutes(npCockpitRuntimeRoutes, getNpCockpitRouteShellBySlug, M17ShellView, ['read-only NP Cockpit workbench', 'synthetic handoff bridge']);
renderRoutes(workRuntimeRoutes, getWorkRouteShellBySlug, M04ShellView, ['data-m04-product-ui-finalized="true"']);
renderRoutes(readinessGraphRuntimeRoutes, getReadinessGraphRouteShellBySlug, M03ShellView, ['data-m03-product-ui-finalized="true"']);

for (const report of [firstWorkflowReport, clinicDayReport, m04Report]) {
  assert.equal(report.productBehaviorImplemented, false);
  assert.equal(report.callsApi, false);
  assert.equal(report.persistsAuditRecords, false);
  assert.equal(report.performsDatabaseAccess, false);
  assert.equal(report.emitsEvents, false);
  assert.equal(report.performsWorkflowRouting, false);
  assert.equal(report.performsWriteback, false);
  assert.equal(report.sendsPatientCommunications, false);
  assert.equal(report.performsClinicalDecisioning, false);
  assert.equal(report.performsBillingCodingOrClaimActions, false);
  assert.equal(report.performsAiBehavior, false);
  assert.deepEqual(report.forbiddenMatches, []);
}

console.log('AURA ordered product UI finalization smoke checks passed');
