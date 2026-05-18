import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M01ShellView } from '../app/m01-shell-view.js';
import {
  getTrustRouteShellBySlug,
  trustRuntimeRoutes,
  validateTrustShellCatalog
} from './trust-shells.mjs';

const expectedSlugs = [
  'role-builder',
  'entra-group-mapping',
  'access-review-queue',
  'break-glass-console',
  'consent-roi-viewer'
];

assert.equal(trustRuntimeRoutes.length, 5);
assert.deepEqual(trustRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of trustRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M01');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.callsEntra, false);
  assert.equal(runtimeRoute.performsAuthentication, false);
  assert.equal(runtimeRoute.performsAuthorization, false);
  assert.equal(runtimeRoute.enforcesRbac, false);
  assert.equal(runtimeRoute.enforcesAbac, false);
  assert.equal(runtimeRoute.evaluatesAttributePolicies, false);
  assert.equal(runtimeRoute.evaluatesConsent, false);
  assert.equal(runtimeRoute.grantsCaregiverAccess, false);
  assert.equal(runtimeRoute.opensBreakGlass, false);
  assert.equal(runtimeRoute.closesBreakGlass, false);
  assert.equal(runtimeRoute.logsAuditEvents, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.callsExternalIntegrations, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);

  const shell = getTrustRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M01ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('authentication'));
  assert(markup.includes('authorization'));
  assert(markup.includes('RBAC evaluation'));
  assert(markup.includes('ABAC evaluation'));
  assert(markup.includes('consent evaluation'));
  assert(markup.includes('caregiver-access grants'));
  assert(markup.includes('break-glass opening or closing'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('Entra calls'));
  assert(markup.includes('event emission'));
  assert(markup.includes('workflow routing'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('safetyBoundary'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('consent-redacted: Show consent artifact presence'));
  assert(markup.includes('break-glass-disabled: Show break-glass workflow is disabled'));
  assert(markup.includes('Do not authenticate users'));
  assert(markup.includes('Do not create or update users'));

  if (shell.screenId === 'M01-S01') {
    assert(markup.includes('Role builder'));
    assert(markup.includes('Left stepper'));
  }

  if (shell.screenId === 'M01-S02') {
    assert(markup.includes('Entra group mapping'));
    assert(markup.includes('compare Entra group mapping'));
  }

  if (shell.screenId === 'M01-S03') {
    assert(markup.includes('Access review queue'));
    assert(markup.includes('Queue board for access-review metadata'));
  }

  if (shell.screenId === 'M01-S04') {
    assert(markup.includes('Break-glass console'));
    assert(markup.includes('Break-glass board'));
  }

  if (shell.screenId === 'M01-S05') {
    assert(markup.includes('Consent/ROI viewer'));
    assert(markup.includes('inspect consent artifact'));
  }
}

assert.equal(getTrustRouteShellBySlug('unknown'), undefined);

const validation = validateTrustShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Trust runtime shell smoke checks passed');
