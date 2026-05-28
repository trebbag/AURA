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
  assert(markup.includes('data-m08-product-module-ui="true"'));
  assert(markup.includes('data-static-shell-primary="false"'));
  assert(markup.includes('data-api-calls="false"'));
  assert(markup.includes('data-event-emission="false"'));
  assert(markup.includes('data-database-access="false"'));
  assert(markup.includes('data-writeback="false"'));
  assert(markup.includes('data-patient-messages="false"'));
  assert(markup.includes('data-payer-calls="false"'));
  assert(markup.includes('data-identity-calls="false"'));
  assert(markup.includes('AURA FrontDesk'));
  assert(markup.includes('Synthetic Patient A'));
  assert(markup.includes('Synthetic Patient D'));
  assert(markup.includes('Developer traceability'));
  assert(markup.includes('No API calls'));
  assert(markup.includes('No payer calls'));
  assert(markup.includes('No identity-system calls'));
  assert(markup.includes('No patient messages'));
  assert(markup.includes('No check-in completion'));
  assert(markup.includes('No writeback'));
  assert(!markup.includes('Controlled Runtime Shell Routes'));
  assert(!markup.includes('Product behavior is not implemented'));
  assert(!markup.includes('undefined'));

  if (shell.screenId === 'M08-S01') {
    assert(markup.includes('Front Desk Cockpit'));
    assert(markup.includes('FrontDesk operational summary'));
  }

  if (shell.screenId === 'M08-S02') {
    assert(markup.includes('Identity Verification Panel'));
    assert(markup.includes('Identity and consent readiness'));
  }

  if (shell.screenId === 'M08-S03') {
    assert(markup.includes('Eligibility Exception Drawer'));
    assert(markup.includes('No payer call'));
  }

  if (shell.screenId === 'M08-S04') {
    assert(markup.includes('Financial Script Assistant'));
    assert(markup.includes('No collection pressure'));
  }

  if (shell.screenId === 'M08-S05') {
    assert(markup.includes('Check-In Queue'));
    assert(markup.includes('Check-in queue grouped by arrival lane'));
  }
}

assert.equal(getFrontDeskRouteShellBySlug('unknown'), undefined);

const validation = validateFrontDeskShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA FrontDesk runtime shell smoke checks passed');
