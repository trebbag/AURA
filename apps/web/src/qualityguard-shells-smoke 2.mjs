import assert from 'node:assert/strict';

import {
  getQualityGuardRouteShell,
  getQualityGuardRouteShellBySlug,
  getQualityGuardScreenShell,
  getQualityGuardShellsForState,
  qualityGuardRuntimeRoutes,
  qualityGuardScreenShells,
  qualityGuardShellCatalog,
  qualityGuardShellSafety,
  qualityGuardStateKeys,
  renderQualityGuardShell,
  validateQualityGuardShellCatalog
} from './qualityguard-shells.mjs';

const expectedRoutes = [
  '/app/m13/qualityguard-registry',
  '/app/m13/care-gap-workbench',
  '/app/m13/measure-definition-studio',
  '/app/m13/structured-exclusion-panel',
  '/app/m13/outcome-trend-explorer'
];

const forbiddenKeys = new Set([
  'address',
  'dateOfBirth',
  'dob',
  'email',
  'firstName',
  'lastName',
  'mrn',
  'patientName',
  'phone',
  'ssn'
]);

function assertNoForbiddenKeys(value, path = '$') {
  if (!value || typeof value !== 'object') return;

  for (const [key, nestedValue] of Object.entries(value)) {
    assert(!forbiddenKeys.has(key), `QualityGuard shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(qualityGuardShellSafety.syntheticDataOnly, true);
assert.equal(qualityGuardShellSafety.productBehaviorImplemented, false);
assert.equal(qualityGuardShellSafety.runtimeAppImplemented, true);
assert.equal(qualityGuardShellSafety.runtimeShellImplemented, true);
assert.equal(qualityGuardShellSafety.callsApi, false);
assert.equal(qualityGuardShellSafety.emitsEvents, false);
assert.equal(qualityGuardShellSafety.performsWorkflowRouting, false);
assert.equal(qualityGuardShellSafety.performsDatabaseAccess, false);
assert.equal(qualityGuardShellSafety.performsWriteback, false);
assert.equal(qualityGuardShellSafety.performsMeasureEvaluation, false);
assert.equal(qualityGuardShellSafety.classifiesCareGaps, false);
assert.equal(qualityGuardShellSafety.createsQualityTasks, false);
assert.equal(qualityGuardShellSafety.recordsExclusions, false);
assert.equal(qualityGuardShellSafety.recordsDeclinations, false);
assert.equal(qualityGuardShellSafety.closesCareGaps, false);
assert.equal(qualityGuardShellSafety.publishesMeasureVersions, false);
assert.equal(qualityGuardShellSafety.refreshesOutcomeMetrics, false);
assert.equal(qualityGuardShellSafety.calculatesQualityScores, false);
assert.equal(qualityGuardShellSafety.exportsRegistryReports, false);
assert.equal(qualityGuardShellSafety.submitsQualityReports, false);
assert.equal(qualityGuardShellSafety.sendsQualityOutreach, false);
assert.equal(qualityGuardShellSafety.performsStandingOrderDetection, false);
assert.equal(qualityGuardShellSafety.determinesClinicalAppropriateness, false);
assert.equal(qualityGuardShellSafety.performsClinicalDecisioning, false);
assert.equal(qualityGuardShellSafety.performsBillingCodingOrClaimActions, false);

assert.equal(qualityGuardScreenShells.length, 5);
assert.deepEqual(qualityGuardScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(qualityGuardRuntimeRoutes.length, 5);
assert.deepEqual(qualityGuardRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(qualityGuardShellCatalog.module?.moduleId, 'M13');
assert(qualityGuardShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M13Health'));
assert(qualityGuardShellCatalog.events.some((event) => event.eventName === 'caregap.detected'));
assert(qualityGuardShellCatalog.databaseObjects.some((table) => table.name === 'aura.m13_measure'));
assert(qualityGuardShellCatalog.rbacGrants.some((grant) => grant.role === 'Quality Analyst'));
assert(qualityGuardShellCatalog.tests.some((testRef) => testRef.testRef === 'M13_ui_core_behavior'));

for (const shell of qualityGuardScreenShells) {
  assert.equal(shell.moduleId, 'M13');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(qualityGuardRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(qualityGuardRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(qualityGuardStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('NP-required clinical decisions')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('caregap.detected'));
  assert(shell.sourceTrace.testRefs.includes('M13_ui_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('approvalContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not evaluate HEDIS/STARS')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not classify, close, exclude')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not load/evaluate measures')));
}

const registry = getQualityGuardScreenShell('M13-S01');
assert(registry?.detailBlueprint, 'M13-S01 should expose static shell detail blueprint');
assert(registry.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(registry.detailBlueprint.primaryActions.includes('claim task'));
assert(registry.detailBlueprint.primaryActions.includes('send quality outreach task'));
assert(registry.acceptanceCriteria.some((criterion) => criterion.includes('saved views')));

const workbench = getQualityGuardScreenShell('M13-S02');
assert(workbench?.detailBlueprint, 'M13-S02 should expose static shell detail blueprint');
assert(workbench.detailBlueprint.primaryActions.includes('classify gap'));
assert(workbench.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('due today')));

const studio = getQualityGuardScreenShell('M13-S03');
assert(studio?.detailBlueprint, 'M13-S03 should expose static shell detail blueprint');
assert(studio.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Left stepper')));
assert(studio.detailBlueprint.primaryActions.includes('simulate impact'));
assert(studio.componentNames.includes('PublishApprovalPanel'));

const exclusionPanel = getQualityGuardScreenShell('M13-S04');
assert(exclusionPanel?.detailBlueprint, 'M13-S04 should expose static shell detail blueprint');
assert(exclusionPanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Compact header')));
assert(exclusionPanel.detailBlueprint.primaryActions.includes('record exclusion/declination'));

const outcomeExplorer = getQualityGuardScreenShell('M13-S05');
assert(outcomeExplorer?.detailBlueprint, 'M13-S05 should expose static shell detail blueprint');
assert(outcomeExplorer.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Visualization canvas')));
assert(outcomeExplorer.detailBlueprint.primaryActions.includes('export permitted evidence'));

assert.equal(getQualityGuardScreenShell('M13-S01')?.route, '/app/m13/qualityguard-registry');
assert.equal(getQualityGuardRouteShell('/app/m13/outcome-trend-explorer')?.screenId, 'M13-S05');
assert.equal(getQualityGuardRouteShellBySlug('outcome-trend-explorer')?.screenId, 'M13-S05');
assert.equal(getQualityGuardScreenShell('UNKNOWN'), undefined);
assert.equal(getQualityGuardRouteShell('/unknown'), undefined);
assert.equal(getQualityGuardRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getQualityGuardShellsForState('unknown-state'), []);
assert.equal(getQualityGuardShellsForState('permission-denied').length, 5);

const rendered = renderQualityGuardShell('M13-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="QualityGuard registry shell"'));
assert(rendered?.includes('data-module-id="M13"'));
assert(rendered?.includes('data-screen-id="M13-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderQualityGuardShell('M13-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderQualityGuardShell('UNKNOWN'), undefined);

const validation = validateQualityGuardShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(qualityGuardShellCatalog);

console.log('AURA QualityGuard web shell smoke checks passed');
