import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M03ShellView } from '../app/m03-shell-view.js';
import { M04ShellView } from '../app/m04-shell-view.js';
import { M08ShellView } from '../app/m08-shell-view.js';
import { M16ShellView } from '../app/m16-shell-view.js';
import { M17ShellView } from '../app/m17-shell-view.js';
import { validateM03ReadinessGraphVerticalSlice } from './m03-readiness-graph-vertical-slice.mjs';
import { validateM04SyntheticWorkSlice } from './m04-synthetic-work-slice.mjs';
import { validateM08SyntheticFrontDeskSlice } from './m08-synthetic-frontdesk-slice.mjs';
import {
  validateM16SyntheticRoomingWorkbench,
  validateM17SyntheticNpCockpitReadOnlyWorkbench
} from './m16-m17-synthetic-workflows.mjs';
import { readinessGraphRuntimeRoutes } from './readiness-graph-shells.mjs';
import { workRuntimeRoutes } from './work-shells.mjs';
import { frontDeskRuntimeRoutes } from './frontdesk-shells.mjs';
import { roomingRuntimeRoutes } from './rooming-shells.mjs';
import { npCockpitRuntimeRoutes } from './np-cockpit-shells.mjs';
import { getFrontDeskRouteShellBySlug } from './frontdesk-shells.mjs';
import { getNpCockpitRouteShellBySlug } from './np-cockpit-shells.mjs';
import { getReadinessGraphRouteShellBySlug } from './readiness-graph-shells.mjs';
import { getRoomingRouteShellBySlug } from './rooming-shells.mjs';
import { getWorkRouteShellBySlug } from './work-shells.mjs';

const orderedModules = Object.freeze([
  ['M08', frontDeskRuntimeRoutes, getFrontDeskRouteShellBySlug, M08ShellView, ['data-m08-product-ui-finalized="true"'], 'AURA FrontDesk'],
  ['M16', roomingRuntimeRoutes, getRoomingRouteShellBySlug, M16ShellView, ['data-workbench-id="m16-synthetic-rooming-workbench"', 'data-bridge-id="m07-m16-m17-synthetic-handoff-bridge"'], 'Rooming'],
  ['M17', npCockpitRuntimeRoutes, getNpCockpitRouteShellBySlug, M17ShellView, ['data-workbench-id="m17-readonly-np-cockpit-workbench"', 'data-bridge-id="m07-m16-m17-synthetic-handoff-bridge"'], 'NP'],
  ['M04', workRuntimeRoutes, getWorkRouteShellBySlug, M04ShellView, ['data-m04-product-ui-finalized="true"'], 'AURA Work'],
  ['M03', readinessGraphRuntimeRoutes, getReadinessGraphRouteShellBySlug, M03ShellView, ['data-m03-product-ui-finalized="true"'], 'AURA Readiness Graph']
]);

const validators = Object.freeze([
  validateM08SyntheticFrontDeskSlice,
  validateM16SyntheticRoomingWorkbench,
  validateM17SyntheticNpCockpitReadOnlyWorkbench,
  validateM04SyntheticWorkSlice,
  validateM03ReadinessGraphVerticalSlice
]);

for (const validator of validators) {
  const result = validator();
  assert.equal(result.ok, true, JSON.stringify(result, null, 2));
}

let renderedRouteCount = 0;

for (const [moduleId, routes, getShellBySlug, Component, markers, titleMarker] of orderedModules) {
  assert.equal(routes.length, 5, `${moduleId} should have five source-backed routes`);
  for (const route of routes) {
    const shell = getShellBySlug(route.screenSlug);
    assert(shell, `Missing shell for ${route.route}`);
    const html = renderToStaticMarkup(React.createElement(Component, { shell, stateKey: 'ready' }));
    renderedRouteCount += 1;

    const matchedMarker = markers.find((marker) => html.includes(marker));
    assert.ok(matchedMarker, `${moduleId} ${route.screenId} missing product marker`);
    assert.match(html, new RegExp(titleMarker), `${moduleId} ${route.screenId} missing product title marker`);
    assert.match(html, /data-product-behavior-implemented="false"/);
    assert.match(html, /Source trace and implementation controls/);
    assert.match(html, /not_persisted/);
    assert.match(html, /disabled/i);
    assert.doesNotMatch(html, /undefined/);
    assert.doesNotMatch(html, /MRN|DOB|SSN|member ID|claim ID|chart ID|payer ID|payload snippet/i);

    const productIndex = Math.min(
      ...['AURA FrontDesk', 'Rooming workbench', 'NP review workbench', 'Handoff bridge', 'AURA Work', 'AURA Readiness Graph']
        .map((needle) => html.indexOf(needle))
        .filter((index) => index >= 0)
    );
    const traceIndex = html.indexOf('Source trace and implementation controls');
    assert.ok(productIndex >= 0 && traceIndex > productIndex, `${moduleId} ${route.screenId} should render product content before traceability`);
  }
}

assert.equal(renderedRouteCount, 25);

console.log('AURA ordered vertical slices smoke checks passed');
