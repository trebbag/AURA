import assert from 'node:assert/strict';

import {
  getCopilotRouteShell,
  getCopilotRouteShellBySlug,
  getCopilotScreenShell,
  getCopilotShellsForState,
  copilotDraftOnlyBoundary,
  copilotRuntimeRoutes,
  copilotScreenShells,
  copilotShellCatalog,
  copilotShellSafety,
  copilotStateKeys,
  renderCopilotShell,
  validateCopilotShellCatalog
} from './copilot-shells.mjs';

const expectedRoutes = [
  '/app/m23/copilot-panel',
  '/app/m23/agent-run-inspector',
  '/app/m23/prompt-registry',
  '/app/m23/tool-approval-queue',
  '/app/m23/rag-source-viewer'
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
    assert(!forbiddenKeys.has(key), `Copilot shell exposes forbidden key ${path}.${key}`);
    assertNoForbiddenKeys(nestedValue, `${path}.${key}`);
  }
}

assert.equal(copilotShellSafety.syntheticDataOnly, true);
assert.equal(copilotShellSafety.productBehaviorImplemented, false);
assert.equal(copilotShellSafety.runtimeAppImplemented, true);
assert.equal(copilotShellSafety.runtimeShellImplemented, true);
assert.equal(copilotShellSafety.callsApi, false);
assert.equal(copilotShellSafety.callsModelGateway, false);
assert.equal(copilotShellSafety.callsAzureOpenAi, false);
assert.equal(copilotShellSafety.performsRagRetrieval, false);
assert.equal(copilotShellSafety.executesPrompts, false);
assert.equal(copilotShellSafety.executesTools, false);
assert.equal(copilotShellSafety.runsAgents, false);
assert.equal(copilotShellSafety.generatesAiOutput, false);
assert.equal(copilotShellSafety.classifiesRisk, false);
assert.equal(copilotShellSafety.calculatesConfidence, false);
assert.equal(copilotShellSafety.performsSourceAttribution, false);
assert.equal(copilotShellSafety.performsWorkflowRouting, false);
assert.equal(copilotShellSafety.performsDatabaseAccess, false);
assert.equal(copilotShellSafety.persistsAuditLog, false);
assert.equal(copilotShellSafety.emitsEvents, false);
assert.equal(copilotShellSafety.performsWriteback, false);
assert.equal(copilotShellSafety.sendsPatientCommunications, false);
assert.equal(copilotShellSafety.approvesOutputs, false);
assert.equal(copilotShellSafety.evaluatesModels, false);
assert.equal(copilotShellSafety.detectsHallucinations, false);
assert.equal(copilotShellSafety.detectsBiasOrDrift, false);
assert.equal(copilotShellSafety.performsClinicalDecisioning, false);
assert.equal(copilotShellSafety.performsBillingCodingOrClaimActions, false);
assert.equal(copilotShellSafety.determinesMedicalNecessity, false);
assert.equal(copilotShellSafety.deniesCare, false);
assert.equal(copilotShellSafety.placesOrders, false);
assert.equal(copilotShellSafety.overridesInfectionControl, false);
assert.equal(copilotShellSafety.issuesFinalFinancialOrLegalConclusions, false);

assert.equal(copilotDraftOnlyBoundary.modelCallsEnabled, false);
assert.equal(copilotDraftOnlyBoundary.ragRetrievalEnabled, false);
assert.equal(copilotDraftOnlyBoundary.promptExecutionEnabled, false);
assert.equal(copilotDraftOnlyBoundary.toolExecutionEnabled, false);
assert.equal(copilotDraftOnlyBoundary.approvalExecutionEnabled, false);
assert.equal(copilotDraftOnlyBoundary.auditPersistenceEnabled, false);
assert.equal(copilotDraftOnlyBoundary.eventEmissionEnabled, false);

assert.equal(copilotScreenShells.length, 5);
assert.deepEqual(copilotScreenShells.map((shell) => shell.route), expectedRoutes);
assert.equal(copilotRuntimeRoutes.length, 5);
assert.deepEqual(copilotRuntimeRoutes.map((runtimeRoute) => runtimeRoute.route), expectedRoutes);
assert.equal(copilotShellCatalog.module?.moduleId, 'M23');
assert(copilotShellCatalog.operations.some((operation) => operation.operationId === 'getApiV61M23Health'));
assert(copilotShellCatalog.operations.some((operation) => operation.operationId === 'postApiV61M23ActionsApprove'));
assert(copilotShellCatalog.events.some((event) => event.eventName === 'ai.task.requested'));
assert(copilotShellCatalog.events.some((event) => event.eventName === 'ai.output.generated'));
assert(copilotShellCatalog.events.some((event) => event.eventName === 'ai.review.required'));
assert(copilotShellCatalog.events.some((event) => event.eventName === 'ai.output.approved'));
assert(copilotShellCatalog.events.some((event) => event.eventName === 'model.evaluation.failed'));
assert(copilotShellCatalog.databaseObjects.some((table) => table.name === 'aura.m23_ai_agent'));
assert(copilotShellCatalog.databaseObjects.some((table) => table.name === 'aura.m23_prompt_template'));
assert(copilotShellCatalog.databaseObjects.some((table) => table.name === 'aura.m23_rag_corpus'));
assert(copilotShellCatalog.databaseObjects.some((table) => table.name === 'aura.m23_ai_audit_log'));
assert(copilotShellCatalog.rbacGrants.some((grant) => grant.role === 'Compliance Lead'));
assert(copilotShellCatalog.tests.some((testRef) => testRef.testRef === 'M23_ai_safety_core_behavior'));

for (const shell of copilotScreenShells) {
  assert.equal(shell.moduleId, 'M23');
  assert.equal(shell.safety.productBehaviorImplemented, false);
  assert.equal(shell.actionSurface.allActionsDisabled, true);
  assert.equal(shell.actionSurface.noMutationHandlers, true);
  assert.equal(shell.actionSurface.noPromptHandlers, true);
  assert.equal(shell.actionSurface.noToolHandlers, true);
  assert.equal(shell.actionSurface.noModelHandlers, true);
  assert.equal(shell.dataPolicy.displaysPhi, false);
  assert.equal(shell.dataPolicy.liveIntegrationReads, false);
  assert.equal(shell.dataPolicy.liveIntegrationWrites, false);
  assert.equal(copilotRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.productBehaviorImplemented, false);
  assert.equal(copilotRuntimeRoutes.find((runtimeRoute) => runtimeRoute.screenId === shell.screenId)?.actionsEnabled, false);
  assert(shell.componentNames.includes('AppShell'));
  assert(shell.componentNames.includes('ContextHeader'));
  assert(copilotStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('keyboard navigation')));
  assert(shell.acceptanceCriteria.some((criterion) => criterion.includes('source evidence')));
  assert(shell.sourceTrace.operationIds.length > 0);
  assert(shell.sourceTrace.eventNames.includes('ai.output.generated'));
  assert(shell.sourceTrace.testRefs.includes('M23_ai_safety_core_behavior'));
  assert(shell.detailBlueprint.requiredLayoutZones.length > 0);
  assert(shell.detailBlueprint.viewModelFields.includes('sourceAttribution'));
  assert(shell.detailBlueprint.viewModelFields.includes('reviewContext'));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Never allow AI to independently diagnose')));
  assert(shell.detailBlueprint.guardrails.some((guardrail) => guardrail.includes('Do not call Azure OpenAI')));
  assert(shell.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('This shell does not call models')));
}

const copilotPanel = getCopilotScreenShell('M23-S01');
assert(copilotPanel?.detailBlueprint, 'M23-S01 should expose static shell detail blueprint');
assert(copilotPanel.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Draft-only Copilot panel')));
assert(copilotPanel.detailBlueprint.primaryActions.includes('draft output'));
assert(copilotPanel.detailBlueprint.primaryActions.includes('request human review'));

const runInspector = getCopilotScreenShell('M23-S02');
assert(runInspector?.detailBlueprint, 'M23-S02 should expose static shell detail blueprint');
assert(runInspector.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Run context header')));
assert(runInspector.detailBlueprint.primaryActions.includes('inspect prompt version'));

const promptRegistry = getCopilotScreenShell('M23-S03');
assert(promptRegistry?.detailBlueprint, 'M23-S03 should expose static shell detail blueprint');
assert(promptRegistry.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Filter bar')));
assert(promptRegistry.sourceTrace.databaseObjects.includes('aura.m23_prompt_template'));

const toolApprovalQueue = getCopilotScreenShell('M23-S04');
assert(toolApprovalQueue?.detailBlueprint, 'M23-S04 should expose static shell detail blueprint');
assert(toolApprovalQueue.detailBlueprint.primaryActions.includes('approve tool request'));
assert(toolApprovalQueue.sourceTrace.databaseObjects.includes('aura.m23_tool_call'));

const ragSourceViewer = getCopilotScreenShell('M23-S05');
assert(ragSourceViewer?.detailBlueprint, 'M23-S05 should expose static shell detail blueprint');
assert(ragSourceViewer.detailBlueprint.requiredLayoutZones.some((zone) => zone.includes('Source viewer canvas')));
assert(ragSourceViewer.detailBlueprint.dataRequirements.some((requirement) => requirement.includes('Future RAG retrieval')));
assert(ragSourceViewer.sourceTrace.databaseObjects.includes('aura.m23_rag_corpus'));

assert.equal(getCopilotScreenShell('M23-S01')?.route, '/app/m23/copilot-panel');
assert.equal(getCopilotRouteShell('/app/m23/rag-source-viewer')?.screenId, 'M23-S05');
assert.equal(getCopilotRouteShellBySlug('rag-source-viewer')?.screenId, 'M23-S05');
assert.equal(getCopilotScreenShell('UNKNOWN'), undefined);
assert.equal(getCopilotRouteShell('/unknown'), undefined);
assert.equal(getCopilotRouteShellBySlug('unknown'), undefined);
assert.deepEqual(getCopilotShellsForState('unknown-state'), []);
assert.equal(getCopilotShellsForState('permission-denied').length, 5);

const rendered = renderCopilotShell('M23-S01', { stateKey: 'permission-denied' });
assert(rendered?.includes('role="main"'));
assert(rendered?.includes('aria-label="Copilot panel shell"'));
assert(rendered?.includes('data-module-id="M23"'));
assert(rendered?.includes('data-screen-id="M23-S01"'));
assert(rendered?.includes('Product behavior is not implemented'));
assert.equal(renderCopilotShell('M23-S01', { stateKey: 'unknown-state' }), undefined);
assert.equal(renderCopilotShell('UNKNOWN'), undefined);

const validation = validateCopilotShellCatalog();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.deepEqual(validation.missingScreens, []);
assert.deepEqual(validation.missingRoutes, []);
assert.deepEqual(validation.shellsMissingStates, []);
assert.deepEqual(validation.shellsWithEnabledActions, []);

assertNoForbiddenKeys(copilotShellCatalog);

console.log('AURA Copilot web shell smoke checks passed');
