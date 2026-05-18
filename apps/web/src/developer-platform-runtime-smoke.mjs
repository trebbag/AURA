import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

import { M34ShellView } from '../app/m34-shell-view.js';
import {
  developerPlatformRuntimeRoutes,
  getDeveloperPlatformRouteShellBySlug,
  validateDeveloperPlatformShellCatalog
} from './developer-platform-shells.mjs';

const expectedSlugs = [
  'developer-portal-home',
  'sdk-explorer',
  'api-key-and-environment-console',
  'sandbox-data-seeder',
  'codex-build-harness-dashboard'
];

assert.equal(developerPlatformRuntimeRoutes.length, 5);
assert.deepEqual(developerPlatformRuntimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

for (const runtimeRoute of developerPlatformRuntimeRoutes) {
  assert.equal(runtimeRoute.moduleId, 'M34');
  assert.equal(runtimeRoute.productBehaviorImplemented, false);
  assert.equal(runtimeRoute.actionsEnabled, false);
  assert.equal(runtimeRoute.callsApi, false);
  assert.equal(runtimeRoute.createsApiKeys, false);
  assert.equal(runtimeRoute.storesSecrets, false);
  assert.equal(runtimeRoute.exposesSecrets, false);
  assert.equal(runtimeRoute.createsDeveloperSandboxes, false);
  assert.equal(runtimeRoute.generatesFixturePatients, false);
  assert.equal(runtimeRoute.seedsSandboxData, false);
  assert.equal(runtimeRoute.generatesSdks, false);
  assert.equal(runtimeRoute.runsSdkBuilds, false);
  assert.equal(runtimeRoute.executesCodexTasks, false);
  assert.equal(runtimeRoute.persistsCodexRuns, false);
  assert.equal(runtimeRoute.registersSchemas, false);
  assert.equal(runtimeRoute.publishesContractArtifacts, false);
  assert.equal(runtimeRoute.replaysEvents, false);
  assert.equal(runtimeRoute.migratesEvents, false);
  assert.equal(runtimeRoute.createsEventReplayJobs, false);
  assert.equal(runtimeRoute.performsDatabaseAccess, false);
  assert.equal(runtimeRoute.persistsAuditLog, false);
  assert.equal(runtimeRoute.emitsEvents, false);
  assert.equal(runtimeRoute.performsWorkflowRouting, false);
  assert.equal(runtimeRoute.performsWriteback, false);
  assert.equal(runtimeRoute.callsExternalIntegrations, false);
  assert.equal(runtimeRoute.sendsPatientCommunications, false);

  const shell = getDeveloperPlatformRouteShellBySlug(runtimeRoute.screenSlug);
  assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
  const markup = renderToStaticMarkup(React.createElement(M34ShellView, { shell }));
  assert(markup.includes(`data-module-id="${shell.moduleId}"`));
  assert(markup.includes(`data-screen-id="${shell.screenId}"`));
  assert(markup.includes('data-product-behavior-implemented="false"'));
  assert(markup.includes('API calls'));
  assert(markup.includes('API-key creation'));
  assert(markup.includes('secret storage'));
  assert(markup.includes('sandbox creation'));
  assert(markup.includes('fixture seeding'));
  assert(markup.includes('SDK generation'));
  assert(markup.includes('schema registration'));
  assert(markup.includes('contract publication'));
  assert(markup.includes('event replay'));
  assert(markup.includes('Codex task execution'));
  assert(markup.includes('audit persistence'));
  assert(markup.includes('event emission'));
  assert(markup.includes('disabled=""'));
  assert(markup.includes('Required Layout Zones'));
  assert(markup.includes('View Model Fields'));
  assert(markup.includes('safetyBoundary'));
  assert(markup.includes('State Behavior Source Map'));
  assert(markup.includes('secret-redacted: Show only secret presence'));
  assert(markup.includes('Do not create, rotate, display, store, or validate real API keys'));
  assert(markup.includes('Do not infer schema compatibility'));

  if (shell.screenId === 'M34-S01') {
    assert(markup.includes('Developer portal home'));
    assert(markup.includes('Operational metadata board'));
  }

  if (shell.screenId === 'M34-S02') {
    assert(markup.includes('SDK explorer'));
    assert(markup.includes('Read-only explorer canvas'));
  }

  if (shell.screenId === 'M34-S03') {
    assert(markup.includes('API key and environment console'));
    assert(markup.includes('open disabled API-key context'));
  }

  if (shell.screenId === 'M34-S04') {
    assert(markup.includes('Sandbox data seeder'));
    assert(markup.includes('Future sandbox and fixture behavior'));
  }

  if (shell.screenId === 'M34-S05') {
    assert(markup.includes('Codex build harness dashboard'));
    assert(markup.includes('inspect generated gaps'));
  }
}

assert.equal(getDeveloperPlatformRouteShellBySlug('unknown'), undefined);

const validation = validateDeveloperPlatformShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);

console.log('AURA Developer Platform runtime shell smoke checks passed');
