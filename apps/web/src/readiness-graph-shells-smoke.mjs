import assert from 'node:assert/strict';

import {
  getReadinessGraphRouteShell,
  getReadinessGraphRouteShellBySlug,
  getReadinessGraphScreenShell,
  getReadinessGraphShellsForState,
  readinessGraphRuntimeRoutes,
  readinessGraphScreenShells,
  readinessGraphShellCatalog,
  readinessGraphShellSafety,
  readinessGraphStateKeys,
  readinessGraphStaticBoundary,
  renderReadinessGraphShell,
  validateReadinessGraphShellCatalog
} from './readiness-graph-shells.mjs';

const expectedRoutes = [
  '/app/m03/visit-readiness-graph-canvas',
  '/app/m03/score-dissection-drawer',
  '/app/m03/patient-state-timeline',
  '/app/m03/stop-warning-logic-panel',
  '/app/m03/cross-module-dependency-view'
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
    assert(!forbiddenKeys.has(key), `Readiness Graph shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(readinessGraphShellSafety.syntheticDataOnly, true);
assert.equal(readinessGraphShellSafety.productBehaviorImplemented, false);
assert.equal(readinessGraphShellSafety.runtimeAppImplemented, true);
assert.equal(readinessGraphShellSafety.runtimeShellImplemented, true);
assert.equal(readinessGraphShellSafety.callsApi, false);
assert.equal(readinessGraphShellSafety.createsVisitGraphs, false);
assert.equal(readinessGraphShellSafety.mutatesVisitGraphs, false);
assert.equal(readinessGraphShellSafety.createsReadinessScores, false);
assert.equal(readinessGraphShellSafety.updatesReadinessScores, false);
assert.equal(readinessGraphShellSafety.calculatesReadinessScores, false);
assert.equal(readinessGraphShellSafety.dissectsReadinessScores, false);
assert.equal(readinessGraphShellSafety.createsReadinessDomains, false);
assert.equal(readinessGraphShellSafety.evaluatesReadinessDomains, false);
assert.equal(readinessGraphShellSafety.createsBlockingIssues, false);
assert.equal(readinessGraphShellSafety.resolvesBlockingIssues, false);
assert.equal(readinessGraphShellSafety.addsSourceLinks, false);
assert.equal(readinessGraphShellSafety.validatesSourceLinks, false);
assert.equal(readinessGraphShellSafety.calculatesConfidenceScores, false);
assert.equal(readinessGraphShellSafety.createsDecisionNeededRecords, false);
assert.equal(readinessGraphShellSafety.locksReadiness, false);
assert.equal(readinessGraphShellSafety.unlocksReadiness, false);
assert.equal(readinessGraphShellSafety.performsDatabaseAccess, false);
assert.equal(readinessGraphShellSafety.persistsAuditLog, false);
assert.equal(readinessGraphShellSafety.emitsEvents, false);
assert.equal(readinessGraphShellSafety.performsWorkflowRouting, false);
assert.equal(readinessGraphShellSafety.performsWriteback, false);
assert.equal(readinessGraphShellSafety.callsExternalIntegrations, false);
assert.equal(readinessGraphShellSafety.sendsPatientCommunications, false);
assert.equal(readinessGraphShellSafety.performsClinicalDecisioning, false);
assert.equal(readinessGraphShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(readinessGraphShellSafety.determinesMedicalNecessity, false);
assert.equal(readinessGraphShellSafety.placesOrders, false);
assert.equal(readinessGraphShellSafety.deniesCare, false);
assert.equal(readinessGraphShellSafety.overridesInfectionControl, false);
assert.equal(readinessGraphShellSafety.performsAiBehavior, false);

assert.equal(readinessGraphStaticBoundary.graphMutationEnabled, false);
assert.equal(readinessGraphStaticBoundary.readinessScoringEnabled, false);
assert.equal(readinessGraphStaticBoundary.readinessLockEnabled, false);
assert.equal(readinessGraphStaticBoundary.blockingIssueMutationEnabled, false);
assert.equal(readinessGraphStaticBoundary.sourceLinkMutationEnabled, false);
assert.equal(readinessGraphStaticBoundary.confidenceCalculationEnabled, false);
assert.equal(readinessGraphStaticBoundary.decisionNeededMutationEnabled, false);
assert.equal(readinessGraphStaticBoundary.auditPersistenceEnabled, false);
assert.equal(readinessGraphStaticBoundary.eventEmissionEnabled, false);
assert.equal(readinessGraphStaticBoundary.workflowRoutingEnabled, false);

assert.equal(readinessGraphScreenShells.length, 5);
assert.deepEqual(readinessGraphScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(readinessGraphRuntimeRoutes.length, 5);
assert.deepEqual(readinessGraphRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(readinessGraphShellCatalog.module?.moduleId, 'M03');
assert(readinessGraphShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M03Health'));
assert(readinessGraphShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M03ActionsValidate'));
assert(readinessGraphShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M03ActionsApprove'));
assert(readinessGraphShellCatalog.events.some((event) => event.eventName === 'visit.graph.created'));
assert(readinessGraphShellCatalog.events.some((event) => event.eventName === 'readiness.score.updated'));
assert(readinessGraphShellCatalog.events.some((event) => event.eventName === 'blocking.issue.created'));
assert(readinessGraphShellCatalog.events.some((event) => event.eventName === 'source.link.added'));
assert(readinessGraphShellCatalog.events.some((event) => event.eventName === 'readiness.locked'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_visit_graph'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_readiness_score'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_readiness_domain'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_blocking_issue'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_source_link'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_confidence_score'));
assert(readinessGraphShellCatalog.databaseObjects.some((table) => table.name === 'aura.m03_decision_needed'));
assert(readinessGraphShellCatalog.tests.some((testRef) => testRef.testRef === 'M03_ui_core_behavior'));
assert(readinessGraphShellCatalog.backlogItems.some((item) => item.backlogId === 'M03-E1'));

for (const shell of readinessGraphScreenShells) {
  assert.equal(shell.moduleId, 'M03');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noGraphMutationHandlers, true);
  assert.equal(shell.actionSurface.noReadinessScoringHandlers, true);
  assert.equal(shell.actionSurface.noBlockingIssueHandlers, true);
  assert.equal(shell.actionSurface.noSourceLinkHandlers, true);
  assert.equal(shell.actionSurface.noConfidenceCalculationHandlers, true);
  assert.equal(shell.actionSurface.noReadinessLockHandlers, true);
  assert.equal(shell.actionSurface.noWorkflowRoutingHandlers, true);
  assert.equal(shell.actionSurface.noAuditPersistenceHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.displaysSecrets, false);
  assert.equal(shell.dataPolicy.displaysPayloadValues, false);
  assert.equal(shell.dataPolicy.displaysClinicalText, false);
  assert.equal(shell.dataPolicy.displaysFinancialText, false);
  assert.equal(shell.dataPolicy.displaysReadinessCalculationValues, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(readinessGraphRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(readinessGraphRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(readinessGraphStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('readiness.score.updated'));
  assert(shell.sourceTrace.databaseObjects.includes('aura.m03_visit_graph'));
  assert(shell.sourceTrace.testRefs.includes('M03_ui_core_behavior'));
  assert(shell.sourceTrace.backlogIds.includes('M03-E1'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceTrace'));
  assert(shell.detailBlueprint.viewModelFields.includes('safetyBoundary'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not create, update, score')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not compute readiness scores')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not infer whether a visit')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call APIs')));
}

const graphCanvas = getReadinessGraphScreenShell('M03-S01');
assert(graphCanvas?.detailBlueprint, 'M03-S01 should expose static shell detail blueprint');
assert(graphCanvas.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only graph or timeline canvas')));
assert(graphCanvas.detailBlueprint.primaryActions.includes('inspect readiness domain'));

const scoreDissection = getReadinessGraphScreenShell('M03-S02');
assert(scoreDissection?.detailBlueprint, 'M03-S02 should expose static shell detail blueprint');
assert(scoreDissection.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Focused detail panel')));
assert(scoreDissection.detailBlueprint.primaryActions.includes('inspect score basis'));

const patientTimeline = getReadinessGraphScreenShell('M03-S03');
assert(patientTimeline?.detailBlueprint, 'M03-S03 should expose static shell detail blueprint');
assert(patientTimeline.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Read-only graph or timeline canvas')));

const stopWarning = getReadinessGraphScreenShell('M03-S04');
assert(stopWarning?.detailBlueprint, 'M03-S04 should expose static shell detail blueprint');
assert(stopWarning.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Safety banner')));
assert(stopWarning.detailBlueprint.primaryActions.includes('open disabled readiness lock'));

const dependencyView = getReadinessGraphScreenShell('M03-S05');
assert(dependencyView?.detailBlueprint, 'M03-S05 should expose static shell detail blueprint');
assert(dependencyView.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Dependency board')));
assert(dependencyView.detailBlueprint.primaryActions.includes('claim dependency review'));

assert.equal(getReadinessGraphScreenShell('M03-S01')?.route, '/app/m03/visit-readiness-graph-canvas');
assert.equal(getReadinessGraphRouteShell('/app/m03/cross-module-dependency-view')?.screenId, 'M03-S05');
assert.equal(getReadinessGraphRouteShellBySlug('cross-module-dependency-view')?.screenId, 'M03-S05');
assert.equal(getReadinessGraphScreenShell('UNKNOWN'), undefined);
assert.equal(getReadinessGraphRouteShell('/unknown'), undefined);
assert.equal(getReadinessGraphRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getReadinessGraphShellsForState('unknown-state'), []);
assert.equal(getReadinessGraphShellsForState('permission-denied').length, 5);

const rendered = renderReadinessGraphShell('M03-S04', { stateKey: 'readiness-lock-disabled' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Stop/warning logic panel shell"'));
assert(rendered?.includes('data-module-id="M03"'));
assert(rendered?.includes('data-screen-id="M03-S04"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderReadinessGraphShell('M03-S04', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderReadinessGraphShell('UNKNOWN'), undefined);

const validation = validateReadinessGraphShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(readinessGraphShellCatalog);

console.log('AURA Readiness Graph web shell smoke checks passed');
