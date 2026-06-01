import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { AuraProductShell } from './aura-product-shell.js';
import { M03ReadinessGraphVerticalSliceClient } from '../../app/m03-readiness-graph-vertical-slice-client.js';
import { M04WorkOrchestrationClient } from '../../app/m04-work-orchestration-client.js';
import { M08FrontDeskVerticalSliceClient } from '../../app/m08-frontdesk-vertical-slice-client.js';
import { M11RevCycleProductClient } from '../../app/m11-revcycle-product-client.js';
import { M16RoomingWorkbenchClient } from '../../app/m16-rooming-workbench-client.js';
import { M17NpCockpitClient } from '../../app/m17-np-cockpit-client.js';
import { M23CopilotProductClient } from '../../app/m23-copilot-product-client.js';
import { M34DeveloperPlatformProductClient } from '../../app/m34-developer-platform-product-client.js';
import { getReadinessGraphRouteShellBySlug, readinessGraphRuntimeRoutes } from '../readiness-graph-shells.mjs';
import { getWorkRouteShellBySlug, workRuntimeRoutes } from '../work-shells.mjs';
import { frontDeskRuntimeRoutes, getFrontDeskRouteShellBySlug } from '../frontdesk-shells.mjs';
import { getRevCycleRouteShellBySlug, revCycleRuntimeRoutes } from '../revcycle-shells.mjs';
import { getRoomingRouteShellBySlug, roomingRuntimeRoutes } from '../rooming-shells.mjs';
import { getNpCockpitRouteShellBySlug, npCockpitRuntimeRoutes } from '../np-cockpit-shells.mjs';
import { copilotRuntimeRoutes, getCopilotRouteShellBySlug } from '../copilot-shells.mjs';
import { developerPlatformRuntimeRoutes, getDeveloperPlatformRouteShellBySlug } from '../developer-platform-shells.mjs';

const appCss = readFileSync(new URL('../../app/globals.css', import.meta.url), 'utf8');
const shellSource = readFileSync(new URL('./aura-product-shell.js', import.meta.url), 'utf8');
const polishDoc = readFileSync(new URL('../../../../docs/design-handoff/accessibility-responsive-polish.md', import.meta.url), 'utf8');

const shellMarkup = renderToStaticMarkup(
  React.createElement(
    AuraProductShell,
    {
      title: 'Synthetic accessibility review',
      subtitle: 'Shared shell landmark and skip-link review.',
      contextItems: ['Reference Site 01', 'Synthetic mode']
    },
    React.createElement('section', null, 'Synthetic product content')
  )
);

assert(shellMarkup.includes('class="aura-skip-link"'));
assert(shellMarkup.includes('href="#aura-product-main"'));
assert(shellMarkup.includes('role="banner"'));
assert(shellMarkup.includes('<main'));
assert(shellMarkup.includes('id="aura-product-main"'));
assert(shellMarkup.includes('tabIndex="-1"') || shellMarkup.includes('tabindex="-1"'));
assert(shellMarkup.includes('aria-labelledby="aura-product-page-title"'));
assert(shellMarkup.indexOf('Skip to main content') < shellMarkup.indexOf('Synthetic product content'));

for (const requiredCss of [
  '.aura-skip-link',
  '.aura-skip-link:focus',
  ':focus-visible',
  'outline: 3px solid var(--aura-color-focus-ring)',
  'overflow-x: hidden',
  'overflow-wrap: anywhere',
  '.aura-module-route-nav',
  'overflow-x: auto',
  'scrollbar-width: thin',
  'white-space: nowrap',
  'max-width: 100%',
  '@media (max-width: 680px)',
  'font-size: 30px'
]) {
  assert(appCss.includes(requiredCss), `Missing responsive/accessibility CSS marker: ${requiredCss}`);
}

assert(!appCss.includes('font-size: clamp(34px, 5vw, 56px)'), 'Product hero h1 must not use viewport-scaled type');
assert(shellSource.includes('Skip to main content'));
assert(shellSource.includes('id: \'aura-product-main\''));
assert(shellSource.includes('tabIndex: -1'));

const representativeRoutes = [
  {
    label: 'M03',
    component: M03ReadinessGraphVerticalSliceClient,
    runtimeRoutes: readinessGraphRuntimeRoutes,
    shell: getReadinessGraphRouteShellBySlug('visit-readiness-graph-canvas'),
    productMarker: 'data-m03-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M04',
    component: M04WorkOrchestrationClient,
    runtimeRoutes: workRuntimeRoutes,
    shell: getWorkRouteShellBySlug('work-queue-board'),
    productMarker: 'data-m04-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M08',
    component: M08FrontDeskVerticalSliceClient,
    runtimeRoutes: frontDeskRuntimeRoutes,
    shell: getFrontDeskRouteShellBySlug('front-desk-cockpit'),
    productMarker: 'data-m08-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M11',
    component: M11RevCycleProductClient,
    runtimeRoutes: revCycleRuntimeRoutes,
    shell: getRevCycleRouteShellBySlug('revenue-readiness-board'),
    productMarker: 'data-m11-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M16',
    component: M16RoomingWorkbenchClient,
    runtimeRoutes: roomingRuntimeRoutes,
    shell: getRoomingRouteShellBySlug('ma-rooming-cockpit'),
    productMarker: 'data-m16-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M17',
    component: M17NpCockpitClient,
    runtimeRoutes: npCockpitRuntimeRoutes,
    shell: getNpCockpitRouteShellBySlug('np-decision-cockpit'),
    productMarker: 'data-m17-product-ui-finalized="true"',
    contentMarker: 'Synthetic Patient A'
  },
  {
    label: 'M23',
    component: M23CopilotProductClient,
    runtimeRoutes: copilotRuntimeRoutes,
    shell: getCopilotRouteShellBySlug('copilot-panel'),
    productMarker: 'data-m23-product-ui-finalized="true"',
    contentMarker: 'Demo Copilot Work Item A'
  },
  {
    label: 'M34',
    component: M34DeveloperPlatformProductClient,
    runtimeRoutes: developerPlatformRuntimeRoutes,
    shell: getDeveloperPlatformRouteShellBySlug('developer-portal-home'),
    productMarker: 'data-m34-product-ui-finalized="true"',
    contentMarker: 'Synthetic Developer Packet A'
  }
];

for (const route of representativeRoutes) {
  assert(route.shell, `${route.label} representative route shell missing`);
  const markup = renderToStaticMarkup(React.createElement(route.component, { runtimeRoutes: route.runtimeRoutes, shell: route.shell }));
  assert(markup.includes('class="aura-skip-link"'), `${route.label} missing skip link`);
  assert(markup.includes('href="#aura-product-main"'), `${route.label} missing skip target`);
  assert(markup.includes('role="banner"'), `${route.label} missing banner role`);
  assert(markup.includes('id="aura-product-main"'), `${route.label} missing main target`);
  assert(markup.includes('aria-labelledby="aura-product-page-title"'), `${route.label} missing labelled main`);
  assert(markup.includes('<nav'), `${route.label} missing navigation landmark`);
  assert(markup.includes(route.productMarker), `${route.label} missing product marker`);
  assert(markup.includes('data-static-shell-primary="false"'), `${route.label} must not present as static shell`);
  assert(markup.includes('data-product-behavior-implemented="false"'), `${route.label} must keep product behavior disabled`);
  assert(markup.includes(route.contentMarker), `${route.label} missing synthetic content marker`);
  assert(markup.includes('Source trace') || markup.includes('Developer traceability'), `${route.label} missing secondary traceability`);
  assert(markup.indexOf(route.contentMarker) < Math.max(markup.indexOf('Source trace'), markup.indexOf('Developer traceability')), `${route.label} traceability must follow product content`);
  assert(!markup.includes('undefined'), `${route.label} exposes undefined UI text`);
}

for (const marker of [
  'keyboard skip navigation',
  'mobile route-tab overflow behavior',
  'stable product heading size',
  'No runtime behavior'
]) {
  assert(polishDoc.includes(marker), `Accessibility/responsive polish doc missing ${marker}`);
}

for (const forbiddenRuntime of ['fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'sendBeacon', 'indexedDB']) {
  assert(!shellSource.includes(forbiddenRuntime), `AuraProductShell contains forbidden runtime marker ${forbiddenRuntime}`);
}

console.log('AURA synthetic accessibility and responsive polish smoke checks passed');
