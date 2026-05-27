import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M08ShellView } from '../app/m08-shell-view.js';
import {
  frontDeskRuntimeRoutes,
  getFrontDeskRouteShellBySlug,
  validateFrontDeskShellCatalog
} from './frontdesk-shells.mjs';

const expectedSlugs = [
  'front-desk-cockpit',
  'identity-verification-panel',
  'eligibility-exception-drawer',
  'financial-script-assistant',
  'check-in-queue'
];

assert.equal(frontDeskRuntimeRoutes.length, 5);
assert.deepEqual(frontDeskRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of frontDeskRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M08');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.performsIdentityVerification, false);
  assert.equal(runtimeRoute.performsEligibilityDecisioning, false);
  assert.equal(runtimeRoute.performsFinancialCounseling, false);

  const shell = getFrontDeskRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M08ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('data-m08-product-ui-finalized="true"'));
  assert(markup.includes('AURA FrontDesk'));
  assert(markup.includes('Synthetic arrival readiness'));
  assert(markup.includes('API calls'));
  assert(markup.includes('identity verification=false'));
  assert(markup.includes('eligibility check=false'));
  assert(markup.includes('complete check-in disabled'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('Arrival state coverage'));
  assert(markup.includes('permission label only'));
  assert(markup.includes('Mask PHI by default'));

  if (shell.screenId === 'M08-S01') {
    assert(markup.includes('arrival readiness command view'));
    assert(markup.includes('arrival pressure by due window'));
  }

  if (shell.screenId === 'M08-S02') {
    assert(markup.includes('identity review without verification'));
    assert(markup.includes('caregiver and ROI review placeholder'));
  }

  if (shell.screenId === 'M08-S05') {
    assert(markup.includes('queue visibility without check-in completion'));
    assert(markup.includes('complete check-in action disabled'));
  }

  if (shell.screenId === 'M08-S04') {
    assert(markup.includes('financial conversation guardrails'));
    assert(markup.includes('no collection pressure boundary'));
  }
}

assert.equal(getFrontDeskRouteShellBySlug('unknown'), undefined);

const validation = validateFrontDeskShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA FrontDesk runtime shell smoke checks passed');
