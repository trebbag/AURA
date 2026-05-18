import assert from 'node:assert/strict';

import {
  getTrustRouteShell,
  getTrustRouteShellBySlug,
  getTrustScreenShell,
  getTrustShellsForState,
  renderTrustShell,
  trustRuntimeRoutes,
  trustScreenShells,
  trustShellCatalog,
  trustShellSafety,
  trustStateKeys,
  trustStaticBoundary,
  validateTrustShellCatalog
} from './trust-shells.mjs';

const expectedRoutes = [
  '/app/m01/role-builder',
  '/app/m01/entra-group-mapping',
  '/app/m01/access-review-queue',
  '/app/m01/break-glass-console',
  '/app/m01/consent-roi-viewer'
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
    assert(!forbiddenKeys.has(key), `Trust shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(trustShellSafety.syntheticDataOnly, true);
assert.equal(trustShellSafety.productBehaviorImplemented, false);
assert.equal(trustShellSafety.runtimeAppImplemented, true);
assert.equal(trustShellSafety.runtimeShellImplemented, true);
assert.equal(trustShellSafety.callsApi, false);
assert.equal(trustShellSafety.callsEntra, false);
assert.equal(trustShellSafety.performsAuthentication, false);
assert.equal(trustShellSafety.performsAuthorization, false);
assert.equal(trustShellSafety.enforcesRbac, false);
assert.equal(trustShellSafety.enforcesAbac, false);
assert.equal(trustShellSafety.evaluatesAttributePolicies, false);
assert.equal(trustShellSafety.evaluatesConsent, false);
assert.equal(trustShellSafety.grantsCaregiverAccess, false);
assert.equal(trustShellSafety.opensBreakGlass, false);
assert.equal(trustShellSafety.closesBreakGlass, false);
assert.equal(trustShellSafety.logsAuditEvents, false);
assert.equal(trustShellSafety.persistsAuditLog, false);
assert.equal(trustShellSafety.mapsEntraGroups, false);
assert.equal(trustShellSafety.createsUsers, false);
assert.equal(trustShellSafety.createsRoles, false);
assert.equal(trustShellSafety.createsPermissions, false);
assert.equal(trustShellSafety.updatesRoles, false);
assert.equal(trustShellSafety.updatesPermissions, false);
assert.equal(trustShellSafety.createsConsentArtifacts, false);
assert.equal(trustShellSafety.updatesConsentArtifacts, false);
assert.equal(trustShellSafety.createsCaregiverAccess, false);
assert.equal(trustShellSafety.createsBreakGlassEvents, false);
assert.equal(trustShellSafety.performsDatabaseAccess, false);
assert.equal(trustShellSafety.emitsEvents, false);
assert.equal(trustShellSafety.performsWorkflowRouting, false);
assert.equal(trustShellSafety.performsWriteback, false);
assert.equal(trustShellSafety.callsExternalIntegrations, false);
assert.equal(trustShellSafety.sendsPatientCommunications, false);
assert.equal(trustShellSafety.performsClinicalDecisioning, false);
assert.equal(trustShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(trustShellSafety.determinesMedicalNecessity, false);
assert.equal(trustShellSafety.placesOrders, false);
assert.equal(trustShellSafety.deniesCare, false);
assert.equal(trustShellSafety.overridesInfectionControl, false);
assert.equal(trustShellSafety.performsAiBehavior, false);

assert.equal(trustStaticBoundary.authenticationEnabled, false);
assert.equal(trustStaticBoundary.authorizationEnabled, false);
assert.equal(trustStaticBoundary.rbacEvaluationEnabled, false);
assert.equal(trustStaticBoundary.abacEvaluationEnabled, false);
assert.equal(trustStaticBoundary.consentEvaluationEnabled, false);
assert.equal(trustStaticBoundary.entraGroupMappingEnabled, false);
assert.equal(trustStaticBoundary.accessReviewMutationEnabled, false);
assert.equal(trustStaticBoundary.breakGlassEnabled, false);
assert.equal(trustStaticBoundary.auditPersistenceEnabled, false);
assert.equal(trustStaticBoundary.eventEmissionEnabled, false);

assert.equal(trustScreenShells.length, 5);
assert.deepEqual(trustScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(trustRuntimeRoutes.length, 5);
assert.deepEqual(trustRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(trustShellCatalog.module?.moduleId, 'M01');
assert(trustShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M01Health'));
assert(trustShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M01ActionsValidate'));
assert(trustShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M01ActionsApprove'));
assert(trustShellCatalog.events.some((event) => event.eventName === 'user.authenticated'));
assert(trustShellCatalog.events.some((event) => event.eventName === 'access.denied'));
assert(trustShellCatalog.events.some((event) => event.eventName === 'consent.updated'));
assert(trustShellCatalog.events.some((event) => event.eventName === 'breakglass.opened'));
assert(trustShellCatalog.events.some((event) => event.eventName === 'audit.event.logged'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_user'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_role'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_permission'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_attribute_policy'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_consent_artifact'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_break_glass_event'));
assert(trustShellCatalog.databaseObjects.some((table) => table.name === 'aura.m01_audit_log'));
assert(trustShellCatalog.tests.some((testRef) => testRef.testRef === 'M01_ui_core_behavior'));
assert(trustShellCatalog.backlogItems.some((item) => item.backlogId === 'M01-E1'));

for (const shell of trustScreenShells) {
  assert.equal(shell.moduleId, 'M01');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noAuthenticationHandlers, true);
  assert.equal(shell.actionSurface.noAuthorizationHandlers, true);
  assert.equal(shell.actionSurface.noRbacEvaluationHandlers, true);
  assert.equal(shell.actionSurface.noAbacEvaluationHandlers, true);
  assert.equal(shell.actionSurface.noConsentEvaluationHandlers, true);
  assert.equal(shell.actionSurface.noEntraHandlers, true);
  assert.equal(shell.actionSurface.noBreakGlassHandlers, true);
  assert.equal(shell.actionSurface.noAuditPersistenceHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.displaysSecrets, false);
  assert.equal(shell.dataPolicy.displaysPayloadValues, false);
  assert.equal(shell.dataPolicy.displaysIdentityPayloadValues, false);
  assert.equal(shell.dataPolicy.displaysConsentPayloadValues, false);
  assert.equal(shell.dataPolicy.displaysAuditPayloadValues, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(trustRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(trustRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(trustStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('access.denied'));
  assert(shell.sourceTrace.databaseObjects.includes('aura.m01_user'));
  assert(shell.sourceTrace.testRefs.includes('M01_ui_core_behavior'));
  assert(shell.sourceTrace.backlogIds.includes('M01-E1'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
  assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not authenticate users')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create or update users')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not infer whether a role')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call APIs')));
}

const roleBuilder = getTrustScreenShell('M01-S01');
assert(roleBuilder?.detailBlueprint, 'M01-S01 should expose static shell detail blueprint');
assert(roleBuilder.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Left stepper')));
assert(roleBuilder.detailBlueprint.primaryActions.includes('create role draft'));

const entraMapping = getTrustScreenShell('M01-S02');
assert(entraMapping?.detailBlueprint, 'M01-S02 should expose static shell detail blueprint');
assert(entraMapping.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only analysis canvas')));
assert(entraMapping.detailBlueprint.primaryActions.includes('compare Entra group mapping'));

const accessReviewQueue = getTrustScreenShell('M01-S03');
assert(accessReviewQueue?.detailBlueprint, 'M01-S03 should expose static shell detail blueprint');
assert(accessReviewQueue.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Queue board for access-review metadata')));
assert(accessReviewQueue.detailBlueprint.primaryActions.includes('claim access review'));

const breakGlassConsole = getTrustScreenShell('M01-S04');
assert(breakGlassConsole?.detailBlueprint, 'M01-S04 should expose static shell detail blueprint');
assert(breakGlassConsole.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Break-glass board')));
assert(breakGlassConsole.detailBlueprint.primaryActions.includes('open break-glass context'));

const consentViewer = getTrustScreenShell('M01-S05');
assert(consentViewer?.detailBlueprint, 'M01-S05 should expose static shell detail blueprint');
assert(consentViewer.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('consent artifact')));
assert(consentViewer.detailBlueprint.primaryActions.includes('inspect consent artifact'));

assert.equal(getTrustScreenShell('M01-S01')?.route, '/app/m01/role-builder');
assert.equal(getTrustRouteShell('/app/m01/consent-roi-viewer')?.screenId, 'M01-S05');
assert.equal(getTrustRouteShellBySlug('consent-roi-viewer')?.screenId, 'M01-S05');
assert.equal(getTrustScreenShell('UNKNOWN'), undefined);
assert.equal(getTrustRouteShell('/unknown'), undefined);
assert.equal(getTrustRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getTrustShellsForState('unknown-state'), []);
assert.equal(getTrustShellsForState('permission-denied').length, 5);

const rendered = renderTrustShell('M01-S04', { stateKey: 'break-glass-disabled' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Break-glass console shell"'));
assert(rendered?.includes('data-module-id="M01"'));
assert(rendered?.includes('data-screen-id="M01-S04"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderTrustShell('M01-S04', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderTrustShell('UNKNOWN'), undefined);

const validation = validateTrustShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(trustShellCatalog);

console.log('AURA Trust web shell smoke checks passed');
