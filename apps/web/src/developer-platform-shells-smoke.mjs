import assert from 'node:assert/strict';

import {
  developerPlatformRuntimeRoutes,
  developerPlatformScreenShells,
  developerPlatformShellCatalog,
  developerPlatformShellSafety,
  developerPlatformStateKeys,
  developerPlatformStaticBoundary,
  getDeveloperPlatformRouteShell,
  getDeveloperPlatformRouteShellBySlug,
  getDeveloperPlatformScreenShell,
  getDeveloperPlatformShellsForState,
  renderDeveloperPlatformShell,
  validateDeveloperPlatformShellCatalog
} from './developer-platform-shells.mjs';

const expectedRoutes = [
  '/app/m34/developer-portal-home',
  '/app/m34/sdk-explorer',
  '/app/m34/api-key-and-environment-console',
  '/app/m34/sandbox-data-seeder',
  '/app/m34/codex-build-harness-dashboard'
];

const forbiddenKeys = new Set([
  'address',
  'apiKey',
  'authorizationNumber',
  'clinicalText',
  'connectionString',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'patientName',
  'phone',
  'privateKey',
  'secret',
  'ssn',
  'token'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `Developer Platform shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(developerPlatformShellSafety.syntheticDataOnly, true);
assert.equal(developerPlatformShellSafety.productBehaviorImplemented, false);
assert.equal(developerPlatformShellSafety.runtimeAppImplemented, true);
assert.equal(developerPlatformShellSafety.runtimeShellImplemented, true);
assert.equal(developerPlatformShellSafety.callsApi, false);
assert.equal(developerPlatformShellSafety.createsApiKeys, false);
assert.equal(developerPlatformShellSafety.storesSecrets, false);
assert.equal(developerPlatformShellSafety.exposesSecrets, false);
assert.equal(developerPlatformShellSafety.createsDeveloperSandboxes, false);
assert.equal(developerPlatformShellSafety.generatesFixturePatients, false);
assert.equal(developerPlatformShellSafety.seedsSandboxData, false);
assert.equal(developerPlatformShellSafety.generatesSdks, false);
assert.equal(developerPlatformShellSafety.runsSdkBuilds, false);
assert.equal(developerPlatformShellSafety.executesCodexTasks, false);
assert.equal(developerPlatformShellSafety.persistsCodexRuns, false);
assert.equal(developerPlatformShellSafety.registersSchemas, false);
assert.equal(developerPlatformShellSafety.publishesContractArtifacts, false);
assert.equal(developerPlatformShellSafety.replaysEvents, false);
assert.equal(developerPlatformShellSafety.migratesEvents, false);
assert.equal(developerPlatformShellSafety.createsEventReplayJobs, false);
assert.equal(developerPlatformShellSafety.performsDatabaseAccess, false);
assert.equal(developerPlatformShellSafety.persistsAuditLog, false);
assert.equal(developerPlatformShellSafety.emitsEvents, false);
assert.equal(developerPlatformShellSafety.performsWorkflowRouting, false);
assert.equal(developerPlatformShellSafety.performsWriteback, false);
assert.equal(developerPlatformShellSafety.callsExternalIntegrations, false);
assert.equal(developerPlatformShellSafety.sendsPatientCommunications, false);
assert.equal(developerPlatformShellSafety.performsClinicalDecisioning, false);
assert.equal(developerPlatformShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(developerPlatformShellSafety.determinesMedicalNecessity, false);
assert.equal(developerPlatformShellSafety.placesOrders, false);
assert.equal(developerPlatformShellSafety.deniesCare, false);

assert.equal(developerPlatformStaticBoundary.apiKeyManagementEnabled, false);
assert.equal(developerPlatformStaticBoundary.sandboxCreationEnabled, false);
assert.equal(developerPlatformStaticBoundary.fixtureSeedingEnabled, false);
assert.equal(developerPlatformStaticBoundary.sdkBuildEnabled, false);
assert.equal(developerPlatformStaticBoundary.schemaRegistryMutationEnabled, false);
assert.equal(developerPlatformStaticBoundary.contractPublicationEnabled, false);
assert.equal(developerPlatformStaticBoundary.eventReplayEnabled, false);
assert.equal(developerPlatformStaticBoundary.codexTaskExecutionEnabled, false);
assert.equal(developerPlatformStaticBoundary.auditPersistenceEnabled, false);
assert.equal(developerPlatformStaticBoundary.eventEmissionEnabled, false);

assert.equal(developerPlatformScreenShells.length, 5);
assert.deepEqual(developerPlatformScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(developerPlatformRuntimeRoutes.length, 5);
assert.deepEqual(developerPlatformRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(developerPlatformShellCatalog.module?.moduleId, 'M34');
assert(developerPlatformShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M34Health'));
assert(developerPlatformShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M34ActionsValidate'));
assert(developerPlatformShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M34ActionsApprove'));
assert(developerPlatformShellCatalog.events.some((event) => event.eventName === 'm34.developer_sandbox.changed'));
assert(developerPlatformShellCatalog.events.some((event) => event.eventName === 'm34.fixture_patient.changed'));
assert(developerPlatformShellCatalog.events.some((event) => event.eventName === 'm34.schema_registry_entry.changed'));
assert(developerPlatformShellCatalog.events.some((event) => event.eventName === 'm34.contract_artifact.changed'));
assert(developerPlatformShellCatalog.events.some((event) => event.eventName === 'm34.sdk_build.changed'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_developer_sandbox'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_fixture_patient'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_schema_registry_entry'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_contract_artifact'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_sdk_build'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_event_replay_job'));
assert(developerPlatformShellCatalog.databaseObjects.some((table) => table.name === 'aura.m34_codex_task_run'));
assert(developerPlatformShellCatalog.backlogItems.some((item) => item.backlogId === 'M34-E1'));

for (const shell of developerPlatformScreenShells) {
  assert.equal(shell.moduleId, 'M34');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noSecretHandlers, true);
  assert.equal(shell.actionSurface.noSandboxHandlers, true);
  assert.equal(shell.actionSurface.noFixtureHandlers, true);
  assert.equal(shell.actionSurface.noSdkBuildHandlers, true);
  assert.equal(shell.actionSurface.noEventReplayHandlers, true);
  assert.equal(shell.actionSurface.noCodexTaskHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.displaysSecrets, false);
  assert.equal(shell.dataPolicy.displaysPayloadValues, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(developerPlatformRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(developerPlatformRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(developerPlatformStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('m34.sdk_build.changed'));
  assert(shell.sourceTrace.databaseObjects.includes('aura.m34_developer_sandbox'));
  assert(shell.sourceTrace.backlogIds.includes('M34-E1'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
  assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create, rotate, display, store, or validate real API keys')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create developer sandboxes')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not infer schema compatibility')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call APIs')));
}

const developerPortalHome = getDeveloperPlatformScreenShell('M34-S01');
assert(developerPortalHome?.detailBlueprint, 'M34-S01 should expose static shell detail blueprint');
assert(developerPortalHome.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Operational metadata board')));

const sdkExplorer = getDeveloperPlatformScreenShell('M34-S02');
assert(sdkExplorer?.detailBlueprint, 'M34-S02 should expose static shell detail blueprint');
assert(sdkExplorer.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only explorer canvas')));
assert(sdkExplorer.detailBlueprint.primaryActions.includes('inspect schema version'));

const environmentConsole = getDeveloperPlatformScreenShell('M34-S03');
assert(environmentConsole?.detailBlueprint, 'M34-S03 should expose static shell detail blueprint');
assert(environmentConsole.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Metric tile row')));
assert(environmentConsole.detailBlueprint.primaryActions.includes('open disabled API-key context'));

const sandboxSeeder = getDeveloperPlatformScreenShell('M34-S04');
assert(sandboxSeeder?.detailBlueprint, 'M34-S04 should expose static shell detail blueprint');
assert(sandboxSeeder.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('Future sandbox and fixture behavior')));

const buildHarnessDashboard = getDeveloperPlatformScreenShell('M34-S05');
assert(buildHarnessDashboard?.detailBlueprint, 'M34-S05 should expose static shell detail blueprint');
assert(buildHarnessDashboard.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Build or environment board')));
assert(buildHarnessDashboard.detailBlueprint.primaryActions.includes('inspect generated gaps'));

assert.equal(getDeveloperPlatformScreenShell('M34-S01')?.route, '/app/m34/developer-portal-home');
assert.equal(getDeveloperPlatformRouteShell('/app/m34/codex-build-harness-dashboard')?.screenId, 'M34-S05');
assert.equal(getDeveloperPlatformRouteShellBySlug('codex-build-harness-dashboard')?.screenId, 'M34-S05');
assert.equal(getDeveloperPlatformScreenShell('UNKNOWN'), undefined);
assert.equal(getDeveloperPlatformRouteShell('/unknown'), undefined);
assert.equal(getDeveloperPlatformRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getDeveloperPlatformShellsForState('unknown-state'), []);
assert.equal(getDeveloperPlatformShellsForState('permission-denied').length, 5);

const rendered = renderDeveloperPlatformShell('M34-S03', { stateKey: 'secret-redacted' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="API key and environment console shell"'));
assert(rendered?.includes('data-module-id="M34"'));
assert(rendered?.includes('data-screen-id="M34-S03"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderDeveloperPlatformShell('M34-S03', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderDeveloperPlatformShell('UNKNOWN'), undefined);

const validation = validateDeveloperPlatformShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(developerPlatformShellCatalog);

console.log('AURA Developer Platform web shell smoke checks passed');
