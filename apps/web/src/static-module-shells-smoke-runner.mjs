import assert from 'node:assert/strict';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const forbiddenKeys = new Set([
  'address',
  'apiKey',
  'authorizationNumber',
  'clinicalText',
  'connectionString',
  'coordinates',
  'dateOfBirth',
  'dob',
  'email',
  'externalId',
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
    assert(!forbiddenKeys.has(key), `Static shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

export function runStaticModuleShellSmoke(config) {
  const {
    expectedBacklogIds,
    expectedDbObjects,
    expectedEventNames,
    expectedOperations,
    expectedRbacGrantCount,
    expectedRoutes,
    expectedTestCount,
    expectedTestRefs,
    getRouteShell,
    getRouteShellBySlug,
    getScreenShell,
    getShellsForState,
    label,
    moduleId,
    renderShell,
    requiredSafetyFlags,
    runtimeRoutes,
    safety,
    screenShells,
    shellCatalog,
    stateKeys,
    staticBoundary,
    validateShellCatalog
  } = config;

  assert.equal(safety.syntheticDataOnly, true);
  assert.equal(safety.productBehaviorImplemented, false);
  assert.equal(safety.runtimeAppImplemented, true);
  assert.equal(safety.runtimeShellImplemented, true);
  assert.equal(safety.containsPhi, false);
  assert.equal(safety.containsSecrets, false);
  assert.equal(safety.callsApi, false);
  assert.equal(safety.persistsAuditLog, false);
  assert.equal(safety.emitsEvents, false);
  assert.equal(safety.performsDatabaseAccess, false);
  assert.equal(safety.performsWorkflowRouting, false);
  assert.equal(safety.performsWriteback, false);
  assert.equal(safety.callsExternalIntegrations, false);
  assert.equal(safety.sendsPatientCommunications, false);
  assert.equal(safety.performsClinicalDecisioning, false);
  assert.equal(safety.performsBillingCodingOrClaimActions, false);
  assert.equal(safety.determinesMedicalNecessity, false);
  assert.equal(safety.placesOrders, false);
  assert.equal(safety.deniesCare, false);
  assert.equal(safety.performsAiBehavior, false);

  for (const flag of requiredSafetyFlags) {
    assert.equal(safety[flag], false, `${moduleId} safety flag ${flag} must remain false`);
  }

  assert.equal(staticBoundary.productBehaviorImplemented, false);
  assert.equal(staticBoundary.apiCallsEnabled, false);
  assert.equal(staticBoundary.eventEmissionEnabled, false);
  assert.equal(staticBoundary.auditPersistenceEnabled, false);
  assert.equal(staticBoundary.rbacEnforcementEnabled, false);
  assert.equal(staticBoundary.workflowRoutingEnabled, false);
  assert.equal(staticBoundary.databaseAccessEnabled, false);
  assert.equal(staticBoundary.writebackEnabled, false);
  assert.equal(staticBoundary.productRuntimeEnabled, false);

  assert.equal(screenShells.length, 5);
  assert.equal(runtimeRoutes.length, 5);
  assert.deepEqual(screenShells.map((shell) => shell.route), expectedRoutes);
  assert.deepEqual(runtimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
  assert.equal(shellCatalog.module?.moduleId, moduleId);
  assert.equal(shellCatalog.rbacGrants.length, expectedRbacGrantCount);
  assert.equal(shellCatalog.tests.length, expectedTestCount);

  for (const operationId of expectedOperations) {
    assert(shellCatalog.operations.some((operation) => operation.operationId === operationId), `${moduleId} missing operation ${operationId}`);
  }

  for (const eventName of expectedEventNames) {
    assert(shellCatalog.events.some((event) => event.eventName === eventName), `${moduleId} missing event ${eventName}`);
  }

  for (const tableName of expectedDbObjects) {
    assert(shellCatalog.databaseObjects.some((table) => table.name === tableName), `${moduleId} missing table ${tableName}`);
  }

  for (const testRef of expectedTestRefs) {
    assert(shellCatalog.tests.some((test) => test.testRef === testRef), `${moduleId} missing test ref ${testRef}`);
  }

  for (const backlogId of expectedBacklogIds) {
    assert(shellCatalog.backlogItems.some((item) => item.backlogId === backlogId), `${moduleId} missing backlog item ${backlogId}`);
  }

  for (const shell of screenShells) {
    assert.equal(shell.moduleId, moduleId);
    assert.equal(shell.safety.productBehaviorImplemented, false);
    assert.equal(shell.actionSurface.allActionsDisabled, true);
    assert.equal(shell.actionSurface.noMutationHandlers, true);
    assert.equal(shell.actionSurface.noApiHandlers, true);
    assert.equal(shell.actionSurface.noApiClients, true);
    assert.equal(shell.actionSurface.noEventHandlers, true);
    assert.equal(shell.actionSurface.noAuditPersistenceHandlers, true);
    assert.equal(shell.actionSurface.noRbacEnforcementHandlers, true);
    assert.equal(shell.actionSurface.noWorkflowRoutingHandlers, true);
    assert.equal(shell.actionSurface.noWritebackHandlers, true);
    assert.equal(shell.dataPolicy.displaysPhi, false);
    assert.equal(shell.dataPolicy.displaysSecrets, false);
    assert.equal(shell.dataPolicy.displaysPayloadValues, false);
    assert.equal(shell.dataPolicy.displaysClinicalText, false);
    assert.equal(shell.dataPolicy.displaysBillingText, false);
    assert.equal(shell.dataPolicy.displaysAiOutput, false);
    assert.equal(shell.dataPolicy.displaysCoordinates, false);
    assert.equal(shell.dataPolicy.displaysExternalIds, false);
    assert.equal(shell.dataPolicy.liveIntegrationReads, false);
    assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
    assert.equal(runtimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
    assert.equal(runtimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
    assert(shell.componentNames.includes('AppShell'));
    assert(shell.componentNames.includes('ContextHeader'));
    assert(stateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
    assert(shell.sourceTrace.operationIds.length > 0);
    assert(expectedEventNames.every((eventName) => shell.sourceTrace.eventNames.includes(eventName)));
    assert(expectedTestRefs.every((testRef) => shell.sourceTrace.testRefs.includes(testRef)));
    assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
    assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
    assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
    assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not call')));
    assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not implement')));
    assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not')));
  }

  const firstShell = screenShells[0];
  assert.equal(getScreenShell(firstShell.screenId)?.route, expectedRoutes[0]);
  assert.equal(getRouteShell(expectedRoutes.at(-1))?.screenId, screenShells.at(-1).screenId);
  assert.equal(getRouteShellBySlug(expectedRoutes.at(-1).split('/').at(-1))?.screenId, screenShells.at(-1).screenId);
  assert.equal(getScreenShell('UNKNOWN'), undefined);
  assert.equal(getRouteShell('/unknown'), undefined);
  assert.equal(getRouteShellBySlug('unknown'), undefined);
  assert.deepEqual(getShellsForState('unknown-state'), []);
  assert.equal(getShellsForState('permission-denied').length, 5);

  const rendered = renderShell(firstShell.screenId, { stateKey: 'future-runtime-blocked' });
  assert(rendered?.includes('role="main"'));
  assert(rendered?.includes(`aria-label="${firstShell.screenName} shell"`));
  assert(rendered?.includes(`data-module-id="${moduleId}"`));
  assert(rendered?.includes(`data-screen-id="${firstShell.screenId}"`));
  assert(rendered?.includes('Product behavior is not implemented'));
  assert.equal(renderShell(firstShell.screenId, { stateKey: 'unknown-state' }), undefined);
  assert.equal(renderShell('UNKNOWN'), undefined);

  const validation = validateShellCatalog();
  assert.equal(validation.ok, true);
  assert.equal(validation.generatedSpecGaps, 0);
  assert.equal(validation.productBehaviorImplemented, false);
  assert.equal(validation.rbacGrantCount, expectedRbacGrantCount);
  assert.equal(validation.testCount, expectedTestCount);
  assert.deepEqual(validation.missingScreens, []);
  assert.deepEqual(validation.missingRoutes, []);
  assert.deepEqual(validation.shellsMissingStates, []);
  assert.deepEqual(validation.shellsWithEnabledActions, []);
  assert.deepEqual(validation.runtimeRoutesWithEnabledActions, []);

  assertNoForbiddenKeys(shellCatalog);
  assertNoForbiddenKeys(screenShells);
  assertNoForbiddenKeys(runtimeRoutes);

  console.log(`AURA ${label} web shell smoke checks passed`);
}

export function runStaticRuntimeShellSmoke(config) {
  const {
    expectedDisabledText,
    expectedSlugs,
    getRouteShellBySlug,
    label,
    moduleId,
    runtimeRoutes,
    validateShellCatalog,
    ViewComponent
  } = config;

  assert.equal(runtimeRoutes.length, 5);
  assert.deepEqual(runtimeRoutes.map((runtimeRoute) => runtimeRoute.screenSlug), expectedSlugs);

  for (const runtimeRoute of runtimeRoutes) {
    assert.equal(runtimeRoute.moduleId, moduleId);
    assert.equal(runtimeRoute.productBehaviorImplemented, false);
    assert.equal(runtimeRoute.actionsEnabled, false);
    assert.equal(runtimeRoute.callsApi, false);
    assert.equal(runtimeRoute.persistsAuditLog, false);
    assert.equal(runtimeRoute.emitsEvents, false);
    assert.equal(runtimeRoute.performsDatabaseAccess, false);
    assert.equal(runtimeRoute.performsWorkflowRouting, false);
    assert.equal(runtimeRoute.performsWriteback, false);
    assert.equal(runtimeRoute.callsExternalIntegrations, false);
    assert.equal(runtimeRoute.sendsPatientCommunications, false);

    const shell = getRouteShellBySlug(runtimeRoute.screenSlug);
    assert(shell, `Missing runtime shell for ${runtimeRoute.screenSlug}`);
    const markup = renderToStaticMarkup(React.createElement(ViewComponent, { shell }));
    assert(markup.includes(`data-module-id="${shell.moduleId}"`));
    assert(markup.includes(`data-screen-id="${shell.screenId}"`));
    assert(markup.includes('data-product-behavior-implemented="false"'));
    assert(markup.includes('API calls'));
    assert(markup.includes('event emission'));
    assert(markup.includes('audit persistence'));
    assert(markup.includes('RBAC enforcement'));
    assert(markup.includes('workflow routing'));
    assert(markup.includes('database access'));
    assert(markup.includes('writeback'));
    assert(markup.includes('product behavior'));
    assert(markup.includes('disabled=""'));
    assert(markup.includes('Required Layout Zones'));
    assert(markup.includes('View Model Fields'));
    assert(markup.includes('safetyBoundary'));
    assert(markup.includes('State Behavior Source Map'));

    for (const expectedText of expectedDisabledText) {
      assert(markup.includes(expectedText), `${moduleId} runtime markup missing ${expectedText}`);
    }
  }

  assert.equal(getRouteShellBySlug('unknown'), undefined);

  const validation = validateShellCatalog();
  assert.equal(validation.ok, true);
  assert.equal(validation.generatedSpecGaps, 0);

  console.log(`AURA ${label} runtime shell smoke checks passed`);
}
