import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M00ShellView } from '../app/m00-shell-view.js';
import {
  adminStudioRuntimeRoutes,
  getAdminStudioRouteShellBySlug,
  validateAdminStudioShellCatalog
} from './admin-studio-shells.mjs';

const expectedSlugs = [
  'tenant-setup-wizard',
  'feature-flag-matrix',
  'rule-pack-publish-flow',
  'configuration-diff-viewer',
  'environment-readiness-board'
];

assert.equal(adminStudioRuntimeRoutes.length, 5);
assert.deepEqual(adminStudioRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of adminStudioRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M00');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.createsTenants, false);
  assert.equal(runtimeRoute.createsSites, false);
  assert.equal(runtimeRoute.createsServiceLines, false);
  assert.equal(runtimeRoute.createsCarePods, false);
  assert.equal(runtimeRoute.changesFeatureFlags, false);
  assert.equal(runtimeRoute.publishesConfigurationProfiles, false);
  assert.equal(runtimeRoute.approvesPolicyVersions, false);
  assert.equal(runtimeRoute.updatesRoleBundles, false);
  assert.equal(runtimeRoute.enablesAutopilotFeatures, false);
  assert.equal(runtimeRoute.changesEnvironmentReadiness, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.callsExternalIntegrations, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);

  const shell = getAdminStudioRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M00ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('tenant creation'));
  assert(markup.includes('site creation'));
  assert(markup.includes('feature-flag changes'));
  assert(markup.includes('configuration-profile publishing'));
  assert(markup.includes('policy-version approval'));
  assert(markup.includes('role-bundle updates'));
  assert(markup.includes('environment-readiness mutation'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('event emission'));
  assert(markup.includes('workflow routing'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('safetyBoundary'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('policy-approval-required: Show policy approval requirement metadata'));
  assert(markup.includes('Do not create tenants'));
  assert(markup.includes('Do not enable or disable feature flags'));

  if (shell.screenId === 'M00-S01') {
    assert(markup.includes('Tenant setup wizard'));
    assert(markup.includes('Left stepper'));
  }

  if (shell.screenId === 'M00-S02') {
    assert(markup.includes('Feature flag matrix'));
    assert(markup.includes('enable feature flag'));
  }

  if (shell.screenId === 'M00-S03') {
    assert(markup.includes('Rule-pack publish flow'));
    assert(markup.includes('approve policy version'));
  }

  if (shell.screenId === 'M00-S04') {
    assert(markup.includes('Configuration diff viewer'));
    assert(markup.includes('Read-only diff canvas'));
  }

  if (shell.screenId === 'M00-S05') {
    assert(markup.includes('Environment readiness board'));
    assert(markup.includes('Queue board for environment readiness'));
  }
}

assert.equal(getAdminStudioRouteShellBySlug('unknown'), undefined);

const validation = validateAdminStudioShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Admin Studio runtime shell smoke checks passed');
