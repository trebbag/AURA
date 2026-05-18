import assert from 'node:assert/strict';

import {
  adminStudioRuntimeRoutes,
  adminStudioScreenShells,
  adminStudioShellCatalog,
  adminStudioShellSafety,
  adminStudioStateKeys,
  adminStudioStaticBoundary,
  getAdminStudioRouteShell,
  getAdminStudioRouteShellBySlug,
  getAdminStudioScreenShell,
  getAdminStudioShellsForState,
  renderAdminStudioShell,
  validateAdminStudioShellCatalog
} from './admin-studio-shells.mjs';

const expectedRoutes = [
  '/app/m00/tenant-setup-wizard',
  '/app/m00/feature-flag-matrix',
  '/app/m00/rule-pack-publish-flow',
  '/app/m00/configuration-diff-viewer',
  '/app/m00/environment-readiness-board'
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
    assert(!forbiddenKeys.has(key), `Admin Studio shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(adminStudioShellSafety.syntheticDataOnly, true);
assert.equal(adminStudioShellSafety.productBehaviorImplemented, false);
assert.equal(adminStudioShellSafety.runtimeAppImplemented, true);
assert.equal(adminStudioShellSafety.runtimeShellImplemented, true);
assert.equal(adminStudioShellSafety.callsApi, false);
assert.equal(adminStudioShellSafety.createsTenants, false);
assert.equal(adminStudioShellSafety.createsSites, false);
assert.equal(adminStudioShellSafety.createsServiceLines, false);
assert.equal(adminStudioShellSafety.createsCarePods, false);
assert.equal(adminStudioShellSafety.changesFeatureFlags, false);
assert.equal(adminStudioShellSafety.publishesConfigurationProfiles, false);
assert.equal(adminStudioShellSafety.approvesPolicyVersions, false);
assert.equal(adminStudioShellSafety.updatesRoleBundles, false);
assert.equal(adminStudioShellSafety.enablesAutopilotFeatures, false);
assert.equal(adminStudioShellSafety.changesEnvironmentReadiness, false);
assert.equal(adminStudioShellSafety.persistsAuditLog, false);
assert.equal(adminStudioShellSafety.emitsEvents, false);
assert.equal(adminStudioShellSafety.performsDatabaseAccess, false);
assert.equal(adminStudioShellSafety.performsWorkflowRouting, false);
assert.equal(adminStudioShellSafety.performsWriteback, false);
assert.equal(adminStudioShellSafety.callsExternalIntegrations, false);
assert.equal(adminStudioShellSafety.sendsPatientCommunications, false);
assert.equal(adminStudioShellSafety.performsClinicalDecisioning, false);
assert.equal(adminStudioShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(adminStudioShellSafety.determinesMedicalNecessity, false);
assert.equal(adminStudioShellSafety.placesOrders, false);
assert.equal(adminStudioShellSafety.deniesCare, false);
assert.equal(adminStudioShellSafety.overridesInfectionControl, false);
assert.equal(adminStudioShellSafety.performsAiBehavior, false);

assert.equal(adminStudioStaticBoundary.tenantCreationEnabled, false);
assert.equal(adminStudioStaticBoundary.siteCreationEnabled, false);
assert.equal(adminStudioStaticBoundary.serviceLineCreationEnabled, false);
assert.equal(adminStudioStaticBoundary.carePodCreationEnabled, false);
assert.equal(adminStudioStaticBoundary.featureFlagMutationEnabled, false);
assert.equal(adminStudioStaticBoundary.configurationPublishEnabled, false);
assert.equal(adminStudioStaticBoundary.policyApprovalEnabled, false);
assert.equal(adminStudioStaticBoundary.roleBundleMutationEnabled, false);
assert.equal(adminStudioStaticBoundary.environmentReadinessMutationEnabled, false);
assert.equal(adminStudioStaticBoundary.auditPersistenceEnabled, false);
assert.equal(adminStudioStaticBoundary.eventEmissionEnabled, false);

assert.equal(adminStudioScreenShells.length, 5);
assert.deepEqual(adminStudioScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(adminStudioRuntimeRoutes.length, 5);
assert.deepEqual(adminStudioRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(adminStudioShellCatalog.module?.moduleId, 'M00');
assert(adminStudioShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M00Health'));
assert(adminStudioShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M00ActionsValidate'));
assert(adminStudioShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M00ActionsApprove'));
assert(adminStudioShellCatalog.events.some((event) => event.eventName === 'tenant.created'));
assert(adminStudioShellCatalog.events.some((event) => event.eventName === 'site.profile.published'));
assert(adminStudioShellCatalog.events.some((event) => event.eventName === 'feature.flag.changed'));
assert(adminStudioShellCatalog.events.some((event) => event.eventName === 'role.bundle.updated'));
assert(adminStudioShellCatalog.events.some((event) => event.eventName === 'policy.version.approved'));
assert(adminStudioShellCatalog.databaseObjects.some((table) => table.name === 'aura.m00_tenant'));
assert(adminStudioShellCatalog.databaseObjects.some((table) => table.name === 'aura.m00_site'));
assert(adminStudioShellCatalog.databaseObjects.some((table) => table.name === 'aura.m00_feature_flag'));
assert(adminStudioShellCatalog.databaseObjects.some((table) => table.name === 'aura.m00_policy_version'));
assert(adminStudioShellCatalog.databaseObjects.some((table) => table.name === 'aura.m00_role_bundle'));
assert(adminStudioShellCatalog.tests.some((testRef) => testRef.testRef === 'M00_ui_core_behavior'));
assert(adminStudioShellCatalog.backlogItems.some((item) => item.backlogId === 'M00-E1'));

for (const shell of adminStudioScreenShells) {
  assert.equal(shell.moduleId, 'M00');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noTenantHandlers, true);
  assert.equal(shell.actionSurface.noFeatureFlagHandlers, true);
  assert.equal(shell.actionSurface.noPolicyApprovalHandlers, true);
  assert.equal(shell.actionSurface.noRoleBundleHandlers, true);
  assert.equal(shell.actionSurface.noConfigurationPublishHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.displaysSecrets, false);
  assert.equal(shell.dataPolicy.displaysPayloadValues, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(adminStudioRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(adminStudioRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(adminStudioStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('feature.flag.changed'));
  assert(shell.sourceTrace.databaseObjects.includes('aura.m00_tenant'));
  assert(shell.sourceTrace.testRefs.includes('M00_ui_core_behavior'));
  assert(shell.sourceTrace.backlogIds.includes('M00-E1'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
  assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create tenants')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not enable or disable feature flags')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not infer whether a configuration profile')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call APIs')));
}

const tenantSetup = getAdminStudioScreenShell('M00-S01');
assert(tenantSetup?.detailBlueprint, 'M00-S01 should expose static shell detail blueprint');
assert(tenantSetup.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Left stepper')));
assert(tenantSetup.detailBlueprint.primaryActions.includes('create tenant draft'));

const featureFlagMatrix = getAdminStudioScreenShell('M00-S02');
assert(featureFlagMatrix?.detailBlueprint, 'M00-S02 should expose static shell detail blueprint');
assert(featureFlagMatrix.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Operational board')));
assert(featureFlagMatrix.detailBlueprint.primaryActions.includes('enable feature flag'));

const rulePackPublish = getAdminStudioScreenShell('M00-S03');
assert(rulePackPublish?.detailBlueprint, 'M00-S03 should expose static shell detail blueprint');
assert(rulePackPublish.detailBlueprint.primaryActions.includes('approve policy version'));
assert(rulePackPublish.sourceTrace.eventNames.includes('policy.version.approved'));

const configurationDiff = getAdminStudioScreenShell('M00-S04');
assert(configurationDiff?.detailBlueprint, 'M00-S04 should expose static shell detail blueprint');
assert(configurationDiff.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only diff canvas')));
assert(configurationDiff.detailBlueprint.primaryActions.includes('compare policy version'));

const environmentReadiness = getAdminStudioScreenShell('M00-S05');
assert(environmentReadiness?.detailBlueprint, 'M00-S05 should expose static shell detail blueprint');
assert(environmentReadiness.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Queue board for environment readiness')));
assert(environmentReadiness.detailBlueprint.primaryActions.includes('mark readiness complete'));

assert.equal(getAdminStudioScreenShell('M00-S01')?.route, '/app/m00/tenant-setup-wizard');
assert.equal(getAdminStudioRouteShell('/app/m00/environment-readiness-board')?.screenId, 'M00-S05');
assert.equal(getAdminStudioRouteShellBySlug('environment-readiness-board')?.screenId, 'M00-S05');
assert.equal(getAdminStudioScreenShell('UNKNOWN'), undefined);
assert.equal(getAdminStudioRouteShell('/unknown'), undefined);
assert.equal(getAdminStudioRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getAdminStudioShellsForState('unknown-state'), []);
assert.equal(getAdminStudioShellsForState('permission-denied').length, 5);

const rendered = renderAdminStudioShell('M00-S01', { stateKey: 'policy-approval-required' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Tenant setup wizard shell"'));
assert(rendered?.includes('data-module-id="M00"'));
assert(rendered?.includes('data-screen-id="M00-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderAdminStudioShell('M00-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderAdminStudioShell('UNKNOWN'), undefined);

const validation = validateAdminStudioShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(adminStudioShellCatalog);

console.log('AURA Admin Studio web shell smoke checks passed');
