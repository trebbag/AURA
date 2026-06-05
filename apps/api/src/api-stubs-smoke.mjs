import assert from 'node:assert/strict';

import {
  apiDisabledRuntimeShell,
  apiDevHealthListenerHardeningPolicy,
  apiDevHealthListenerProductionExposureBlockers,
  apiDevHealthMetadataListenerPolicy,
  apiDevHealthMetadataListenerSafety,
  apiDevHealthMetadataRouteDescriptors,
  apiDevDashboardListenerHardeningPolicy,
  apiDevDashboardListenerProductionExposureBlockers,
  apiDevDashboardMetadataListenerPolicy,
  apiDevDashboardMetadataListenerSafety,
  apiDevDashboardMetadataRouteDescriptors,
  apiDevCombinedListenerHardeningPolicy,
  apiDevCombinedListenerProductionExposureBlockers,
  apiDevCombinedMetadataListenerPolicy,
  apiDevCombinedMetadataListenerSafety,
  apiDevCombinedMetadataRouteDescriptors,
  apiProductionListenerActivationPrerequisiteMatrix,
  apiProductionListenerExposureBlockerRegister,
  apiProductionListenerExposureDecisionPack,
  apiProductionListenerExposureDecisionSafety,
  apiProductionListenerRouteExposureMatrix,
  apiProductionMetadataListenerAuthAuditBoundaryMatrix,
  apiProductionMetadataListenerHostIngressBoundaryMatrix,
  apiProductionMetadataListenerOperationalControlMatrix,
  apiProductionMetadataListenerRollbackDisablementMatrix,
  apiProductionMetadataListenerSecurityAcceptanceMatrix,
  apiProductionMetadataListenerActivationChecklist,
  apiProductionMetadataListenerAcceptanceCriteriaMatrix,
  apiProductionMetadataListenerActivationReadinessPolicy,
  apiProductionMetadataListenerActivationReadinessSafety,
  apiProductionMetadataListenerEnvironmentReadinessMatrix,
  apiProductionMetadataListenerSecurityControlReadinessMatrix,
  apiProductionMetadataListenerSecurityBoundaryPolicy,
  apiProductionMetadataListenerSecurityBoundarySafety,
  m07SyntheticTaskStateHandlers,
  m07DevSyntheticTaskStateListenerPolicy,
  m07DevSyntheticTaskStateListenerSafety,
  m07DevSyntheticTaskStateRouteDescriptor,
  m07SyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateRuntimeSafety,
  m07SyntheticTaskStateStore,
  m07SyntheticTaskStatePersistenceBlockerRegister,
  m07SyntheticTaskStatePersistenceDecisionRecommendation,
  m07SyntheticTaskStatePersistenceFieldMap,
  m07SyntheticTaskStatePersistenceReadinessPolicy,
  m07SyntheticTaskStatePersistenceReadinessSafety,
  m07SyntheticTaskStatePersistenceRepositoryContract,
  m07SyntheticTaskStateDbRowProjectionPolicy,
  m07SyntheticTaskStateDbRowProjectionSafety,
  m07SyntheticTaskStateDatabasePersistenceDecisionPolicy,
  m07SyntheticTaskStateDatabasePersistenceDecisionSafety,
  m07SyntheticTaskStateDatabasePersistenceDecisionMatrix,
  m07SyntheticTaskStateDatabasePersistenceAcceptanceCriteria,
  m07SyntheticTaskStateDatabaseRepository,
  m07SyntheticTaskStateDatabaseRepositoryPolicy,
  m07SyntheticTaskStateDatabaseRepositorySafety,
  m07SyntheticTaskStateDbSeedResetPolicy,
  m07SyntheticTaskStateDbSeedResetPolicySafety,
  m07SyntheticTaskStateDatabaseAdapterPolicy,
  m07SyntheticTaskStateDatabaseAdapterSafety,
  m07DevSyntheticTaskStateDatabaseListenerPolicy,
  m07DevSyntheticTaskStateDatabaseListenerSafety,
  m07DevSyntheticTaskStateDatabaseRouteDescriptor,
  m07RuntimeTransitionCheckpoints65to69Policy,
  m07RuntimeTransitionCheckpoints65to69Safety,
  m07SyntheticTaskBrowserDbBackedReviewPath,
  m07SyntheticTaskDbAdapterIntegrationPreview,
  m07SyntheticTaskDbBackedDevRoutePilot,
  m07SyntheticTaskDbSchemaDecision,
  m07SyntheticTaskSqlMigrationDecision,
  m04SyntheticWorkflowPersistenceDecisionPolicy,
  m04SyntheticWorkflowPersistenceDecisionSafety,
  m04SyntheticWorkflowDatabaseRepositoryPolicy,
  m04SyntheticWorkflowDatabaseRepositorySafety,
  m04SyntheticEventWorkflowCorrelationDecisionPolicy,
  m04SyntheticEventWorkflowCorrelationDecisionSafety,
  m04SyntheticEventWorkflowCorrelationPreviewPolicy,
  m04SyntheticEventWorkflowCorrelationPreviewSafety,
  m04SyntheticEventWorkflowCorrelationPreviewRows,
  m04EventWorkflowCorrelationPersistenceDecisionPolicy,
  m04EventWorkflowCorrelationPersistenceDecisionSafety,
  m04WorkflowWorkerActivationDecisionPolicy,
  m04WorkflowWorkerActivationDecisionSafety,
  m04DevSyntheticWorkflowStateHardeningPolicy,
  m04DevSyntheticWorkflowStateHardeningSafety,
  m04DevSyntheticWorkflowStateListenerPolicy,
  m04DevSyntheticWorkflowStateListenerSafety,
  m04DevSyntheticWorkflowStateRouteDescriptor,
  m04DevSyntheticWorkflowDatabaseListenerPolicy,
  m04DevSyntheticWorkflowDatabaseListenerSafety,
  m04DevSyntheticWorkflowDatabaseRouteDescriptor,
  devSyntheticEventRuntimeListenerPolicy,
  devSyntheticEventRuntimeListenerSafety,
  devSyntheticEventRuntimeRouteDescriptor,
  devSyntheticEventDatabaseListenerPolicy,
  devSyntheticEventDatabaseListenerSafety,
  devSyntheticEventDatabaseRouteDescriptor,
  syntheticEventCatalogEnforcementPolicy,
  syntheticEventCatalogEnforcementSafety,
  syntheticEventEnvelopePersistenceDecisionPolicy,
  syntheticEventEnvelopePersistenceDecisionSafety,
  syntheticEventEnvelopeDbSchemaDecisionPolicy,
  syntheticEventEnvelopeDbSchemaDecisionSafety,
  syntheticEventEnvelopeSqlMigrationDecisionPolicy,
  syntheticEventEnvelopeSqlMigrationDecisionSafety,
  syntheticEventEnvelopeDatabaseRepositoryPolicy,
  syntheticEventEnvelopeDatabaseRepositorySafety,
  syntheticEventDeadLetterPersistenceDecisionPolicy,
  syntheticEventDeadLetterPersistenceDecisionSafety,
  syntheticEventDeadLetterReplayDecisionPolicy,
  syntheticEventDeadLetterReplayDecisionSafety,
  syntheticEventDeadLetterReplayPreviewSafety,
  syntheticEventReplayJobSchemaDecisionPolicy,
  syntheticEventReplayJobSchemaDecisionSafety,
  syntheticEventReplayPreviewHardeningPolicy,
  syntheticEventReplayPreviewHardeningSafety,
  apiSyntheticRuntimeRbacAuditPredecisionPolicy,
  apiSyntheticRuntimeRbacAuditPredecisionSafety,
  apiDevRouteRbacAuditMetadataHardeningPolicy,
  apiDevRouteRbacAuditMetadataHardeningSafety,
  apiRuntimeTransitionNext20DecisionPackPolicy,
  apiRuntimeTransitionNext20DecisionPackSafety,
  apiRuntimeTransitionNext20DecisionQueue,
  runtimeTransitionCheckpoints73to76Policy,
  runtimeTransitionCheckpoints73to76Safety,
  runtimeTransitionCheckpoints77to81Policy,
  runtimeTransitionCheckpoints77to81Safety,
  runtimeTransitionCheckpoints84to93DecisionMatrix,
  runtimeTransitionCheckpoints84to93Policy,
  runtimeTransitionCheckpoints84to93Safety,
  productionReadinessCheckpoints94to108DecisionMatrix,
  productionReadinessCheckpoints94to108Policy,
  productionReadinessCheckpoints94to108Safety,
  productionReadinessCheckpoints109to123DecisionMatrix,
  productionReadinessCheckpoints109to123Policy,
  productionReadinessCheckpoints109to123Safety,
  productionReadinessCheckpoints124to138DecisionMatrix,
  productionReadinessCheckpoints124to138Policy,
  productionReadinessCheckpoints124to138Safety,
  productionReadinessCheckpoints139to153DecisionMatrix,
  productionReadinessCheckpoints139to153Policy,
  productionReadinessCheckpoints139to153Safety,
  productionReadinessCheckpoints154to163DecisionMatrix,
  productionReadinessCheckpoints154to163Policy,
  productionReadinessCheckpoints154to163Safety,
  apiRbacEnforcementImplementationDecisionPolicy,
  apiRbacEnforcementImplementationDecisionSafety,
  apiRbacEnforcementIdentityReadinessMatrix,
  apiRbacEnforcementPermissionBindingMatrix,
  apiRbacEnforcementDeniedActionDecisionMatrix,
  apiAuditPersistenceImplementationDecisionPolicy,
  apiAuditPersistenceImplementationDecisionSafety,
  apiAuditPersistenceStorageReadinessMatrix,
  apiAuditPersistenceRetentionRedactionMatrix,
  apiAuditPersistenceTenantIsolationMatrix,
  apiAuditPersistenceFailureModeMatrix,
  m04WorkflowDbBackedDevRoutePilot,
  eventEnvelopeDbSchemaDecision,
  eventEnvelopeSqlMigrationDecision,
  eventEnvelopeDbBackedDevRoutePilot,
  eventDeadLetterPersistenceDecision,
  eventReplayJobSchemaDecision,
  eventReplayPreviewHardening,
  eventWorkflowCorrelationPersistenceDecision,
  workflowWorkerActivationDecision,
  apiAuditAccessLogPrerequisiteDecisionPack,
  apiAuditAccessLogPrerequisiteMatrix,
  apiAuthRbacRuntimePrerequisiteDecisionPack,
  apiAuthRbacRuntimePrerequisiteMatrix,
  apiOperationStubs,
  apiRouteDescriptors,
  apiResponseEnvelopeContract,
  apiRuntimeDependencyDecision,
  apiRuntimeDisabledShellSmokeGate,
  apiRuntimeBoundaryContract,
  apiRuntimeReadinessBlocker,
  apiStubSafety,
  apiNonHealthReadOnlyMetadataCandidateMatrix,
  apiNonHealthReadOnlyMetadataSequencingDecision,
  apiRuntimeNextDecisionPacketSafety,
  apiHandlerActivationDependencyMatrix,
  apiHandlerActivationInventory,
  apiHandlerDecisionPackForbiddenRuntimeExports,
  apiHandlerDecisionPackSafety,
  apiHealthHandlerRouterCompatibilityMatrix,
  apiListenerRouterActivationBlockerMatrix,
  apiListenerRouterActivationPolicy,
  apiListenerRouterDecisionPackSafety,
  apiListenerRouterForbiddenRuntimeExports,
  apiOperationFamilyTaxonomy,
  apiOperationRiskTierMatrix,
  apiReadOnlyHealthEndpointDescriptors,
  apiReadOnlyHealthEndpointDescriptorsByOperationId,
  apiReadOnlyHealthEndpointHandlers,
  apiReadOnlyHealthMetadataRuntimePolicy,
  apiReadOnlyHealthMetadataRuntimeSafety,
  apiReadOnlyDashboardEndpointDescriptors,
  apiReadOnlyDashboardEndpointDescriptorsByOperationId,
  apiReadOnlyDashboardEndpointHandlers,
  apiReadOnlyDashboardMetadataRuntimePolicy,
  apiReadOnlyDashboardMetadataRuntimeSafety,
  apiDisabledValidationShellErrorCatalog,
  apiDisabledValidationShellPolicy,
  apiDisabledValidationShellReadinessMatrix,
  apiDisabledValidationShellSafety,
  apiRuntimePhiSafeErrorExpansion,
  recommendedNextApiProductionListenerLane,
  recommendedProductionMetadataListenerActivationDecision,
  recommendedFirstLiveApiExposureLane,
  recommendedFirstEndpointFamily,
  buildApiProductionMetadataListenerActivationReadinessReport,
  buildApiProductionMetadataListenerSecurityBoundaryReport,
  buildApiProductionListenerDecisionPackReport,
  buildApiDevDashboardListenerHardeningReport,
  buildApiDevDashboardListenerRouteCoverageReport,
  buildApiDevDashboardMetadataHttpResponse,
  buildApiDevDashboardMetadataListenerReport,
  buildApiDevCombinedListenerHardeningReport,
  buildApiDevCombinedListenerRouteCoverageReport,
  buildApiDevCombinedMetadataHttpResponse,
  buildApiDevCombinedMetadataListenerReport,
  buildApiDevHealthListenerHardeningReport,
  buildApiDevHealthListenerRouteCoverageReport,
  buildApiRuntimeNextDecisionPacketsReport,
  buildM07DevSyntheticTaskStateHttpResponse,
  buildM07DevSyntheticTaskStateListenerReport,
  buildM07SyntheticTaskStateCandidateRows,
  buildM07SyntheticTaskStateDbRowProjectionReport,
  buildM07SyntheticTaskStateDatabasePersistenceDecisionReport,
  buildM07SyntheticTaskStateDatabaseRepositoryReport,
  buildM07SyntheticTaskStateDbSeedResetReport,
  buildM07SyntheticTaskStateDatabaseAdapterReport,
  buildM07DevSyntheticTaskStateDatabaseHttpResponse,
  buildM07DevSyntheticTaskStateDatabaseListenerReport,
  buildM07RuntimeTransitionCheckpoints65to69Report,
  buildM04SyntheticWorkflowPersistenceDecisionReport,
  buildM04SyntheticWorkflowDatabaseRepositoryReport,
  buildM04SyntheticEventWorkflowCorrelationDecisionReport,
  buildM04SyntheticEventWorkflowCorrelationPreviewReport,
  buildM04EventWorkflowCorrelationPersistenceDecisionReport,
  buildM04WorkflowWorkerActivationDecisionReport,
  buildApiSyntheticRuntimeRbacAuditPredecisionReport,
  buildApiDevRouteRbacAuditMetadataHardeningReport,
  buildApiRuntimeTransitionNext20DecisionPackReport,
  buildRuntimeTransitionCheckpoints84to93Report,
  buildProductionReadinessCheckpoints94to108Report,
  buildProductionReadinessCheckpoints109to123Report,
  buildProductionReadinessCheckpoints124to138Report,
  buildProductionReadinessCheckpoints139to153Report,
  buildProductionReadinessCheckpoints154to163Report,
  buildM04DevSyntheticWorkflowStateHardeningReport,
  buildApiRbacEnforcementImplementationDecisionReport,
  buildApiAuditPersistenceImplementationDecisionReport,
  runM07SyntheticTaskStateDatabaseRollbackProbe,
  buildM04DevSyntheticWorkflowStateHttpResponse,
  buildM04DevSyntheticWorkflowStateListenerReport,
  buildM04DevSyntheticWorkflowDatabaseHttpResponse,
  buildM04DevSyntheticWorkflowDatabaseListenerReport,
  buildDevSyntheticEventRuntimeHttpResponse,
  buildDevSyntheticEventRuntimeListenerReport,
  buildDevSyntheticEventDatabaseHttpResponse,
  buildDevSyntheticEventDatabaseListenerReport,
  buildSyntheticEventCatalogEnforcementReport,
  buildSyntheticEventEnvelopePersistenceDecisionReport,
  buildSyntheticEventEnvelopeDbSchemaDecisionReport,
  buildSyntheticEventEnvelopeSqlMigrationDecisionReport,
  buildSyntheticEventEnvelopeDatabaseRepositoryReport,
  buildSyntheticEventDeadLetterReplayDecisionReport,
  buildSyntheticEventDeadLetterReplayPreviewReport,
  buildSyntheticEventDeadLetterPersistenceDecisionReport,
  buildSyntheticEventReplayJobSchemaDecisionReport,
  buildSyntheticEventReplayPreviewHardeningReport,
  buildM07SyntheticTaskStatePersistenceReadinessReport,
  buildM07SyntheticTaskStateEnvelope,
  buildM07SyntheticTaskStateRuntimeReport,
  buildApiHealthMetadataEnvelope,
  buildApiDashboardMetadataEnvelope,
  buildApiDevHealthMetadataHttpResponse,
  buildApiDevHealthMetadataListenerReport,
  buildApiHandlerDecisionPackReport,
  buildApiListenerRouterDecisionPackReport,
  buildApiReadOnlyHealthRuntimeReport,
  buildApiReadOnlyDashboardRuntimeReport,
  buildApiDisabledValidationShellReport,
  buildApiResponseEnvelopePreview,
  buildApiStubRegistryReport,
  buildRuntimeTransitionCheckpoints73to76Report,
  buildRuntimeTransitionCheckpoints77to81Report,
  createApiDevHealthMetadataListener,
  createApiDevDashboardMetadataListener,
  createApiDevCombinedMetadataListener,
  createM07DevSyntheticTaskStateListener,
  createM07DevSyntheticTaskStateDatabaseListener,
  createM04DevSyntheticWorkflowStateListener,
  createM04DevSyntheticWorkflowDatabaseListener,
  createDevSyntheticEventRuntimeListener,
  createDevSyntheticEventDatabaseListener,
  createDisabledApiRuntimeShell,
  getApiOperationStub,
  getApiOperationStubsForModule,
  getApiRouteDescriptor,
  getApiRouteDescriptorsForPath,
  handleApiHealthMetadataRequest,
  handleApiDashboardMetadataRequest,
  handleM07SyntheticTaskStateRequest,
  handleM07SyntheticTaskStateDatabaseRequest,
  handleM04SyntheticWorkflowDatabaseRequest,
  handleSyntheticEventEnvelopeDatabaseRequest,
  previewM04SyntheticEventWorkflowCorrelation,
  previewM07SyntheticTaskStateDatabaseAdapterCall,
  previewSyntheticEventDeadLetterReplay,
  previewSyntheticEventReplayHardened,
  previewApiRbacEnforcementDecisionInput,
  previewApiAuditPersistenceDecisionInput,
  previewM07SyntheticTaskStateDbRowProjectionInput,
  previewM07SyntheticTaskStatePersistenceInput,
  previewApiGovernanceForOperation,
  previewApiDisabledValidationShell,
  previewApiRequestValidation,
  validateApiHandlerDecisionPack,
  validateApiDevDashboardListenerHardening,
  validateApiDevDashboardMetadataListener,
  validateApiDevCombinedListenerHardening,
  validateApiDevCombinedMetadataListener,
  validateApiProductionListenerDecisionPack,
  validateApiProductionMetadataListenerActivationReadiness,
  validateApiProductionMetadataListenerSecurityBoundary,
  validateApiDevHealthListenerHardening,
  validateApiRuntimeNextDecisionPackets,
  validateM07DevSyntheticTaskStateListener,
  validateM07SyntheticTaskStateDbRowProjection,
  validateM07SyntheticTaskStateDatabasePersistenceDecision,
  validateM07SyntheticTaskStateDatabaseRepository,
  validateM07SyntheticTaskStateDbSeedResetPolicy,
  validateM07SyntheticTaskStateDatabaseAdapter,
  validateM07DevSyntheticTaskStateDatabaseListener,
  validateM07RuntimeTransitionCheckpoints65to69,
  validateM04SyntheticWorkflowPersistenceDecision,
  validateM04SyntheticWorkflowDatabaseRepository,
  validateM04SyntheticEventWorkflowCorrelationDecision,
  validateM04SyntheticEventWorkflowCorrelationPreview,
  validateM04EventWorkflowCorrelationPersistenceDecision,
  validateM04WorkflowWorkerActivationDecision,
  validateApiSyntheticRuntimeRbacAuditPredecision,
  validateApiDevRouteRbacAuditMetadataHardening,
  validateApiRuntimeTransitionNext20DecisionPack,
  validateRuntimeTransitionCheckpoints73to76,
  validateRuntimeTransitionCheckpoints77to81,
  validateRuntimeTransitionCheckpoints84to93,
  validateProductionReadinessCheckpoints94to108,
  validateProductionReadinessCheckpoints109to123,
  validateProductionReadinessCheckpoints124to138,
  validateProductionReadinessCheckpoints139to153,
  validateProductionReadinessCheckpoints154to163,
  validateApiRbacEnforcementImplementationDecision,
  validateApiAuditPersistenceImplementationDecision,
  validateM04DevSyntheticWorkflowStateHardening,
  validateM04DevSyntheticWorkflowStateListener,
  validateM04DevSyntheticWorkflowDatabaseListener,
  validateDevSyntheticEventRuntimeListener,
  validateDevSyntheticEventDatabaseListener,
  validateSyntheticEventCatalogEnforcement,
  validateSyntheticEventEnvelopePersistenceDecision,
  validateSyntheticEventEnvelopeDbSchemaDecision,
  validateSyntheticEventEnvelopeSqlMigrationDecision,
  validateSyntheticEventEnvelopeDatabaseRepository,
  validateSyntheticEventDeadLetterReplayDecision,
  validateSyntheticEventDeadLetterReplayPreview,
  validateSyntheticEventDeadLetterPersistenceDecision,
  validateSyntheticEventReplayJobSchemaDecision,
  validateSyntheticEventReplayPreviewHardening,
  validateM07SyntheticTaskStatePersistenceReadiness,
  validateM07SyntheticTaskStateRuntime,
  validateApiDevHealthMetadataListener,
  validateApiListenerRouterDecisionPack,
  validateApiReadOnlyHealthRuntime,
  validateApiReadOnlyDashboardRuntime,
  validateApiDisabledValidationShell,
  validateApiStubRegistry
} from './index.mjs';
import * as apiExports from './index.mjs';

assert.equal(apiStubSafety.syntheticDataOnly, true);
assert.equal(apiStubSafety.productBehaviorImplemented, false);
assert.equal(apiStubSafety.startsServer, false);
assert.equal(apiStubSafety.implementsRuntimeEndpointHandlers, false);
assert.equal(apiStubSafety.validatesRequests, false);
assert.equal(apiStubSafety.serializesRuntimeResponses, false);
assert.equal(apiStubSafety.enforcesAuthorization, false);
assert.equal(apiStubSafety.enforcesRbac, false);
assert.equal(apiStubSafety.persistsAuditLog, false);
assert.equal(apiStubSafety.performsDatabaseAccess, false);
assert.equal(apiStubSafety.emitsEvents, false);
assert.equal(apiStubSafety.performsWorkflowRouting, false);
assert.equal(apiStubSafety.callsExternalSystems, false);
assert.equal(apiStubSafety.performsWriteback, false);
assert.equal(apiStubSafety.performsClinicalDecisioning, false);
assert.equal(apiStubSafety.performsBillingCodingOrClaimActions, false);
assert.equal(apiStubSafety.performsInfectionControlDecisioning, false);
assert.equal(apiStubSafety.performsAiBehavior, false);

assert.equal(apiResponseEnvelopeContract.sourceGapId, 'SPEC_GAP-0038');
assert.equal(apiResponseEnvelopeContract.sourceGapStatus, 'resolved');
assert.deepEqual(apiResponseEnvelopeContract.fields, [
  'requestId',
  'tenantId',
  'data',
  'warnings',
  'errors',
  'auditRef',
  'permissions'
]);

assert.equal(apiRuntimeReadinessBlocker.specGapId, 'SPEC_GAP-0039');
assert.equal(apiRuntimeReadinessBlocker.status, 'resolved');
assert.equal(apiRuntimeBoundaryContract.sourceGapId, 'SPEC_GAP-0039');
assert.equal(apiRuntimeBoundaryContract.sourceGapStatus, 'resolved');
assert.equal(apiRuntimeBoundaryContract.selectedOption, 'option-1');
assert.equal(apiRuntimeBoundaryContract.sourceBackedDecisions.backendLanguage, 'TypeScript');
assert.equal(apiRuntimeBoundaryContract.sourceBackedDecisions.apiStyle, 'OpenAPI-first');
assert.equal(apiRuntimeBoundaryContract.sourceBackedDecisions.preferredRuntimeModularity, 'NestJS-style');
assert.equal(apiRuntimeBoundaryContract.runtimeServerPackage.primaryPackage, '@nestjs/core');
assert.deepEqual(apiRuntimeBoundaryContract.runtimeServerPackage.companionPackages, [
  '@nestjs/common',
  '@nestjs/platform-express',
  'reflect-metadata',
  'rxjs'
]);
assert.deepEqual(apiRuntimeBoundaryContract.validationLibrary.packages, ['class-validator', 'class-transformer']);
assert.equal(apiRuntimeBoundaryContract.deniedAuthorization.httpStatus, 403);
assert.equal(apiRuntimeBoundaryContract.deniedAuthorization.errorCode, 'AURA_PERMISSION_DENIED');
assert.equal(apiRuntimeBoundaryContract.deniedAuthorization.auditEventName, 'access.denied');
assert.equal(apiRuntimeBoundaryContract.generatedClient.toolchain, 'openapi-typescript');
assert.equal(apiRuntimeBoundaryContract.generatedClient.output, 'packages/api-client/src/generated/aura-openapi.d.ts');
assert.equal(apiRuntimeBoundaryContract.auditPersistence.storageObject, 'aura.audit_log');
assert.equal(apiRuntimeBoundaryContract.idempotencyPolicy.headerName, 'Idempotency-Key');
assert.equal(apiRuntimeBoundaryContract.disabledRuntimeShellApproved, true);
assert.equal(apiRuntimeBoundaryContract.runtimeServerFrameworkSelected, true);
assert.equal(apiRuntimeBoundaryContract.runtimeServerImplemented, false);
assert.equal(apiRuntimeBoundaryContract.executableHandlersBlocked, true);
assert.equal(apiRuntimeBoundaryContract.productRuntimeBehaviorImplemented, false);
assert.equal(apiRuntimeBoundaryContract.productBehaviorImplemented, false);

assert.equal(apiRuntimeDependencyDecision.specGapId, 'SPEC_GAP-0055');
assert.equal(apiRuntimeDependencyDecision.status, 'resolved');
assert.equal(apiRuntimeDependencyDecision.runtimeDependenciesInstalled, false);
assert.equal(apiRuntimeDependencyDecision.startsServer, false);
assert.equal(apiRuntimeDependencyDecision.registersEndpointHandlers, false);
assert.equal(apiRuntimeDependencyDecision.productBehaviorImplemented, false);

assert.equal(apiDisabledRuntimeShell.sourceGapId, 'SPEC_GAP-0056');
assert.equal(apiDisabledRuntimeShell.sourceGapStatus, 'resolved');
assert.equal(apiDisabledRuntimeShell.selectedOption, 'option-1');
assert.equal(apiDisabledRuntimeShell.shellName, 'AURA API disabled runtime shell');
assert.equal(apiDisabledRuntimeShell.bootstrapStatus, 'importable_disabled_shell_only');
assert.equal(apiDisabledRuntimeShell.rootModule, 'AuraApiRuntimeModule');
assert.equal(apiDisabledRuntimeShell.runtimeServerPackage, '@nestjs/core');
assert.deepEqual(apiDisabledRuntimeShell.validationLibrary, ['class-validator', 'class-transformer']);
assert.equal(apiDisabledRuntimeShell.deniedAuthorizationEventName, 'access.denied');
assert.equal(apiDisabledRuntimeShell.auditStorageObject, 'aura.audit_log');
assert.equal(apiDisabledRuntimeShell.idempotencyHeaderName, 'Idempotency-Key');
assert.equal(apiDisabledRuntimeShell.moduleCount, 36);
assert.equal(apiDisabledRuntimeShell.operationCount, 1278);
assert.equal(apiDisabledRuntimeShell.startsServer, false);
assert.equal(apiDisabledRuntimeShell.listensOnPort, false);
assert.equal(apiDisabledRuntimeShell.registersRuntimeHandlers, false);
assert.equal(apiDisabledRuntimeShell.validatesRequests, false);
assert.equal(apiDisabledRuntimeShell.serializesRuntimeResponses, false);
assert.equal(apiDisabledRuntimeShell.generatesApiClients, false);
assert.equal(apiDisabledRuntimeShell.enforcesAuthorization, false);
assert.equal(apiDisabledRuntimeShell.enforcesRbac, false);
assert.equal(apiDisabledRuntimeShell.persistsAuditLog, false);
assert.equal(apiDisabledRuntimeShell.performsDatabaseAccess, false);
assert.equal(apiDisabledRuntimeShell.emitsEvents, false);
assert.equal(apiDisabledRuntimeShell.performsWorkflowRouting, false);
assert.equal(apiDisabledRuntimeShell.callsExternalSystems, false);
assert.equal(apiDisabledRuntimeShell.performsWriteback, false);
assert.equal(apiDisabledRuntimeShell.productBehaviorImplemented, false);
assert.equal(apiDisabledRuntimeShell.moduleSlices.length, 36);
assert.equal(apiDisabledRuntimeShell.moduleSlices.find((moduleSlice) => moduleSlice.moduleId === 'M07')?.operationCount, 39);

const disabledShell = createDisabledApiRuntimeShell();
assert.equal(disabledShell.specGapId, 'SPEC_GAP-0056');
assert.equal(disabledShell.safeToImportInTests, true);
assert.equal(disabledShell.startsServer, false);
assert.equal(disabledShell.registersRuntimeHandlers, false);
assert.equal(disabledShell.productBehaviorImplemented, false);

assert.equal(apiRouteDescriptors.length, 1278);
const healthRouteDescriptor = getApiRouteDescriptor('getApiV61M07Health');
assert.equal(healthRouteDescriptor?.specGapId, 'SPEC_GAP-0057');
assert.equal(healthRouteDescriptor?.operationId, 'getApiV61M07Health');
assert.equal(healthRouteDescriptor?.method, 'GET');
assert.equal(healthRouteDescriptor?.handlerStatus, 'disabled_handler_descriptor_only');
assert.equal(healthRouteDescriptor?.registersRuntimeHandler, false);
assert.equal(healthRouteDescriptor?.productBehaviorImplemented, false);
assert.equal(getApiRouteDescriptor('unknown-operation'), undefined);
assert(getApiRouteDescriptorsForPath('/api/v6.1/m07/health').some((descriptor) => descriptor.operationId === 'getApiV61M07Health'));
assert.deepEqual(getApiRouteDescriptorsForPath('/unknown/path'), []);

const requestPreview = previewApiRequestValidation({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(requestPreview.specGapId, 'SPEC_GAP-0058');
assert.equal(requestPreview.ok, true);
assert.equal(requestPreview.sideEffectFree, true);
assert.equal(requestPreview.validatesLiveRequests, false);
assert.equal(requestPreview.callsEndpointHandlers, false);

const noisyRequestPreview = previewApiRequestValidation({
  operationId: 'patient Jane Doe MRN 123',
  method: 'diagnosis text',
  path: '/secret/token/path'
});
assert.equal(noisyRequestPreview.ok, false);
assert.equal(noisyRequestPreview.operationId, 'unknown_operation');
assert.equal(noisyRequestPreview.method, 'unknown_method');
assert.equal(noisyRequestPreview.path, 'unknown_path');
assert(JSON.stringify(noisyRequestPreview).includes('Jane Doe') === false);
assert(JSON.stringify(noisyRequestPreview).includes('MRN') === false);
assert(JSON.stringify(noisyRequestPreview).includes('/secret/token/path') === false);

const envelopePreview = buildApiResponseEnvelopePreview({
  operationId: 'getApiV61M07Health',
  outcome: 'success',
  requestId: 'request-label-only',
  tenantId: 'tenant-label-only'
});
assert.equal(envelopePreview.specGapId, 'SPEC_GAP-0059');
assert.equal(envelopePreview.sideEffectFree, true);
assert.equal(envelopePreview.serializesRuntimeResponses, false);
assert.deepEqual(envelopePreview.missingFieldLabels, []);
assert.equal(envelopePreview.dataPolicy, 'data payloads are not generated or echoed in this preview');

const governancePreview = previewApiGovernanceForOperation({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(governancePreview.specGapId, 'SPEC_GAP-0060');
assert.equal(governancePreview.sideEffectFree, true);
assert.equal(governancePreview.nonAuthoritative, true);
assert.equal(governancePreview.governancePreviews.authorization, 'not_enforced_preview_only');
assert.equal(governancePreview.enforcesAuthorization, false);
assert.equal(governancePreview.createsAuditRecords, false);
assert.equal(governancePreview.performsIdempotencyDeduplication, false);
assert.equal(governancePreview.productBehaviorImplemented, false);

assert.equal(apiRuntimeDisabledShellSmokeGate.specGapId, 'SPEC_GAP-0061');
assert.equal(apiRuntimeDisabledShellSmokeGate.status, 'resolved');
assert.equal(apiRuntimeDisabledShellSmokeGate.provesNoActiveRoutes, true);
assert.equal(apiRuntimeDisabledShellSmokeGate.startsServer, false);
assert.equal(apiRuntimeDisabledShellSmokeGate.activeRouteCount, 0);
assert.equal(apiRuntimeDisabledShellSmokeGate.productBehaviorImplemented, false);

assert.equal(apiDisabledValidationShellPolicy.status, 'resolved');
assert.deepEqual(apiDisabledValidationShellPolicy.specGapRange, ['SPEC_GAP-0416', 'SPEC_GAP-0435']);
assert.equal(apiDisabledValidationShellPolicy.recommendedLaneSource, 'API_DISABLED_RUNTIME_VALIDATION_SHELL');
assert.equal(apiDisabledValidationShellPolicy.operationDescriptorCount, 1278);
assert.equal(apiDisabledValidationShellPolicy.startsServer, false);
assert.equal(apiDisabledValidationShellPolicy.registersEndpointHandlers, false);
assert.equal(apiDisabledValidationShellPolicy.validatesLiveRequests, false);
assert.equal(apiDisabledValidationShellPolicy.productBehaviorImplemented, false);
assert.equal(apiDisabledValidationShellErrorCatalog.length, 9);
assert(apiDisabledValidationShellErrorCatalog.some((error) => error.code === 'BODY_PAYLOAD_NOT_ACCEPTED_IN_DISABLED_VALIDATION_SHELL'));
assert.equal(apiDisabledValidationShellReadinessMatrix.status, 'passing_side_effect_free_contract');
assert.equal(apiDisabledValidationShellReadinessMatrix.counts.operations, 1278);
assert.equal(apiDisabledValidationShellReadinessMatrix.counts.activeRuntimeHandlers, 0);
assert.equal(apiDisabledValidationShellReadinessMatrix.counts.activeListeners, 0);
assert.equal(apiDisabledValidationShellReadinessMatrix.startsServer, false);
assert.equal(apiDisabledValidationShellReadinessMatrix.performsDatabaseAccess, false);
assert.equal(apiDisabledValidationShellSafety.syntheticDataOnly, true);
for (const [key, value] of Object.entries(apiDisabledValidationShellSafety)) {
  if (key === 'syntheticDataOnly') continue;
  assert.equal(value, false, `${key} must remain false`);
}

const disabledValidationPreview = previewApiDisabledValidationShell({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(disabledValidationPreview.ok, true);
assert.equal(disabledValidationPreview.sideEffectFree, true);
assert.equal(disabledValidationPreview.nonAuthoritative, true);
assert.equal(disabledValidationPreview.descriptorStatus, 'known_descriptor');
assert.equal(disabledValidationPreview.startsServer, false);
assert.equal(disabledValidationPreview.registersEndpointHandlers, false);
assert.equal(disabledValidationPreview.validatesLiveRequests, false);
assert.equal(disabledValidationPreview.productBehaviorImplemented, false);

const noisyDisabledValidationPreview = previewApiDisabledValidationShell({
  operationId: 'patient Jane Doe MRN 123',
  method: 'diagnosis text',
  path: '/secret/token/path',
  headers: { authorization: 'secret token' },
  query: { patient: 'Jane Doe' },
  body: { clinicalText: 'raw clinical text' }
});
const noisyDisabledValidationJson = JSON.stringify(noisyDisabledValidationPreview);
assert.equal(noisyDisabledValidationPreview.ok, false);
assert.equal(noisyDisabledValidationPreview.operationId, 'unknown_operation');
assert.equal(noisyDisabledValidationPreview.suppliedMetadataCounts.headerLabelCount, 1);
assert.equal(noisyDisabledValidationPreview.suppliedMetadataCounts.queryLabelCount, 1);
assert.equal(noisyDisabledValidationPreview.suppliedMetadataCounts.bodyFieldCount, 1);
assert.equal(noisyDisabledValidationJson.includes('Jane Doe'), false);
assert.equal(noisyDisabledValidationJson.includes('MRN'), false);
assert.equal(noisyDisabledValidationJson.includes('secret token'), false);
assert.equal(noisyDisabledValidationJson.includes('raw clinical text'), false);

const disabledValidationReport = buildApiDisabledValidationShellReport();
assert.equal(disabledValidationReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(disabledValidationReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(disabledValidationReport.policy.futureActivationRequiresSpecGap, true);
assert.equal(disabledValidationReport.validPreview.ok, true);
assert.equal(disabledValidationReport.unknownPreview.ok, false);
assert.equal(disabledValidationReport.safety.startsServer, false);

const disabledValidation = validateApiDisabledValidationShell();
assert.equal(disabledValidation.ok, true);
assert.deepEqual(disabledValidation.errors, []);

assert.deepEqual(apiHandlerActivationInventory.specGapRange, ['SPEC_GAP-0436', 'SPEC_GAP-0455']);
assert.equal(apiHandlerActivationInventory.status, 'resolved');
assert.equal(apiHandlerActivationInventory.selectedOption, 'option-1');
assert.equal(apiHandlerActivationInventory.openApiOperationCount, 1278);
assert.equal(apiHandlerActivationInventory.routeDescriptorCount, 1278);
assert.equal(apiHandlerActivationInventory.moduleCount, 36);
assert.equal(apiHandlerActivationInventory.activeHandlerCount, 0);
assert.equal(apiHandlerActivationInventory.activeListenerCount, 0);
assert.equal(apiHandlerActivationInventory.futureActivationRequiresSpecGap, true);
assert.equal(apiHandlerActivationInventory.startsApiServers, false);
assert.equal(apiHandlerActivationInventory.registersEndpointHandlers, false);
assert.equal(apiHandlerActivationInventory.validatesLiveRequests, false);
assert.equal(apiHandlerActivationInventory.performsDatabaseAccess, false);
assert.equal(apiHandlerActivationInventory.productBehaviorImplemented, false);

assert.equal(apiOperationFamilyTaxonomy.length, 1278);
const healthFamilyEntry = apiOperationFamilyTaxonomy.find((operation) => operation.operationId === 'getApiV61M07Health');
assert.equal(healthFamilyEntry?.primaryFamily, 'health_metadata');
assert.deepEqual(healthFamilyEntry?.familyLabels, ['health_metadata']);
assert(healthFamilyEntry?.riskLabels.includes('low_risk_metadata'));
assert.equal(healthFamilyEntry?.riskTier, 'lowest_runtime_risk');
assert.equal(healthFamilyEntry?.registersEndpointHandler, false);
assert.equal(healthFamilyEntry?.validatesLiveRequests, false);
assert.equal(healthFamilyEntry?.productBehaviorImplemented, false);
assert.equal(apiOperationRiskTierMatrix.operationCount, 1278);
assert.equal(apiOperationRiskTierMatrix.activeHandlerCount, 0);
assert(apiOperationRiskTierMatrix.familyLabelCounts.health_metadata > 0);
assert(apiOperationRiskTierMatrix.familyLabelCounts.write_candidate > 0);
assert(apiOperationRiskTierMatrix.riskTierCounts.lowest_runtime_risk > 0);
assert.equal(apiOperationRiskTierMatrix.productBehaviorImplemented, false);

assert.equal(apiHandlerActivationDependencyMatrix.length, 6);
assert(apiHandlerActivationDependencyMatrix.some((dependency) => dependency.dependencyId === 'AUTH_RBAC_ENFORCEMENT'));
assert(apiHandlerActivationDependencyMatrix.some((dependency) => dependency.dependencyId === 'AUDIT_IDEMPOTENCY_PERSISTENCE'));
assert(apiHandlerActivationDependencyMatrix.every((dependency) => dependency.status.includes('future_spec_gap') || dependency.status.includes('metadata_only')));
assert(apiHandlerActivationDependencyMatrix.every((dependency) => dependency.enforcesRbacAbac !== true));
assert(apiHandlerActivationDependencyMatrix.every((dependency) => dependency.createsAuditRecords !== true));
assert(apiHandlerActivationDependencyMatrix.every((dependency) => dependency.performsDatabaseAccess !== true));

assert.equal(recommendedFirstEndpointFamily.familyId, 'READ_ONLY_HEALTH_METADATA_ENDPOINTS');
assert.equal(recommendedFirstEndpointFamily.status, 'recommended_for_future_explicit_spec_gap_only');
assert.equal(recommendedFirstEndpointFamily.recommendationOnly, true);
assert.equal(recommendedFirstEndpointFamily.implementationAuthorized, false);
assert.equal(recommendedFirstEndpointFamily.runtimeHandlerImplemented, false);
assert(recommendedFirstEndpointFamily.candidateOperationCount > 0);
assert(recommendedFirstEndpointFamily.candidateOperations.some((operation) => operation.operationId === 'getApiV61M07Health'));
assert.equal(recommendedFirstEndpointFamily.productBehaviorImplemented, false);

assert.equal(apiRuntimePhiSafeErrorExpansion.specGapId, 'SPEC_GAP-0451');
assert(apiRuntimePhiSafeErrorExpansion.errorCodes.includes('API_HANDLER_NOT_ACTIVATED'));
assert.equal(apiRuntimePhiSafeErrorExpansion.emitsLiveErrors, false);
assert.equal(apiRuntimePhiSafeErrorExpansion.productBehaviorImplemented, false);

for (const forbiddenExportName of apiHandlerDecisionPackForbiddenRuntimeExports) {
  assert.equal(Object.hasOwn(apiExports, forbiddenExportName), false, `${forbiddenExportName} must not be exported`);
}

for (const [key, value] of Object.entries(apiHandlerDecisionPackSafety)) {
  if (key === 'syntheticDataOnly') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const handlerDecisionReport = buildApiHandlerDecisionPackReport();
assert.equal(handlerDecisionReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(handlerDecisionReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(handlerDecisionReport.inventory.status, 'resolved');
assert.equal(handlerDecisionReport.operationFamilyTaxonomy.operationCount, 1278);
assert.equal(handlerDecisionReport.riskTierMatrix.operationCount, 1278);
assert.equal(handlerDecisionReport.recommendedFirstEndpointFamily.implementationAuthorized, false);
assert.deepEqual(handlerDecisionReport.forbiddenRuntimeExportsDetected, []);
assert.equal(handlerDecisionReport.acceptanceTestPack.handlerTestsImplemented, false);
assert.equal(handlerDecisionReport.safety.startsApiServers, false);
assert.equal(handlerDecisionReport.safety.productBehaviorImplemented, false);

const handlerDecisionValidation = validateApiHandlerDecisionPack({
  operationId: 'getApiV61M07Health'
});
assert.equal(handlerDecisionValidation.ok, true);
assert.deepEqual(handlerDecisionValidation.errors, []);
assert.equal(handlerDecisionValidation.inputPreview.operationId, 'getApiV61M07Health');
assert.equal(handlerDecisionValidation.inputPreview.rawInputEchoed, false);

const noisyHandlerDecisionValidation = validateApiHandlerDecisionPack({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw clinical text'
});
const noisyHandlerDecisionJson = JSON.stringify(noisyHandlerDecisionValidation.inputPreview);
assert.equal(noisyHandlerDecisionValidation.ok, true);
assert.equal(noisyHandlerDecisionValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyHandlerDecisionValidation.inputPreview.moduleId, 'unknown_module');
assert.deepEqual(noisyHandlerDecisionValidation.inputPreview.familyLabels, ['unknown_operation']);
assert.equal(noisyHandlerDecisionValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyHandlerDecisionJson.includes('Jane Doe'), false);
assert.equal(noisyHandlerDecisionJson.includes('MRN'), false);
assert.equal(noisyHandlerDecisionJson.includes('raw clinical text'), false);

assert.deepEqual(apiReadOnlyHealthMetadataRuntimePolicy.specGapRange, ['SPEC_GAP-0456', 'SPEC_GAP-0495']);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.status, 'resolved');
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.selectedOption, 'option-1');
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.endpointFamily, 'READ_ONLY_HEALTH_METADATA_ENDPOINTS');
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.healthOperationCount, 36);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.nonHealthOperationCount, 1242);
assert.deepEqual(apiReadOnlyHealthMetadataRuntimePolicy.responseEnvelopeFields, apiResponseEnvelopeContract.fields);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.startsServer, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.listensOnPort, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.registersEndpointHandlers, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.registersNonHealthHandlers, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.enforcesAuthorization, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.enforcesRbac, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.createsAuditRecords, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.persistsAuditRecords, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.performsDatabaseAccess, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.emitsEvents, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.implementsWorkflowRouting, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.performsWriteback, false);
assert.equal(apiReadOnlyHealthMetadataRuntimePolicy.productBehaviorImplemented, false);

assert.equal(apiReadOnlyHealthEndpointDescriptors.length, 36);
assert.equal(Object.keys(apiReadOnlyHealthEndpointHandlers).length, 36);
assert.equal(apiReadOnlyHealthEndpointDescriptorsByOperationId.getApiV61M07Health?.operationId, 'getApiV61M07Health');
assert(apiReadOnlyHealthEndpointDescriptors.every((descriptor) => descriptor.method === 'GET'));
assert(apiReadOnlyHealthEndpointDescriptors.every((descriptor) => descriptor.path.endsWith('/health')));
assert(apiReadOnlyHealthEndpointDescriptors.every((descriptor) => descriptor.handlerImplemented === true));
assert(apiReadOnlyHealthEndpointDescriptors.every((descriptor) => descriptor.registeredInRouter === false));
assert(apiReadOnlyHealthEndpointDescriptors.every((descriptor) => descriptor.productBehaviorImplemented === false));
assert(apiOperationFamilyTaxonomy.filter((operation) => operation.familyLabels.includes('health_metadata')).length === 36);
assert(apiOperationFamilyTaxonomy.filter((operation) => !operation.familyLabels.includes('health_metadata')).length === 1242);

const healthRuntimeResponse = handleApiHealthMetadataRequest({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/health',
  requestId: 'request-label-only',
  tenantId: 'tenant-label-only',
  correlationId: 'correlation-label-only'
});
assert.equal(healthRuntimeResponse.ok, true);
assert.equal(healthRuntimeResponse.sideEffectFree, true);
assert.equal(healthRuntimeResponse.readOnly, true);
assert.equal(healthRuntimeResponse.importOnly, true);
assert.equal(healthRuntimeResponse.operationId, 'getApiV61M07Health');
assert.deepEqual(Object.keys(healthRuntimeResponse.envelope), apiResponseEnvelopeContract.fields);
assert.equal(healthRuntimeResponse.envelope.requestId, 'request_id_provided');
assert.equal(healthRuntimeResponse.envelope.tenantId, 'tenant_id_provided');
assert.equal(healthRuntimeResponse.envelope.data.moduleId, 'M07');
assert.equal(healthRuntimeResponse.envelope.data.operationId, 'getApiV61M07Health');
assert.equal(healthRuntimeResponse.envelope.data.routePath, '/api/v6.1/m07/health');
assert.equal(healthRuntimeResponse.envelope.data.method, 'GET');
assert.equal(healthRuntimeResponse.envelope.data.handlerStatus, 'import_only_read_only_health_metadata_handler');
assert.equal(healthRuntimeResponse.envelope.data.disabledBehaviorFlags.startsServer, false);
assert.equal(healthRuntimeResponse.envelope.data.disabledBehaviorFlags.productBehaviorImplemented, false);
assert.deepEqual(healthRuntimeResponse.envelope.errors, []);
assert.equal(healthRuntimeResponse.envelope.auditRef, 'not_persisted');
assert.equal(healthRuntimeResponse.envelope.permissions.enforcementStatus, 'not_enforced_metadata_only');
assert.equal(healthRuntimeResponse.startsServer, false);
assert.equal(healthRuntimeResponse.registersNonHealthHandlers, false);
assert.equal(healthRuntimeResponse.enforcesAuthorization, false);
assert.equal(healthRuntimeResponse.performsDatabaseAccess, false);
assert.equal(healthRuntimeResponse.productBehaviorImplemented, false);

const directHealthEnvelope = buildApiHealthMetadataEnvelope('getApiV61M07Health');
assert.equal(directHealthEnvelope.data.operationId, 'getApiV61M07Health');
assert.equal(directHealthEnvelope.data.routePath, '/api/v6.1/m07/health');
assert.deepEqual(directHealthEnvelope.errors, []);

const directHandlerResponse = apiReadOnlyHealthEndpointHandlers.getApiV61M07Health?.();
assert.equal(directHandlerResponse?.ok, true);
assert.equal(directHandlerResponse?.envelope.data.operationId, 'getApiV61M07Health');

const wrongMethodHealthResponse = handleApiHealthMetadataRequest({
  operationId: 'getApiV61M07Health',
  method: 'POST',
  path: '/api/v6.1/m07/health'
});
assert.equal(wrongMethodHealthResponse.ok, false);
assert(wrongMethodHealthResponse.envelope.errors.some((error) => error.code === 'METHOD_UNSUPPORTED_FOR_HEALTH_METADATA'));

const wrongPathHealthResponse = handleApiHealthMetadataRequest({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(wrongPathHealthResponse.ok, false);
assert(wrongPathHealthResponse.envelope.errors.some((error) => error.code === 'PATH_UNSUPPORTED_FOR_OPERATION'));

const nonHealthRuntimeResponse = handleApiHealthMetadataRequest({
  operationId: 'getApiV61M07Dashboard',
  method: 'GET',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(nonHealthRuntimeResponse.ok, false);
assert.equal(nonHealthRuntimeResponse.operationId, 'unknown_operation');
assert(nonHealthRuntimeResponse.envelope.errors.some((error) => error.code === 'NON_HEALTH_OPERATION_NOT_ACTIVE'));
assert.equal(nonHealthRuntimeResponse.envelope.data, null);

const noisyHealthRuntimeResponse = handleApiHealthMetadataRequest({
  operationId: 'patient Jane Doe MRN 123',
  method: 'diagnosis text',
  path: '/secret/token/path',
  headers: { authorization: 'secret token' },
  query: { patient: 'Jane Doe' },
  body: { clinicalText: 'raw clinical text' }
});
const noisyHealthRuntimeJson = JSON.stringify(noisyHealthRuntimeResponse);
assert.equal(noisyHealthRuntimeResponse.ok, false);
assert.equal(noisyHealthRuntimeResponse.operationId, 'unknown_operation');
assert.equal(noisyHealthRuntimeResponse.path, 'unknown_path');
assert.equal(noisyHealthRuntimeJson.includes('Jane Doe'), false);
assert.equal(noisyHealthRuntimeJson.includes('MRN'), false);
assert.equal(noisyHealthRuntimeJson.includes('secret token'), false);
assert.equal(noisyHealthRuntimeJson.includes('raw clinical text'), false);
assert.equal(noisyHealthRuntimeJson.includes('/secret/token/path'), false);

for (const descriptor of apiReadOnlyHealthEndpointDescriptors) {
  const handler = apiReadOnlyHealthEndpointHandlers[descriptor.operationId];
  assert.equal(typeof handler, 'function');
  const response = handler();
  assert.equal(response.ok, true);
  assert.equal(response.envelope.data.operationId, descriptor.operationId);
  assert.equal(response.envelope.data.routePath, descriptor.path);
  assert.equal(response.envelope.data.method, 'GET');
  assert.equal(response.envelope.data.disabledBehaviorFlags.productBehaviorImplemented, false);
}

for (const [key, value] of Object.entries(apiReadOnlyHealthMetadataRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'readOnlyHealthHandlersImplemented') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const readOnlyHealthRuntimeReport = buildApiReadOnlyHealthRuntimeReport();
assert.equal(readOnlyHealthRuntimeReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(readOnlyHealthRuntimeReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(readOnlyHealthRuntimeReport.endpointDescriptorCount, 36);
assert.equal(readOnlyHealthRuntimeReport.handlerCount, 36);
assert.equal(readOnlyHealthRuntimeReport.nonHealthOperationCount, 1242);
assert.equal(readOnlyHealthRuntimeReport.knownResponse.ok, true);
assert.equal(readOnlyHealthRuntimeReport.nonHealthResponse.ok, false);
assert.equal(readOnlyHealthRuntimeReport.noisyResponse.ok, false);
assert.deepEqual(readOnlyHealthRuntimeReport.forbiddenRuntimeExportsDetected, []);
assert.equal(readOnlyHealthRuntimeReport.safety.startsServer, false);
assert.equal(readOnlyHealthRuntimeReport.safety.productBehaviorImplemented, false);

const readOnlyHealthRuntimeValidation = validateApiReadOnlyHealthRuntime();
assert.equal(readOnlyHealthRuntimeValidation.ok, true);
assert.deepEqual(readOnlyHealthRuntimeValidation.errors, []);

assert.deepEqual(apiReadOnlyDashboardMetadataRuntimePolicy.specGapRange, ['SPEC_GAP-0656', 'SPEC_GAP-0695']);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.status, 'resolved');
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.selectedOption, 'option-1');
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.endpointFamily, 'READ_ONLY_DASHBOARD_METADATA_ENDPOINTS');
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.dashboardOperationCount, 36);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.healthOperationCount, 36);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.remainingDisabledOperationCount, 1206);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.devListenerDashboardRouteCount, 0);
assert.deepEqual(apiReadOnlyDashboardMetadataRuntimePolicy.responseEnvelopeFields, apiResponseEnvelopeContract.fields);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.startsServer, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.listensOnPort, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.registersRouter, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.registersEndpointHandlers, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.registersDashboardRoutes, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.exposesDashboardEndpoints, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.enforcesAuthorization, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.enforcesRbac, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.createsAuditRecords, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.persistsAuditRecords, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.performsDatabaseAccess, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.emitsEvents, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.implementsWorkflowRouting, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.performsHttpRequests, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.performsWriteback, false);
assert.equal(apiReadOnlyDashboardMetadataRuntimePolicy.productBehaviorImplemented, false);

assert.equal(apiReadOnlyDashboardEndpointDescriptors.length, 36);
assert.equal(Object.keys(apiReadOnlyDashboardEndpointHandlers).length, 36);
assert.equal(apiReadOnlyDashboardEndpointDescriptorsByOperationId.getApiV61M07Dashboard?.operationId, 'getApiV61M07Dashboard');
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.method === 'GET'));
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.path.endsWith('/dashboard')));
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.handlerImplemented === true));
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.registeredInRouter === false));
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.exposedByDevListener === false));
assert(apiReadOnlyDashboardEndpointDescriptors.every((descriptor) => descriptor.productBehaviorImplemented === false));

const dashboardRuntimeResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07Dashboard',
  method: 'GET',
  path: '/api/v6.1/m07/dashboard',
  requestId: 'request-label-only',
  tenantId: 'tenant-label-only',
  correlationId: 'correlation-label-only'
});
assert.equal(dashboardRuntimeResponse.ok, true);
assert.equal(dashboardRuntimeResponse.sideEffectFree, true);
assert.equal(dashboardRuntimeResponse.readOnly, true);
assert.equal(dashboardRuntimeResponse.importOnly, true);
assert.equal(dashboardRuntimeResponse.operationId, 'getApiV61M07Dashboard');
assert.deepEqual(Object.keys(dashboardRuntimeResponse.envelope), apiResponseEnvelopeContract.fields);
assert.equal(dashboardRuntimeResponse.envelope.requestId, 'request_id_provided');
assert.equal(dashboardRuntimeResponse.envelope.tenantId, 'tenant_id_provided');
assert.equal(dashboardRuntimeResponse.envelope.data.moduleId, 'M07');
assert.equal(dashboardRuntimeResponse.envelope.data.operationId, 'getApiV61M07Dashboard');
assert.equal(dashboardRuntimeResponse.envelope.data.routePath, '/api/v6.1/m07/dashboard');
assert.equal(dashboardRuntimeResponse.envelope.data.method, 'GET');
assert.equal(dashboardRuntimeResponse.envelope.data.handlerStatus, 'import_only_read_only_dashboard_metadata_handler');
assert.equal(dashboardRuntimeResponse.envelope.data.dashboardMetadataPolicy, 'static_service_metadata_only');
assert.equal(dashboardRuntimeResponse.envelope.data.disabledBehaviorFlags.startsServer, false);
assert.equal(dashboardRuntimeResponse.envelope.data.disabledBehaviorFlags.exposesDashboardEndpoints, false);
assert.equal(dashboardRuntimeResponse.envelope.data.disabledBehaviorFlags.productBehaviorImplemented, false);
assert.deepEqual(dashboardRuntimeResponse.envelope.errors, []);
assert.equal(dashboardRuntimeResponse.envelope.auditRef, 'not_persisted');
assert.equal(dashboardRuntimeResponse.envelope.permissions.enforcementStatus, 'not_enforced_metadata_only');
assert.equal(dashboardRuntimeResponse.startsServer, false);
assert.equal(dashboardRuntimeResponse.registersDashboardRoutes, false);
assert.equal(dashboardRuntimeResponse.exposesDashboardEndpoints, false);
assert.equal(dashboardRuntimeResponse.enforcesAuthorization, false);
assert.equal(dashboardRuntimeResponse.performsDatabaseAccess, false);
assert.equal(dashboardRuntimeResponse.productBehaviorImplemented, false);

const directDashboardEnvelope = buildApiDashboardMetadataEnvelope('getApiV61M07Dashboard');
assert.equal(directDashboardEnvelope.data.operationId, 'getApiV61M07Dashboard');
assert.equal(directDashboardEnvelope.data.routePath, '/api/v6.1/m07/dashboard');
assert.deepEqual(directDashboardEnvelope.errors, []);

const directDashboardHandlerResponse = apiReadOnlyDashboardEndpointHandlers.getApiV61M07Dashboard?.();
assert.equal(directDashboardHandlerResponse?.ok, true);
assert.equal(directDashboardHandlerResponse?.envelope.data.operationId, 'getApiV61M07Dashboard');

const dashboardWrongMethodResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07Dashboard',
  method: 'POST',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(dashboardWrongMethodResponse.ok, false);
assert(dashboardWrongMethodResponse.envelope.errors.some((error) => error.code === 'METHOD_UNSUPPORTED_FOR_DASHBOARD_METADATA'));

const dashboardWrongPathResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07Dashboard',
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(dashboardWrongPathResponse.ok, false);
assert(dashboardWrongPathResponse.envelope.errors.some((error) => error.code === 'PATH_UNSUPPORTED_FOR_OPERATION'));

const dashboardHealthResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07Health',
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(dashboardHealthResponse.ok, false);
assert.equal(dashboardHealthResponse.operationId, 'unknown_operation');
assert(dashboardHealthResponse.envelope.errors.some((error) => error.code === 'HEALTH_OPERATION_NOT_ACTIVE_FOR_DASHBOARD_METADATA'));

const dashboardAuditResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07Audit',
  method: 'GET',
  path: '/api/v6.1/m07/audit'
});
assert.equal(dashboardAuditResponse.ok, false);
assert(dashboardAuditResponse.envelope.errors.some((error) => error.code === 'AUDIT_OPERATION_NOT_ACTIVE_FOR_DASHBOARD_METADATA'));

const dashboardDetailResponse = handleApiDashboardMetadataRequest({
  operationId: 'getApiV61M07ChartscrubId',
  method: 'GET',
  path: '/api/v6.1/m07/chartscrub/{id}'
});
assert.equal(dashboardDetailResponse.ok, false);
assert(dashboardDetailResponse.envelope.errors.some((error) => error.code === 'DETAIL_OPERATION_NOT_ACTIVE_FOR_DASHBOARD_METADATA'));

const dashboardStateChangingResponse = handleApiDashboardMetadataRequest({
  operationId: 'postApiV61M07Chartscrub',
  method: 'POST',
  path: '/api/v6.1/m07/chartscrub'
});
assert.equal(dashboardStateChangingResponse.ok, false);
assert(
  dashboardStateChangingResponse.envelope.errors.some((error) => error.code === 'STATE_CHANGING_OPERATION_NOT_ACTIVE_FOR_DASHBOARD_METADATA')
);

const noisyDashboardRuntimeResponse = handleApiDashboardMetadataRequest({
  operationId: 'patient Jane Doe MRN 123',
  method: 'diagnosis text',
  path: '/secret/token/path',
  headers: { authorization: 'secret token' },
  query: { patient: 'Jane Doe' },
  params: { patientId: 'external-id-123' },
  cookies: { session: 'secret token' },
  body: { clinicalText: 'raw clinical text' }
});
const noisyDashboardRuntimeJson = JSON.stringify(noisyDashboardRuntimeResponse);
assert.equal(noisyDashboardRuntimeResponse.ok, false);
assert.equal(noisyDashboardRuntimeResponse.operationId, 'unknown_operation');
assert.equal(noisyDashboardRuntimeResponse.path, 'unknown_path');
assert.equal(noisyDashboardRuntimeJson.includes('Jane Doe'), false);
assert.equal(noisyDashboardRuntimeJson.includes('MRN'), false);
assert.equal(noisyDashboardRuntimeJson.includes('secret token'), false);
assert.equal(noisyDashboardRuntimeJson.includes('raw clinical text'), false);
assert.equal(noisyDashboardRuntimeJson.includes('external-id-123'), false);
assert.equal(noisyDashboardRuntimeJson.includes('/secret/token/path'), false);

for (const descriptor of apiReadOnlyDashboardEndpointDescriptors) {
  const handler = apiReadOnlyDashboardEndpointHandlers[descriptor.operationId];
  assert.equal(typeof handler, 'function');
  const response = handler();
  assert.equal(response.ok, true);
  assert.equal(response.envelope.data.operationId, descriptor.operationId);
  assert.equal(response.envelope.data.routePath, descriptor.path);
  assert.equal(response.envelope.data.method, 'GET');
  assert.equal(response.envelope.data.disabledBehaviorFlags.productBehaviorImplemented, false);
}

for (const [key, value] of Object.entries(apiReadOnlyDashboardMetadataRuntimeSafety)) {
  if (key === 'syntheticDataOnly' || key === 'readOnlyDashboardHandlersImplemented') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const readOnlyDashboardRuntimeReport = buildApiReadOnlyDashboardRuntimeReport();
assert.equal(readOnlyDashboardRuntimeReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(readOnlyDashboardRuntimeReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(readOnlyDashboardRuntimeReport.endpointDescriptorCount, 36);
assert.equal(readOnlyDashboardRuntimeReport.handlerCount, 36);
assert.equal(readOnlyDashboardRuntimeReport.exposedDashboardRouteCount, 0);
assert.equal(readOnlyDashboardRuntimeReport.remainingDisabledOperationCount, 1206);
assert.equal(readOnlyDashboardRuntimeReport.knownResponse.ok, true);
assert.equal(readOnlyDashboardRuntimeReport.healthResponse.ok, false);
assert.equal(readOnlyDashboardRuntimeReport.auditResponse.ok, false);
assert.equal(readOnlyDashboardRuntimeReport.detailResponse.ok, false);
assert.equal(readOnlyDashboardRuntimeReport.stateChangingResponse.ok, false);
assert.equal(readOnlyDashboardRuntimeReport.noisyResponse.ok, false);
assert.deepEqual(readOnlyDashboardRuntimeReport.forbiddenRuntimeExportsDetected, []);
assert.equal(readOnlyDashboardRuntimeReport.safety.startsServer, false);
assert.equal(readOnlyDashboardRuntimeReport.safety.exposesDashboardEndpoints, false);
assert.equal(readOnlyDashboardRuntimeReport.safety.productBehaviorImplemented, false);

const readOnlyDashboardRuntimeValidation = validateApiReadOnlyDashboardRuntime();
assert.equal(readOnlyDashboardRuntimeValidation.ok, true);
assert.deepEqual(readOnlyDashboardRuntimeValidation.errors, []);

assert.deepEqual(apiListenerRouterActivationPolicy.specGapRange, ['SPEC_GAP-0496', 'SPEC_GAP-0535']);
assert.equal(apiListenerRouterActivationPolicy.status, 'resolved');
assert.equal(apiListenerRouterActivationPolicy.selectedOption, 'option-1');
assert.equal(apiListenerRouterActivationPolicy.implementation, 'metadata_only_listener_router_decision_pack');
assert.equal(apiListenerRouterActivationPolicy.recommendedFutureLane, 'DEV_ONLY_HEALTH_METADATA_LISTENER');
assert.equal(apiListenerRouterActivationPolicy.recommendationOnly, true);
assert.equal(apiListenerRouterActivationPolicy.implementationAuthorized, false);
assert.equal(apiListenerRouterActivationPolicy.futureActivationRequiresSpecGap, true);
assert.equal(apiListenerRouterActivationPolicy.healthHandlerCount, 36);
assert.equal(apiListenerRouterActivationPolicy.nonHealthOperationCount, 1242);
assert.equal(apiListenerRouterActivationPolicy.sourceBackedOperationCount, 1278);
assert.equal(apiListenerRouterActivationPolicy.activeListenerCount, 0);
assert.equal(apiListenerRouterActivationPolicy.activeRouterCount, 0);
assert.equal(apiListenerRouterActivationPolicy.activeExposedRouteCount, 0);
assert.equal(apiListenerRouterActivationPolicy.startsServer, false);
assert.equal(apiListenerRouterActivationPolicy.listensOnPort, false);
assert.equal(apiListenerRouterActivationPolicy.registersRouter, false);
assert.equal(apiListenerRouterActivationPolicy.registersEndpointHandlers, false);
assert.equal(apiListenerRouterActivationPolicy.exposesHttpEndpoints, false);
assert.equal(apiListenerRouterActivationPolicy.productBehaviorImplemented, false);

assert.equal(apiListenerRouterActivationBlockerMatrix.length, 8);
assert(apiListenerRouterActivationBlockerMatrix.some((blocker) => blocker.blockerId === 'SERVER_BOOTSTRAP_AND_LISTENER'));
assert(apiListenerRouterActivationBlockerMatrix.some((blocker) => blocker.blockerId === 'ROUTER_REGISTRATION_BOUNDARY'));
assert(apiListenerRouterActivationBlockerMatrix.some((blocker) => blocker.blockerId === 'AUTH_RBAC_EXPOSURE_POLICY'));
assert(apiListenerRouterActivationBlockerMatrix.every((blocker) => blocker.implementationAuthorized === false));
assert(apiListenerRouterActivationBlockerMatrix.every((blocker) => blocker.startsServer === false));
assert(apiListenerRouterActivationBlockerMatrix.every((blocker) => blocker.registersRouter === false));
assert(apiListenerRouterActivationBlockerMatrix.every((blocker) => blocker.productBehaviorImplemented === false));

assert.equal(apiHealthHandlerRouterCompatibilityMatrix.length, 36);
const healthRouterCompatibility = apiHealthHandlerRouterCompatibilityMatrix.find(
  (entry) => entry.operationId === 'getApiV61M07Health'
);
assert.equal(healthRouterCompatibility?.moduleId, 'M07');
assert.equal(healthRouterCompatibility?.method, 'GET');
assert.equal(healthRouterCompatibility?.path, '/api/v6.1/m07/health');
assert.equal(healthRouterCompatibility?.futureExposureCandidate, true);
assert.equal(healthRouterCompatibility?.routerCompatibilityStatus, 'compatible_metadata_only_not_registered');
assert.equal(healthRouterCompatibility?.routeRegistrationStatus, 'not_registered_decision_only');
assert.equal(healthRouterCompatibility?.registeredInRouter, false);
assert.equal(healthRouterCompatibility?.exposesHttpEndpoint, false);
assert.equal(healthRouterCompatibility?.startsServer, false);
assert.equal(healthRouterCompatibility?.productBehaviorImplemented, false);
assert(apiHealthHandlerRouterCompatibilityMatrix.every((entry) => entry.registeredInRouter === false));
assert(apiHealthHandlerRouterCompatibilityMatrix.every((entry) => entry.exposesHttpEndpoint === false));

assert.equal(recommendedFirstLiveApiExposureLane.laneId, 'DEV_ONLY_HEALTH_METADATA_LISTENER');
assert.equal(recommendedFirstLiveApiExposureLane.status, 'recommended_for_future_explicit_spec_gap_only');
assert.equal(recommendedFirstLiveApiExposureLane.recommendationOnly, true);
assert.equal(recommendedFirstLiveApiExposureLane.implementationAuthorized, false);
assert.equal(recommendedFirstLiveApiExposureLane.candidateHandlerCount, 36);
assert.equal(recommendedFirstLiveApiExposureLane.excludedNonHealthOperationCount, 1242);
assert.equal(recommendedFirstLiveApiExposureLane.requiredFutureSpecGapBeforeImplementation, true);
assert.equal(recommendedFirstLiveApiExposureLane.startsServer, false);
assert.equal(recommendedFirstLiveApiExposureLane.registersRouter, false);
assert.equal(recommendedFirstLiveApiExposureLane.productBehaviorImplemented, false);

for (const forbiddenExportName of apiListenerRouterForbiddenRuntimeExports) {
  assert.equal(Object.hasOwn(apiExports, forbiddenExportName), false, `${forbiddenExportName} must not be exported`);
}

for (const [key, value] of Object.entries(apiListenerRouterDecisionPackSafety)) {
  if (key === 'syntheticDataOnly' || key === 'readOnlyHealthHandlersRemainImportOnly') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const listenerRouterDecisionPackReport = buildApiListenerRouterDecisionPackReport();
assert.equal(listenerRouterDecisionPackReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(listenerRouterDecisionPackReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(listenerRouterDecisionPackReport.policy.status, 'resolved');
assert.equal(listenerRouterDecisionPackReport.policy.implementationAuthorized, false);
assert.equal(listenerRouterDecisionPackReport.compatibilityCount, 36);
assert.equal(listenerRouterDecisionPackReport.readOnlyHealthRuntimeValidation.ok, true);
assert.equal(listenerRouterDecisionPackReport.readOnlyHealthRuntimeValidation.handlerCount, 36);
assert.equal(listenerRouterDecisionPackReport.readOnlyHealthRuntimeValidation.nonHealthOperationCount, 1242);
assert.deepEqual(listenerRouterDecisionPackReport.forbiddenRuntimeExportsDetected, []);
assert.equal(listenerRouterDecisionPackReport.activeListenerCount, 0);
assert.equal(listenerRouterDecisionPackReport.activeRouterCount, 0);
assert.equal(listenerRouterDecisionPackReport.activeExposedRouteCount, 0);
assert.equal(listenerRouterDecisionPackReport.nonHealthRoutesExposed, 0);
assert.equal(listenerRouterDecisionPackReport.recommendedFirstLiveApiExposureLane.implementationAuthorized, false);
assert.equal(listenerRouterDecisionPackReport.safety.startsServer, false);
assert.equal(listenerRouterDecisionPackReport.safety.productBehaviorImplemented, false);

const listenerRouterValidation = validateApiListenerRouterDecisionPack({
  operationId: 'getApiV61M07Health'
});
assert.equal(listenerRouterValidation.ok, true);
assert.deepEqual(listenerRouterValidation.errors, []);
assert.equal(listenerRouterValidation.inputPreview.operationId, 'getApiV61M07Health');
assert.equal(listenerRouterValidation.inputPreview.moduleId, 'M07');
assert.equal(listenerRouterValidation.inputPreview.routerCompatibilityStatus, 'compatible_metadata_only_not_registered');
assert.equal(listenerRouterValidation.inputPreview.rawInputEchoed, false);

const noisyListenerRouterValidation = validateApiListenerRouterDecisionPack({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw clinical text'
});
const noisyListenerRouterJson = JSON.stringify(noisyListenerRouterValidation.inputPreview);
assert.equal(noisyListenerRouterValidation.ok, true);
assert.equal(noisyListenerRouterValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyListenerRouterValidation.inputPreview.moduleId, 'unknown_module');
assert.equal(noisyListenerRouterValidation.inputPreview.routerCompatibilityStatus, 'not_a_health_route_candidate');
assert.equal(noisyListenerRouterValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyListenerRouterJson.includes('Jane Doe'), false);
assert.equal(noisyListenerRouterJson.includes('MRN'), false);
assert.equal(noisyListenerRouterJson.includes('raw clinical text'), false);

assert.deepEqual(apiDevHealthMetadataListenerPolicy.specGapRange, ['SPEC_GAP-0536', 'SPEC_GAP-0575']);
assert.equal(apiDevHealthMetadataListenerPolicy.status, 'resolved');
assert.equal(apiDevHealthMetadataListenerPolicy.selectedOption, 'option-1');
assert.equal(apiDevHealthMetadataListenerPolicy.implementation, 'dev_only_read_only_health_metadata_listener');
assert.equal(apiDevHealthMetadataListenerPolicy.implementationAuthorizedBySpecGap, true);
assert.equal(apiDevHealthMetadataListenerPolicy.productionExposureAuthorized, false);
assert.equal(apiDevHealthMetadataListenerPolicy.cloudExposureAuthorized, false);
assert.equal(apiDevHealthMetadataListenerPolicy.exposedHealthRouteCount, 36);
assert.equal(apiDevHealthMetadataListenerPolicy.nonHealthRoutesExposed, 0);
assert.equal(apiDevHealthMetadataListenerPolicy.startsServerOnImport, false);
assert.equal(apiDevHealthMetadataListenerPolicy.autoStartsServer, false);
assert.equal(apiDevHealthMetadataListenerPolicy.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(apiDevHealthMetadataListenerPolicy.bindsOnlyLocalhost, true);
assert.equal(apiDevHealthMetadataListenerPolicy.productBehaviorImplemented, false);

assert.equal(apiDevHealthMetadataRouteDescriptors.length, 36);
const devHealthRoute = apiDevHealthMetadataRouteDescriptors.find((route) => route.operationId === 'getApiV61M07Health');
assert.equal(devHealthRoute?.moduleId, 'M07');
assert.equal(devHealthRoute?.path, '/api/v6.1/m07/health');
assert.equal(devHealthRoute?.registeredInDevOnlyRouter, true);
assert.equal(devHealthRoute?.registeredOnImport, false);
assert.equal(devHealthRoute?.exposesHttpEndpointWhenStarted, true);
assert.equal(devHealthRoute?.startsServerOnImport, false);
assert.equal(devHealthRoute?.exposesNonHealthEndpoint, false);
assert.equal(devHealthRoute?.productBehaviorImplemented, false);

const devHealthHttpResponse = buildApiDevHealthMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(devHealthHttpResponse.ok, true);
assert.equal(devHealthHttpResponse.statusCode, 200);
assert.equal(devHealthHttpResponse.operationId, 'getApiV61M07Health');
assert.equal(devHealthHttpResponse.envelope.data.operationId, 'getApiV61M07Health');
assert.equal(devHealthHttpResponse.envelope.auditRef, 'not_persisted');
assert.equal(devHealthHttpResponse.enforcesAuthorization, false);
assert.equal(devHealthHttpResponse.performsDatabaseAccess, false);
assert.equal(devHealthHttpResponse.productBehaviorImplemented, false);

const devHealthWrongMethodResponse = buildApiDevHealthMetadataHttpResponse({
  method: 'POST',
  path: '/api/v6.1/m07/health'
});
assert.equal(devHealthWrongMethodResponse.ok, false);
assert.equal(devHealthWrongMethodResponse.statusCode, 405);
assert(devHealthWrongMethodResponse.envelope.errors.some((error) => error.code === 'DEV_HEALTH_METHOD_NOT_ALLOWED'));

const devHealthUnknownRouteResponse = buildApiDevHealthMetadataHttpResponse({
  method: 'GET',
  path: '/secret/patient/Jane-Doe'
});
const devHealthUnknownRouteJson = JSON.stringify(devHealthUnknownRouteResponse);
assert.equal(devHealthUnknownRouteResponse.ok, false);
assert.equal(devHealthUnknownRouteResponse.statusCode, 404);
assert.equal(devHealthUnknownRouteResponse.path, 'unknown_path');
assert.equal(devHealthUnknownRouteJson.includes('Jane-Doe'), false);
assert.equal(devHealthUnknownRouteJson.includes('/secret/patient'), false);

const devHealthQueryResponse = buildApiDevHealthMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/health',
  hasQuery: true
});
assert.equal(devHealthQueryResponse.ok, false);
assert.equal(devHealthQueryResponse.statusCode, 400);
assert(devHealthQueryResponse.envelope.errors.some((error) => error.code === 'DEV_HEALTH_QUERY_NOT_ACCEPTED'));

for (const [key, value] of Object.entries(apiDevHealthMetadataListenerSafety)) {
  if (
    key === 'syntheticDataOnly' ||
    key === 'devOnlyHealthMetadataListenerImplemented' ||
    key === 'canStartDevOnlyServerWhenExplicitlyCalled' ||
    key === 'bindsOnlyLocalhost'
  ) {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const devHealthListenerReport = buildApiDevHealthMetadataListenerReport();
assert.equal(devHealthListenerReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(devHealthListenerReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(devHealthListenerReport.routeCount, 36);
assert.equal(devHealthListenerReport.nonHealthRoutesExposed, 0);
assert.equal(devHealthListenerReport.validResponse.statusCode, 200);
assert.equal(devHealthListenerReport.wrongMethodResponse.statusCode, 405);
assert.equal(devHealthListenerReport.unknownRouteResponse.statusCode, 404);
assert.equal(devHealthListenerReport.queryResponse.statusCode, 400);
assert.equal(devHealthListenerReport.startsServerOnImport, false);
assert.deepEqual(devHealthListenerReport.forbiddenRuntimeExportsDetected, []);
assert.equal(devHealthListenerReport.safety.productBehaviorImplemented, false);

const devHealthListenerValidation = validateApiDevHealthMetadataListener();
assert.equal(devHealthListenerValidation.ok, true);
assert.deepEqual(devHealthListenerValidation.errors, []);

assert.deepEqual(apiDevHealthListenerHardeningPolicy.specGapRange, ['SPEC_GAP-0576', 'SPEC_GAP-0615']);
assert.equal(apiDevHealthListenerHardeningPolicy.status, 'resolved');
assert.equal(apiDevHealthListenerHardeningPolicy.selectedOption, 'option-1');
assert.equal(apiDevHealthListenerHardeningPolicy.routeCoverageRequired, 'all_36_health_routes');
assert.equal(apiDevHealthListenerHardeningPolicy.lifecycleCoverageRequired, 'idempotent_start_and_close');
assert.equal(apiDevHealthListenerHardeningPolicy.productionExposureAuthorized, false);
assert.equal(apiDevHealthListenerHardeningPolicy.nonHealthEndpointExpansionAuthorized, false);
assert.equal(apiDevHealthListenerHardeningPolicy.productBehaviorImplemented, false);
assert.equal(apiDevHealthListenerProductionExposureBlockers.length, 5);
assert(apiDevHealthListenerProductionExposureBlockers.some((blocker) => blocker.blockerId === 'PRODUCTION_HOST_BINDING'));
assert(apiDevHealthListenerProductionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));

const routeCoverageReport = buildApiDevHealthListenerRouteCoverageReport();
assert.equal(routeCoverageReport.expectedRouteCount, 36);
assert.equal(routeCoverageReport.actualRouteCount, 36);
assert.equal(routeCoverageReport.allRoutesAreGet, true);
assert.equal(routeCoverageReport.allRoutesEndWithHealth, true);
assert.equal(routeCoverageReport.nonHealthRoutesExposed, 0);
assert.equal(routeCoverageReport.routeCoverage.length, 36);
assert(routeCoverageReport.routeCoverage.some((route) => route.operationId === 'getApiV61M07Health'));

const hardeningReport = buildApiDevHealthListenerHardeningReport();
assert.equal(hardeningReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(hardeningReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(hardeningReport.routeCoverage.actualRouteCount, 36);
assert.equal(hardeningReport.listenerValidation.ok, true);
assert.equal(hardeningReport.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(hardeningReport.hostFallbackEvidence.bindsOnlyLocalhost, true);
assert.equal(hardeningReport.lifecycleEvidence.startsServerOnImport, false);
assert.equal(hardeningReport.securityHeaderEvidence['cache-control'], 'no-store');
assert.equal(hardeningReport.securityHeaderEvidence['x-content-type-options'], 'nosniff');
assert(hardeningReport.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(hardeningReport.productBehaviorImplemented, false);

const hardeningValidation = validateApiDevHealthListenerHardening();
assert.equal(hardeningValidation.ok, true);
assert.deepEqual(hardeningValidation.errors, []);

assert.deepEqual(apiDevDashboardMetadataListenerPolicy.specGapRange, ['SPEC_GAP-0696', 'SPEC_GAP-0735']);
assert.equal(apiDevDashboardMetadataListenerPolicy.status, 'resolved');
assert.equal(apiDevDashboardMetadataListenerPolicy.selectedOption, 'option-1');
assert.equal(apiDevDashboardMetadataListenerPolicy.implementation, 'dev_only_read_only_dashboard_metadata_listener');
assert.equal(apiDevDashboardMetadataListenerPolicy.implementationAuthorizedBySpecGap, true);
assert.equal(apiDevDashboardMetadataListenerPolicy.productionExposureAuthorized, false);
assert.equal(apiDevDashboardMetadataListenerPolicy.cloudExposureAuthorized, false);
assert.equal(apiDevDashboardMetadataListenerPolicy.exposedDashboardRouteCount, 36);
assert.equal(apiDevDashboardMetadataListenerPolicy.exposedHealthRouteCount, 0);
assert.equal(apiDevDashboardMetadataListenerPolicy.nonDashboardRoutesExposed, 0);
assert.equal(apiDevDashboardMetadataListenerPolicy.startsServerOnImport, false);
assert.equal(apiDevDashboardMetadataListenerPolicy.autoStartsServer, false);
assert.equal(apiDevDashboardMetadataListenerPolicy.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(apiDevDashboardMetadataListenerPolicy.bindsOnlyLocalhost, true);
assert.equal(apiDevDashboardMetadataListenerPolicy.productBehaviorImplemented, false);

assert.equal(apiDevDashboardMetadataRouteDescriptors.length, 36);
const devDashboardRoute = apiDevDashboardMetadataRouteDescriptors.find((route) => route.operationId === 'getApiV61M07Dashboard');
assert.equal(devDashboardRoute?.moduleId, 'M07');
assert.equal(devDashboardRoute?.path, '/api/v6.1/m07/dashboard');
assert.equal(devDashboardRoute?.registeredInDevOnlyRouter, true);
assert.equal(devDashboardRoute?.registeredOnImport, false);
assert.equal(devDashboardRoute?.exposesHttpEndpointWhenStarted, true);
assert.equal(devDashboardRoute?.exposesDashboardEndpoint, true);
assert.equal(devDashboardRoute?.exposesHealthEndpoint, false);
assert.equal(devDashboardRoute?.exposesNonDashboardEndpoint, false);
assert.equal(devDashboardRoute?.startsServerOnImport, false);
assert.equal(devDashboardRoute?.productBehaviorImplemented, false);

const devDashboardHttpResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(devDashboardHttpResponse.ok, true);
assert.equal(devDashboardHttpResponse.statusCode, 200);
assert.equal(devDashboardHttpResponse.operationId, 'getApiV61M07Dashboard');
assert.equal(devDashboardHttpResponse.envelope.data.operationId, 'getApiV61M07Dashboard');
assert.equal(devDashboardHttpResponse.envelope.auditRef, 'not_persisted');
assert.equal(devDashboardHttpResponse.enforcesAuthorization, false);
assert.equal(devDashboardHttpResponse.performsDatabaseAccess, false);
assert.equal(devDashboardHttpResponse.productBehaviorImplemented, false);

const devDashboardWrongMethodResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'POST',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(devDashboardWrongMethodResponse.ok, false);
assert.equal(devDashboardWrongMethodResponse.statusCode, 405);
assert(
  devDashboardWrongMethodResponse.envelope.errors.some((error) => error.code === 'DEV_DASHBOARD_METHOD_NOT_ALLOWED')
);

const devDashboardHealthRouteResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(devDashboardHealthRouteResponse.ok, false);
assert.equal(devDashboardHealthRouteResponse.statusCode, 404);
assert.equal(devDashboardHealthRouteResponse.operationId, 'unknown_operation');

const devDashboardUnknownRouteResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'GET',
  path: '/secret/patient/Jane-Doe'
});
const devDashboardUnknownRouteJson = JSON.stringify(devDashboardUnknownRouteResponse);
assert.equal(devDashboardUnknownRouteResponse.ok, false);
assert.equal(devDashboardUnknownRouteResponse.statusCode, 404);
assert.equal(devDashboardUnknownRouteResponse.path, 'unknown_path');
assert.equal(devDashboardUnknownRouteJson.includes('Jane-Doe'), false);
assert.equal(devDashboardUnknownRouteJson.includes('/secret/patient'), false);

const devDashboardQueryResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard',
  hasQuery: true
});
assert.equal(devDashboardQueryResponse.ok, false);
assert.equal(devDashboardQueryResponse.statusCode, 400);
assert(devDashboardQueryResponse.envelope.errors.some((error) => error.code === 'DEV_DASHBOARD_QUERY_NOT_ACCEPTED'));

const devDashboardBodyResponse = buildApiDevDashboardMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard',
  hasBody: true
});
assert.equal(devDashboardBodyResponse.ok, false);
assert.equal(devDashboardBodyResponse.statusCode, 400);
assert(devDashboardBodyResponse.envelope.errors.some((error) => error.code === 'DEV_DASHBOARD_BODY_NOT_ACCEPTED'));

for (const [key, value] of Object.entries(apiDevDashboardMetadataListenerSafety)) {
  if (
    key === 'syntheticDataOnly' ||
    key === 'devOnlyDashboardMetadataListenerImplemented' ||
    key === 'canStartDevOnlyServerWhenExplicitlyCalled' ||
    key === 'bindsOnlyLocalhost' ||
    key === 'exposesDashboardEndpointsWhenExplicitlyStarted'
  ) {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const devDashboardListenerReport = buildApiDevDashboardMetadataListenerReport();
assert.equal(devDashboardListenerReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(devDashboardListenerReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(devDashboardListenerReport.routeCount, 36);
assert.equal(devDashboardListenerReport.healthRoutesExposed, 0);
assert.equal(devDashboardListenerReport.nonDashboardRoutesExposed, 0);
assert.equal(devDashboardListenerReport.validResponse.statusCode, 200);
assert.equal(devDashboardListenerReport.wrongMethodResponse.statusCode, 405);
assert.equal(devDashboardListenerReport.healthRouteResponse.statusCode, 404);
assert.equal(devDashboardListenerReport.unknownRouteResponse.statusCode, 404);
assert.equal(devDashboardListenerReport.queryResponse.statusCode, 400);
assert.equal(devDashboardListenerReport.bodyResponse.statusCode, 400);
assert.equal(devDashboardListenerReport.startsServerOnImport, false);
assert.deepEqual(devDashboardListenerReport.forbiddenRuntimeExportsDetected, []);
assert.equal(devDashboardListenerReport.safety.productBehaviorImplemented, false);

const devDashboardListenerValidation = validateApiDevDashboardMetadataListener();
assert.equal(devDashboardListenerValidation.ok, true);
assert.deepEqual(devDashboardListenerValidation.errors, []);

assert.deepEqual(apiDevDashboardListenerHardeningPolicy.specGapRange, ['SPEC_GAP-0696', 'SPEC_GAP-0735']);
assert.equal(apiDevDashboardListenerHardeningPolicy.status, 'resolved');
assert.equal(apiDevDashboardListenerHardeningPolicy.selectedOption, 'option-1');
assert.equal(apiDevDashboardListenerHardeningPolicy.routeCoverageRequired, 'all_36_dashboard_routes');
assert.equal(apiDevDashboardListenerHardeningPolicy.lifecycleCoverageRequired, 'idempotent_start_and_close');
assert.equal(apiDevDashboardListenerHardeningPolicy.productionExposureAuthorized, false);
assert.equal(apiDevDashboardListenerHardeningPolicy.nonDashboardEndpointExpansionAuthorized, false);
assert.equal(apiDevDashboardListenerHardeningPolicy.productBehaviorImplemented, false);
assert.equal(apiDevDashboardListenerProductionExposureBlockers.length, 5);
assert(apiDevDashboardListenerProductionExposureBlockers.some((blocker) => blocker.blockerId === 'PRODUCTION_HOST_BINDING'));
assert(apiDevDashboardListenerProductionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));

const dashboardRouteCoverageReport = buildApiDevDashboardListenerRouteCoverageReport();
assert.equal(dashboardRouteCoverageReport.expectedRouteCount, 36);
assert.equal(dashboardRouteCoverageReport.actualRouteCount, 36);
assert.equal(dashboardRouteCoverageReport.allRoutesAreGet, true);
assert.equal(dashboardRouteCoverageReport.allRoutesEndWithDashboard, true);
assert.equal(dashboardRouteCoverageReport.healthRoutesExposed, 0);
assert.equal(dashboardRouteCoverageReport.nonDashboardRoutesExposed, 0);
assert.equal(dashboardRouteCoverageReport.routeCoverage.length, 36);
assert(dashboardRouteCoverageReport.routeCoverage.some((route) => route.operationId === 'getApiV61M07Dashboard'));

const dashboardHardeningReport = buildApiDevDashboardListenerHardeningReport();
assert.equal(dashboardHardeningReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(dashboardHardeningReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(dashboardHardeningReport.routeCoverage.actualRouteCount, 36);
assert.equal(dashboardHardeningReport.listenerValidation.ok, true);
assert.equal(dashboardHardeningReport.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(dashboardHardeningReport.hostFallbackEvidence.bindsOnlyLocalhost, true);
assert.equal(dashboardHardeningReport.lifecycleEvidence.startsServerOnImport, false);
assert.equal(dashboardHardeningReport.securityHeaderEvidence['cache-control'], 'no-store');
assert.equal(dashboardHardeningReport.securityHeaderEvidence['x-content-type-options'], 'nosniff');
assert(dashboardHardeningReport.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(dashboardHardeningReport.productBehaviorImplemented, false);

const dashboardHardeningValidation = validateApiDevDashboardListenerHardening();
assert.equal(dashboardHardeningValidation.ok, true);
assert.deepEqual(dashboardHardeningValidation.errors, []);

assert.deepEqual(apiDevCombinedMetadataListenerPolicy.specGapRange, ['SPEC_GAP-0736', 'SPEC_GAP-0775']);
assert.equal(apiDevCombinedMetadataListenerPolicy.status, 'resolved');
assert.equal(apiDevCombinedMetadataListenerPolicy.selectedOption, 'option-1');
assert.equal(apiDevCombinedMetadataListenerPolicy.implementation, 'dev_only_combined_health_dashboard_metadata_listener');
assert.equal(apiDevCombinedMetadataListenerPolicy.implementationAuthorizedBySpecGap, true);
assert.equal(apiDevCombinedMetadataListenerPolicy.productionExposureAuthorized, false);
assert.equal(apiDevCombinedMetadataListenerPolicy.cloudExposureAuthorized, false);
assert.equal(apiDevCombinedMetadataListenerPolicy.exposedHealthRouteCount, 36);
assert.equal(apiDevCombinedMetadataListenerPolicy.exposedDashboardRouteCount, 36);
assert.equal(apiDevCombinedMetadataListenerPolicy.combinedRouteCount, 72);
assert.equal(apiDevCombinedMetadataListenerPolicy.nonMetadataRoutesExposed, 0);
assert.equal(apiDevCombinedMetadataListenerPolicy.startsServerOnImport, false);
assert.equal(apiDevCombinedMetadataListenerPolicy.autoStartsServer, false);
assert.equal(apiDevCombinedMetadataListenerPolicy.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(apiDevCombinedMetadataListenerPolicy.bindsOnlyLocalhost, true);
assert.equal(apiDevCombinedMetadataListenerPolicy.productBehaviorImplemented, false);

assert.equal(apiDevCombinedMetadataRouteDescriptors.length, 72);
assert.equal(apiDevCombinedMetadataRouteDescriptors.filter((route) => route.metadataFamily === 'health_metadata').length, 36);
assert.equal(apiDevCombinedMetadataRouteDescriptors.filter((route) => route.metadataFamily === 'dashboard_metadata').length, 36);
const combinedHealthRoute = apiDevCombinedMetadataRouteDescriptors.find((route) => route.operationId === 'getApiV61M07Health');
const combinedDashboardRoute = apiDevCombinedMetadataRouteDescriptors.find((route) => route.operationId === 'getApiV61M07Dashboard');
assert.equal(combinedHealthRoute?.metadataFamily, 'health_metadata');
assert.equal(combinedHealthRoute?.path, '/api/v6.1/m07/health');
assert.equal(combinedHealthRoute?.exposesHealthEndpoint, true);
assert.equal(combinedHealthRoute?.exposesDashboardEndpoint, false);
assert.equal(combinedDashboardRoute?.metadataFamily, 'dashboard_metadata');
assert.equal(combinedDashboardRoute?.path, '/api/v6.1/m07/dashboard');
assert.equal(combinedDashboardRoute?.exposesHealthEndpoint, false);
assert.equal(combinedDashboardRoute?.exposesDashboardEndpoint, true);

const devCombinedHealthResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/health'
});
assert.equal(devCombinedHealthResponse.ok, true);
assert.equal(devCombinedHealthResponse.statusCode, 200);
assert.equal(devCombinedHealthResponse.metadataFamily, 'health_metadata');
assert.equal(devCombinedHealthResponse.envelope.data.operationId, 'getApiV61M07Health');

const devCombinedDashboardResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(devCombinedDashboardResponse.ok, true);
assert.equal(devCombinedDashboardResponse.statusCode, 200);
assert.equal(devCombinedDashboardResponse.metadataFamily, 'dashboard_metadata');
assert.equal(devCombinedDashboardResponse.envelope.data.operationId, 'getApiV61M07Dashboard');
assert.equal(devCombinedDashboardResponse.envelope.auditRef, 'not_persisted');
assert.equal(devCombinedDashboardResponse.enforcesAuthorization, false);
assert.equal(devCombinedDashboardResponse.performsDatabaseAccess, false);
assert.equal(devCombinedDashboardResponse.productBehaviorImplemented, false);

const devCombinedWrongMethodResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'POST',
  path: '/api/v6.1/m07/dashboard'
});
assert.equal(devCombinedWrongMethodResponse.ok, false);
assert.equal(devCombinedWrongMethodResponse.statusCode, 405);
assert(devCombinedWrongMethodResponse.envelope.errors.some((error) => error.code === 'DEV_METADATA_METHOD_NOT_ALLOWED'));

const devCombinedAuditRouteResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/audit'
});
assert.equal(devCombinedAuditRouteResponse.ok, false);
assert.equal(devCombinedAuditRouteResponse.statusCode, 404);

const devCombinedDetailRouteResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/chartscrub/{id}'
});
assert.equal(devCombinedDetailRouteResponse.ok, false);
assert.equal(devCombinedDetailRouteResponse.statusCode, 404);

const devCombinedUnknownRouteResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/secret/patient/Jane-Doe'
});
const devCombinedUnknownRouteJson = JSON.stringify(devCombinedUnknownRouteResponse);
assert.equal(devCombinedUnknownRouteResponse.ok, false);
assert.equal(devCombinedUnknownRouteResponse.statusCode, 404);
assert.equal(devCombinedUnknownRouteResponse.path, 'unknown_path');
assert.equal(devCombinedUnknownRouteJson.includes('Jane-Doe'), false);
assert.equal(devCombinedUnknownRouteJson.includes('/secret/patient'), false);

const devCombinedQueryResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard',
  hasQuery: true
});
assert.equal(devCombinedQueryResponse.ok, false);
assert.equal(devCombinedQueryResponse.statusCode, 400);
assert(devCombinedQueryResponse.envelope.errors.some((error) => error.code === 'DEV_METADATA_QUERY_NOT_ACCEPTED'));

const devCombinedBodyResponse = buildApiDevCombinedMetadataHttpResponse({
  method: 'GET',
  path: '/api/v6.1/m07/dashboard',
  hasBody: true
});
assert.equal(devCombinedBodyResponse.ok, false);
assert.equal(devCombinedBodyResponse.statusCode, 400);
assert(devCombinedBodyResponse.envelope.errors.some((error) => error.code === 'DEV_METADATA_BODY_NOT_ACCEPTED'));

for (const [key, value] of Object.entries(apiDevCombinedMetadataListenerSafety)) {
  if (
    key === 'syntheticDataOnly' ||
    key === 'devOnlyCombinedMetadataListenerImplemented' ||
    key === 'canStartDevOnlyServerWhenExplicitlyCalled' ||
    key === 'bindsOnlyLocalhost' ||
    key === 'exposesHealthEndpointsWhenExplicitlyStarted' ||
    key === 'exposesDashboardEndpointsWhenExplicitlyStarted'
  ) {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const devCombinedListenerReport = buildApiDevCombinedMetadataListenerReport();
assert.equal(devCombinedListenerReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(devCombinedListenerReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(devCombinedListenerReport.routeCount, 72);
assert.equal(devCombinedListenerReport.healthRouteCount, 36);
assert.equal(devCombinedListenerReport.dashboardRouteCount, 36);
assert.equal(devCombinedListenerReport.nonMetadataRoutesExposed, 0);
assert.equal(devCombinedListenerReport.healthResponse.statusCode, 200);
assert.equal(devCombinedListenerReport.dashboardResponse.statusCode, 200);
assert.equal(devCombinedListenerReport.wrongMethodResponse.statusCode, 405);
assert.equal(devCombinedListenerReport.auditRouteResponse.statusCode, 404);
assert.equal(devCombinedListenerReport.detailRouteResponse.statusCode, 404);
assert.equal(devCombinedListenerReport.unknownRouteResponse.statusCode, 404);
assert.equal(devCombinedListenerReport.queryResponse.statusCode, 400);
assert.equal(devCombinedListenerReport.bodyResponse.statusCode, 400);
assert.equal(devCombinedListenerReport.startsServerOnImport, false);
assert.deepEqual(devCombinedListenerReport.forbiddenRuntimeExportsDetected, []);
assert.equal(devCombinedListenerReport.safety.productBehaviorImplemented, false);

const devCombinedListenerValidation = validateApiDevCombinedMetadataListener();
assert.equal(devCombinedListenerValidation.ok, true);
assert.deepEqual(devCombinedListenerValidation.errors, []);

assert.deepEqual(apiDevCombinedListenerHardeningPolicy.specGapRange, ['SPEC_GAP-0736', 'SPEC_GAP-0775']);
assert.equal(apiDevCombinedListenerHardeningPolicy.status, 'resolved');
assert.equal(apiDevCombinedListenerHardeningPolicy.selectedOption, 'option-1');
assert.equal(apiDevCombinedListenerHardeningPolicy.routeCoverageRequired, 'all_36_health_and_all_36_dashboard_routes');
assert.equal(apiDevCombinedListenerHardeningPolicy.lifecycleCoverageRequired, 'idempotent_start_and_close');
assert.equal(apiDevCombinedListenerHardeningPolicy.productionExposureAuthorized, false);
assert.equal(apiDevCombinedListenerHardeningPolicy.auditEndpointExpansionAuthorized, false);
assert.equal(apiDevCombinedListenerHardeningPolicy.stateChangingEndpointExpansionAuthorized, false);
assert.equal(apiDevCombinedListenerHardeningPolicy.productBehaviorImplemented, false);
assert.equal(apiDevCombinedListenerProductionExposureBlockers.length, 5);
assert(apiDevCombinedListenerProductionExposureBlockers.some((blocker) => blocker.blockerId === 'PRODUCTION_HOST_BINDING'));
assert(apiDevCombinedListenerProductionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));

const combinedRouteCoverageReport = buildApiDevCombinedListenerRouteCoverageReport();
assert.equal(combinedRouteCoverageReport.expectedRouteCount, 72);
assert.equal(combinedRouteCoverageReport.actualRouteCount, 72);
assert.equal(combinedRouteCoverageReport.healthRouteCount, 36);
assert.equal(combinedRouteCoverageReport.dashboardRouteCount, 36);
assert.equal(combinedRouteCoverageReport.allRoutesAreGet, true);
assert.equal(combinedRouteCoverageReport.allRoutesAreHealthOrDashboard, true);
assert.equal(combinedRouteCoverageReport.nonMetadataRoutesExposed, 0);
assert.equal(combinedRouteCoverageReport.routeCoverage.length, 72);
assert(combinedRouteCoverageReport.routeCoverage.some((route) => route.operationId === 'getApiV61M07Health'));
assert(combinedRouteCoverageReport.routeCoverage.some((route) => route.operationId === 'getApiV61M07Dashboard'));

const combinedHardeningReport = buildApiDevCombinedListenerHardeningReport();
assert.equal(combinedHardeningReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(combinedHardeningReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(combinedHardeningReport.routeCoverage.actualRouteCount, 72);
assert.equal(combinedHardeningReport.listenerValidation.ok, true);
assert.equal(combinedHardeningReport.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(combinedHardeningReport.hostFallbackEvidence.bindsOnlyLocalhost, true);
assert.equal(combinedHardeningReport.lifecycleEvidence.startsServerOnImport, false);
assert.equal(combinedHardeningReport.securityHeaderEvidence['cache-control'], 'no-store');
assert.equal(combinedHardeningReport.securityHeaderEvidence['x-content-type-options'], 'nosniff');
assert(combinedHardeningReport.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(combinedHardeningReport.productBehaviorImplemented, false);

const combinedHardeningValidation = validateApiDevCombinedListenerHardening();
assert.equal(combinedHardeningValidation.ok, true);
assert.deepEqual(combinedHardeningValidation.errors, []);

assert.deepEqual(apiProductionListenerExposureDecisionPack.specGapRange, ['SPEC_GAP-0776', 'SPEC_GAP-0815']);
assert.equal(apiProductionListenerExposureDecisionPack.status, 'resolved');
assert.equal(apiProductionListenerExposureDecisionPack.selectedOption, 'option-1');
assert.equal(apiProductionListenerExposureDecisionPack.implementation, 'metadata_only_production_listener_exposure_decision_pack');
assert.equal(apiProductionListenerExposureDecisionPack.currentApprovedRuntimeLane, 'DEV_ONLY_COMBINED_HEALTH_DASHBOARD_METADATA_LISTENER');
assert.equal(apiProductionListenerExposureDecisionPack.decisionStatus, 'blocked_until_future_explicit_activation_spec_gap');
assert.equal(apiProductionListenerExposureDecisionPack.implementationAuthorized, false);
assert.equal(apiProductionListenerExposureDecisionPack.requiredFutureSpecGapBeforeImplementation, true);
assert.equal(apiProductionListenerExposureDecisionPack.existingDevCombinedMetadataRouteCount, 72);
assert.equal(apiProductionListenerExposureDecisionPack.productionExposedRouteCount, 0);
assert.equal(apiProductionListenerExposureDecisionPack.cloudExposedRouteCount, 0);
assert.equal(apiProductionListenerExposureDecisionPack.productionCandidateRouteCount, 72);
assert.equal(apiProductionListenerExposureDecisionPack.productionListenerImplemented, false);
assert.equal(apiProductionListenerExposureDecisionPack.exposesProductionEndpoints, false);
assert.equal(apiProductionListenerExposureDecisionPack.productBehaviorImplemented, false);

assert.equal(apiProductionListenerActivationPrerequisiteMatrix.length, 8);
assert(apiProductionListenerActivationPrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'NON_LOCALHOST_BINDING_DECISION'));
assert(apiProductionListenerActivationPrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'AUTH_RBAC_ENFORCEMENT_DEPENDENCY'));
assert(apiProductionListenerActivationPrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'AUDIT_ACCESS_LOG_DEPENDENCY'));
assert(apiProductionListenerActivationPrerequisiteMatrix.every((prerequisite) => prerequisite.currentlySatisfied === false));
assert(apiProductionListenerActivationPrerequisiteMatrix.every((prerequisite) => prerequisite.exposesProductionEndpoints !== true));
assert(apiProductionListenerActivationPrerequisiteMatrix.every((prerequisite) => prerequisite.enforcesAuthorization !== true));
assert(apiProductionListenerActivationPrerequisiteMatrix.every((prerequisite) => prerequisite.persistsAuditRecords !== true));

assert.equal(apiProductionListenerRouteExposureMatrix.length, 72);
assert.equal(apiProductionListenerRouteExposureMatrix.filter((route) => route.metadataFamily === 'health_metadata').length, 36);
assert.equal(apiProductionListenerRouteExposureMatrix.filter((route) => route.metadataFamily === 'dashboard_metadata').length, 36);
assert(apiProductionListenerRouteExposureMatrix.every((route) => route.method === 'GET'));
assert(apiProductionListenerRouteExposureMatrix.every((route) => route.productionExposureStatus === 'blocked_until_future_spec_gap'));
assert(apiProductionListenerRouteExposureMatrix.every((route) => route.productionHandlerImplemented === false));
assert(apiProductionListenerRouteExposureMatrix.every((route) => route.registeredInProductionRouter === false));
assert(apiProductionListenerRouteExposureMatrix.every((route) => route.exposesProductionEndpoint === false));
assert(apiProductionListenerRouteExposureMatrix.some((route) => route.operationId === 'getApiV61M07Health'));
assert(apiProductionListenerRouteExposureMatrix.some((route) => route.operationId === 'getApiV61M07Dashboard'));

assert.equal(apiProductionListenerExposureBlockerRegister.length, 10);
assert(apiProductionListenerExposureBlockerRegister.some((blocker) => blocker.blockerId === 'PRODUCTION_NETWORK_EXPOSURE'));
assert(apiProductionListenerExposureBlockerRegister.some((blocker) => blocker.blockerId === 'AUTH_RBAC_ENFORCEMENT'));
assert(apiProductionListenerExposureBlockerRegister.some((blocker) => blocker.blockerId === 'AUDIT_ACCESS_LOG_PERSISTENCE'));
assert(apiProductionListenerExposureBlockerRegister.every((blocker) => blocker.currentlyAllowed === false));

assert.equal(recommendedNextApiProductionListenerLane.laneId, 'PRODUCTION_METADATA_LISTENER_SECURITY_BOUNDARY');
assert.equal(recommendedNextApiProductionListenerLane.recommendationStatus, 'candidate_for_future_explicit_activation_spec_gap');
assert.equal(recommendedNextApiProductionListenerLane.implementationAuthorized, false);
assert.equal(recommendedNextApiProductionListenerLane.productBehaviorImplemented, false);

for (const [key, value] of Object.entries(apiProductionListenerExposureDecisionSafety)) {
  if (key === 'syntheticDataOnly' || key === 'metadataOnlyDecisionPack' || key === 'preservesDevOnlyListeners') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const productionListenerDecisionPackReport = buildApiProductionListenerDecisionPackReport();
assert.equal(productionListenerDecisionPackReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(productionListenerDecisionPackReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(productionListenerDecisionPackReport.decisionPack.implementationAuthorized, false);
assert.equal(productionListenerDecisionPackReport.routeCoverage.candidateRouteCount, 72);
assert.equal(productionListenerDecisionPackReport.routeCoverage.healthCandidateRouteCount, 36);
assert.equal(productionListenerDecisionPackReport.routeCoverage.dashboardCandidateRouteCount, 36);
assert.equal(productionListenerDecisionPackReport.routeCoverage.productionExposedRouteCount, 0);
assert.equal(productionListenerDecisionPackReport.routeCoverage.productionHandlerImplementedCount, 0);
assert.equal(productionListenerDecisionPackReport.routeCoverage.allCandidatesAreGet, true);
assert.equal(productionListenerDecisionPackReport.routeCoverage.allCandidatesAreMetadataRoutes, true);
assert.equal(productionListenerDecisionPackReport.currentDevListenerEvidence.combinedListenerValidationOk, true);
assert.equal(productionListenerDecisionPackReport.currentDevListenerEvidence.combinedListenerHardeningOk, true);
assert.equal(productionListenerDecisionPackReport.currentDevListenerEvidence.productionExposureAuthorized, false);
assert.equal(productionListenerDecisionPackReport.currentDevListenerEvidence.cloudExposureAuthorized, false);
assert(productionListenerDecisionPackReport.blockerRegister.every((blocker) => blocker.currentlyAllowed === false));
assert.deepEqual(productionListenerDecisionPackReport.forbiddenRuntimeExportsDetected, []);
assert.equal(productionListenerDecisionPackReport.safety.productionListenerImplemented, false);
assert.equal(productionListenerDecisionPackReport.safety.productBehaviorImplemented, false);

const productionListenerDecisionPackValidation = validateApiProductionListenerDecisionPack({
  operationId: 'getApiV61M07Dashboard'
});
assert.equal(productionListenerDecisionPackValidation.ok, true);
assert.deepEqual(productionListenerDecisionPackValidation.errors, []);
assert.equal(productionListenerDecisionPackValidation.inputPreview.operationId, 'getApiV61M07Dashboard');
assert.equal(productionListenerDecisionPackValidation.inputPreview.productionExposureStatus, 'blocked_until_future_spec_gap');
assert.equal(productionListenerDecisionPackValidation.inputPreview.rawInputEchoed, false);

const noisyProductionListenerDecisionPackValidation = validateApiProductionListenerDecisionPack({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw billing text'
});
const noisyProductionListenerDecisionPackJson = JSON.stringify(noisyProductionListenerDecisionPackValidation.inputPreview);
assert.equal(noisyProductionListenerDecisionPackValidation.ok, true);
assert.equal(noisyProductionListenerDecisionPackValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyProductionListenerDecisionPackValidation.inputPreview.moduleId, 'unknown_module');
assert.equal(noisyProductionListenerDecisionPackValidation.inputPreview.productionExposureStatus, 'not_a_production_metadata_candidate');
assert.equal(noisyProductionListenerDecisionPackValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyProductionListenerDecisionPackJson.includes('Jane Doe'), false);
assert.equal(noisyProductionListenerDecisionPackJson.includes('MRN'), false);
assert.equal(noisyProductionListenerDecisionPackJson.includes('raw billing text'), false);

assert.deepEqual(apiProductionMetadataListenerSecurityBoundaryPolicy.specGapRange, ['SPEC_GAP-0816', 'SPEC_GAP-0855']);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.status, 'resolved');
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.selectedOption, 'option-1');
assert.equal(
  apiProductionMetadataListenerSecurityBoundaryPolicy.implementation,
  'metadata_only_production_metadata_listener_security_boundary'
);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.currentDecisionPackStatus, 'resolved');
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.futureLaneId, 'PRODUCTION_METADATA_LISTENER_SECURITY_BOUNDARY');
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.implementationAuthorized, false);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.productionExposureAuthorized, false);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.cloudExposureAuthorized, false);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.candidateRouteCount, 72);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.productionExposedRouteCount, 0);
assert.equal(apiProductionMetadataListenerSecurityBoundaryPolicy.productBehaviorImplemented, false);

assert.equal(apiProductionMetadataListenerHostIngressBoundaryMatrix.length, 6);
assert(apiProductionMetadataListenerHostIngressBoundaryMatrix.some((boundary) => boundary.boundaryId === 'HOST_BINDING'));
assert(apiProductionMetadataListenerHostIngressBoundaryMatrix.some((boundary) => boundary.boundaryId === 'TLS_CERTIFICATE'));
assert(apiProductionMetadataListenerHostIngressBoundaryMatrix.every((boundary) => boundary.currentlyAuthorized === false));
assert(apiProductionMetadataListenerHostIngressBoundaryMatrix.every((boundary) => boundary.exposesProductionEndpoints !== true));

assert.equal(apiProductionMetadataListenerAuthAuditBoundaryMatrix.length, 5);
assert(apiProductionMetadataListenerAuthAuditBoundaryMatrix.some((boundary) => boundary.boundaryId === 'AUTH_POSTURE'));
assert(apiProductionMetadataListenerAuthAuditBoundaryMatrix.some((boundary) => boundary.boundaryId === 'AUDIT_ACCESS_LOG_POSTURE'));
assert(apiProductionMetadataListenerAuthAuditBoundaryMatrix.every((boundary) => boundary.currentlyAuthorized === false));
assert(apiProductionMetadataListenerAuthAuditBoundaryMatrix.every((boundary) => boundary.enforcesAuthorization !== true));
assert(apiProductionMetadataListenerAuthAuditBoundaryMatrix.every((boundary) => boundary.persistsAuditRecords !== true));

assert.equal(apiProductionMetadataListenerOperationalControlMatrix.length, 5);
assert(apiProductionMetadataListenerOperationalControlMatrix.some((control) => control.controlId === 'RATE_LIMIT_POLICY'));
assert(apiProductionMetadataListenerOperationalControlMatrix.some((control) => control.controlId === 'OBSERVABILITY_POLICY'));
assert(apiProductionMetadataListenerOperationalControlMatrix.every((control) => control.currentlyImplemented === false));
assert(apiProductionMetadataListenerOperationalControlMatrix.every((control) => control.evaluatesRateLimits !== true));
assert(apiProductionMetadataListenerOperationalControlMatrix.every((control) => control.emitsTelemetry !== true));

assert.equal(apiProductionMetadataListenerRollbackDisablementMatrix.length, 4);
assert(apiProductionMetadataListenerRollbackDisablementMatrix.some((control) => control.controlId === 'FEATURE_FLAG_DISABLEMENT'));
assert(apiProductionMetadataListenerRollbackDisablementMatrix.some((control) => control.controlId === 'PRODUCTION_READINESS_CLAIM_BOUNDARY'));
assert(apiProductionMetadataListenerRollbackDisablementMatrix.every((control) => control.currentlyImplemented === false));
assert(apiProductionMetadataListenerRollbackDisablementMatrix.every((control) => control.productBehaviorImplemented === false));

assert.equal(apiProductionMetadataListenerSecurityAcceptanceMatrix.length, 7);
assert(apiProductionMetadataListenerSecurityAcceptanceMatrix.every((acceptance) => acceptance.expectedStatus === 'passing_current_metadata'));
assert(apiProductionMetadataListenerSecurityAcceptanceMatrix.every((acceptance) => acceptance.actualValue === acceptance.expectedValue));

for (const [key, value] of Object.entries(apiProductionMetadataListenerSecurityBoundarySafety)) {
  if (key === 'syntheticDataOnly' || key === 'metadataOnlySecurityBoundary') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const productionMetadataSecurityBoundaryReport = buildApiProductionMetadataListenerSecurityBoundaryReport();
assert.equal(productionMetadataSecurityBoundaryReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(productionMetadataSecurityBoundaryReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(productionMetadataSecurityBoundaryReport.policy.implementationAuthorized, false);
assert.equal(productionMetadataSecurityBoundaryReport.policy.productionExposureAuthorized, false);
assert.equal(productionMetadataSecurityBoundaryReport.predecessorDecisionPack.productionExposedRouteCount, 0);
assert.equal(productionMetadataSecurityBoundaryReport.predecessorDecisionPack.cloudExposedRouteCount, 0);
assert.equal(productionMetadataSecurityBoundaryReport.predecessorDecisionPack.candidateRouteCount, 72);
assert(productionMetadataSecurityBoundaryReport.hostIngressBoundaryMatrix.every((boundary) => boundary.currentlyAuthorized === false));
assert(productionMetadataSecurityBoundaryReport.authAuditBoundaryMatrix.every((boundary) => boundary.currentlyAuthorized === false));
assert(productionMetadataSecurityBoundaryReport.operationalControlMatrix.every((control) => control.currentlyImplemented === false));
assert(productionMetadataSecurityBoundaryReport.rollbackDisablementMatrix.every((control) => control.productBehaviorImplemented === false));
assert(
  productionMetadataSecurityBoundaryReport.securityAcceptanceMatrix.every(
    (acceptance) => acceptance.actualValue === acceptance.expectedValue
  )
);
assert(productionMetadataSecurityBoundaryReport.futureActivationBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(productionMetadataSecurityBoundaryReport.recommendation.implementationAuthorized, false);
assert.equal(productionMetadataSecurityBoundaryReport.safety.productionListenerImplemented, false);
assert.equal(productionMetadataSecurityBoundaryReport.safety.productBehaviorImplemented, false);

const productionMetadataSecurityBoundaryValidation = validateApiProductionMetadataListenerSecurityBoundary({
  operationId: 'getApiV61M07Health'
});
assert.equal(productionMetadataSecurityBoundaryValidation.ok, true);
assert.deepEqual(productionMetadataSecurityBoundaryValidation.errors, []);
assert.equal(productionMetadataSecurityBoundaryValidation.inputPreview.operationId, 'getApiV61M07Health');
assert.equal(
  productionMetadataSecurityBoundaryValidation.inputPreview.securityBoundaryStatus,
  'candidate_requires_future_activation_spec_gap'
);
assert.equal(productionMetadataSecurityBoundaryValidation.inputPreview.rawInputEchoed, false);

const noisyProductionMetadataSecurityBoundaryValidation = validateApiProductionMetadataListenerSecurityBoundary({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw clinical text'
});
const noisyProductionMetadataSecurityBoundaryJson = JSON.stringify(noisyProductionMetadataSecurityBoundaryValidation.inputPreview);
assert.equal(noisyProductionMetadataSecurityBoundaryValidation.ok, true);
assert.equal(noisyProductionMetadataSecurityBoundaryValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyProductionMetadataSecurityBoundaryValidation.inputPreview.moduleId, 'unknown_module');
assert.equal(noisyProductionMetadataSecurityBoundaryValidation.inputPreview.securityBoundaryStatus, 'not_a_metadata_listener_candidate');
assert.equal(noisyProductionMetadataSecurityBoundaryValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyProductionMetadataSecurityBoundaryJson.includes('Jane Doe'), false);
assert.equal(noisyProductionMetadataSecurityBoundaryJson.includes('MRN'), false);
assert.equal(noisyProductionMetadataSecurityBoundaryJson.includes('raw clinical text'), false);

assert.deepEqual(apiProductionMetadataListenerActivationReadinessPolicy.specGapRange, ['SPEC_GAP-0856', 'SPEC_GAP-0895']);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.status, 'resolved');
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.selectedOption, 'option-1');
assert.equal(
  apiProductionMetadataListenerActivationReadinessPolicy.implementation,
  'metadata_only_production_metadata_listener_activation_readiness_pack'
);
assert.equal(
  apiProductionMetadataListenerActivationReadinessPolicy.activationReadinessStatus,
  'blocked_until_future_explicit_activation_spec_gap'
);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.implementationAuthorized, false);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.productionExposureAuthorized, false);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.cloudExposureAuthorized, false);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.candidateRouteCount, 72);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.productionExposedRouteCount, 0);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.cloudExposedRouteCount, 0);
assert.equal(apiProductionMetadataListenerActivationReadinessPolicy.productBehaviorImplemented, false);

const activationReadinessSafeStatuses = ['blocked_until_future_spec_gap', 'metadata_only_defined_for_future_review'];
assert.equal(apiProductionMetadataListenerActivationChecklist.length, 10);
assert(apiProductionMetadataListenerActivationChecklist.some((check) => check.checklistId === 'SOURCE_ARTIFACT_LOCK'));
assert(apiProductionMetadataListenerActivationChecklist.some((check) => check.checklistId === 'AUTH_RBAC_DECISION'));
assert(apiProductionMetadataListenerActivationChecklist.some((check) => check.checklistId === 'AUDIT_ACCESS_LOG_DECISION'));
assert(apiProductionMetadataListenerActivationChecklist.every((check) => activationReadinessSafeStatuses.includes(check.status)));
assert(apiProductionMetadataListenerActivationChecklist.every((check) => check.currentlySatisfied === false));

assert.equal(apiProductionMetadataListenerEnvironmentReadinessMatrix.length, 4);
assert(apiProductionMetadataListenerEnvironmentReadinessMatrix.some((environment) => environment.environmentId === 'PRODUCTION'));
assert(
  apiProductionMetadataListenerEnvironmentReadinessMatrix.every((environment) =>
    activationReadinessSafeStatuses.includes(environment.status)
  )
);
assert(apiProductionMetadataListenerEnvironmentReadinessMatrix.every((environment) => environment.productionActivationAllowed === false));
assert(apiProductionMetadataListenerEnvironmentReadinessMatrix.every((environment) => environment.exposesProductionEndpoints !== true));

assert.equal(apiProductionMetadataListenerSecurityControlReadinessMatrix.length, 8);
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.some((control) => control.controlId === 'AUTH_RBAC'));
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.some((control) => control.controlId === 'AUDIT_ACCESS_LOG'));
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.some((control) => control.controlId === 'OBSERVABILITY'));
assert(
  apiProductionMetadataListenerSecurityControlReadinessMatrix.every((control) =>
    activationReadinessSafeStatuses.includes(control.status)
  )
);
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.every((control) => control.exposesProductionEndpoints !== true));
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.every((control) => control.enforcesRbac !== true));
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.every((control) => control.persistsAuditRecords !== true));
assert(apiProductionMetadataListenerSecurityControlReadinessMatrix.every((control) => control.emitsTelemetry !== true));

assert.equal(apiProductionMetadataListenerAcceptanceCriteriaMatrix.length, 8);
assert(
  apiProductionMetadataListenerAcceptanceCriteriaMatrix.every((acceptance) =>
    activationReadinessSafeStatuses.includes(acceptance.status)
  )
);
assert(
  apiProductionMetadataListenerAcceptanceCriteriaMatrix.every(
    (acceptance) => acceptance.actualValue === acceptance.expectedValue
  )
);

assert.equal(
  recommendedProductionMetadataListenerActivationDecision.decisionId,
  'HOLD_FOR_EXPLICIT_PRODUCTION_METADATA_LISTENER_ACTIVATION_SPEC_GAP'
);
assert.equal(recommendedProductionMetadataListenerActivationDecision.recommendationStatus, 'blocked_until_future_spec_gap');
assert.equal(recommendedProductionMetadataListenerActivationDecision.implementationAuthorized, false);
assert.equal(recommendedProductionMetadataListenerActivationDecision.productionExposureAuthorized, false);
assert.equal(recommendedProductionMetadataListenerActivationDecision.cloudExposureAuthorized, false);
assert.equal(recommendedProductionMetadataListenerActivationDecision.productBehaviorImplemented, false);

for (const [key, value] of Object.entries(apiProductionMetadataListenerActivationReadinessSafety)) {
  if (key === 'syntheticDataOnly' || key === 'metadataOnlyActivationReadiness') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const activationReadinessReport = buildApiProductionMetadataListenerActivationReadinessReport();
assert.equal(activationReadinessReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(activationReadinessReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(activationReadinessReport.policy.implementationAuthorized, false);
assert.equal(activationReadinessReport.policy.candidateRouteCount, 72);
assert.equal(activationReadinessReport.routeReadiness.candidateRouteCount, 72);
assert.equal(activationReadinessReport.routeReadiness.healthCandidateRouteCount, 36);
assert.equal(activationReadinessReport.routeReadiness.dashboardCandidateRouteCount, 36);
assert.equal(activationReadinessReport.routeReadiness.productionExposedRouteCount, 0);
assert.equal(activationReadinessReport.routeReadiness.cloudExposedRouteCount, 0);
assert.equal(activationReadinessReport.routeReadiness.productionHandlerImplementedCount, 0);
assert(activationReadinessReport.activationChecklist.every((check) => activationReadinessSafeStatuses.includes(check.status)));
assert(
  activationReadinessReport.environmentReadinessMatrix.every((environment) =>
    activationReadinessSafeStatuses.includes(environment.status)
  )
);
assert(
  activationReadinessReport.securityControlReadinessMatrix.every((control) =>
    activationReadinessSafeStatuses.includes(control.status)
  )
);
assert(
  activationReadinessReport.acceptanceCriteriaMatrix.every((acceptance) =>
    activationReadinessSafeStatuses.includes(acceptance.status)
  )
);
assert(
  activationReadinessReport.acceptanceCriteriaMatrix.every((acceptance) => acceptance.actualValue === acceptance.expectedValue)
);
assert.equal(activationReadinessReport.recommendation.implementationAuthorized, false);
assert.equal(activationReadinessReport.safety.productionListenerImplemented, false);
assert.equal(activationReadinessReport.safety.productBehaviorImplemented, false);

const activationReadinessValidation = validateApiProductionMetadataListenerActivationReadiness({
  operationId: 'getApiV61M07Dashboard'
});
assert.equal(activationReadinessValidation.ok, true);
assert.deepEqual(activationReadinessValidation.errors, []);
assert.equal(activationReadinessValidation.inputPreview.operationId, 'getApiV61M07Dashboard');
assert.equal(
  activationReadinessValidation.inputPreview.activationReadinessStatus,
  'candidate_blocked_until_future_activation_spec_gap'
);
assert.equal(activationReadinessValidation.inputPreview.productionExposureAuthorized, false);
assert.equal(activationReadinessValidation.inputPreview.cloudExposureAuthorized, false);
assert.equal(activationReadinessValidation.inputPreview.rawInputEchoed, false);

const noisyActivationReadinessValidation = validateApiProductionMetadataListenerActivationReadiness({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw billing text'
});
const noisyActivationReadinessJson = JSON.stringify(noisyActivationReadinessValidation.inputPreview);
assert.equal(noisyActivationReadinessValidation.ok, true);
assert.equal(noisyActivationReadinessValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyActivationReadinessValidation.inputPreview.moduleId, 'unknown_module');
assert.equal(
  noisyActivationReadinessValidation.inputPreview.activationReadinessStatus,
  'not_a_production_metadata_listener_candidate'
);
assert.equal(noisyActivationReadinessValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyActivationReadinessJson.includes('Jane Doe'), false);
assert.equal(noisyActivationReadinessJson.includes('MRN'), false);
assert.equal(noisyActivationReadinessJson.includes('raw billing text'), false);

assert.deepEqual(apiNonHealthReadOnlyMetadataSequencingDecision.specGapRange, ['SPEC_GAP-0616', 'SPEC_GAP-0625']);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.status, 'resolved');
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.selectedOption, 'option-1');
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.currentActiveRuntimeLane, 'DEV_ONLY_HEALTH_METADATA_LISTENER');
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.nextLaneStatus, 'decision_packet_only');
assert(apiNonHealthReadOnlyMetadataSequencingDecision.candidateOperationCount > 0);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.activatedDashboardMetadataHandlerCount, 36);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.excludedHealthOperationCount, 36);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.implementationAuthorized, false);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.requiredFutureSpecGapBeforeImplementation, true);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.implementsNonHealthHandlers, false);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.registersNonHealthHandlers, false);
assert.equal(apiNonHealthReadOnlyMetadataSequencingDecision.productBehaviorImplemented, false);
assert.equal(apiNonHealthReadOnlyMetadataCandidateMatrix.length, apiNonHealthReadOnlyMetadataSequencingDecision.candidateOperationCount);
assert(apiNonHealthReadOnlyMetadataCandidateMatrix.every((candidate) => candidate.method === 'GET'));
assert(apiNonHealthReadOnlyMetadataCandidateMatrix.every((candidate) => !candidate.path.endsWith('/health')));
assert.equal(
  apiNonHealthReadOnlyMetadataCandidateMatrix.filter((candidate) => candidate.activationStatus === 'import_only_dashboard_metadata_handler')
    .length,
  36
);
assert(
  apiNonHealthReadOnlyMetadataCandidateMatrix
    .filter((candidate) => candidate.path.endsWith('/dashboard'))
    .every((candidate) => candidate.handlerImplemented === true)
);
assert(
  apiNonHealthReadOnlyMetadataCandidateMatrix
    .filter((candidate) => !candidate.path.endsWith('/dashboard'))
    .every((candidate) => candidate.handlerImplemented === false)
);
assert(apiNonHealthReadOnlyMetadataCandidateMatrix.every((candidate) => candidate.registeredInRouter === false));
assert(apiNonHealthReadOnlyMetadataCandidateMatrix.every((candidate) => candidate.exposedByDevListener === false));
assert(apiNonHealthReadOnlyMetadataCandidateMatrix.some((candidate) => candidate.operationId === 'getApiV61M07Dashboard'));

assert.deepEqual(apiAuthRbacRuntimePrerequisiteDecisionPack.specGapRange, ['SPEC_GAP-0626', 'SPEC_GAP-0635']);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.status, 'resolved');
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.currentStatus, 'blocked_until_future_spec_gap');
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.enforcementAuthorized, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.identityIntegrationAuthorized, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.deniedActionAuditAuthorized, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.breakGlassExecutionAuthorized, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.consentEvaluationAuthorized, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.enforcesAuthorization, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.enforcesRbac, false);
assert.equal(apiAuthRbacRuntimePrerequisiteDecisionPack.deniesRealActions, false);
assert.equal(apiAuthRbacRuntimePrerequisiteMatrix.length, 5);
assert(apiAuthRbacRuntimePrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'IDENTITY_BOUNDARY'));
assert(apiAuthRbacRuntimePrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'PERMISSION_ENFORCEMENT_MATRIX'));
assert(apiAuthRbacRuntimePrerequisiteMatrix.every((prerequisite) => prerequisite.status.includes('future_spec_gap')));
assert(apiAuthRbacRuntimePrerequisiteMatrix.every((prerequisite) => prerequisite.enforcesAuthorization !== true));
assert(apiAuthRbacRuntimePrerequisiteMatrix.every((prerequisite) => prerequisite.enforcesRbac !== true));
assert(apiAuthRbacRuntimePrerequisiteMatrix.every((prerequisite) => prerequisite.createsAuditRecords !== true));

assert.deepEqual(apiAuditAccessLogPrerequisiteDecisionPack.specGapRange, ['SPEC_GAP-0646', 'SPEC_GAP-0655']);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.status, 'resolved');
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.currentStatus, 'blocked_until_future_spec_gap');
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.auditPersistenceAuthorized, false);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.accessLogPersistenceAuthorized, false);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.auditRecordCreationAuthorized, false);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.createsAuditRecords, false);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.persistsAuditRecords, false);
assert.equal(apiAuditAccessLogPrerequisiteDecisionPack.persistsAccessLogs, false);
assert.equal(apiAuditAccessLogPrerequisiteMatrix.length, 5);
assert(apiAuditAccessLogPrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'EVIDENCE_LABELS'));
assert(apiAuditAccessLogPrerequisiteMatrix.some((prerequisite) => prerequisite.prerequisiteId === 'NO_PERSISTENCE_PROOF'));
assert(apiAuditAccessLogPrerequisiteMatrix.every((prerequisite) => prerequisite.createsAuditRecords !== true));
assert(apiAuditAccessLogPrerequisiteMatrix.every((prerequisite) => prerequisite.persistsAuditRecords !== true));
assert(apiAuditAccessLogPrerequisiteMatrix.every((prerequisite) => prerequisite.persistsAccessLogs !== true));

for (const [key, value] of Object.entries(apiRuntimeNextDecisionPacketSafety)) {
  if (key === 'syntheticDataOnly' || key === 'metadataOnlyDecisionPackets') {
    assert.equal(value, true);
  } else {
    assert.equal(value, false, `${key} must remain false`);
  }
}

const runtimeNextDecisionPacketsReport = buildApiRuntimeNextDecisionPacketsReport();
assert.equal(runtimeNextDecisionPacketsReport.sourceHealth.generatedSpecGaps, 0);
assert.equal(runtimeNextDecisionPacketsReport.sourceHealth.productBehaviorImplemented, false);
assert.equal(runtimeNextDecisionPacketsReport.nonHealthReadOnlySequencing.implementationAuthorized, false);
assert.equal(runtimeNextDecisionPacketsReport.nonHealthReadOnlyCandidateCount, apiNonHealthReadOnlyMetadataCandidateMatrix.length);
assert.equal(runtimeNextDecisionPacketsReport.nonHealthReadOnlySequencing.activatedDashboardMetadataHandlerCount, 36);
assert.equal(runtimeNextDecisionPacketsReport.authRbacPrerequisites.enforcementAuthorized, false);
assert.equal(runtimeNextDecisionPacketsReport.auditAccessLogPrerequisites.auditPersistenceAuthorized, false);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.healthHandlerCount, 36);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.dashboardHandlerCount, 36);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.devHealthRouteCount, 36);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.devDashboardRouteCount, 36);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.devCombinedMetadataRouteCount, 72);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.nonHealthRoutesExposed, 0);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.dashboardRoutesExposed, 0);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.dashboardRoutesExposedWhenExplicitlyStarted, 36);
assert.equal(runtimeNextDecisionPacketsReport.currentHealthRuntime.combinedMetadataRoutesExposedWhenExplicitlyStarted, 72);
assert.equal(runtimeNextDecisionPacketsReport.safety.metadataOnlyDecisionPackets, true);
assert.equal(runtimeNextDecisionPacketsReport.safety.productBehaviorImplemented, false);

const runtimeNextDecisionPacketsValidation = validateApiRuntimeNextDecisionPackets({
  operationId: 'getApiV61M07Dashboard'
});
assert.equal(runtimeNextDecisionPacketsValidation.ok, true);
assert.deepEqual(runtimeNextDecisionPacketsValidation.errors, []);
assert.equal(runtimeNextDecisionPacketsValidation.inputPreview.operationId, 'getApiV61M07Dashboard');
assert.equal(runtimeNextDecisionPacketsValidation.inputPreview.sequencingStatus, 'import_only_dashboard_metadata_handler');
assert.equal(runtimeNextDecisionPacketsValidation.inputPreview.rawInputEchoed, false);

const noisyRuntimeNextDecisionPacketsValidation = validateApiRuntimeNextDecisionPackets({
  operationId: 'patient Jane Doe MRN 123',
  payload: 'raw clinical text'
});
const noisyRuntimeNextDecisionPacketsJson = JSON.stringify(noisyRuntimeNextDecisionPacketsValidation.inputPreview);
assert.equal(noisyRuntimeNextDecisionPacketsValidation.ok, true);
assert.equal(noisyRuntimeNextDecisionPacketsValidation.inputPreview.operationId, 'unknown_operation');
assert.equal(noisyRuntimeNextDecisionPacketsValidation.inputPreview.moduleId, 'unknown_module');
assert.equal(noisyRuntimeNextDecisionPacketsValidation.inputPreview.sequencingStatus, 'not_a_non_health_readonly_candidate');
assert.equal(noisyRuntimeNextDecisionPacketsValidation.inputPreview.rawInputEchoed, false);
assert.equal(noisyRuntimeNextDecisionPacketsJson.includes('Jane Doe'), false);
assert.equal(noisyRuntimeNextDecisionPacketsJson.includes('MRN'), false);
assert.equal(noisyRuntimeNextDecisionPacketsJson.includes('raw clinical text'), false);

const fallbackListener = createApiDevHealthMetadataListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackListener.host, '127.0.0.1');
assert.equal(fallbackListener.bindsOnlyLocalhost, true);
assert.equal(fallbackListener.url, null);

const devHealthListener = createApiDevHealthMetadataListener({ port: 0, host: '127.0.0.1' });
assert.equal(devHealthListener.startsServerOnImport, false);
assert.equal(devHealthListener.url, null);
const startedDevHealthListener = await devHealthListener.start();
assert.equal(startedDevHealthListener.ok, true);
assert.equal(startedDevHealthListener.host, '127.0.0.1');
assert.equal(startedDevHealthListener.routeCount, 36);
assert.equal(startedDevHealthListener.productBehaviorImplemented, false);
const startedDevHealthListenerAgain = await devHealthListener.start();
assert.equal(startedDevHealthListenerAgain.ok, true);
assert.equal(startedDevHealthListenerAgain.alreadyStarted, true);
assert.equal(startedDevHealthListenerAgain.url, startedDevHealthListener.url);

try {
  const liveHealthResponse = await fetch(`${startedDevHealthListener.url}/api/v6.1/m07/health`);
  const liveHealthEnvelope = await liveHealthResponse.json();
  assert.equal(liveHealthResponse.status, 200);
  assert.equal(liveHealthResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveHealthResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveHealthEnvelope.data.operationId, 'getApiV61M07Health');
  assert.equal(liveHealthEnvelope.auditRef, 'not_persisted');
  assert.equal(liveHealthEnvelope.permissions.authorizedRolesEnforced, false);

  for (const route of apiDevHealthMetadataRouteDescriptors) {
    const routeResponse = await fetch(`${startedDevHealthListener.url}${route.path}`);
    const routeEnvelope = await routeResponse.json();
    assert.equal(routeResponse.status, 200, `${route.operationId} should return 200`);
    assert.equal(routeEnvelope.data.operationId, route.operationId);
    assert.equal(routeEnvelope.data.routePath, route.path);
    assert.equal(routeEnvelope.auditRef, 'not_persisted');
  }

  const liveWrongMethodResponse = await fetch(`${startedDevHealthListener.url}/api/v6.1/m07/health`, {
    method: 'POST'
  });
  const liveWrongMethodEnvelope = await liveWrongMethodResponse.json();
  assert.equal(liveWrongMethodResponse.status, 405);
  assert(liveWrongMethodEnvelope.errors.some((error) => error.code === 'DEV_HEALTH_METHOD_NOT_ALLOWED'));

  const liveUnknownRouteResponse = await fetch(`${startedDevHealthListener.url}/api/v6.1/m07/patient/Jane-Doe`);
  const liveUnknownRouteEnvelope = await liveUnknownRouteResponse.json();
  const liveUnknownRouteJson = JSON.stringify(liveUnknownRouteEnvelope);
  assert.equal(liveUnknownRouteResponse.status, 404);
  assert.equal(liveUnknownRouteJson.includes('Jane-Doe'), false);

  const liveQueryResponse = await fetch(`${startedDevHealthListener.url}/api/v6.1/m07/health?patient=Jane-Doe`);
  const liveQueryEnvelope = await liveQueryResponse.json();
  const liveQueryJson = JSON.stringify(liveQueryEnvelope);
  assert.equal(liveQueryResponse.status, 400);
  assert(liveQueryEnvelope.errors.some((error) => error.code === 'DEV_HEALTH_QUERY_NOT_ACCEPTED'));
  assert.equal(liveQueryJson.includes('Jane-Doe'), false);
} finally {
  const closeResult = await devHealthListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devHealthListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackDashboardListener = createApiDevDashboardMetadataListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackDashboardListener.host, '127.0.0.1');
assert.equal(fallbackDashboardListener.bindsOnlyLocalhost, true);
assert.equal(fallbackDashboardListener.url, null);

const devDashboardListener = createApiDevDashboardMetadataListener({ port: 0, host: '127.0.0.1' });
assert.equal(devDashboardListener.startsServerOnImport, false);
assert.equal(devDashboardListener.url, null);
const startedDevDashboardListener = await devDashboardListener.start();
assert.equal(startedDevDashboardListener.ok, true);
assert.equal(startedDevDashboardListener.host, '127.0.0.1');
assert.equal(startedDevDashboardListener.routeCount, 36);
assert.equal(startedDevDashboardListener.productBehaviorImplemented, false);
const startedDevDashboardListenerAgain = await devDashboardListener.start();
assert.equal(startedDevDashboardListenerAgain.ok, true);
assert.equal(startedDevDashboardListenerAgain.alreadyStarted, true);
assert.equal(startedDevDashboardListenerAgain.url, startedDevDashboardListener.url);

try {
  const liveDashboardResponse = await fetch(`${startedDevDashboardListener.url}/api/v6.1/m07/dashboard`);
  const liveDashboardEnvelope = await liveDashboardResponse.json();
  assert.equal(liveDashboardResponse.status, 200);
  assert.equal(liveDashboardResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveDashboardResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveDashboardEnvelope.data.operationId, 'getApiV61M07Dashboard');
  assert.equal(liveDashboardEnvelope.auditRef, 'not_persisted');
  assert.equal(liveDashboardEnvelope.permissions.authorizedRolesEnforced, false);

  for (const route of apiDevDashboardMetadataRouteDescriptors) {
    const routeResponse = await fetch(`${startedDevDashboardListener.url}${route.path}`);
    const routeEnvelope = await routeResponse.json();
    assert.equal(routeResponse.status, 200, `${route.operationId} should return 200`);
    assert.equal(routeEnvelope.data.operationId, route.operationId);
    assert.equal(routeEnvelope.data.routePath, route.path);
    assert.equal(routeEnvelope.auditRef, 'not_persisted');
  }

  const liveDashboardHealthResponse = await fetch(`${startedDevDashboardListener.url}/api/v6.1/m07/health`);
  const liveDashboardHealthEnvelope = await liveDashboardHealthResponse.json();
  assert.equal(liveDashboardHealthResponse.status, 404);
  assert(liveDashboardHealthEnvelope.errors.some((error) => error.code === 'DEV_DASHBOARD_ROUTE_NOT_FOUND'));

  const liveDashboardWrongMethodResponse = await fetch(`${startedDevDashboardListener.url}/api/v6.1/m07/dashboard`, {
    method: 'POST'
  });
  const liveDashboardWrongMethodEnvelope = await liveDashboardWrongMethodResponse.json();
  assert.equal(liveDashboardWrongMethodResponse.status, 405);
  assert(liveDashboardWrongMethodEnvelope.errors.some((error) => error.code === 'DEV_DASHBOARD_METHOD_NOT_ALLOWED'));

  const liveDashboardUnknownRouteResponse = await fetch(`${startedDevDashboardListener.url}/api/v6.1/m07/patient/Jane-Doe`);
  const liveDashboardUnknownRouteEnvelope = await liveDashboardUnknownRouteResponse.json();
  const liveDashboardUnknownRouteJson = JSON.stringify(liveDashboardUnknownRouteEnvelope);
  assert.equal(liveDashboardUnknownRouteResponse.status, 404);
  assert.equal(liveDashboardUnknownRouteJson.includes('Jane-Doe'), false);

  const liveDashboardQueryResponse = await fetch(`${startedDevDashboardListener.url}/api/v6.1/m07/dashboard?patient=Jane-Doe`);
  const liveDashboardQueryEnvelope = await liveDashboardQueryResponse.json();
  const liveDashboardQueryJson = JSON.stringify(liveDashboardQueryEnvelope);
  assert.equal(liveDashboardQueryResponse.status, 400);
  assert(liveDashboardQueryEnvelope.errors.some((error) => error.code === 'DEV_DASHBOARD_QUERY_NOT_ACCEPTED'));
  assert.equal(liveDashboardQueryJson.includes('Jane-Doe'), false);
} finally {
  const closeResult = await devDashboardListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devDashboardListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackCombinedListener = createApiDevCombinedMetadataListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackCombinedListener.host, '127.0.0.1');
assert.equal(fallbackCombinedListener.bindsOnlyLocalhost, true);
assert.equal(fallbackCombinedListener.url, null);

const devCombinedListener = createApiDevCombinedMetadataListener({ port: 0, host: '127.0.0.1' });
assert.equal(devCombinedListener.startsServerOnImport, false);
assert.equal(devCombinedListener.url, null);
const startedDevCombinedListener = await devCombinedListener.start();
assert.equal(startedDevCombinedListener.ok, true);
assert.equal(startedDevCombinedListener.host, '127.0.0.1');
assert.equal(startedDevCombinedListener.routeCount, 72);
assert.equal(startedDevCombinedListener.productBehaviorImplemented, false);
const startedDevCombinedListenerAgain = await devCombinedListener.start();
assert.equal(startedDevCombinedListenerAgain.ok, true);
assert.equal(startedDevCombinedListenerAgain.alreadyStarted, true);
assert.equal(startedDevCombinedListenerAgain.url, startedDevCombinedListener.url);

try {
  const liveCombinedHealthResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/health`);
  const liveCombinedHealthEnvelope = await liveCombinedHealthResponse.json();
  assert.equal(liveCombinedHealthResponse.status, 200);
  assert.equal(liveCombinedHealthResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveCombinedHealthResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveCombinedHealthEnvelope.data.operationId, 'getApiV61M07Health');
  assert.equal(liveCombinedHealthEnvelope.auditRef, 'not_persisted');

  const liveCombinedDashboardResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/dashboard`);
  const liveCombinedDashboardEnvelope = await liveCombinedDashboardResponse.json();
  assert.equal(liveCombinedDashboardResponse.status, 200);
  assert.equal(liveCombinedDashboardResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveCombinedDashboardResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveCombinedDashboardEnvelope.data.operationId, 'getApiV61M07Dashboard');
  assert.equal(liveCombinedDashboardEnvelope.auditRef, 'not_persisted');
  assert.equal(liveCombinedDashboardEnvelope.permissions.authorizedRolesEnforced, false);

  for (const route of apiDevCombinedMetadataRouteDescriptors) {
    const routeResponse = await fetch(`${startedDevCombinedListener.url}${route.path}`);
    const routeEnvelope = await routeResponse.json();
    assert.equal(routeResponse.status, 200, `${route.operationId} should return 200`);
    assert.equal(routeEnvelope.data.operationId, route.operationId);
    assert.equal(routeEnvelope.data.routePath, route.path);
    assert.equal(routeEnvelope.auditRef, 'not_persisted');
  }

  const liveCombinedAuditResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/audit`);
  const liveCombinedAuditEnvelope = await liveCombinedAuditResponse.json();
  assert.equal(liveCombinedAuditResponse.status, 404);
  assert(liveCombinedAuditEnvelope.errors.some((error) => error.code === 'DEV_METADATA_ROUTE_NOT_FOUND'));

  const liveCombinedWrongMethodResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/dashboard`, {
    method: 'POST'
  });
  const liveCombinedWrongMethodEnvelope = await liveCombinedWrongMethodResponse.json();
  assert.equal(liveCombinedWrongMethodResponse.status, 405);
  assert(liveCombinedWrongMethodEnvelope.errors.some((error) => error.code === 'DEV_METADATA_METHOD_NOT_ALLOWED'));

  const liveCombinedUnknownRouteResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/patient/Jane-Doe`);
  const liveCombinedUnknownRouteEnvelope = await liveCombinedUnknownRouteResponse.json();
  const liveCombinedUnknownRouteJson = JSON.stringify(liveCombinedUnknownRouteEnvelope);
  assert.equal(liveCombinedUnknownRouteResponse.status, 404);
  assert.equal(liveCombinedUnknownRouteJson.includes('Jane-Doe'), false);

  const liveCombinedQueryResponse = await fetch(`${startedDevCombinedListener.url}/api/v6.1/m07/dashboard?patient=Jane-Doe`);
  const liveCombinedQueryEnvelope = await liveCombinedQueryResponse.json();
  const liveCombinedQueryJson = JSON.stringify(liveCombinedQueryEnvelope);
  assert.equal(liveCombinedQueryResponse.status, 400);
  assert(liveCombinedQueryEnvelope.errors.some((error) => error.code === 'DEV_METADATA_QUERY_NOT_ACCEPTED'));
  assert.equal(liveCombinedQueryJson.includes('Jane-Doe'), false);
} finally {
  const closeResult = await devCombinedListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devCombinedListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackM07TaskStateListener = createM07DevSyntheticTaskStateListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackM07TaskStateListener.host, '127.0.0.1');
assert.equal(fallbackM07TaskStateListener.bindsOnlyLocalhost, true);
assert.equal(fallbackM07TaskStateListener.url, null);

const devM07TaskStateListener = createM07DevSyntheticTaskStateListener({ port: 0, host: '127.0.0.1' });
assert.equal(devM07TaskStateListener.startsServerOnImport, false);
assert.equal(devM07TaskStateListener.url, null);
const startedDevM07TaskStateListener = await devM07TaskStateListener.start();
assert.equal(startedDevM07TaskStateListener.ok, true);
assert.equal(startedDevM07TaskStateListener.host, '127.0.0.1');
assert.equal(startedDevM07TaskStateListener.routeCount, 1);
assert.equal(startedDevM07TaskStateListener.productBehaviorImplemented, false);
const startedDevM07TaskStateListenerAgain = await devM07TaskStateListener.start();
assert.equal(startedDevM07TaskStateListenerAgain.ok, true);
assert.equal(startedDevM07TaskStateListenerAgain.alreadyStarted, true);
assert.equal(startedDevM07TaskStateListenerAgain.url, startedDevM07TaskStateListener.url);

try {
  const liveTaskReadResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`);
  const liveTaskReadEnvelope = await liveTaskReadResponse.json();
  assert.equal(liveTaskReadResponse.status, 200);
  assert.equal(liveTaskReadResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveTaskReadResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveTaskReadEnvelope.data.taskCount, 5);
  assert.equal(liveTaskReadEnvelope.auditRef, 'not_persisted');
  assert.equal(liveTaskReadEnvelope.permissions.enforcesRbac, false);

  const liveTaskMarkResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      requestId: 'live-task-state-review'
    })
  });
  const liveTaskMarkEnvelope = await liveTaskMarkResponse.json();
  assert.equal(liveTaskMarkResponse.status, 200);
  assert.equal(liveTaskMarkEnvelope.data.reviewedTaskCount >= 1, true);
  assert.equal(liveTaskMarkEnvelope.auditRef, 'not_persisted');

  const liveTaskMarkRepeatResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      requestId: 'live-task-state-review-repeat'
    })
  });
  const liveTaskMarkRepeatEnvelope = await liveTaskMarkRepeatResponse.json();
  assert.equal(liveTaskMarkRepeatResponse.status, 200);
  assert.equal(
    liveTaskMarkRepeatEnvelope.data.taskStates.filter((taskState) => taskState.reviewed && taskState.taskKey === 'synthetic-task-a').length,
    1
  );

  const liveTaskUnknownResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'Patient Jane Doe MRN 123',
      requestId: 'unsafe request id with spaces'
    })
  });
  const liveTaskUnknownEnvelope = await liveTaskUnknownResponse.json();
  const liveTaskUnknownJson = JSON.stringify(liveTaskUnknownEnvelope);
  assert.equal(liveTaskUnknownResponse.status, 400);
  assert(liveTaskUnknownEnvelope.errors.some((error) => error.code === 'M07_TASK_STATE_UNKNOWN_TASK_KEY'));
  assert.equal(liveTaskUnknownJson.includes('Jane Doe'), false);
  assert.equal(liveTaskUnknownJson.includes('MRN 123'), false);
  assert.equal(liveTaskUnknownJson.includes('unsafe request id with spaces'), false);

  const liveTaskUnsupportedFieldResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'read_snapshot', patientName: 'Jane Doe' })
  });
  const liveTaskUnsupportedFieldEnvelope = await liveTaskUnsupportedFieldResponse.json();
  const liveTaskUnsupportedFieldJson = JSON.stringify(liveTaskUnsupportedFieldEnvelope);
  assert.equal(liveTaskUnsupportedFieldResponse.status, 400);
  assert(liveTaskUnsupportedFieldEnvelope.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_UNSUPPORTED_FIELD'));
  assert.equal(liveTaskUnsupportedFieldJson.includes('Jane Doe'), false);
  assert.equal(liveTaskUnsupportedFieldJson.includes('patientName'), false);

  const liveTaskQueryResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state?patient=Jane-Doe`);
  const liveTaskQueryEnvelope = await liveTaskQueryResponse.json();
  const liveTaskQueryJson = JSON.stringify(liveTaskQueryEnvelope);
  assert.equal(liveTaskQueryResponse.status, 400);
  assert(liveTaskQueryEnvelope.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_QUERY_NOT_ACCEPTED'));
  assert.equal(liveTaskQueryJson.includes('Jane-Doe'), false);

  const liveTaskUnknownRouteResponse = await fetch(`${startedDevM07TaskStateListener.url}/patient/Jane-Doe/MRN-123`);
  const liveTaskUnknownRouteEnvelope = await liveTaskUnknownRouteResponse.json();
  const liveTaskUnknownRouteJson = JSON.stringify(liveTaskUnknownRouteEnvelope);
  assert.equal(liveTaskUnknownRouteResponse.status, 404);
  assert.equal(liveTaskUnknownRouteJson.includes('Jane-Doe'), false);
  assert.equal(liveTaskUnknownRouteJson.includes('MRN-123'), false);

  const liveTaskResetResponse = await fetch(`${startedDevM07TaskStateListener.url}/__aura/dev/m07/synthetic-task-state`, {
    method: 'DELETE'
  });
  const liveTaskResetEnvelope = await liveTaskResetResponse.json();
  assert.equal(liveTaskResetResponse.status, 200);
  assert.equal(liveTaskResetEnvelope.data.reviewedTaskCount, 0);
} finally {
  const closeResult = await devM07TaskStateListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devM07TaskStateListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackM07TaskStateDatabaseListener = createM07DevSyntheticTaskStateDatabaseListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackM07TaskStateDatabaseListener.host, '127.0.0.1');
assert.equal(fallbackM07TaskStateDatabaseListener.bindsOnlyLocalhost, true);
assert.equal(fallbackM07TaskStateDatabaseListener.url, null);

const devM07TaskStateDatabaseListener = createM07DevSyntheticTaskStateDatabaseListener({ port: 0, host: '127.0.0.1' });
assert.equal(devM07TaskStateDatabaseListener.startsServerOnImport, false);
assert.equal(devM07TaskStateDatabaseListener.url, null);
const startedDevM07TaskStateDatabaseListener = await devM07TaskStateDatabaseListener.start();
assert.equal(startedDevM07TaskStateDatabaseListener.ok, true);
assert.equal(startedDevM07TaskStateDatabaseListener.host, '127.0.0.1');
assert.equal(startedDevM07TaskStateDatabaseListener.routeCount, 1);
assert.equal(startedDevM07TaskStateDatabaseListener.productBehaviorImplemented, false);
assert.equal(startedDevM07TaskStateDatabaseListener.liveDatabaseConnectionConfigured, false);
const startedDevM07TaskStateDatabaseListenerAgain = await devM07TaskStateDatabaseListener.start();
assert.equal(startedDevM07TaskStateDatabaseListenerAgain.ok, true);
assert.equal(startedDevM07TaskStateDatabaseListenerAgain.alreadyStarted, true);
assert.equal(startedDevM07TaskStateDatabaseListenerAgain.url, startedDevM07TaskStateDatabaseListener.url);

try {
  const liveDbTaskReadResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`);
  const liveDbTaskReadEnvelope = await liveDbTaskReadResponse.json();
  assert.equal(liveDbTaskReadResponse.status, 200);
  assert.equal(liveDbTaskReadResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveDbTaskReadResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveDbTaskReadEnvelope.data.rowCount, 5);
  assert.equal(liveDbTaskReadEnvelope.data.sourceSqlObject, 'aura.m07_visit_prep_task');
  assert.equal(liveDbTaskReadEnvelope.data.disabledBehaviorFlags.liveDatabaseConnection, false);
  assert.equal(liveDbTaskReadEnvelope.auditRef, 'not_persisted');
  assert.equal(liveDbTaskReadEnvelope.permissions.enforcesRbac, false);

  const liveDbTaskMarkResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      idempotencyKey: 'live-db-task-state-review',
      requestId: 'live-db-task-state-review'
    })
  });
  const liveDbTaskMarkEnvelope = await liveDbTaskMarkResponse.json();
  assert.equal(liveDbTaskMarkResponse.status, 200);
  assert.equal(liveDbTaskMarkEnvelope.data.reviewedRowCount, 1);
  assert.equal(liveDbTaskMarkEnvelope.data.idempotencyRecordCount, 1);
  assert.equal(liveDbTaskMarkEnvelope.auditRef, 'not_persisted');

  const liveDbTaskMarkRepeatResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      idempotencyKey: 'live-db-task-state-review',
      requestId: 'live-db-task-state-review-repeat'
    })
  });
  const liveDbTaskMarkRepeatEnvelope = await liveDbTaskMarkRepeatResponse.json();
  assert.equal(liveDbTaskMarkRepeatResponse.status, 200);
  assert.equal(liveDbTaskMarkRepeatEnvelope.data.reviewedRowCount, 1);
  assert.equal(liveDbTaskMarkRepeatEnvelope.data.idempotencyRecordCount, 1);

  const liveDbTaskUnknownResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'mark_reviewed',
      taskKey: 'Patient Jane Doe MRN 123',
      requestId: 'unsafe request id with spaces'
    })
  });
  const liveDbTaskUnknownEnvelope = await liveDbTaskUnknownResponse.json();
  const liveDbTaskUnknownJson = JSON.stringify(liveDbTaskUnknownEnvelope);
  assert.equal(liveDbTaskUnknownResponse.status, 400);
  assert(liveDbTaskUnknownEnvelope.errors.some((error) => error.code === 'M07_SYNTHETIC_DB_UNKNOWN_TASK_KEY'));
  assert.equal(liveDbTaskUnknownJson.includes('Jane Doe'), false);
  assert.equal(liveDbTaskUnknownJson.includes('MRN 123'), false);
  assert.equal(liveDbTaskUnknownJson.includes('unsafe request id with spaces'), false);

  const liveDbTaskUnsupportedFieldResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'read_snapshot', patientName: 'Jane Doe' })
  });
  const liveDbTaskUnsupportedFieldEnvelope = await liveDbTaskUnsupportedFieldResponse.json();
  const liveDbTaskUnsupportedFieldJson = JSON.stringify(liveDbTaskUnsupportedFieldEnvelope);
  assert.equal(liveDbTaskUnsupportedFieldResponse.status, 400);
  assert(liveDbTaskUnsupportedFieldEnvelope.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_DB_UNSUPPORTED_FIELD'));
  assert.equal(liveDbTaskUnsupportedFieldJson.includes('Jane Doe'), false);
  assert.equal(liveDbTaskUnsupportedFieldJson.includes('patientName'), false);

  const liveDbTaskQueryResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db?patient=Jane-Doe`);
  const liveDbTaskQueryEnvelope = await liveDbTaskQueryResponse.json();
  const liveDbTaskQueryJson = JSON.stringify(liveDbTaskQueryEnvelope);
  assert.equal(liveDbTaskQueryResponse.status, 400);
  assert(liveDbTaskQueryEnvelope.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_DB_QUERY_NOT_ACCEPTED'));
  assert.equal(liveDbTaskQueryJson.includes('Jane-Doe'), false);

  const liveDbTaskUnknownRouteResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/patient/Jane-Doe/MRN-123`);
  const liveDbTaskUnknownRouteEnvelope = await liveDbTaskUnknownRouteResponse.json();
  const liveDbTaskUnknownRouteJson = JSON.stringify(liveDbTaskUnknownRouteEnvelope);
  assert.equal(liveDbTaskUnknownRouteResponse.status, 404);
  assert.equal(liveDbTaskUnknownRouteJson.includes('Jane-Doe'), false);
  assert.equal(liveDbTaskUnknownRouteJson.includes('MRN-123'), false);

  const liveDbTaskResetResponse = await fetch(`${startedDevM07TaskStateDatabaseListener.url}/__aura/dev/m07/synthetic-task-state-db`, {
    method: 'DELETE'
  });
  const liveDbTaskResetEnvelope = await liveDbTaskResetResponse.json();
  assert.equal(liveDbTaskResetResponse.status, 200);
  assert.equal(liveDbTaskResetEnvelope.data.reviewedRowCount, 0);
  assert.equal(liveDbTaskResetEnvelope.data.idempotencyRecordCount, 0);
} finally {
  const closeResult = await devM07TaskStateDatabaseListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devM07TaskStateDatabaseListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackM04WorkflowStateListener = createM04DevSyntheticWorkflowStateListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackM04WorkflowStateListener.host, '127.0.0.1');
assert.equal(fallbackM04WorkflowStateListener.bindsOnlyLocalhost, true);
assert.equal(fallbackM04WorkflowStateListener.url, null);

const devM04WorkflowStateListener = createM04DevSyntheticWorkflowStateListener({ port: 0, host: '127.0.0.1' });
assert.equal(devM04WorkflowStateListener.startsServerOnImport, false);
assert.equal(devM04WorkflowStateListener.url, null);
const startedDevM04WorkflowStateListener = await devM04WorkflowStateListener.start();
assert.equal(startedDevM04WorkflowStateListener.ok, true);
assert.equal(startedDevM04WorkflowStateListener.host, '127.0.0.1');
assert.equal(startedDevM04WorkflowStateListener.routeCount, 1);
assert.equal(startedDevM04WorkflowStateListener.productBehaviorImplemented, false);
assert.equal(startedDevM04WorkflowStateListener.performsWorkflowRouting, false);
const startedDevM04WorkflowStateListenerAgain = await devM04WorkflowStateListener.start();
assert.equal(startedDevM04WorkflowStateListenerAgain.ok, true);
assert.equal(startedDevM04WorkflowStateListenerAgain.alreadyStarted, true);
assert.equal(startedDevM04WorkflowStateListenerAgain.url, startedDevM04WorkflowStateListener.url);

try {
  const liveWorkflowReadResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`);
  const liveWorkflowReadEnvelope = await liveWorkflowReadResponse.json();
  assert.equal(liveWorkflowReadResponse.status, 200);
  assert.equal(liveWorkflowReadResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveWorkflowReadResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveWorkflowReadEnvelope.data.workflowDefinitionCount, 2);
  assert.equal(liveWorkflowReadEnvelope.data.taskCount, 3);
  assert.equal(liveWorkflowReadEnvelope.auditRef, 'not_persisted');
  assert.equal(liveWorkflowReadEnvelope.permissions.enforcesRbac, false);
  assert.equal(liveWorkflowReadEnvelope.data.disabledBehaviorFlags.emitsEvents, false);
  assert.equal(liveWorkflowReadEnvelope.data.disabledBehaviorFlags.routesRealWorkflows, false);

  const liveWorkflowStartResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'start_synthetic_workflow_preview',
      workflowKey: 'm04.previsit-readiness-preview',
      actorRoleLabel: 'M04 workflow reviewer',
      tenantLabel: 'synthetic_tenant_reference_site',
      requestId: 'live-workflow-state-start'
    })
  });
  const liveWorkflowStartEnvelope = await liveWorkflowStartResponse.json();
  assert.equal(liveWorkflowStartResponse.status, 200);
  assert.equal(liveWorkflowStartEnvelope.data.workflowRunCount, 1);
  assert.equal(liveWorkflowStartEnvelope.auditRef, 'not_persisted');

  const liveWorkflowAssignResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'assign_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      ownerRoleLabel: 'MA Pod 2',
      requestId: 'live-workflow-state-assign'
    })
  });
  const liveWorkflowAssignEnvelope = await liveWorkflowAssignResponse.json();
  assert.equal(liveWorkflowAssignResponse.status, 200);
  assert(
    liveWorkflowAssignEnvelope.data.tasks.some(
      (task) => task.taskKey === 'm04-task-previsit-records-ready' && task.ownerRoleLabel === 'MA Pod 2'
    )
  );

  const liveWorkflowCompleteResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'complete_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      outcomeLabel: 'staff_ready_for_human_review',
      requestId: 'live-workflow-state-complete'
    })
  });
  const liveWorkflowCompleteEnvelope = await liveWorkflowCompleteResponse.json();
  assert.equal(liveWorkflowCompleteResponse.status, 200);
  assert.equal(liveWorkflowCompleteEnvelope.data.completedTaskCount, 1);
  assert.equal(liveWorkflowCompleteEnvelope.data.disabledBehaviorFlags.emitsEvents, false);
  assert.equal(liveWorkflowCompleteEnvelope.data.disabledBehaviorFlags.persistsWorkflowRecords, false);

  const liveWorkflowUnknownResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'complete_synthetic_task',
      taskKey: 'Patient Jane Doe MRN 123'
    })
  });
  const liveWorkflowUnknownEnvelope = await liveWorkflowUnknownResponse.json();
  const liveWorkflowUnknownJson = JSON.stringify(liveWorkflowUnknownEnvelope);
  assert.equal(liveWorkflowUnknownResponse.status, 400);
  assert(liveWorkflowUnknownEnvelope.errors.some((error) => error.code === 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY'));
  assert.equal(liveWorkflowUnknownJson.includes('Jane Doe'), false);
  assert.equal(liveWorkflowUnknownJson.includes('MRN 123'), false);

  const liveWorkflowUnsupportedFieldResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'read_workflow_snapshot', patientName: 'Jane Doe' })
  });
  const liveWorkflowUnsupportedFieldEnvelope = await liveWorkflowUnsupportedFieldResponse.json();
  const liveWorkflowUnsupportedFieldJson = JSON.stringify(liveWorkflowUnsupportedFieldEnvelope);
  assert.equal(liveWorkflowUnsupportedFieldResponse.status, 400);
  assert(liveWorkflowUnsupportedFieldEnvelope.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_STATE_UNSUPPORTED_FIELD'));
  assert.equal(liveWorkflowUnsupportedFieldJson.includes('Jane Doe'), false);
  assert.equal(liveWorkflowUnsupportedFieldJson.includes('patientName'), false);

  const liveWorkflowQueryResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state?patient=Jane-Doe`);
  const liveWorkflowQueryEnvelope = await liveWorkflowQueryResponse.json();
  const liveWorkflowQueryJson = JSON.stringify(liveWorkflowQueryEnvelope);
  assert.equal(liveWorkflowQueryResponse.status, 400);
  assert(liveWorkflowQueryEnvelope.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_STATE_QUERY_NOT_ACCEPTED'));
  assert.equal(liveWorkflowQueryJson.includes('Jane-Doe'), false);

  const liveWorkflowUnknownRouteResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/patient/Jane-Doe/MRN-123`);
  const liveWorkflowUnknownRouteEnvelope = await liveWorkflowUnknownRouteResponse.json();
  const liveWorkflowUnknownRouteJson = JSON.stringify(liveWorkflowUnknownRouteEnvelope);
  assert.equal(liveWorkflowUnknownRouteResponse.status, 404);
  assert.equal(liveWorkflowUnknownRouteJson.includes('Jane-Doe'), false);
  assert.equal(liveWorkflowUnknownRouteJson.includes('MRN-123'), false);

  const liveWorkflowResetResponse = await fetch(`${startedDevM04WorkflowStateListener.url}/__aura/dev/m04/synthetic-workflow-state`, {
    method: 'DELETE'
  });
  const liveWorkflowResetEnvelope = await liveWorkflowResetResponse.json();
  assert.equal(liveWorkflowResetResponse.status, 200);
  assert.equal(liveWorkflowResetEnvelope.data.workflowRunCount, 0);
  assert.equal(liveWorkflowResetEnvelope.data.completedTaskCount, 0);
} finally {
  const closeResult = await devM04WorkflowStateListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devM04WorkflowStateListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const fallbackEventRuntimeListener = createDevSyntheticEventRuntimeListener({ port: 0, host: '0.0.0.0' });
assert.equal(fallbackEventRuntimeListener.host, '127.0.0.1');
assert.equal(fallbackEventRuntimeListener.bindsOnlyLocalhost, true);
assert.equal(fallbackEventRuntimeListener.url, null);

const devEventRuntimeListener = createDevSyntheticEventRuntimeListener({ port: 0, host: '127.0.0.1' });
assert.equal(devEventRuntimeListener.startsServerOnImport, false);
assert.equal(devEventRuntimeListener.url, null);
const startedDevEventRuntimeListener = await devEventRuntimeListener.start();
assert.equal(startedDevEventRuntimeListener.ok, true);
assert.equal(startedDevEventRuntimeListener.host, '127.0.0.1');
assert.equal(startedDevEventRuntimeListener.routeCount, 1);
assert.equal(startedDevEventRuntimeListener.startsEventBus, false);
assert.equal(startedDevEventRuntimeListener.productBehaviorImplemented, false);
const startedDevEventRuntimeListenerAgain = await devEventRuntimeListener.start();
assert.equal(startedDevEventRuntimeListenerAgain.ok, true);
assert.equal(startedDevEventRuntimeListenerAgain.alreadyStarted, true);
assert.equal(startedDevEventRuntimeListenerAgain.url, startedDevEventRuntimeListener.url);

try {
  const liveEventReadResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`);
  const liveEventReadEnvelope = await liveEventReadResponse.json();
  assert.equal(liveEventReadResponse.status, 200);
  assert.equal(liveEventReadResponse.headers.get('cache-control'), 'no-store');
  assert.equal(liveEventReadResponse.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(liveEventReadEnvelope.data.catalogEventCount, 211);
  assert.equal(liveEventReadEnvelope.data.recordedEventCount, 0);
  assert.equal(liveEventReadEnvelope.auditRef, 'not_persisted');
  assert.equal(liveEventReadEnvelope.permissions.enforcesRbac, false);
  assert.equal(liveEventReadEnvelope.data.disabledBehaviorFlags.emitsEvents, false);
  assert.equal(liveEventReadEnvelope.data.disabledBehaviorFlags.consumesEvents, false);
  assert.equal(liveEventReadEnvelope.data.disabledBehaviorFlags.persistsEventEnvelopes, false);
  assert.equal(liveEventReadEnvelope.data.disabledBehaviorFlags.performsWorkflowRouting, false);

  const liveEventRecordResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'record_synthetic_event',
      eventName: 'task.created',
      syntheticEventKey: 'live-synthetic-task-created-event',
      actorRoleLabel: 'M04 workflow reviewer',
      tenantLabel: 'synthetic_tenant_reference_site',
      correlationLabel: 'live-synthetic-correlation',
      requestId: 'live-event-runtime-record'
    })
  });
  const liveEventRecordEnvelope = await liveEventRecordResponse.json();
  assert.equal(liveEventRecordResponse.status, 200);
  assert.equal(liveEventRecordEnvelope.data.recordedEventCount, 1);
  assert.equal(liveEventRecordEnvelope.data.eventRecords[0].eventName, 'task.created');
  assert.equal(liveEventRecordEnvelope.data.eventRecords[0].emitted, false);
  assert.equal(liveEventRecordEnvelope.data.eventRecords[0].consumed, false);
  assert.equal(liveEventRecordEnvelope.data.eventRecords[0].persisted, false);
  assert.equal(liveEventRecordEnvelope.data.eventRecords[0].routesWorkflow, false);

  const liveEventRepeatResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'record_synthetic_event',
      eventName: 'task.created',
      syntheticEventKey: 'live-synthetic-task-created-event'
    })
  });
  const liveEventRepeatEnvelope = await liveEventRepeatResponse.json();
  assert.equal(liveEventRepeatResponse.status, 200);
  assert.equal(liveEventRepeatEnvelope.data.recordedEventCount, 1);

  const liveEventLegacyAliasResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'record_synthetic_event',
      eventName: 'room.occupied',
      syntheticEventKey: 'legacy-alias-event'
    })
  });
  const liveEventLegacyAliasEnvelope = await liveEventLegacyAliasResponse.json();
  const liveEventLegacyAliasJson = JSON.stringify(liveEventLegacyAliasEnvelope);
  assert.equal(liveEventLegacyAliasResponse.status, 400);
  assert(liveEventLegacyAliasEnvelope.errors.some((error) => error.code === 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME'));
  assert.equal(liveEventLegacyAliasJson.includes('room.occupied'), false);

  const liveEventUnknownResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      action: 'record_synthetic_event',
      eventName: 'Patient Jane Doe MRN 123',
      syntheticEventKey: 'unsafe-event-name'
    })
  });
  const liveEventUnknownEnvelope = await liveEventUnknownResponse.json();
  const liveEventUnknownJson = JSON.stringify(liveEventUnknownEnvelope);
  assert.equal(liveEventUnknownResponse.status, 400);
  assert(liveEventUnknownEnvelope.errors.some((error) => error.code === 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME'));
  assert.equal(liveEventUnknownJson.includes('Jane Doe'), false);
  assert.equal(liveEventUnknownJson.includes('MRN 123'), false);

  const liveEventUnsupportedFieldResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ action: 'read_event_snapshot', patientName: 'Jane Doe' })
  });
  const liveEventUnsupportedFieldEnvelope = await liveEventUnsupportedFieldResponse.json();
  const liveEventUnsupportedFieldJson = JSON.stringify(liveEventUnsupportedFieldEnvelope);
  assert.equal(liveEventUnsupportedFieldResponse.status, 400);
  assert(liveEventUnsupportedFieldEnvelope.errors.some((error) => error.code === 'DEV_SYNTHETIC_EVENT_RUNTIME_UNSUPPORTED_FIELD'));
  assert.equal(liveEventUnsupportedFieldJson.includes('Jane Doe'), false);
  assert.equal(liveEventUnsupportedFieldJson.includes('patientName'), false);

  const liveEventQueryResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime?patient=Jane-Doe`);
  const liveEventQueryEnvelope = await liveEventQueryResponse.json();
  const liveEventQueryJson = JSON.stringify(liveEventQueryEnvelope);
  assert.equal(liveEventQueryResponse.status, 400);
  assert(liveEventQueryEnvelope.errors.some((error) => error.code === 'DEV_SYNTHETIC_EVENT_RUNTIME_QUERY_NOT_ACCEPTED'));
  assert.equal(liveEventQueryJson.includes('Jane-Doe'), false);

  const liveEventUnknownRouteResponse = await fetch(`${startedDevEventRuntimeListener.url}/patient/Jane-Doe/MRN-123`);
  const liveEventUnknownRouteEnvelope = await liveEventUnknownRouteResponse.json();
  const liveEventUnknownRouteJson = JSON.stringify(liveEventUnknownRouteEnvelope);
  assert.equal(liveEventUnknownRouteResponse.status, 404);
  assert.equal(liveEventUnknownRouteJson.includes('Jane-Doe'), false);
  assert.equal(liveEventUnknownRouteJson.includes('MRN-123'), false);

  const liveEventResetResponse = await fetch(`${startedDevEventRuntimeListener.url}/__aura/dev/events/synthetic-event-runtime`, {
    method: 'DELETE'
  });
  const liveEventResetEnvelope = await liveEventResetResponse.json();
  assert.equal(liveEventResetResponse.status, 200);
  assert.equal(liveEventResetEnvelope.data.recordedEventCount, 0);
} finally {
  const closeResult = await devEventRuntimeListener.close();
  assert.equal(closeResult.ok, true);
  const closeAgainResult = await devEventRuntimeListener.close();
  assert.equal(closeAgainResult.ok, true);
  assert.equal(closeAgainResult.alreadyClosed, true);
}

const report = buildApiStubRegistryReport();
assert.equal(report.sourceHealth.generatedSpecGaps, 0);
assert.equal(report.sourceHealth.productBehaviorImplemented, false);
assert.equal(report.operationCount, 1278);
assert.equal(report.moduleCount, 36);
assert.deepEqual(report.operationsMissingOperationId, []);
assert.deepEqual(report.operationsMissingPath, []);
assert.deepEqual(report.operationsMissingModuleId, []);
assert.equal(report.operationsMissingAuthorizedRoleCount, 738);
assert.deepEqual(report.operationsWithRuntimeBehavior, []);
assert.equal(report.runtimeBoundary.disabledRuntimeShellApproved, true);
assert.equal(report.runtimeBoundary.runtimeServerImplemented, false);
assert.equal(report.runtimeBoundary.executableHandlersBlocked, true);
assert.equal(report.runtimeBlocker.specGapId, 'SPEC_GAP-0039');
assert.equal(report.disabledRuntimeShell.startsServer, false);
assert.equal(report.runtimeDependencyDecision.specGapId, 'SPEC_GAP-0055');
assert.equal(report.routeDescriptorCount, 1278);
assert.equal(report.runtimeDisabledShellSmokeGate.activeRouteCount, 0);
assert.equal(report.disabledValidationShell.policy.status, 'resolved');
assert.equal(report.disabledValidationShell.validPreview.ok, true);
assert.equal(report.disabledValidationShell.unknownPreview.ok, false);
assert.equal(report.handlerDecisionPack.inventory.status, 'resolved');
assert.equal(report.handlerDecisionPack.inventory.activeHandlerCount, 0);
assert.equal(report.handlerDecisionPack.recommendedFirstEndpointFamily.implementationAuthorized, false);
assert.deepEqual(report.handlerDecisionPack.forbiddenRuntimeExportsDetected, []);
assert.equal(report.readOnlyHealthRuntime.policy.status, 'resolved');
assert.equal(report.readOnlyHealthRuntime.endpointDescriptorCount, 36);
assert.equal(report.readOnlyHealthRuntime.handlerCount, 36);
assert.equal(report.readOnlyHealthRuntime.nonHealthOperationCount, 1242);
assert.equal(report.readOnlyHealthRuntime.knownResponse.ok, true);
assert.equal(report.readOnlyHealthRuntime.nonHealthResponse.ok, false);
assert.equal(report.readOnlyHealthRuntime.noisyResponse.ok, false);
assert.equal(report.readOnlyHealthRuntime.safety.startsServer, false);
assert.equal(report.readOnlyHealthRuntime.safety.productBehaviorImplemented, false);
assert.equal(report.readOnlyDashboardRuntime.policy.status, 'resolved');
assert.equal(report.readOnlyDashboardRuntime.endpointDescriptorCount, 36);
assert.equal(report.readOnlyDashboardRuntime.handlerCount, 36);
assert.equal(report.readOnlyDashboardRuntime.exposedDashboardRouteCount, 0);
assert.equal(report.readOnlyDashboardRuntime.remainingDisabledOperationCount, 1206);
assert.equal(report.readOnlyDashboardRuntime.knownResponse.ok, true);
assert.equal(report.readOnlyDashboardRuntime.healthResponse.ok, false);
assert.equal(report.readOnlyDashboardRuntime.auditResponse.ok, false);
assert.equal(report.readOnlyDashboardRuntime.detailResponse.ok, false);
assert.equal(report.readOnlyDashboardRuntime.stateChangingResponse.ok, false);
assert.equal(report.readOnlyDashboardRuntime.noisyResponse.ok, false);
assert.equal(report.readOnlyDashboardRuntime.safety.startsServer, false);
assert.equal(report.readOnlyDashboardRuntime.safety.exposesDashboardEndpoints, false);
assert.equal(report.readOnlyDashboardRuntime.safety.productBehaviorImplemented, false);
assert.equal(report.listenerRouterDecisionPack.policy.status, 'resolved');
assert.equal(report.listenerRouterDecisionPack.policy.implementationAuthorized, false);
assert.equal(report.listenerRouterDecisionPack.compatibilityCount, 36);
assert.equal(report.listenerRouterDecisionPack.activeListenerCount, 0);
assert.equal(report.listenerRouterDecisionPack.activeRouterCount, 0);
assert.equal(report.listenerRouterDecisionPack.activeExposedRouteCount, 0);
assert.equal(report.listenerRouterDecisionPack.recommendedFirstLiveApiExposureLane.implementationAuthorized, false);
assert.equal(report.listenerRouterDecisionPack.safety.startsServer, false);
assert.equal(report.listenerRouterDecisionPack.safety.productBehaviorImplemented, false);
assert.equal(report.devHealthMetadataListener.policy.status, 'resolved');
assert.equal(report.devHealthMetadataListener.routeCount, 36);
assert.equal(report.devHealthMetadataListener.nonHealthRoutesExposed, 0);
assert.equal(report.devHealthMetadataListener.validResponse.statusCode, 200);
assert.equal(report.devHealthMetadataListener.wrongMethodResponse.statusCode, 405);
assert.equal(report.devHealthMetadataListener.unknownRouteResponse.statusCode, 404);
assert.equal(report.devHealthMetadataListener.startsServerOnImport, false);
assert.equal(report.devHealthMetadataListener.safety.productBehaviorImplemented, false);
assert.equal(report.devHealthListenerHardening.policy.status, 'resolved');
assert.equal(report.devHealthListenerHardening.routeCoverage.actualRouteCount, 36);
assert.equal(report.devHealthListenerHardening.routeCoverage.nonHealthRoutesExposed, 0);
assert.equal(report.devHealthListenerHardening.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(report.devHealthListenerHardening.lifecycleEvidence.startsServerOnImport, false);
assert(report.devHealthListenerHardening.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(report.devHealthListenerHardening.productBehaviorImplemented, false);
assert.equal(report.devDashboardMetadataListener.policy.status, 'resolved');
assert.equal(report.devDashboardMetadataListener.routeCount, 36);
assert.equal(report.devDashboardMetadataListener.healthRoutesExposed, 0);
assert.equal(report.devDashboardMetadataListener.nonDashboardRoutesExposed, 0);
assert.equal(report.devDashboardMetadataListener.validResponse.statusCode, 200);
assert.equal(report.devDashboardMetadataListener.wrongMethodResponse.statusCode, 405);
assert.equal(report.devDashboardMetadataListener.healthRouteResponse.statusCode, 404);
assert.equal(report.devDashboardMetadataListener.unknownRouteResponse.statusCode, 404);
assert.equal(report.devDashboardMetadataListener.startsServerOnImport, false);
assert.equal(report.devDashboardMetadataListener.safety.productBehaviorImplemented, false);
assert.equal(report.devDashboardListenerHardening.policy.status, 'resolved');
assert.equal(report.devDashboardListenerHardening.routeCoverage.actualRouteCount, 36);
assert.equal(report.devDashboardListenerHardening.routeCoverage.healthRoutesExposed, 0);
assert.equal(report.devDashboardListenerHardening.routeCoverage.nonDashboardRoutesExposed, 0);
assert.equal(report.devDashboardListenerHardening.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(report.devDashboardListenerHardening.lifecycleEvidence.startsServerOnImport, false);
assert(report.devDashboardListenerHardening.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(report.devDashboardListenerHardening.productBehaviorImplemented, false);
assert.equal(report.devCombinedMetadataListener.policy.status, 'resolved');
assert.equal(report.devCombinedMetadataListener.routeCount, 72);
assert.equal(report.devCombinedMetadataListener.healthRouteCount, 36);
assert.equal(report.devCombinedMetadataListener.dashboardRouteCount, 36);
assert.equal(report.devCombinedMetadataListener.nonMetadataRoutesExposed, 0);
assert.equal(report.devCombinedMetadataListener.healthResponse.statusCode, 200);
assert.equal(report.devCombinedMetadataListener.dashboardResponse.statusCode, 200);
assert.equal(report.devCombinedMetadataListener.wrongMethodResponse.statusCode, 405);
assert.equal(report.devCombinedMetadataListener.auditRouteResponse.statusCode, 404);
assert.equal(report.devCombinedMetadataListener.detailRouteResponse.statusCode, 404);
assert.equal(report.devCombinedMetadataListener.unknownRouteResponse.statusCode, 404);
assert.equal(report.devCombinedMetadataListener.startsServerOnImport, false);
assert.equal(report.devCombinedMetadataListener.safety.productBehaviorImplemented, false);
assert.equal(report.devCombinedListenerHardening.policy.status, 'resolved');
assert.equal(report.devCombinedListenerHardening.routeCoverage.actualRouteCount, 72);
assert.equal(report.devCombinedListenerHardening.routeCoverage.healthRouteCount, 36);
assert.equal(report.devCombinedListenerHardening.routeCoverage.dashboardRouteCount, 36);
assert.equal(report.devCombinedListenerHardening.routeCoverage.nonMetadataRoutesExposed, 0);
assert.equal(report.devCombinedListenerHardening.hostFallbackEvidence.normalizedHost, '127.0.0.1');
assert.equal(report.devCombinedListenerHardening.lifecycleEvidence.startsServerOnImport, false);
assert(report.devCombinedListenerHardening.productionExposureBlockers.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(report.devCombinedListenerHardening.productBehaviorImplemented, false);
assert.equal(report.productionListenerDecisionPack.decisionPack.status, 'resolved');
assert.equal(report.productionListenerDecisionPack.decisionPack.implementationAuthorized, false);
assert.equal(report.productionListenerDecisionPack.routeCoverage.candidateRouteCount, 72);
assert.equal(report.productionListenerDecisionPack.routeCoverage.productionExposedRouteCount, 0);
assert.equal(report.productionListenerDecisionPack.routeCoverage.productionHandlerImplementedCount, 0);
assert.equal(report.productionListenerDecisionPack.currentDevListenerEvidence.combinedListenerValidationOk, true);
assert.equal(report.productionListenerDecisionPack.currentDevListenerEvidence.combinedListenerHardeningOk, true);
assert(report.productionListenerDecisionPack.blockerRegister.every((blocker) => blocker.currentlyAllowed === false));
assert.equal(report.productionListenerDecisionPack.recommendedNextLane.implementationAuthorized, false);
assert.equal(report.productionListenerDecisionPack.safety.productionListenerImplemented, false);
assert.equal(report.productionListenerDecisionPack.safety.productBehaviorImplemented, false);
assert.equal(report.productionMetadataListenerSecurityBoundary.policy.status, 'resolved');
assert.equal(report.productionMetadataListenerSecurityBoundary.policy.implementationAuthorized, false);
assert.equal(report.productionMetadataListenerSecurityBoundary.policy.productionExposureAuthorized, false);
assert.equal(report.productionMetadataListenerSecurityBoundary.policy.candidateRouteCount, 72);
assert.equal(report.productionMetadataListenerSecurityBoundary.predecessorDecisionPack.productionExposedRouteCount, 0);
assert(
  report.productionMetadataListenerSecurityBoundary.hostIngressBoundaryMatrix.every(
    (boundary) => boundary.currentlyAuthorized === false
  )
);
assert(
  report.productionMetadataListenerSecurityBoundary.authAuditBoundaryMatrix.every(
    (boundary) => boundary.currentlyAuthorized === false
  )
);
assert(
  report.productionMetadataListenerSecurityBoundary.operationalControlMatrix.every(
    (control) => control.currentlyImplemented === false
  )
);
assert(
  report.productionMetadataListenerSecurityBoundary.securityAcceptanceMatrix.every(
    (acceptance) => acceptance.actualValue === acceptance.expectedValue
  )
);
assert.equal(report.productionMetadataListenerSecurityBoundary.safety.productionListenerImplemented, false);
assert.equal(report.productionMetadataListenerSecurityBoundary.safety.productBehaviorImplemented, false);
assert.equal(report.productionMetadataListenerActivationReadiness.policy.status, 'resolved');
assert.equal(report.productionMetadataListenerActivationReadiness.policy.implementationAuthorized, false);
assert.equal(report.productionMetadataListenerActivationReadiness.policy.candidateRouteCount, 72);
assert.equal(report.productionMetadataListenerActivationReadiness.policy.productionExposedRouteCount, 0);
assert.equal(report.productionMetadataListenerActivationReadiness.policy.cloudExposedRouteCount, 0);
assert.equal(report.productionMetadataListenerActivationReadiness.routeReadiness.candidateRouteCount, 72);
assert.equal(report.productionMetadataListenerActivationReadiness.routeReadiness.productionExposedRouteCount, 0);
assert.equal(report.productionMetadataListenerActivationReadiness.routeReadiness.cloudExposedRouteCount, 0);
assert(
  report.productionMetadataListenerActivationReadiness.activationChecklist.every((check) =>
    activationReadinessSafeStatuses.includes(check.status)
  )
);
assert(
  report.productionMetadataListenerActivationReadiness.environmentReadinessMatrix.every((environment) =>
    activationReadinessSafeStatuses.includes(environment.status)
  )
);
assert(
  report.productionMetadataListenerActivationReadiness.securityControlReadinessMatrix.every((control) =>
    activationReadinessSafeStatuses.includes(control.status)
  )
);
assert(
  report.productionMetadataListenerActivationReadiness.acceptanceCriteriaMatrix.every((acceptance) =>
    activationReadinessSafeStatuses.includes(acceptance.status)
  )
);
assert(
  report.productionMetadataListenerActivationReadiness.acceptanceCriteriaMatrix.every(
    (acceptance) => acceptance.actualValue === acceptance.expectedValue
  )
);
assert.equal(report.productionMetadataListenerActivationReadiness.recommendation.implementationAuthorized, false);
assert.equal(report.productionMetadataListenerActivationReadiness.safety.productionListenerImplemented, false);
assert.equal(report.productionMetadataListenerActivationReadiness.safety.productBehaviorImplemented, false);
assert.equal(report.runtimeNextDecisionPackets.nonHealthReadOnlySequencing.status, 'resolved');
assert.equal(report.runtimeNextDecisionPackets.nonHealthReadOnlySequencing.implementationAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.nonHealthReadOnlyCandidateCount, apiNonHealthReadOnlyMetadataCandidateMatrix.length);
assert.equal(report.runtimeNextDecisionPackets.nonHealthReadOnlySequencing.activatedDashboardMetadataHandlerCount, 36);
assert.equal(report.runtimeNextDecisionPackets.authRbacPrerequisites.enforcementAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.auditAccessLogPrerequisites.auditPersistenceAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.dashboardHandlerCount, 36);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.nonHealthRoutesExposed, 0);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.dashboardRoutesExposed, 0);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.dashboardRoutesExposedWhenExplicitlyStarted, 36);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.combinedMetadataRoutesExposedWhenExplicitlyStarted, 72);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.productionListenerImplementationAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.productionSecurityBoundaryImplementationAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.currentHealthRuntime.productionActivationReadinessImplementationAuthorized, false);
assert.equal(report.runtimeNextDecisionPackets.safety.metadataOnlyDecisionPackets, true);
assert.equal(report.runtimeNextDecisionPackets.safety.productBehaviorImplemented, false);
assert.equal(m07SyntheticTaskStateRuntimePolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateRuntimePolicy.specGapRange, 'SPEC_GAP-0991..SPEC_GAP-1030');
assert.equal(m07SyntheticTaskStateRuntimeSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateRuntimeSafety.importOnlyRuntimeImplemented, true);
assert.equal(m07SyntheticTaskStateRuntimeSafety.processLocalSyntheticStoreImplemented, true);
assert.equal(m07SyntheticTaskStateRuntimeSafety.startsServer, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.listensOnPort, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.registersEndpointHandlers, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsDatabaseAccess, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsWriteback, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.performsAiBehavior, false);
assert.equal(m07SyntheticTaskStateRuntimeSafety.productBehaviorImplemented, false);
assert.equal(m07SyntheticTaskStateStore.recognizedTaskKeyCount, 5);
assert.equal(typeof m07SyntheticTaskStateHandlers.read_snapshot, 'function');
assert.equal(typeof m07SyntheticTaskStateHandlers.mark_reviewed, 'function');
assert.equal(typeof m07SyntheticTaskStateHandlers.reset_synthetic_state, 'function');

const m07TaskRuntimeReport = buildM07SyntheticTaskStateRuntimeReport();
assert.equal(validateM07SyntheticTaskStateRuntime().ok, true);
assert.equal(report.m07SyntheticTaskStateRuntime.policy.status, 'resolved');
assert.equal(m07TaskRuntimeReport.recognizedTaskKeyCount, 5);
assert.equal(m07TaskRuntimeReport.initialResponse.ok, true);
assert.equal(m07TaskRuntimeReport.reviewedOnce.ok, true);
assert.equal(m07TaskRuntimeReport.reviewedTwice.ok, true);
assert.equal(m07TaskRuntimeReport.unknownTask.ok, false);
assert.equal(m07TaskRuntimeReport.unsupportedAction.ok, false);
assert.equal(m07TaskRuntimeReport.resetResponse.ok, true);
assert.equal(m07TaskRuntimeReport.idempotentReviewedCount, 1);
assert.deepEqual(m07TaskRuntimeReport.forbiddenMatches, []);

const m07TaskEnvelope = buildM07SyntheticTaskStateEnvelope({ action: 'read_snapshot', requestId: 'api-smoke-read' });
assert.deepEqual(Object.keys(m07TaskEnvelope), apiResponseEnvelopeContract.fields);
assert.equal(m07TaskEnvelope.auditRef, 'not_persisted');
assert.equal(m07TaskEnvelope.permissions.enforcesRbac, false);

const m07ReviewedTask = handleM07SyntheticTaskStateRequest({
  action: 'mark_reviewed',
  taskKey: 'synthetic-task-a',
  requestId: 'api-smoke-review',
  tenantLabel: 'Reference Site 01',
  actorRoleLabel: 'MA Pod 1'
});
assert.equal(m07ReviewedTask.ok, true);
assert.equal(m07ReviewedTask.importOnly, true);
assert.equal(m07ReviewedTask.envelope.data.reviewedTaskCount >= 1, true);
assert.equal(m07ReviewedTask.envelope.auditRef, 'not_persisted');

const m07NoisyTask = handleM07SyntheticTaskStateRequest({
  action: 'send_patient_message',
  taskKey: 'Synthetic Patient Jane MRN 123',
  requestId: 'bad raw request id with spaces'
});
const m07NoisyJson = JSON.stringify(m07NoisyTask);
assert.equal(m07NoisyTask.ok, false);
assert(!m07NoisyJson.includes('Synthetic Patient Jane'));
assert(!m07NoisyJson.includes('MRN 123'));
assert(!m07NoisyJson.includes('send_patient_message'));
assert(!m07NoisyJson.includes('bad raw request id with spaces'));

assert.equal(m07DevSyntheticTaskStateListenerPolicy.status, 'resolved');
assert.equal(m07DevSyntheticTaskStateListenerPolicy.specGapRange[0], 'SPEC_GAP-1031');
assert.equal(m07DevSyntheticTaskStateListenerPolicy.specGapRange.at(-1), 'SPEC_GAP-1070');
assert.equal(m07DevSyntheticTaskStateListenerSafety.syntheticDataOnly, true);
assert.equal(m07DevSyntheticTaskStateListenerSafety.devOnlyTaskStateListenerImplemented, true);
assert.equal(m07DevSyntheticTaskStateListenerSafety.startsServerOnImport, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(m07DevSyntheticTaskStateListenerSafety.bindsOnlyLocalhost, true);
assert.equal(m07DevSyntheticTaskStateListenerSafety.productionExposureAuthorized, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.enforcesRbac, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.persistsAuditRecords, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsDatabaseAccess, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.emitsEvents, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsWorkflowRouting, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.sendsPatientCommunications, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsClinicalDecisioning, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsInfectionControlDecisioning, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.performsAiBehavior, false);
assert.equal(m07DevSyntheticTaskStateListenerSafety.productBehaviorImplemented, false);
assert.equal(m07DevSyntheticTaskStateRouteDescriptor.path, '/__aura/dev/m07/synthetic-task-state');
assert.deepEqual(m07DevSyntheticTaskStateRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(m07DevSyntheticTaskStateRouteDescriptor.registeredOnImport, false);
assert.equal(m07DevSyntheticTaskStateRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);

const m07DevTaskStateReport = buildM07DevSyntheticTaskStateListenerReport();
assert.equal(validateM07DevSyntheticTaskStateListener().ok, true);
assert.equal(report.m07DevSyntheticTaskStateListener.policy.status, 'resolved');
assert.equal(m07DevTaskStateReport.routeCount, 1);
assert.equal(m07DevTaskStateReport.readResponse.statusCode, 200);
assert.equal(m07DevTaskStateReport.markResponse.statusCode, 200);
assert.equal(m07DevTaskStateReport.repeatedMarkResponse.statusCode, 200);
assert.equal(m07DevTaskStateReport.resetResponse.statusCode, 200);
assert.equal(m07DevTaskStateReport.unknownTaskResponse.statusCode, 400);
assert.equal(m07DevTaskStateReport.unsupportedActionResponse.statusCode, 400);
assert.equal(m07DevTaskStateReport.unknownRouteResponse.statusCode, 404);
assert.equal(m07DevTaskStateReport.unsupportedFieldResponse.statusCode, 400);
assert.equal(m07DevTaskStateReport.idempotentReviewedCount, 1);
assert.deepEqual(m07DevTaskStateReport.forbiddenMatches, []);
assert.equal(m07DevTaskStateReport.markResponse.envelope.auditRef, 'not_persisted');
assert.equal(m07DevTaskStateReport.markResponse.envelope.permissions.enforcesRbac, false);

const m07DevReadResponse = buildM07DevSyntheticTaskStateHttpResponse({
  method: 'GET',
  path: '/__aura/dev/m07/synthetic-task-state'
});
assert.equal(m07DevReadResponse.statusCode, 200);
assert.equal(m07DevReadResponse.envelope.data.taskCount, 5);

const m07DevUnsupportedFieldResponse = buildM07DevSyntheticTaskStateHttpResponse({
  method: 'POST',
  path: '/__aura/dev/m07/synthetic-task-state',
  hasBody: true,
  body: { action: 'read_snapshot', patientName: 'Jane Doe' }
});
const m07DevUnsupportedFieldJson = JSON.stringify(m07DevUnsupportedFieldResponse);
assert.equal(m07DevUnsupportedFieldResponse.statusCode, 400);
assert(!m07DevUnsupportedFieldJson.includes('Jane Doe'));
assert(!m07DevUnsupportedFieldJson.includes('patientName'));

const m07DevNoisyRouteResponse = buildM07DevSyntheticTaskStateHttpResponse({
  method: 'GET',
  path: '/patient/Jane-Doe/MRN-123'
});
const m07DevNoisyRouteJson = JSON.stringify(m07DevNoisyRouteResponse);
assert.equal(m07DevNoisyRouteResponse.statusCode, 404);
assert(!m07DevNoisyRouteJson.includes('Jane-Doe'));
assert(!m07DevNoisyRouteJson.includes('MRN-123'));

assert.equal(m07SyntheticTaskStatePersistenceReadinessPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStatePersistenceReadinessPolicy.specGapRange, 'SPEC_GAP-1071..SPEC_GAP-1110');
assert.equal(m07SyntheticTaskStatePersistenceReadinessPolicy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStatePersistenceReadinessPolicy.sourceSqlColumnCount, 30);
assert.equal(m07SyntheticTaskStatePersistenceReadinessPolicy.sourceSqlIndexCount, 5);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.readinessMetadataOnly, true);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.repositoryContractDefined, true);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.databasePersistenceImplemented, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.repositoryAdapterConfigured, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.databaseClientConfigured, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.sqlMigrationAdded, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsDatabaseAccess, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsDatabaseReads, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.enforcesRbac, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsWriteback, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.performsAiBehavior, false);
assert.equal(m07SyntheticTaskStatePersistenceReadinessSafety.productBehaviorImplemented, false);
assert.equal(m07SyntheticTaskStatePersistenceFieldMap.length, 30);
assert(m07SyntheticTaskStatePersistenceFieldMap.some((field) => field.columnName === 'tenant_id'));
assert(m07SyntheticTaskStatePersistenceFieldMap.some((field) => field.columnName === 'payload_json'));
assert.equal(m07SyntheticTaskStatePersistenceRepositoryContract.implementationStatus, 'not_implemented_blocked_until_future_spec_gap');
assert.equal(m07SyntheticTaskStatePersistenceRepositoryContract.currentlyCallableMethods.length, 0);
assert.equal(m07SyntheticTaskStatePersistenceRepositoryContract.performsDatabaseAccess, false);
assert.equal(m07SyntheticTaskStatePersistenceRepositoryContract.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStatePersistenceBlockerRegister.length >= 8, true);
assert(m07SyntheticTaskStatePersistenceBlockerRegister.some((blocker) => blocker.blockerCode === 'M07_DB_AUDIT_PERSISTENCE_UNRESOLVED'));
assert.equal(m07SyntheticTaskStatePersistenceDecisionRecommendation.implementationAuthorized, false);
assert.equal(m07SyntheticTaskStatePersistenceDecisionRecommendation.databasePersistenceAuthorized, false);

const m07PersistenceReadinessReport = buildM07SyntheticTaskStatePersistenceReadinessReport();
assert.equal(validateM07SyntheticTaskStatePersistenceReadiness().ok, true);
assert.equal(report.m07SyntheticTaskStatePersistenceReadiness.policy.status, 'resolved');
assert.equal(m07PersistenceReadinessReport.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07PersistenceReadinessReport.sourceSqlColumnCount, 30);
assert.equal(m07PersistenceReadinessReport.sourceSqlIndexCount, 5);
assert.equal(m07PersistenceReadinessReport.predecessorRuntime.recognizedTaskKeyCount, 5);
assert.equal(m07PersistenceReadinessReport.repositoryContract.currentlyCallableMethods.length, 0);
assert.equal(m07PersistenceReadinessReport.repositoryContract.performsDatabaseAccess, false);
assert.equal(m07PersistenceReadinessReport.unresolvedBlockerCount >= 8, true);
assert.equal(m07PersistenceReadinessReport.recommendation.implementationAuthorized, false);
assert.deepEqual(m07PersistenceReadinessReport.forbiddenMatches, []);

const m07PersistenceUnknownPreview = previewM07SyntheticTaskStatePersistenceInput({
  sourceColumn: 'patient Jane Doe MRN 123',
  blockerCode: 'secret-token'
});
const m07PersistenceUnknownJson = JSON.stringify(m07PersistenceUnknownPreview);
assert.equal(m07PersistenceUnknownPreview.ok, false);
assert.equal(m07PersistenceUnknownPreview.sourceColumn, 'unknown_source_column');
assert.equal(m07PersistenceUnknownPreview.blockerCode, 'unknown_blocker_code');
assert.equal(m07PersistenceUnknownPreview.rawInputEchoed, false);
assert(!m07PersistenceUnknownJson.includes('Jane Doe'));
assert(!m07PersistenceUnknownJson.includes('MRN 123'));
assert(!m07PersistenceUnknownJson.includes('secret-token'));

const m07PersistenceKnownPreview = previewM07SyntheticTaskStatePersistenceInput({
  sourceColumn: 'tenant_id',
  blockerCode: 'M07_DB_TENANT_IDENTITY_UNRESOLVED'
});
assert.equal(m07PersistenceKnownPreview.ok, true);
assert.equal(m07PersistenceKnownPreview.sourceColumn, 'tenant_id');
assert.equal(m07PersistenceKnownPreview.databasePersistenceImplemented, false);

assert.equal(m07SyntheticTaskStateDbRowProjectionPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateDbRowProjectionPolicy.specGapRange, 'SPEC_GAP-1111..SPEC_GAP-1130');
assert.equal(m07SyntheticTaskStateDbRowProjectionPolicy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.rowProjectionPreviewImplemented, true);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.projectionMetadataOnly, true);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.databasePersistenceImplemented, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.databaseClientConfigured, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.repositoryAdapterConfigured, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.sqlMigrationAdded, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsDatabaseAccess, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsDatabaseReads, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.enforcesRbac, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsWriteback, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.performsAiBehavior, false);
assert.equal(m07SyntheticTaskStateDbRowProjectionSafety.productBehaviorImplemented, false);

const m07CandidateRows = buildM07SyntheticTaskStateCandidateRows();
assert.equal(m07CandidateRows.length, 5);
assert(m07CandidateRows.every((row) => row.sourceSqlObject === 'aura.m07_visit_prep_task'));
assert(m07CandidateRows.every((row) => row.durableWriteAuthorized === false));
assert(m07CandidateRows.every((row) => row.sqlStatementGenerated === false));
assert(m07CandidateRows.every((row) => row.databaseAction === 'none'));
assert(m07CandidateRows.every((row) => row.requiredBlockedColumns.includes('tenant_id')));
assert(m07CandidateRows.every((row) => row.requiredBlockedColumns.includes('patient_id')));
assert(m07CandidateRows.every((row) => row.candidateColumnLabels.ai_generated === false));
assert(m07CandidateRows.every((row) => row.candidateColumnLabels.writeback_status === 'not_authorized'));

const m07DbRowProjectionReport = buildM07SyntheticTaskStateDbRowProjectionReport();
assert.equal(validateM07SyntheticTaskStateDbRowProjection().ok, true);
assert.equal(report.m07SyntheticTaskStateDbRowProjection.policy.status, 'resolved');
assert.equal(m07DbRowProjectionReport.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07DbRowProjectionReport.candidateRowCount, 5);
assert.equal(m07DbRowProjectionReport.fieldMapColumnCount, 30);
assert.equal(m07DbRowProjectionReport.repositoryCallableMethodCount, 0);
assert.deepEqual(m07DbRowProjectionReport.forbiddenMatches, []);

const m07DbProjectionUnknownPreview = previewM07SyntheticTaskStateDbRowProjectionInput({
  taskKey: 'Synthetic Patient Jane MRN 123'
});
const m07DbProjectionUnknownJson = JSON.stringify(m07DbProjectionUnknownPreview);
assert.equal(m07DbProjectionUnknownPreview.ok, false);
assert.equal(m07DbProjectionUnknownPreview.taskKey, 'unknown_task_key');
assert.equal(m07DbProjectionUnknownPreview.rawInputEchoed, false);
assert(!m07DbProjectionUnknownJson.includes('Synthetic Patient Jane'));
assert(!m07DbProjectionUnknownJson.includes('MRN 123'));

assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1133');
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.selectedTarget, 'm07_synthetic_task_state');
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.selectedSourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.databasePersistencePilotAuthorized, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionPolicy.auditRefPolicy, 'not_persisted');
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.decisionPacketImplemented, true);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.databasePersistenceImplemented, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.repositoryAdapterConfigured, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.databaseClientConfigured, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.sqlMigrationAdded, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsDatabaseReads, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.enforcesRbac, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsWriteback, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.performsAiBehavior, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionSafety.productBehaviorImplemented, false);
assert.equal(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.length, 6);
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'schema_usage'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'tenant_labels'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'idempotency'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'reset_seed_policy'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'audit_boundaries'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.some((decision) => decision.category === 'rollback_policy'));
assert(m07SyntheticTaskStateDatabasePersistenceDecisionMatrix.every((decision) => decision.blocksCurrentDurableWrite === true));
assert(m07SyntheticTaskStateDatabasePersistenceAcceptanceCriteria.every((criterion) => criterion.actualValue === criterion.expectedValue));

const m07DatabasePersistenceDecisionReport = buildM07SyntheticTaskStateDatabasePersistenceDecisionReport();
assert.equal(validateM07SyntheticTaskStateDatabasePersistenceDecision().ok, true);
assert.equal(report.m07SyntheticTaskStateDatabasePersistenceDecision.policy.status, 'resolved');
assert.equal(m07DatabasePersistenceDecisionReport.selectedTarget, 'm07_synthetic_task_state');
assert.equal(m07DatabasePersistenceDecisionReport.selectedSourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07DatabasePersistenceDecisionReport.recognizedTaskKeyCount, 5);
assert.equal(m07DatabasePersistenceDecisionReport.predecessorReadiness.validationOk, true);
assert.equal(m07DatabasePersistenceDecisionReport.predecessorRowProjection.validationOk, true);
assert.equal(m07DatabasePersistenceDecisionReport.policy.implementationAuthorized, false);
assert.equal(m07DatabasePersistenceDecisionReport.policy.databasePersistencePilotAuthorized, false);
assert.deepEqual(m07DatabasePersistenceDecisionReport.forbiddenMatches, []);

assert.equal(m07SyntheticTaskStateDatabaseRepositoryPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateDatabaseRepositoryPolicy.specGapId, 'SPEC_GAP-1135');
assert.equal(m07SyntheticTaskStateDatabaseRepositoryPolicy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStateDatabaseRepositoryPolicy.storeBoundary, 'process_local_synthetic_database_harness');
assert.equal(m07SyntheticTaskStateDatabaseRepositoryPolicy.auditRefPolicy, 'not_persisted');
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.databaseBackedSyntheticPersistenceImplemented, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.usesSyntheticDatabaseHarness, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.sourceSqlObjectMapped, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.deterministicSeedImplemented, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.deterministicResetImplemented, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.idempotencyImplemented, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.rollbackProbeImplemented, true);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.liveDatabaseConnectionConfigured, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.externalDatabaseAccess, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.databaseClientConfigured, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.sqlMigrationAdded, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.sqlStatementExecuted, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.enforcesRbac, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.consumesEvents, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsWorkflowRouting, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsWriteback, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.sendsPatientCommunications, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsClinicalDecisioning, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsBillingCodingOrClaimActions, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsInfectionControlDecisioning, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.performsAiBehavior, false);
assert.equal(m07SyntheticTaskStateDatabaseRepositorySafety.productBehaviorImplemented, false);

const m07DbHarnessReset = m07SyntheticTaskStateDatabaseRepository.reset();
assert.equal(m07DbHarnessReset.rows.length, 5);
assert.equal(m07DbHarnessReset.rows.every((row) => row.sourceSqlObject === 'aura.m07_visit_prep_task'), true);
assert.equal(m07DbHarnessReset.rows.every((row) => row.status === 'open'), true);
assert.equal(m07DbHarnessReset.idempotencyRecords.length, 0);

const m07DbHarnessRead = handleM07SyntheticTaskStateDatabaseRequest({ action: 'read_snapshot', requestId: 'smoke-read-db' });
assert.equal(m07DbHarnessRead.ok, true);
assert.equal(m07DbHarnessRead.envelope.data.rowCount, 5);
assert.equal(m07DbHarnessRead.envelope.data.reviewedRowCount, 0);
assert.equal(m07DbHarnessRead.envelope.auditRef, 'not_persisted');
assert.equal(m07DbHarnessRead.envelope.permissions.enforcesRbac, false);
assert.equal(m07DbHarnessRead.envelope.data.disabledBehaviorFlags.liveDatabaseConnection, false);
assert.equal(m07DbHarnessRead.envelope.data.disabledBehaviorFlags.eventEmission, false);
assert.equal(m07DbHarnessRead.envelope.data.disabledBehaviorFlags.workflowRouting, false);

const m07DbHarnessMark = handleM07SyntheticTaskStateDatabaseRequest({
  action: 'mark_reviewed',
  taskKey: 'synthetic-task-a',
  actorRoleLabel: 'MA Pod 1',
  tenantLabel: 'Reference Site 01',
  idempotencyKey: 'smoke-db-task-a-review',
  requestId: 'smoke-mark-db'
});
assert.equal(m07DbHarnessMark.ok, true);
assert.equal(m07DbHarnessMark.envelope.data.reviewedRowCount, 1);
assert.equal(m07DbHarnessMark.envelope.data.idempotencyRecordCount, 1);
assert.equal(m07DbHarnessMark.envelope.data.rows.find((row) => row.taskKey === 'synthetic-task-a')?.row_version, 2);

const m07DbHarnessMarkRepeat = handleM07SyntheticTaskStateDatabaseRequest({
  action: 'mark_reviewed',
  taskKey: 'synthetic-task-a',
  actorRoleLabel: 'MA Pod 1',
  tenantLabel: 'Reference Site 01',
  idempotencyKey: 'smoke-db-task-a-review',
  requestId: 'smoke-mark-db-repeat'
});
assert.equal(m07DbHarnessMarkRepeat.ok, true);
assert.equal(m07DbHarnessMarkRepeat.envelope.data.reviewedRowCount, 1);
assert.equal(m07DbHarnessMarkRepeat.envelope.data.idempotencyRecordCount, 1);

const m07DbHarnessUnknown = handleM07SyntheticTaskStateDatabaseRequest({
  action: 'mark_reviewed',
  taskKey: 'patient Jane Doe MRN 123'
});
const m07DbHarnessUnknownJson = JSON.stringify(m07DbHarnessUnknown);
assert.equal(m07DbHarnessUnknown.ok, false);
assert.equal(m07DbHarnessUnknown.envelope.errors[0].code, 'M07_SYNTHETIC_DB_UNKNOWN_TASK_KEY');
assert.equal(m07DbHarnessUnknownJson.includes('Jane Doe'), false);
assert.equal(m07DbHarnessUnknownJson.includes('MRN 123'), false);

const m07DbHarnessUnsupported = handleM07SyntheticTaskStateDatabaseRequest({
  action: 'send_patient_message',
  taskKey: 'synthetic-task-a'
});
const m07DbHarnessUnsupportedJson = JSON.stringify(m07DbHarnessUnsupported);
assert.equal(m07DbHarnessUnsupported.ok, false);
assert.equal(m07DbHarnessUnsupported.envelope.errors[0].code, 'M07_SYNTHETIC_DB_UNSUPPORTED_ACTION');
assert.equal(m07DbHarnessUnsupportedJson.includes('send_patient_message'), false);

const m07DbRollbackProbe = runM07SyntheticTaskStateDatabaseRollbackProbe();
assert.equal(m07DbRollbackProbe.ok, true);
assert.equal(m07DbRollbackProbe.restoredReviewedRowCount, 0);

const m07DatabaseRepositoryReport = buildM07SyntheticTaskStateDatabaseRepositoryReport();
assert.equal(validateM07SyntheticTaskStateDatabaseRepository().ok, true);
assert.equal(report.m07SyntheticTaskStateDatabaseRepository.policy.status, 'resolved');
assert.equal(m07DatabaseRepositoryReport.rowCount, 5);
assert.equal(m07DatabaseRepositoryReport.reviewedRowCountAfterMark, 1);
assert.equal(m07DatabaseRepositoryReport.idempotencyRecordCountAfterRepeat, 1);
assert.equal(m07DatabaseRepositoryReport.resetReviewedRowCount, 0);
assert.equal(m07DatabaseRepositoryReport.rollbackProbe.ok, true);
assert.deepEqual(m07DatabaseRepositoryReport.forbiddenMatches, []);

assert.equal(m07SyntheticTaskStateDbSeedResetPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateDbSeedResetPolicy.specGapId, 'SPEC_GAP-1141');
assert.equal(m07SyntheticTaskStateDbSeedResetPolicy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStateDbSeedResetPolicy.seedRowCount, 5);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicy.auditRefPolicy, 'not_persisted');
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.seedResetPolicyDefined, true);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.performsDatabaseReads, false);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.persistsAuditRecords, false);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.emitsEvents, false);
assert.equal(m07SyntheticTaskStateDbSeedResetPolicySafety.productBehaviorImplemented, false);

const m07DbSeedResetReport = buildM07SyntheticTaskStateDbSeedResetReport();
assert.equal(validateM07SyntheticTaskStateDbSeedResetPolicy().ok, true);
assert.equal(report.m07SyntheticTaskStateDbSeedResetPolicy.policy.status, 'resolved');
assert.equal(m07DbSeedResetReport.rowCountAfterReset, 5);
assert.equal(m07DbSeedResetReport.reviewedRowCountAfterReset, 0);
assert.equal(m07DbSeedResetReport.idempotencyRecordCountAfterReset, 0);
assert.equal(m07DbSeedResetReport.auditRef, 'not_persisted');

assert.equal(m07SyntheticTaskStateDatabaseAdapterPolicy.status, 'resolved');
assert.equal(m07SyntheticTaskStateDatabaseAdapterPolicy.specGapId, 'SPEC_GAP-1142');
assert.equal(m07SyntheticTaskStateDatabaseAdapterPolicy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskStateDatabaseAdapterPolicy.callableDatabaseMethods.length, 0);
assert.equal(m07SyntheticTaskStateDatabaseAdapterPolicy.blockedMethodNames.length, 7);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.syntheticDataOnly, true);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.adapterSkeletonDefined, true);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.performsDatabaseReads, false);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.performsDatabaseWrites, false);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.sqlStatementExecuted, false);
assert.equal(m07SyntheticTaskStateDatabaseAdapterSafety.productBehaviorImplemented, false);

const m07DbAdapterPreview = previewM07SyntheticTaskStateDatabaseAdapterCall({ methodName: 'writeRow' });
const m07DbAdapterUnknownPreview = previewM07SyntheticTaskStateDatabaseAdapterCall({ methodName: 'Patient Jane Doe MRN 123' });
const m07DbAdapterUnknownJson = JSON.stringify(m07DbAdapterUnknownPreview);
assert.equal(m07DbAdapterPreview.ok, false);
assert.equal(m07DbAdapterPreview.status, 'blocked_until_future_spec_gap');
assert.equal(m07DbAdapterPreview.performsDatabaseAccess, false);
assert.equal(m07DbAdapterUnknownPreview.methodName, 'unknown_method');
assert.equal(m07DbAdapterUnknownPreview.rawInputEchoed, false);
assert.equal(m07DbAdapterUnknownJson.includes('Jane Doe'), false);
assert.equal(m07DbAdapterUnknownJson.includes('MRN 123'), false);

const m07DbAdapterReport = buildM07SyntheticTaskStateDatabaseAdapterReport();
assert.equal(validateM07SyntheticTaskStateDatabaseAdapter().ok, true);
assert.equal(report.m07SyntheticTaskStateDatabaseAdapter.policy.status, 'resolved');
assert.equal(m07DbAdapterReport.callableMethodCount, 0);
assert.equal(m07DbAdapterReport.blockedMethodCount, 7);
assert.deepEqual(m07DbAdapterReport.forbiddenMatches, []);

assert.equal(m07DevSyntheticTaskStateDatabaseListenerPolicy.status, 'resolved');
assert.equal(m07DevSyntheticTaskStateDatabaseListenerPolicy.specGapIds.includes('SPEC_GAP-1137'), true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerPolicy.specGapIds.includes('SPEC_GAP-1138'), true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerPolicy.productionExposureAuthorized, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerPolicy.cloudExposureAuthorized, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.syntheticDataOnly, true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.devOnlyTaskStateDatabaseListenerImplemented, true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.startsServerOnImport, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.bindsOnlyLocalhost, true);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.databaseClientConfigured, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.persistsAuditRecords, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.emitsEvents, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.performsWorkflowRouting, false);
assert.equal(m07DevSyntheticTaskStateDatabaseListenerSafety.productBehaviorImplemented, false);
assert.equal(m07DevSyntheticTaskStateDatabaseRouteDescriptor.path, '/__aura/dev/m07/synthetic-task-state-db');
assert.deepEqual(m07DevSyntheticTaskStateDatabaseRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(m07DevSyntheticTaskStateDatabaseRouteDescriptor.registeredOnImport, false);
assert.equal(m07DevSyntheticTaskStateDatabaseRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);

const m07DevDbListenerReadResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
  method: 'GET',
  path: '/__aura/dev/m07/synthetic-task-state-db'
});
assert.equal(m07DevDbListenerReadResponse.statusCode, 200);
assert.equal(m07DevDbListenerReadResponse.envelope.data.rowCount, 5);

const m07DevDbListenerUnknownRouteResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
  method: 'GET',
  path: '/patient/Jane-Doe/MRN-123'
});
const m07DevDbListenerUnknownRouteJson = JSON.stringify(m07DevDbListenerUnknownRouteResponse.envelope);
assert.equal(m07DevDbListenerUnknownRouteResponse.statusCode, 404);
assert.equal(m07DevDbListenerUnknownRouteJson.includes('Jane-Doe'), false);
assert.equal(m07DevDbListenerUnknownRouteJson.includes('MRN-123'), false);

const m07DevDbListenerReport = buildM07DevSyntheticTaskStateDatabaseListenerReport();
assert.equal(validateM07DevSyntheticTaskStateDatabaseListener().ok, true);
assert.equal(report.m07DevSyntheticTaskStateDatabaseListener.policy.status, 'resolved');
assert.equal(m07DevDbListenerReport.routeCount, 1);
assert.equal(m07DevDbListenerReport.reviewedRowCountAfterRepeat, 1);
assert.equal(m07DevDbListenerReport.idempotencyRecordCountAfterRepeat, 1);
assert.deepEqual(m07DevDbListenerReport.forbiddenMatches, []);

assert.equal(m07RuntimeTransitionCheckpoints65to69Policy.status, 'resolved');
assert.deepEqual(m07RuntimeTransitionCheckpoints65to69Policy.specGapIds, [
  'SPEC_GAP-1156',
  'SPEC_GAP-1157',
  'SPEC_GAP-1158',
  'SPEC_GAP-1159',
  'SPEC_GAP-1160'
]);
assert.equal(m07RuntimeTransitionCheckpoints65to69Policy.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07RuntimeTransitionCheckpoints65to69Policy.routePath, '/__aura/dev/m07/synthetic-task-state-db');
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.syntheticDataOnly, true);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.checkpointPackImplemented, true);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.processLocalSyntheticDatabaseHarnessUsed, true);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.liveDatabaseConnectionConfigured, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.sqlMigrationAdded, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.sqlStatementExecuted, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.durableDatabasePersistenceImplemented, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.browserNetworkCallsConfigured, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.persistsAuditRecords, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.enforcesRbac, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.emitsEvents, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.performsWorkflowRouting, false);
assert.equal(m07RuntimeTransitionCheckpoints65to69Safety.productBehaviorImplemented, false);

assert.equal(m07SyntheticTaskDbSchemaDecision.specGapId, 'SPEC_GAP-1156');
assert.equal(m07SyntheticTaskDbSchemaDecision.sourceSqlObject, 'aura.m07_visit_prep_task');
assert.equal(m07SyntheticTaskDbSchemaDecision.sourceColumnCountExpected, 30);
assert.equal(m07SyntheticTaskDbSchemaDecision.sourceIndexCountExpected, 5);
assert.equal(m07SyntheticTaskDbSchemaDecision.durablePersistenceAuthorized, false);
assert.equal(m07SyntheticTaskSqlMigrationDecision.specGapId, 'SPEC_GAP-1157');
assert.equal(m07SyntheticTaskSqlMigrationDecision.migrationFileAdded, false);
assert.equal(m07SyntheticTaskSqlMigrationDecision.sqlStatementGenerated, false);
assert.equal(m07SyntheticTaskSqlMigrationDecision.sqlStatementExecuted, false);
assert.equal(m07SyntheticTaskDbAdapterIntegrationPreview.specGapId, 'SPEC_GAP-1158');
assert.equal(m07SyntheticTaskDbAdapterIntegrationPreview.previewDoesNotExecuteSql, true);
assert.equal(m07SyntheticTaskDbAdapterIntegrationPreview.previewDoesNotOpenConnection, true);
assert.equal(m07SyntheticTaskDbBackedDevRoutePilot.specGapId, 'SPEC_GAP-1159');
assert.equal(m07SyntheticTaskDbBackedDevRoutePilot.routePath, '/__aura/dev/m07/synthetic-task-state-db');
assert.equal(m07SyntheticTaskDbBackedDevRoutePilot.startsServerOnImport, false);
assert.equal(m07SyntheticTaskDbBackedDevRoutePilot.liveDatabaseConnectionConfigured, false);
assert.equal(m07SyntheticTaskBrowserDbBackedReviewPath.specGapId, 'SPEC_GAP-1160');
assert.equal(m07SyntheticTaskBrowserDbBackedReviewPath.browserTransportConfigured, false);
assert.equal(m07SyntheticTaskBrowserDbBackedReviewPath.performsNetworkCalls, false);
assert.equal(m07SyntheticTaskBrowserDbBackedReviewPath.localFallbackRemainsDefault, true);

const m07RuntimeCheckpoint69Report = buildM07RuntimeTransitionCheckpoints65to69Report();
assert.equal(validateM07RuntimeTransitionCheckpoints65to69().ok, true);
assert.equal(report.m07RuntimeTransitionCheckpoints65to69.policy.status, 'resolved');
assert.equal(m07RuntimeCheckpoint69Report.checkpointCount, 5);
assert.equal(m07RuntimeCheckpoint69Report.checkpoints.map((checkpoint) => checkpoint.checkpoint).join('|'), '65|66|67|68|69');
assert.equal(m07RuntimeCheckpoint69Report.recognizedTaskKeyCount, 5);
assert.equal(m07RuntimeCheckpoint69Report.schemaEvidence.sourceColumnCount, 30);
assert.equal(m07RuntimeCheckpoint69Report.schemaEvidence.sourceIndexCount, 5);
assert.equal(m07RuntimeCheckpoint69Report.schemaEvidence.candidateRowCount, 5);
assert.equal(m07RuntimeCheckpoint69Report.migrationEvidence.migrationFileAdded, false);
assert.equal(m07RuntimeCheckpoint69Report.migrationEvidence.sqlStatementGenerated, false);
assert.equal(m07RuntimeCheckpoint69Report.migrationEvidence.sqlStatementExecuted, false);
assert.equal(m07RuntimeCheckpoint69Report.adapterIntegrationEvidence.adapterValidationOk, true);
assert.equal(m07RuntimeCheckpoint69Report.adapterIntegrationEvidence.blockedPreview.ok, false);
assert.equal(m07RuntimeCheckpoint69Report.adapterIntegrationEvidence.blockedPreview.performsDatabaseAccess, false);
assert.equal(m07RuntimeCheckpoint69Report.processLocalRepositoryEvidence.repositoryValidationOk, true);
assert.equal(m07RuntimeCheckpoint69Report.processLocalRepositoryEvidence.rowCount, 5);
assert.equal(m07RuntimeCheckpoint69Report.processLocalRepositoryEvidence.rollbackProbeOk, true);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.listenerValidationOk, true);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.routeCount, 1);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.readStatusCode, 200);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.markStatusCode, 200);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.auditRef, 'not_persisted');
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.enforcesRbac, false);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.startsServerOnImport, false);
assert.equal(m07RuntimeCheckpoint69Report.devRoutePilotEvidence.productionExposedRouteCount, 0);
assert.equal(m07RuntimeCheckpoint69Report.browserReviewPathEvidence.browserTransportConfigured, false);
assert.equal(m07RuntimeCheckpoint69Report.browserReviewPathEvidence.performsNetworkCalls, false);
assert.equal(m07RuntimeCheckpoint69Report.browserReviewPathEvidence.requestPreview.previewOnly, true);
assert.deepEqual(m07RuntimeCheckpoint69Report.forbiddenMatches, []);
assert.equal(m07RuntimeCheckpoint69Report.auditRef, 'not_persisted');
assert.equal(m07RuntimeCheckpoint69Report.permissions.enforcesRbac, false);

assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.status, 'resolved');
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1143');
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.sourceSqlObjects.length, 5);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.workflowWorkerAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.databasePersistencePilotAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.databasePersistenceImplemented, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.startsWorker, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.emitsEvents, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.consumesEvents, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticWorkflowPersistenceDecisionSafety.productBehaviorImplemented, false);

const m04PersistenceDecisionReport = buildM04SyntheticWorkflowPersistenceDecisionReport();
assert.equal(validateM04SyntheticWorkflowPersistenceDecision().ok, true);
assert.equal(report.m04SyntheticWorkflowPersistenceDecision.policy.status, 'resolved');
assert.equal(m04PersistenceDecisionReport.sourceSqlObjects.length, 5);
assert.equal(m04PersistenceDecisionReport.decisionMatrix.length, 7);
assert.deepEqual(m04PersistenceDecisionReport.forbiddenMatches, []);

assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.status, 'resolved');
assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.specGapId, 'SPEC_GAP-1144');
assert.equal(m04SyntheticWorkflowDatabaseRepositoryPolicy.sourceSqlObjects.length, 5);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.syntheticDataOnly, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.databaseBackedSyntheticPersistenceImplemented, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.usesSyntheticDatabaseHarness, true);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsDatabaseReads, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsDatabaseWrites, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.startsWorker, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.emitsEvents, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.consumesEvents, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticWorkflowDatabaseRepositorySafety.productBehaviorImplemented, false);

const m04WorkflowDbStart = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'start_synthetic_workflow_preview',
  workflowKey: 'm04.previsit-readiness-preview',
  workflowRunKey: 'api-smoke-m04-workflow-run',
  idempotencyKey: 'api-smoke-m04-start'
});
assert.equal(m04WorkflowDbStart.errors.length, 0);
assert.equal(m04WorkflowDbStart.data.workflowRunRowCount, 1);
assert.equal(m04WorkflowDbStart.data.disabledBehaviorFlags.startsWorker, false);
assert.equal(m04WorkflowDbStart.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(m04WorkflowDbStart.data.disabledBehaviorFlags.routesRealWorkflows, false);

const m04WorkflowDbUnknown = handleM04SyntheticWorkflowDatabaseRequest({
  action: 'complete_synthetic_task',
  taskKey: 'patient Jane Doe MRN 123'
});
assert.equal(m04WorkflowDbUnknown.data, null);
assert.equal(m04WorkflowDbUnknown.errors[0].code, 'SYNTHETIC_WORKFLOW_UNKNOWN_TASK_KEY');
assert.equal(JSON.stringify(m04WorkflowDbUnknown).includes('Jane Doe'), false);
assert.equal(JSON.stringify(m04WorkflowDbUnknown).includes('MRN'), false);

const m04WorkflowDbReport = buildM04SyntheticWorkflowDatabaseRepositoryReport();
assert.equal(validateM04SyntheticWorkflowDatabaseRepository().ok, true);
assert.equal(report.m04SyntheticWorkflowDatabaseRepository.policy.status, 'resolved');
assert.equal(m04WorkflowDbReport.workflowDefinitionRowCount, 2);
assert.equal(m04WorkflowDbReport.taskRowCount, 3);
assert.equal(m04WorkflowDbReport.workflowRunRowCountAfterRepeat, 1);
assert.equal(m04WorkflowDbReport.assignmentRowCountAfterAssign, 1);
assert.equal(m04WorkflowDbReport.outcomeRowCountAfterRepeat, 1);
assert.equal(m04WorkflowDbReport.idempotencyRecordCountAfterRepeat, 3);
assert.deepEqual(m04WorkflowDbReport.forbiddenMatches, []);

assert.equal(m04DevSyntheticWorkflowStateListenerPolicy.status, 'resolved');
assert.equal(m04DevSyntheticWorkflowStateListenerPolicy.specGapId, 'SPEC_GAP-1134');
assert.equal(m04DevSyntheticWorkflowStateListenerPolicy.productionExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowStateListenerPolicy.cloudExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowStateListenerPolicy.auditRefPolicy, 'not_persisted');
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.syntheticDataOnly, true);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.devOnlyWorkflowStateListenerImplemented, true);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.startsServerOnImport, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.bindsOnlyLocalhost, true);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.productionExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.enforcesRbac, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.persistsAuditRecords, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsDatabaseAccess, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.emitsEvents, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.consumesEvents, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsWorkflowRouting, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.sendsPatientCommunications, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsClinicalDecisioning, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsBillingCodingOrClaimActions, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsInfectionControlDecisioning, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.performsAiBehavior, false);
assert.equal(m04DevSyntheticWorkflowStateListenerSafety.productBehaviorImplemented, false);
assert.equal(m04DevSyntheticWorkflowStateRouteDescriptor.path, '/__aura/dev/m04/synthetic-workflow-state');
assert.deepEqual(m04DevSyntheticWorkflowStateRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(m04DevSyntheticWorkflowStateRouteDescriptor.registeredOnImport, false);
assert.equal(m04DevSyntheticWorkflowStateRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);

const m04DevWorkflowStateReport = buildM04DevSyntheticWorkflowStateListenerReport();
assert.equal(validateM04DevSyntheticWorkflowStateListener().ok, true);
assert.equal(report.m04DevSyntheticWorkflowStateListener.policy.status, 'resolved');
assert.equal(m04DevWorkflowStateReport.routeCount, 1);
assert.equal(m04DevWorkflowStateReport.readResponse.statusCode, 200);
assert.equal(m04DevWorkflowStateReport.startResponse.statusCode, 200);
assert.equal(m04DevWorkflowStateReport.assignResponse.statusCode, 200);
assert.equal(m04DevWorkflowStateReport.completeResponse.statusCode, 200);
assert.equal(m04DevWorkflowStateReport.resetResponse.statusCode, 200);
assert.equal(m04DevWorkflowStateReport.unknownTaskResponse.statusCode, 400);
assert.equal(m04DevWorkflowStateReport.unsupportedActionResponse.statusCode, 400);
assert.equal(m04DevWorkflowStateReport.unknownRouteResponse.statusCode, 404);
assert.equal(m04DevWorkflowStateReport.unsupportedFieldResponse.statusCode, 400);
assert.deepEqual(m04DevWorkflowStateReport.forbiddenMatches, []);
assert.equal(m04DevWorkflowStateReport.completeResponse.envelope.auditRef, 'not_persisted');
assert.equal(m04DevWorkflowStateReport.completeResponse.envelope.permissions.enforcesRbac, false);

const m04DevReadResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
  method: 'GET',
  path: '/__aura/dev/m04/synthetic-workflow-state'
});
assert.equal(m04DevReadResponse.statusCode, 200);
assert.equal(m04DevReadResponse.envelope.data.taskCount, 3);

const m04DevUnsupportedFieldResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
  method: 'POST',
  path: '/__aura/dev/m04/synthetic-workflow-state',
  hasBody: true,
  body: { action: 'read_workflow_snapshot', patientName: 'Jane Doe' }
});
const m04DevUnsupportedFieldJson = JSON.stringify(m04DevUnsupportedFieldResponse);
assert.equal(m04DevUnsupportedFieldResponse.statusCode, 400);
assert(!m04DevUnsupportedFieldJson.includes('Jane Doe'));
assert(!m04DevUnsupportedFieldJson.includes('patientName'));

const m04DevNoisyRouteResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
  method: 'GET',
  path: '/patient/Jane-Doe/MRN-123'
});
const m04DevNoisyRouteJson = JSON.stringify(m04DevNoisyRouteResponse);
assert.equal(m04DevNoisyRouteResponse.statusCode, 404);
assert(!m04DevNoisyRouteJson.includes('Jane-Doe'));
assert(!m04DevNoisyRouteJson.includes('MRN-123'));

assert.equal(m04DevSyntheticWorkflowStateHardeningPolicy.status, 'resolved');
assert.equal(m04DevSyntheticWorkflowStateHardeningPolicy.specGapId, 'SPEC_GAP-1145');
assert.equal(m04DevSyntheticWorkflowStateHardeningPolicy.predecessorRouteSpecGapId, 'SPEC_GAP-1134');
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.syntheticDataOnly, true);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.hardeningEvidenceImplemented, true);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.canonicalEnvelopeCoverageProven, true);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.phiSafeFailureCoverageProven, true);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.disabledActionProofImplemented, true);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.startsServerOnImport, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.productionExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.performsDatabaseAccess, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.persistsAuditRecords, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.enforcesRbac, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.emitsEvents, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.consumesEvents, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.performsWorkflowRouting, false);
assert.equal(m04DevSyntheticWorkflowStateHardeningSafety.productBehaviorImplemented, false);

const m04DevHardeningReport = buildM04DevSyntheticWorkflowStateHardeningReport();
assert.equal(validateM04DevSyntheticWorkflowStateHardening().ok, true);
assert.equal(report.m04DevSyntheticWorkflowStateHardening.policy.status, 'resolved');
assert.equal(m04DevHardeningReport.predecessorRouteValidation.ok, true);
assert.equal(m04DevHardeningReport.routeCount, 1);
assert.equal(m04DevHardeningReport.unsupportedMethodResponse.statusCode, 405);
assert.equal(m04DevHardeningReport.queryResponse.statusCode, 400);
assert.equal(m04DevHardeningReport.getBodyResponse.statusCode, 400);
assert.equal(m04DevHardeningReport.deleteBodyResponse.statusCode, 400);
assert.equal(m04DevHardeningReport.auditRef, 'not_persisted');
assert.equal(m04DevHardeningReport.permissions.enforcesRbac, false);
assert.equal(m04DevHardeningReport.startsServerOnImport, false);
assert.equal(m04DevHardeningReport.activeRouteCountOnImport, 0);
assert.equal(m04DevHardeningReport.productionExposedRouteCount, 0);
assert.deepEqual(m04DevHardeningReport.forbiddenMatches, []);

assert.equal(m04DevSyntheticWorkflowDatabaseListenerPolicy.status, 'resolved');
assert.equal(m04DevSyntheticWorkflowDatabaseListenerPolicy.specGapId, 'SPEC_GAP-1164');
assert.equal(m04DevSyntheticWorkflowDatabaseListenerPolicy.productionExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerPolicy.cloudExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerPolicy.auditRefPolicy, 'not_persisted');
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.syntheticDataOnly, true);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.devOnlyWorkflowDatabaseListenerImplemented, true);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.usesSyntheticDatabaseHarness, true);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.startsServerOnImport, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.bindsOnlyLocalhost, true);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.productionExposureAuthorized, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.liveDatabaseConnectionConfigured, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.performsDatabaseAccess, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.performsDatabaseReads, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.performsDatabaseWrites, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.sqlMigrationAdded, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.sqlStatementExecuted, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.persistsAuditRecords, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.emitsEvents, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.consumesEvents, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.performsWorkflowRouting, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.startsWorker, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.sendsPatientCommunications, false);
assert.equal(m04DevSyntheticWorkflowDatabaseListenerSafety.productBehaviorImplemented, false);
assert.equal(m04DevSyntheticWorkflowDatabaseRouteDescriptor.path, '/__aura/dev/m04/synthetic-workflow-db');
assert.deepEqual(m04DevSyntheticWorkflowDatabaseRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(m04DevSyntheticWorkflowDatabaseRouteDescriptor.registeredOnImport, false);
assert.equal(m04DevSyntheticWorkflowDatabaseRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);

const m04DevWorkflowDbReport = buildM04DevSyntheticWorkflowDatabaseListenerReport();
assert.equal(validateM04DevSyntheticWorkflowDatabaseListener().ok, true);
assert.equal(report.m04DevSyntheticWorkflowDatabaseListener.policy.status, 'resolved');
assert.equal(m04DevWorkflowDbReport.routeCount, 1);
assert.equal(m04DevWorkflowDbReport.readResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.startResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.repeatedStartResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.assignResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.completeResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.repeatedCompleteResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.resetResponse.statusCode, 200);
assert.equal(m04DevWorkflowDbReport.unknownTaskResponse.statusCode, 400);
assert.equal(m04DevWorkflowDbReport.unsupportedActionResponse.statusCode, 400);
assert.equal(m04DevWorkflowDbReport.unsupportedFieldResponse.statusCode, 400);
assert.equal(m04DevWorkflowDbReport.unknownRouteResponse.statusCode, 404);
assert.equal(m04DevWorkflowDbReport.unsupportedMethodResponse.statusCode, 405);
assert.equal(m04DevWorkflowDbReport.queryResponse.statusCode, 400);
assert.equal(m04DevWorkflowDbReport.workflowRunRowCountAfterRepeat, 1);
assert.equal(m04DevWorkflowDbReport.outcomeRowCountAfterRepeat, 1);
assert.equal(m04DevWorkflowDbReport.idempotencyRecordCountAfterRepeat, 3);
assert.equal(m04DevWorkflowDbReport.resetCompletedTaskCount, 0);
assert.deepEqual(m04DevWorkflowDbReport.forbiddenMatches, []);
assert.equal(m04DevWorkflowDbReport.completeResponse.envelope.auditRef, 'not_persisted');
assert.equal(m04DevWorkflowDbReport.completeResponse.envelope.permissions.enforcesRbac, false);

const m04DevDbReadResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
  method: 'GET',
  path: '/__aura/dev/m04/synthetic-workflow-db'
});
assert.equal(m04DevDbReadResponse.statusCode, 200);
assert.equal(m04DevDbReadResponse.envelope.data.taskRowCount, 3);

const m04DevDbUnsupportedFieldResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
  method: 'POST',
  path: '/__aura/dev/m04/synthetic-workflow-db',
  hasBody: true,
  body: { action: 'read_workflow_snapshot', patientName: 'Jane Doe' }
});
const m04DevDbUnsupportedFieldJson = JSON.stringify(m04DevDbUnsupportedFieldResponse);
assert.equal(m04DevDbUnsupportedFieldResponse.statusCode, 400);
assert(!m04DevDbUnsupportedFieldJson.includes('Jane Doe'));
assert(!m04DevDbUnsupportedFieldJson.includes('patientName'));

assert.equal(devSyntheticEventRuntimeListenerPolicy.status, 'resolved');
assert.equal(devSyntheticEventRuntimeListenerPolicy.specGapId, 'SPEC_GAP-1136');
assert.equal(devSyntheticEventRuntimeListenerPolicy.productionExposureAuthorized, false);
assert.equal(devSyntheticEventRuntimeListenerPolicy.cloudExposureAuthorized, false);
assert.equal(devSyntheticEventRuntimeListenerPolicy.auditRefPolicy, 'not_persisted');
assert.equal(devSyntheticEventRuntimeListenerSafety.syntheticDataOnly, true);
assert.equal(devSyntheticEventRuntimeListenerSafety.devOnlySyntheticEventRuntimeListenerImplemented, true);
assert.equal(devSyntheticEventRuntimeListenerSafety.startsServerOnImport, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(devSyntheticEventRuntimeListenerSafety.bindsOnlyLocalhost, true);
assert.equal(devSyntheticEventRuntimeListenerSafety.productionExposureAuthorized, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.startsEventBus, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.registersProducers, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.registersConsumers, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.emitsEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.publishesEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.consumesEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.subscribesToEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.persistsEventEnvelopes, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.createsDeadLetters, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.replaysEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.advancesWorkflowFromEvents, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.persistsAuditRecords, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.performsDatabaseAccess, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.callsExternalSystems, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.sendsPatientCommunications, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.performsClinicalDecisioning, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.performsBillingCodingOrClaimActions, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.performsInfectionControlDecisioning, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.performsAiBehavior, false);
assert.equal(devSyntheticEventRuntimeListenerSafety.productBehaviorImplemented, false);
assert.equal(devSyntheticEventRuntimeRouteDescriptor.path, '/__aura/dev/events/synthetic-event-runtime');
assert.deepEqual(devSyntheticEventRuntimeRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(devSyntheticEventRuntimeRouteDescriptor.registeredOnImport, false);
assert.equal(devSyntheticEventRuntimeRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);
assert.equal(devSyntheticEventRuntimeRouteDescriptor.catalogEventCount, 211);

const devEventRuntimeReport = buildDevSyntheticEventRuntimeListenerReport();
assert.equal(validateDevSyntheticEventRuntimeListener().ok, true);
assert.equal(report.devSyntheticEventRuntimeListener.policy.status, 'resolved');
assert.equal(devEventRuntimeReport.routeCount, 1);
assert.equal(devEventRuntimeReport.readResponse.statusCode, 200);
assert.equal(devEventRuntimeReport.recordResponse.statusCode, 200);
assert.equal(devEventRuntimeReport.repeatedRecordResponse.statusCode, 200);
assert.equal(devEventRuntimeReport.legacyAliasResponse.statusCode, 400);
assert.equal(devEventRuntimeReport.unknownEventResponse.statusCode, 400);
assert.equal(devEventRuntimeReport.unsupportedActionResponse.statusCode, 400);
assert.equal(devEventRuntimeReport.unsupportedFieldResponse.statusCode, 400);
assert.equal(devEventRuntimeReport.unknownRouteResponse.statusCode, 404);
assert.equal(devEventRuntimeReport.resetResponse.statusCode, 200);
assert.equal(devEventRuntimeReport.idempotentRecordedEventCount, 1);
assert.equal(devEventRuntimeReport.resetRecordedEventCount, 0);
assert.deepEqual(devEventRuntimeReport.forbiddenMatches, []);
assert.equal(devEventRuntimeReport.recordResponse.envelope.auditRef, 'not_persisted');
assert.equal(devEventRuntimeReport.recordResponse.envelope.permissions.enforcesRbac, false);
assert.equal(devEventRuntimeReport.recordResponse.envelope.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(devEventRuntimeReport.recordResponse.envelope.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(devEventRuntimeReport.recordResponse.envelope.data.disabledBehaviorFlags.persistsEventEnvelopes, false);
assert.equal(devEventRuntimeReport.recordResponse.envelope.data.disabledBehaviorFlags.performsWorkflowRouting, false);

const devEventReadResponse = buildDevSyntheticEventRuntimeHttpResponse({
  method: 'GET',
  path: '/__aura/dev/events/synthetic-event-runtime'
});
assert.equal(devEventReadResponse.statusCode, 200);
assert.equal(devEventReadResponse.envelope.data.catalogEventCount, 211);

const devEventUnsupportedFieldResponse = buildDevSyntheticEventRuntimeHttpResponse({
  method: 'POST',
  path: '/__aura/dev/events/synthetic-event-runtime',
  hasBody: true,
  body: { action: 'read_event_snapshot', patientName: 'Jane Doe' }
});
const devEventUnsupportedFieldJson = JSON.stringify(devEventUnsupportedFieldResponse);
assert.equal(devEventUnsupportedFieldResponse.statusCode, 400);
assert(!devEventUnsupportedFieldJson.includes('Jane Doe'));
assert(!devEventUnsupportedFieldJson.includes('patientName'));

const devEventNoisyRouteResponse = buildDevSyntheticEventRuntimeHttpResponse({
  method: 'GET',
  path: '/patient/Jane-Doe/MRN-123'
});
const devEventNoisyRouteJson = JSON.stringify(devEventNoisyRouteResponse);
assert.equal(devEventNoisyRouteResponse.statusCode, 404);
assert(!devEventNoisyRouteJson.includes('Jane-Doe'));
assert(!devEventNoisyRouteJson.includes('MRN-123'));

assert.equal(devSyntheticEventDatabaseListenerPolicy.status, 'resolved');
assert.equal(devSyntheticEventDatabaseListenerPolicy.specGapId, 'SPEC_GAP-1167');
assert.equal(devSyntheticEventDatabaseListenerPolicy.productionExposureAuthorized, false);
assert.equal(devSyntheticEventDatabaseListenerPolicy.cloudExposureAuthorized, false);
assert.equal(devSyntheticEventDatabaseListenerPolicy.auditRefPolicy, 'not_persisted');
assert.equal(devSyntheticEventDatabaseListenerSafety.syntheticDataOnly, true);
assert.equal(devSyntheticEventDatabaseListenerSafety.devOnlySyntheticEventDatabaseListenerImplemented, true);
assert.equal(devSyntheticEventDatabaseListenerSafety.usesSyntheticDatabaseHarness, true);
assert.equal(devSyntheticEventDatabaseListenerSafety.startsServerOnImport, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.canStartDevOnlyServerWhenExplicitlyCalled, true);
assert.equal(devSyntheticEventDatabaseListenerSafety.bindsOnlyLocalhost, true);
assert.equal(devSyntheticEventDatabaseListenerSafety.productionExposureAuthorized, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.startsEventBus, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.registersProducers, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.registersConsumers, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.emitsEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.publishesEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.consumesEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.subscribesToEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.persistsDurableEventEnvelopes, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.createsDeadLetters, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.replaysEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.advancesWorkflowFromEvents, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.liveDatabaseConnectionConfigured, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.performsDatabaseAccess, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.performsDatabaseReads, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.performsDatabaseWrites, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.sqlMigrationAdded, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.sqlStatementExecuted, false);
assert.equal(devSyntheticEventDatabaseListenerSafety.productBehaviorImplemented, false);
assert.equal(devSyntheticEventDatabaseRouteDescriptor.path, '/__aura/dev/events/synthetic-event-db');
assert.deepEqual(devSyntheticEventDatabaseRouteDescriptor.methods, ['GET', 'POST', 'DELETE']);
assert.equal(devSyntheticEventDatabaseRouteDescriptor.registeredOnImport, false);
assert.equal(devSyntheticEventDatabaseRouteDescriptor.registeredWhenDevListenerExplicitlyStarted, true);
assert.equal(devSyntheticEventDatabaseRouteDescriptor.catalogEventCount, 211);

const devEventDbReport = buildDevSyntheticEventDatabaseListenerReport();
assert.equal(validateDevSyntheticEventDatabaseListener().ok, true);
assert.equal(report.devSyntheticEventDatabaseListener.policy.status, 'resolved');
assert.equal(devEventDbReport.routeCount, 1);
assert.equal(devEventDbReport.readResponse.statusCode, 200);
assert.equal(devEventDbReport.recordResponse.statusCode, 200);
assert.equal(devEventDbReport.repeatedRecordResponse.statusCode, 200);
assert.equal(devEventDbReport.legacyAliasResponse.statusCode, 400);
assert.equal(devEventDbReport.unknownEventResponse.statusCode, 400);
assert.equal(devEventDbReport.unsupportedActionResponse.statusCode, 400);
assert.equal(devEventDbReport.unsupportedFieldResponse.statusCode, 400);
assert.equal(devEventDbReport.unknownRouteResponse.statusCode, 404);
assert.equal(devEventDbReport.unsupportedMethodResponse.statusCode, 405);
assert.equal(devEventDbReport.queryResponse.statusCode, 400);
assert.equal(devEventDbReport.resetResponse.statusCode, 200);
assert.equal(devEventDbReport.idempotentEventEnvelopeRowCount, 1);
assert.equal(devEventDbReport.idempotentRecordCount, 1);
assert.equal(devEventDbReport.resetEventEnvelopeRowCount, 0);
assert.deepEqual(devEventDbReport.forbiddenMatches, []);
assert.equal(devEventDbReport.recordResponse.envelope.auditRef, 'not_persisted');
assert.equal(devEventDbReport.recordResponse.envelope.permissions.enforcesRbac, false);
assert.equal(devEventDbReport.recordResponse.envelope.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(devEventDbReport.recordResponse.envelope.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(devEventDbReport.recordResponse.envelope.data.disabledBehaviorFlags.persistsDurableEventEnvelopes, false);
assert.equal(devEventDbReport.recordResponse.envelope.data.disabledBehaviorFlags.advancesWorkflowFromEvents, false);

const devEventDbReadResponse = buildDevSyntheticEventDatabaseHttpResponse({
  method: 'GET',
  path: '/__aura/dev/events/synthetic-event-db'
});
assert.equal(devEventDbReadResponse.statusCode, 200);
assert.equal(devEventDbReadResponse.envelope.data.catalogEventCount, 211);

const devEventDbUnsupportedFieldResponse = buildDevSyntheticEventDatabaseHttpResponse({
  method: 'POST',
  path: '/__aura/dev/events/synthetic-event-db',
  hasBody: true,
  body: { action: 'read_event_snapshot', patientName: 'Jane Doe' }
});
const devEventDbUnsupportedFieldJson = JSON.stringify(devEventDbUnsupportedFieldResponse);
assert.equal(devEventDbUnsupportedFieldResponse.statusCode, 400);
assert(!devEventDbUnsupportedFieldJson.includes('Jane Doe'));
assert(!devEventDbUnsupportedFieldJson.includes('patientName'));

assert.equal(syntheticEventCatalogEnforcementPolicy.status, 'resolved');
assert.equal(syntheticEventCatalogEnforcementPolicy.specGapId, 'SPEC_GAP-1146');
assert.equal(syntheticEventCatalogEnforcementPolicy.catalogEventCount, 211);
assert.equal(syntheticEventCatalogEnforcementSafety.syntheticDataOnly, true);
assert.equal(syntheticEventCatalogEnforcementSafety.catalogEnforcementHardened, true);
assert.equal(syntheticEventCatalogEnforcementSafety.rejectsLegacyAliases, true);
assert.equal(syntheticEventCatalogEnforcementSafety.rejectsUnknownEventNames, true);
assert.equal(syntheticEventCatalogEnforcementSafety.emitsEvents, false);
assert.equal(syntheticEventCatalogEnforcementSafety.consumesEvents, false);
assert.equal(syntheticEventCatalogEnforcementSafety.persistsEventEnvelopes, false);
assert.equal(syntheticEventCatalogEnforcementSafety.productBehaviorImplemented, false);

const eventCatalogReport = buildSyntheticEventCatalogEnforcementReport();
assert.equal(validateSyntheticEventCatalogEnforcement().ok, true);
assert.equal(report.syntheticEventCatalogEnforcement.policy.status, 'resolved');
assert.equal(eventCatalogReport.knownEventResponse.errors.length, 0);
assert.equal(eventCatalogReport.legacyAliasResponse.errors[0].code, 'SYNTHETIC_EVENT_LEGACY_ALIAS_NOT_RUNTIME');
assert.equal(eventCatalogReport.unknownEventResponse.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.deepEqual(eventCatalogReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1147');
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.databasePersistenceImplemented, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.createsDeadLetters, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventEnvelopePersistenceDecisionSafety.productBehaviorImplemented, false);

const eventPersistenceDecisionReport = buildSyntheticEventEnvelopePersistenceDecisionReport();
assert.equal(validateSyntheticEventEnvelopePersistenceDecision().ok, true);
assert.equal(report.syntheticEventEnvelopePersistenceDecision.policy.status, 'resolved');
assert.equal(eventPersistenceDecisionReport.sourceSqlObjects.length, 2);
assert.equal(eventPersistenceDecisionReport.decisionMatrix.length, 7);
assert.deepEqual(eventPersistenceDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.specGapId, 'SPEC_GAP-1165');
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.sourceSqlObjectsSelected, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.tenantLabelDecisionDefined, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.idempotencyBoundaryDefined, true);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopeDbSchemaDecisionSafety.productBehaviorImplemented, false);

const eventDbSchemaDecisionReport = buildSyntheticEventEnvelopeDbSchemaDecisionReport();
assert.equal(validateSyntheticEventEnvelopeDbSchemaDecision().ok, true);
assert.equal(report.syntheticEventEnvelopeDbSchemaDecision.policy.status, 'resolved');
assert.equal(eventDbSchemaDecisionReport.sourceSqlObjects.length, 2);
assert.equal(eventDbSchemaDecisionReport.decisionMatrix.length, 6);
assert.equal(eventDbSchemaDecisionReport.catalogEventCount, 211);
assert.deepEqual(eventDbSchemaDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.specGapId, 'SPEC_GAP-1166');
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.sqlMigrationAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.durablePersistenceAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.eventBusAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.noSqlMigrationDecisionImplemented, true);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlMigrationAdded, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlMigrationScaffoldAdded, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlStatementGenerated, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.sqlStatementExecuted, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.performsDatabaseAccess, false);
assert.equal(syntheticEventEnvelopeSqlMigrationDecisionSafety.productBehaviorImplemented, false);

const eventSqlMigrationDecisionReport = buildSyntheticEventEnvelopeSqlMigrationDecisionReport();
assert.equal(validateSyntheticEventEnvelopeSqlMigrationDecision().ok, true);
assert.equal(report.syntheticEventEnvelopeSqlMigrationDecision.policy.status, 'resolved');
assert.equal(eventSqlMigrationDecisionReport.migrationAdded, false);
assert.equal(eventSqlMigrationDecisionReport.migrationScaffoldAdded, false);
assert.equal(eventSqlMigrationDecisionReport.sqlGenerated, false);
assert.equal(eventSqlMigrationDecisionReport.sqlExecuted, false);
assert.deepEqual(eventSqlMigrationDecisionReport.forbiddenMatches, []);

assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.status, 'resolved');
assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.specGapId, 'SPEC_GAP-1148');
assert.equal(syntheticEventEnvelopeDatabaseRepositoryPolicy.sourceSqlObjects.length, 2);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.syntheticDataOnly, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.databaseBackedSyntheticPersistenceImplemented, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.usesSyntheticDatabaseHarness, true);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.liveDatabaseConnectionConfigured, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.performsDatabaseReads, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.performsDatabaseWrites, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.startsEventBus, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.emitsEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.consumesEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.createsDeadLetters, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.replaysEvents, false);
assert.equal(syntheticEventEnvelopeDatabaseRepositorySafety.productBehaviorImplemented, false);

const eventDbRecord = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'task.created',
  syntheticEventKey: 'api-smoke-event-db-task-created',
  tenantLabel: 'synthetic_tenant_reference_site',
  actorRoleLabel: 'M04 workflow reviewer'
});
assert.equal(eventDbRecord.errors.length, 0);
assert.equal(eventDbRecord.data.eventEnvelopeRowCount, 1);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.emitsEvents, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.consumesEvents, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.persistsDurableEventEnvelopes, false);
assert.equal(eventDbRecord.data.disabledBehaviorFlags.advancesWorkflowFromEvents, false);

const eventDbUnknown = handleSyntheticEventEnvelopeDatabaseRequest({
  action: 'record_synthetic_event',
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'api-smoke-event-db-unknown'
});
assert.equal(eventDbUnknown.data, null);
assert.equal(eventDbUnknown.errors[0].code, 'SYNTHETIC_EVENT_UNKNOWN_EVENT_NAME');
assert.equal(JSON.stringify(eventDbUnknown).includes('Jane Doe'), false);
assert.equal(JSON.stringify(eventDbUnknown).includes('MRN'), false);

const eventDbReport = buildSyntheticEventEnvelopeDatabaseRepositoryReport();
assert.equal(validateSyntheticEventEnvelopeDatabaseRepository().ok, true);
assert.equal(report.syntheticEventEnvelopeDatabaseRepository.policy.status, 'resolved');
assert.equal(eventDbReport.eventEnvelopeRowCountAfterRepeat, 1);
assert.equal(eventDbReport.idempotencyRecordCountAfterRepeat, 1);
assert.equal(eventDbReport.resetEventEnvelopeRowCount, 0);
assert.equal(eventDbReport.rollbackProbe.ok, true);
assert.deepEqual(eventDbReport.forbiddenMatches, []);

assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.specGapId, 'SPEC_GAP-1149');
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.operatorReviewRequired, true);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.executableReplayAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.deadLetterPersistenceAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionPolicy.implementationAuthorized, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.syntheticDataOnly, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.deadLetterPreviewAllowed, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.replayPreviewAllowed, true);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.createsDeadLetters, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventDeadLetterReplayDecisionSafety.productBehaviorImplemented, false);

const deadLetterDecisionReport = buildSyntheticEventDeadLetterReplayDecisionReport();
assert.equal(validateSyntheticEventDeadLetterReplayDecision().ok, true);
assert.equal(report.syntheticEventDeadLetterReplayDecision.policy.status, 'resolved');
assert.equal(deadLetterDecisionReport.decisionMatrix.length, 4);
assert.equal(deadLetterDecisionReport.eventDatabaseHarnessValidationOk, true);

assert.equal(syntheticEventDeadLetterReplayPreviewSafety.syntheticDataOnly, true);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.importOnlyPreviewImplemented, true);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.createsReplayJobs, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.replaysEvents, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.advancesWorkflowFromEvents, false);
assert.equal(syntheticEventDeadLetterReplayPreviewSafety.productBehaviorImplemented, false);

const deadLetterPreview = previewSyntheticEventDeadLetterReplay({
  eventName: 'task.created',
  syntheticEventKey: 'api-smoke-event-db-task-created',
  deadLetterReasonLabel: 'validation_failure_label',
  replayIntentLabel: 'operator_review_only'
});
assert.equal(deadLetterPreview.ok, true);
assert.equal(deadLetterPreview.createsDeadLetterRecords, false);
assert.equal(deadLetterPreview.createsReplayJobs, false);
assert.equal(deadLetterPreview.replaysEvents, false);
assert.equal(deadLetterPreview.advancesWorkflowFromEvents, false);

const deadLetterUnknownPreview = previewSyntheticEventDeadLetterReplay({
  eventName: 'patient Jane Doe MRN 123',
  syntheticEventKey: 'patient Jane Doe MRN 123'
});
assert.equal(deadLetterUnknownPreview.ok, false);
assert.equal(deadLetterUnknownPreview.eventName, 'unknown_event');
assert.equal(JSON.stringify(deadLetterUnknownPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(deadLetterUnknownPreview).includes('MRN'), false);

const deadLetterPreviewReport = buildSyntheticEventDeadLetterReplayPreviewReport();
assert.equal(validateSyntheticEventDeadLetterReplayPreview().ok, true);
assert.equal(report.syntheticEventDeadLetterReplayPreview.policy.status, 'resolved');
assert.equal(deadLetterPreviewReport.knownPreview.ok, true);
assert.equal(deadLetterPreviewReport.unknownPreview.ok, false);
assert.deepEqual(deadLetterPreviewReport.forbiddenMatches, []);

assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.status, 'resolved');
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.specGapId, 'SPEC_GAP-1151');
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.correlationLabelsDefined, true);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.eventEmissionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.eventConsumptionImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.workflowAdvancementImplemented, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.emitsEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.consumesEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.advancesWorkflowFromEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.performsWorkflowRouting, false);
assert.equal(m04SyntheticEventWorkflowCorrelationDecisionSafety.productBehaviorImplemented, false);

const eventWorkflowCorrelationReport = buildM04SyntheticEventWorkflowCorrelationDecisionReport();
assert.equal(validateM04SyntheticEventWorkflowCorrelationDecision().ok, true);
assert.equal(report.m04SyntheticEventWorkflowCorrelationDecision.policy.status, 'resolved');
assert(eventWorkflowCorrelationReport.eventCorrelationLabelCount > 0);
assert.equal(eventWorkflowCorrelationReport.workflowDefinitionCount, 2);
assert.equal(eventWorkflowCorrelationReport.taskLabelCount, 3);
assert(eventWorkflowCorrelationReport.correlationMatrix.every((row) => row.emitsEvent === false));
assert(eventWorkflowCorrelationReport.correlationMatrix.every((row) => row.consumesEvent === false));
assert(eventWorkflowCorrelationReport.correlationMatrix.every((row) => row.advancesWorkflow === false));
assert.deepEqual(eventWorkflowCorrelationReport.forbiddenMatches, []);

assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.status, 'resolved');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.specGapId, 'SPEC_GAP-1152');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.predecessorSpecGapId, 'SPEC_GAP-1151');
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewPolicy.implementationAuthorized, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.syntheticDataOnly, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.importOnlyPreviewImplemented, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.linksEventWorkflowAndTaskLabels, true);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.emitsEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.consumesEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.advancesWorkflowFromEvents, false);
assert.equal(m04SyntheticEventWorkflowCorrelationPreviewSafety.productBehaviorImplemented, false);
assert(m04SyntheticEventWorkflowCorrelationPreviewRows.length > 0);

const knownEventWorkflowCorrelationPreview = previewM04SyntheticEventWorkflowCorrelation({
  eventName: m04SyntheticEventWorkflowCorrelationPreviewRows[0].eventName
});
assert.equal(knownEventWorkflowCorrelationPreview.ok, true);
assert.equal(knownEventWorkflowCorrelationPreview.disabledBehaviorFlags.emitsEvents, false);
assert.equal(knownEventWorkflowCorrelationPreview.disabledBehaviorFlags.consumesEvents, false);
assert.equal(knownEventWorkflowCorrelationPreview.disabledBehaviorFlags.advancesWorkflowFromEvents, false);
assert.equal(knownEventWorkflowCorrelationPreview.auditRef, 'not_persisted');
assert.equal(knownEventWorkflowCorrelationPreview.permissions.enforcesRbac, false);

const unknownEventWorkflowCorrelationPreview = previewM04SyntheticEventWorkflowCorrelation({
  eventName: 'patient Jane Doe MRN 123'
});
assert.equal(unknownEventWorkflowCorrelationPreview.ok, false);
assert.equal(unknownEventWorkflowCorrelationPreview.eventName, 'unknown_event');
assert.equal(unknownEventWorkflowCorrelationPreview.rawValueEchoed, false);
assert.equal(JSON.stringify(unknownEventWorkflowCorrelationPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownEventWorkflowCorrelationPreview).includes('MRN'), false);

const eventWorkflowCorrelationPreviewReport = buildM04SyntheticEventWorkflowCorrelationPreviewReport();
assert.equal(validateM04SyntheticEventWorkflowCorrelationPreview().ok, true);
assert.equal(report.m04SyntheticEventWorkflowCorrelationPreview.policy.status, 'resolved');
assert.equal(eventWorkflowCorrelationPreviewReport.predecessorDecisionValidationOk, true);
assert.equal(eventWorkflowCorrelationPreviewReport.previewRowCount, eventWorkflowCorrelationReport.eventCorrelationLabelCount);
assert.equal(eventWorkflowCorrelationPreviewReport.knownPreview.ok, true);
assert.equal(eventWorkflowCorrelationPreviewReport.unknownPreview.ok, false);
assert.deepEqual(eventWorkflowCorrelationPreviewReport.forbiddenMatches, []);

assert.equal(apiSyntheticRuntimeRbacAuditPredecisionPolicy.status, 'resolved');
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionPolicy.specGapId, 'SPEC_GAP-1153');
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionPolicy.enforcementAuthorized, false);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionPolicy.auditPersistenceAuthorized, false);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionPolicy.implementationAuthorized, false);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionSafety.syntheticDataOnly, true);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionSafety.decisionPacketImplemented, true);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionSafety.enforcesRbac, false);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionSafety.persistsAuditRecords, false);
assert.equal(apiSyntheticRuntimeRbacAuditPredecisionSafety.productBehaviorImplemented, false);

const rbacAuditPredecisionReport = buildApiSyntheticRuntimeRbacAuditPredecisionReport();
assert.equal(validateApiSyntheticRuntimeRbacAuditPredecision().ok, true);
assert.equal(report.syntheticRuntimeRbacAuditPredecision.policy.status, 'resolved');
assert.equal(rbacAuditPredecisionReport.devRouteCountInScope, 3);
assert.equal(rbacAuditPredecisionReport.auditRef, 'not_persisted');
assert.equal(rbacAuditPredecisionReport.permissions.enforcesRbac, false);

assert.equal(apiDevRouteRbacAuditMetadataHardeningPolicy.status, 'resolved');
assert.equal(apiDevRouteRbacAuditMetadataHardeningPolicy.specGapId, 'SPEC_GAP-1154');
assert.equal(apiDevRouteRbacAuditMetadataHardeningPolicy.implementationAuthorized, false);
assert.equal(apiDevRouteRbacAuditMetadataHardeningSafety.syntheticDataOnly, true);
assert.equal(apiDevRouteRbacAuditMetadataHardeningSafety.crossRouteCoverageImplemented, true);
assert.equal(apiDevRouteRbacAuditMetadataHardeningSafety.enforcesRbac, false);
assert.equal(apiDevRouteRbacAuditMetadataHardeningSafety.persistsAuditRecords, false);
assert.equal(apiDevRouteRbacAuditMetadataHardeningSafety.productBehaviorImplemented, false);

const devRouteRbacAuditHardeningReport = buildApiDevRouteRbacAuditMetadataHardeningReport();
assert.equal(validateApiDevRouteRbacAuditMetadataHardening().ok, true);
assert.equal(report.devRouteRbacAuditMetadataHardening.policy.status, 'resolved');
assert.equal(devRouteRbacAuditHardeningReport.routeCount, 3);
assert.equal(devRouteRbacAuditHardeningReport.allAuditRefsNotPersisted, true);
assert.equal(devRouteRbacAuditHardeningReport.allPermissionsScaffoldingOnly, true);
assert.equal(devRouteRbacAuditHardeningReport.allDeniedActionsSafe, true);
assert.equal(devRouteRbacAuditHardeningReport.productionExposedRouteCount, 0);
assert.equal(devRouteRbacAuditHardeningReport.activeRouteCountOnImport, 0);
assert.deepEqual(devRouteRbacAuditHardeningReport.forbiddenMatches, []);

assert.equal(apiRuntimeTransitionNext20DecisionPackPolicy.status, 'resolved');
assert.equal(apiRuntimeTransitionNext20DecisionPackPolicy.specGapId, 'SPEC_GAP-1155');
assert.equal(apiRuntimeTransitionNext20DecisionPackPolicy.implementationAuthorized, false);
assert.equal(apiRuntimeTransitionNext20DecisionPackSafety.syntheticDataOnly, true);
assert.equal(apiRuntimeTransitionNext20DecisionPackSafety.queueRecommendationsOnly, true);
assert.equal(apiRuntimeTransitionNext20DecisionPackSafety.productBehaviorImplemented, false);
assert.equal(apiRuntimeTransitionNext20DecisionQueue.length, 20);
assert.equal(apiRuntimeTransitionNext20DecisionQueue[0].order, 65);
assert.equal(apiRuntimeTransitionNext20DecisionQueue[19].order, 84);

const next20DecisionPackReport = buildApiRuntimeTransitionNext20DecisionPackReport();
assert.equal(validateApiRuntimeTransitionNext20DecisionPack().ok, true);
assert.equal(report.runtimeTransitionNext20DecisionPack.policy.status, 'resolved');
assert.equal(next20DecisionPackReport.queueItemCount, 20);
assert.equal(next20DecisionPackReport.previousCheckpointValidations.correlationPreviewOk, true);
assert.equal(next20DecisionPackReport.previousCheckpointValidations.rbacAuditPredecisionOk, true);
assert.equal(next20DecisionPackReport.previousCheckpointValidations.devRouteMetadataHardeningOk, true);

assert.equal(runtimeTransitionCheckpoints73to76Policy.status, 'resolved');
assert.deepEqual(runtimeTransitionCheckpoints73to76Policy.specGapRange, [
  'SPEC_GAP-1164',
  'SPEC_GAP-1165',
  'SPEC_GAP-1166',
  'SPEC_GAP-1167'
]);
assert.equal(runtimeTransitionCheckpoints73to76Safety.syntheticDataOnly, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.checkpointPackageImplemented, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.m04WorkflowDbDevRouteReviewImplemented, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.eventEnvelopeDbSchemaDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.eventEnvelopeSqlMigrationDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.eventEnvelopeDbDevRouteReviewImplemented, true);
assert.equal(runtimeTransitionCheckpoints73to76Safety.liveDatabaseConnectionConfigured, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.performsDatabaseAccess, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.sqlMigrationAdded, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.sqlStatementExecuted, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.startsEventBus, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.emitsEvents, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.consumesEvents, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.startsWorker, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.performsWorkflowRouting, false);
assert.equal(runtimeTransitionCheckpoints73to76Safety.productBehaviorImplemented, false);
assert.equal(m04WorkflowDbBackedDevRoutePilot.specGapId, 'SPEC_GAP-1164');
assert.equal(m04WorkflowDbBackedDevRoutePilot.productionExposureAuthorized, false);
assert.equal(m04WorkflowDbBackedDevRoutePilot.workflowRoutingAuthorized, false);
assert.equal(eventEnvelopeDbSchemaDecision.specGapId, 'SPEC_GAP-1165');
assert.equal(eventEnvelopeDbSchemaDecision.selectedSourceSqlObjects.length, 2);
assert.equal(eventEnvelopeDbSchemaDecision.eventBusAuthorized, false);
assert.equal(eventEnvelopeSqlMigrationDecision.specGapId, 'SPEC_GAP-1166');
assert.equal(eventEnvelopeSqlMigrationDecision.sqlMigrationAdded, false);
assert.equal(eventEnvelopeSqlMigrationDecision.sqlStatementExecuted, false);
assert.equal(eventEnvelopeDbBackedDevRoutePilot.specGapId, 'SPEC_GAP-1167');
assert.equal(eventEnvelopeDbBackedDevRoutePilot.eventBusAuthorized, false);
assert.equal(eventEnvelopeDbBackedDevRoutePilot.durableEventStorageAuthorized, false);

const checkpoint73to76Report = buildRuntimeTransitionCheckpoints73to76Report();
assert.equal(validateRuntimeTransitionCheckpoints73to76().ok, true);
assert.equal(report.runtimeTransitionCheckpoints73to76.policy.status, 'resolved');
assert.equal(checkpoint73to76Report.routeCount, 2);
assert.equal(checkpoint73to76Report.explicitStartDevRouteCount, 2);
assert.equal(checkpoint73to76Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint73to76Report.productionExposedRouteCount, 0);
assert.equal(checkpoint73to76Report.catalogEventCount, 211);
assert.equal(checkpoint73to76Report.checkpointValidations.m04DevRoute.ok, true);
assert.equal(checkpoint73to76Report.checkpointValidations.eventSchemaDecision.ok, true);
assert.equal(checkpoint73to76Report.checkpointValidations.eventSqlMigrationDecision.ok, true);
assert.equal(checkpoint73to76Report.checkpointValidations.eventDevRoute.ok, true);
assert.deepEqual(checkpoint73to76Report.forbiddenMatches, []);
assert.equal(checkpoint73to76Report.auditRef, 'not_persisted');
assert.equal(checkpoint73to76Report.permissions.enforcesRbac, false);

assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1168');
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.durableDeadLetterPersistenceAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionPolicy.replayFromDeadLetterAuthorized, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.deadLetterPersistenceImplemented, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventDeadLetterPersistenceDecisionSafety.performsDatabaseAccess, false);

const deadLetterPersistenceApiReport = buildSyntheticEventDeadLetterPersistenceDecisionReport();
assert.equal(validateSyntheticEventDeadLetterPersistenceDecision().ok, true);
assert.deepEqual(deadLetterPersistenceApiReport.forbiddenMatches, []);

assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.status, 'resolved');
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.specGapId, 'SPEC_GAP-1169');
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.replayJobStorageAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionPolicy.replayExecutionAuthorized, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.createsReplayJobs, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.replaysEvents, false);
assert.equal(syntheticEventReplayJobSchemaDecisionSafety.performsDatabaseAccess, false);

const replayJobSchemaApiReport = buildSyntheticEventReplayJobSchemaDecisionReport();
assert.equal(validateSyntheticEventReplayJobSchemaDecision().ok, true);
assert.deepEqual(replayJobSchemaApiReport.forbiddenMatches, []);

assert.equal(syntheticEventReplayPreviewHardeningPolicy.status, 'resolved');
assert.equal(syntheticEventReplayPreviewHardeningPolicy.specGapId, 'SPEC_GAP-1170');
assert.equal(syntheticEventReplayPreviewHardeningSafety.importOnlyPreviewHardened, true);
assert.equal(syntheticEventReplayPreviewHardeningSafety.createsDeadLetterRecords, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.createsReplayJobs, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.replaysEvents, false);
assert.equal(syntheticEventReplayPreviewHardeningSafety.advancesWorkflowFromEvents, false);

const hardenedApiPreview = previewSyntheticEventReplayHardened({
  eventName: 'task.created',
  syntheticEventKey: 'api-runtime-checkpoint-79'
});
assert.equal(hardenedApiPreview.ok, true);
assert.equal(hardenedApiPreview.disabledBehaviorFlags.createsDeadLetterRecords, false);
assert.equal(hardenedApiPreview.disabledBehaviorFlags.createsReplayJobs, false);
assert.equal(hardenedApiPreview.disabledBehaviorFlags.replaysEvents, false);

const replayPreviewHardeningApiReport = buildSyntheticEventReplayPreviewHardeningReport();
assert.equal(validateSyntheticEventReplayPreviewHardening().ok, true);
assert.deepEqual(replayPreviewHardeningApiReport.forbiddenMatches, []);

assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.status, 'resolved');
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.specGapId, 'SPEC_GAP-1171');
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.correlationStorageAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.eventConsumptionAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionPolicy.workflowAdvancementAuthorized, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.persistsCorrelation, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.consumesEvents, false);
assert.equal(m04EventWorkflowCorrelationPersistenceDecisionSafety.advancesWorkflowFromEvents, false);

const eventWorkflowCorrelationPersistenceApiReport = buildM04EventWorkflowCorrelationPersistenceDecisionReport();
assert.equal(validateM04EventWorkflowCorrelationPersistenceDecision().ok, true);
assert.deepEqual(eventWorkflowCorrelationPersistenceApiReport.forbiddenMatches, []);

assert.equal(m04WorkflowWorkerActivationDecisionPolicy.status, 'resolved');
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.specGapId, 'SPEC_GAP-1172');
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.workerActivationAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.queueRunnerAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.schedulerAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionPolicy.workflowRoutingAuthorized, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.startsWorker, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.registersQueueRunner, false);
assert.equal(m04WorkflowWorkerActivationDecisionSafety.performsWorkflowRouting, false);

const workflowWorkerActivationApiReport = buildM04WorkflowWorkerActivationDecisionReport();
assert.equal(validateM04WorkflowWorkerActivationDecision().ok, true);
assert.deepEqual(workflowWorkerActivationApiReport.forbiddenMatches, []);

assert.equal(runtimeTransitionCheckpoints77to81Policy.status, 'resolved');
assert.deepEqual(runtimeTransitionCheckpoints77to81Policy.specGapRange, [
  'SPEC_GAP-1168',
  'SPEC_GAP-1169',
  'SPEC_GAP-1170',
  'SPEC_GAP-1171',
  'SPEC_GAP-1172'
]);
assert.equal(runtimeTransitionCheckpoints77to81Safety.syntheticDataOnly, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.checkpointPackageImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.eventDeadLetterPersistenceDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.eventReplayJobSchemaDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.eventReplayPreviewHardeningImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.eventWorkflowCorrelationPersistenceDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.workflowWorkerActivationDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints77to81Safety.performsDatabaseAccess, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.startsEventBus, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.emitsEvents, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.consumesEvents, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.createsDeadLetters, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.createsReplayJobs, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.replaysEvents, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.startsWorker, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.performsWorkflowRouting, false);
assert.equal(runtimeTransitionCheckpoints77to81Safety.productBehaviorImplemented, false);
assert.equal(eventDeadLetterPersistenceDecision.specGapId, 'SPEC_GAP-1168');
assert.equal(eventDeadLetterPersistenceDecision.durableDeadLetterPersistenceAuthorized, false);
assert.equal(eventReplayJobSchemaDecision.specGapId, 'SPEC_GAP-1169');
assert.equal(eventReplayJobSchemaDecision.replayExecutionAuthorized, false);
assert.equal(eventReplayPreviewHardening.specGapId, 'SPEC_GAP-1170');
assert.equal(eventReplayPreviewHardening.replaysEvents, false);
assert.equal(eventWorkflowCorrelationPersistenceDecision.specGapId, 'SPEC_GAP-1171');
assert.equal(eventWorkflowCorrelationPersistenceDecision.workflowAdvancementAuthorized, false);
assert.equal(workflowWorkerActivationDecision.specGapId, 'SPEC_GAP-1172');
assert.equal(workflowWorkerActivationDecision.workerActivationAuthorized, false);

const checkpoint77to81Report = buildRuntimeTransitionCheckpoints77to81Report();
assert.equal(validateRuntimeTransitionCheckpoints77to81().ok, true);
assert.equal(report.runtimeTransitionCheckpoints77to81.policy.status, 'resolved');
assert.equal(checkpoint77to81Report.routeCount, 0);
assert.equal(checkpoint77to81Report.explicitStartDevRouteCount, 0);
assert.equal(checkpoint77to81Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint77to81Report.productionExposedRouteCount, 0);
assert.equal(checkpoint77to81Report.checkpointValidations.deadLetterPersistenceDecision.ok, true);
assert.equal(checkpoint77to81Report.checkpointValidations.replayJobSchemaDecision.ok, true);
assert.equal(checkpoint77to81Report.checkpointValidations.replayPreviewHardening.ok, true);
assert.equal(checkpoint77to81Report.checkpointValidations.eventWorkflowCorrelationPersistenceDecision.ok, true);
assert.equal(checkpoint77to81Report.checkpointValidations.workflowWorkerActivationDecision.ok, true);
assert.deepEqual(checkpoint77to81Report.forbiddenMatches, []);
assert.equal(checkpoint77to81Report.auditRef, 'not_persisted');
assert.equal(checkpoint77to81Report.permissions.enforcesRbac, false);

assert.equal(apiRbacEnforcementImplementationDecisionPolicy.status, 'resolved');
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.specGapId, 'SPEC_GAP-1173');
assert.deepEqual(apiRbacEnforcementImplementationDecisionPolicy.predecessorSpecGapIds, ['SPEC_GAP-1153', 'SPEC_GAP-1154']);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.enforcementAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.identityIntegrationAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.tokenValidationAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.permissionBindingAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.deniedActionRuntimeAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionPolicy.auditPersistenceAuthorized, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.syntheticDataOnly, true);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.decisionPacketImplemented, true);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.sourceBackedRbacMatrixReferenced, true);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.validatesTokens, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.callsIdentitySystems, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.enforcesAuthorization, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.enforcesRbac, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.authorizesActions, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.deniesRealActions, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.writesDeniedActionAudit, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.persistsAuditRecords, false);
assert.equal(apiRbacEnforcementImplementationDecisionSafety.productBehaviorImplemented, false);
assert.equal(apiRbacEnforcementIdentityReadinessMatrix.length, 3);
assert.equal(apiRbacEnforcementPermissionBindingMatrix.length, 6);
assert.equal(apiRbacEnforcementDeniedActionDecisionMatrix.length, 3);
assert(apiRbacEnforcementIdentityReadinessMatrix.every((row) => row.validatesTokens !== true));
assert(apiRbacEnforcementPermissionBindingMatrix.every((row) => row.enforcesRbac !== true));
assert(apiRbacEnforcementDeniedActionDecisionMatrix.every((row) => row.persistsAuditRecords !== true));

const knownRbacDecisionPreview = previewApiRbacEnforcementDecisionInput({
  roleLabel: 'Owner Autonomous NP',
  moduleId: 'M07',
  permissionName: 'read'
});
assert.equal(knownRbacDecisionPreview.ok, true);
assert.equal(knownRbacDecisionPreview.wouldValidateToken, false);
assert.equal(knownRbacDecisionPreview.wouldAuthorize, false);
assert.equal(knownRbacDecisionPreview.wouldDenyRealAction, false);
assert.equal(knownRbacDecisionPreview.auditRef, 'not_persisted');
assert.equal(knownRbacDecisionPreview.permissions.enforcesRbac, false);

const unknownRbacDecisionPreview = previewApiRbacEnforcementDecisionInput({
  roleLabel: 'Jane Doe secret token MRN 123',
  moduleId: 'DOB payload',
  permissionName: 'writeback-secret'
});
assert.equal(unknownRbacDecisionPreview.ok, false);
assert.equal(unknownRbacDecisionPreview.roleLabel, 'unknown_role');
assert.equal(unknownRbacDecisionPreview.moduleId, 'unknown_module');
assert.equal(unknownRbacDecisionPreview.permissionName, 'unknown_permission');
assert.equal(unknownRbacDecisionPreview.rawInputEchoed, false);
assert.equal(JSON.stringify(unknownRbacDecisionPreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownRbacDecisionPreview).includes('MRN 123'), false);
assert.equal(JSON.stringify(unknownRbacDecisionPreview).includes('secret token'), false);

const rbacEnforcementDecisionReport = buildApiRbacEnforcementImplementationDecisionReport();
assert.equal(validateApiRbacEnforcementImplementationDecision().ok, true);
assert.equal(report.rbacEnforcementImplementationDecision.policy.status, 'resolved');
assert.equal(rbacEnforcementDecisionReport.rbacMatrixSummary.grantRowCount, 570);
assert.equal(rbacEnforcementDecisionReport.rbacMatrixSummary.moduleCount, 30);
assert.equal(rbacEnforcementDecisionReport.rbacMatrixSummary.roleCount, 19);
assert.equal(rbacEnforcementDecisionReport.rbacMatrixSummary.permissionCount, 6);
assert.equal(rbacEnforcementDecisionReport.rbacMatrixSummary.denyByDefaultRulePresent, true);
assert.equal(rbacEnforcementDecisionReport.routeCount, 0);
assert.equal(rbacEnforcementDecisionReport.activeRouteCountOnImport, 0);
assert.equal(rbacEnforcementDecisionReport.productionExposedRouteCount, 0);
assert.equal(rbacEnforcementDecisionReport.auditRef, 'not_persisted');
assert.equal(rbacEnforcementDecisionReport.permissions.enforcesRbac, false);
assert.deepEqual(rbacEnforcementDecisionReport.forbiddenMatches, []);

assert.equal(apiAuditPersistenceImplementationDecisionPolicy.status, 'resolved');
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.specGapId, 'SPEC_GAP-1174');
assert.deepEqual(apiAuditPersistenceImplementationDecisionPolicy.predecessorSpecGapIds, [
  'SPEC_GAP-1153',
  'SPEC_GAP-1154',
  'SPEC_GAP-1173'
]);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.auditPersistenceAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.accessLogPersistenceAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.auditRecordCreationAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.auditRouteActivationAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.deniedActionAuditAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionPolicy.databaseAccessAuthorized, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.syntheticDataOnly, true);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.decisionPacketImplemented, true);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.sourceBackedAuditStorageReferenced, true);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.sourceBackedAuditOperationsReferenced, true);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.createsAuditRecords, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.writesAuditRecords, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.persistsAuditRecords, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.writesAccessLogs, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.persistsAccessLogs, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.readsAuditRecords, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.exportsAuditRecords, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.performsDatabaseAccess, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.executesSql, false);
assert.equal(apiAuditPersistenceImplementationDecisionSafety.productBehaviorImplemented, false);
assert.equal(apiAuditPersistenceStorageReadinessMatrix.length, 4);
assert.equal(apiAuditPersistenceRetentionRedactionMatrix.length, 3);
assert.equal(apiAuditPersistenceTenantIsolationMatrix.length, 3);
assert.equal(apiAuditPersistenceFailureModeMatrix.length, 3);
assert(apiAuditPersistenceStorageReadinessMatrix.every((row) => row.persistsAuditRecords !== true));
assert(apiAuditPersistenceRetentionRedactionMatrix.every((row) => row.persistsAuditRecords !== true));
assert(apiAuditPersistenceTenantIsolationMatrix.every((row) => row.readsAuditRecords !== true));
assert(apiAuditPersistenceFailureModeMatrix.every((row) => row.productBehaviorImplemented !== true));

const knownAuditPersistencePreview = previewApiAuditPersistenceDecisionInput({
  storageObjectLabel: 'aura.audit_log',
  auditOperationId: 'getApiV61M07Audit',
  tenantLabel: 'synthetic_tenant'
});
assert.equal(knownAuditPersistencePreview.ok, true);
assert.equal(knownAuditPersistencePreview.wouldCreateAuditRecord, false);
assert.equal(knownAuditPersistencePreview.wouldPersistAuditRecord, false);
assert.equal(knownAuditPersistencePreview.wouldPersistAccessLog, false);
assert.equal(knownAuditPersistencePreview.wouldReadAuditRecord, false);
assert.equal(knownAuditPersistencePreview.wouldExecuteSql, false);
assert.equal(knownAuditPersistencePreview.auditRef, 'not_persisted');
assert.equal(knownAuditPersistencePreview.permissions.enforcesRbac, false);

const unknownAuditPersistencePreview = previewApiAuditPersistenceDecisionInput({
  storageObjectLabel: 'patient payload DOB token table',
  auditOperationId: 'MRN-secret-audit-route',
  tenantLabel: 'real tenant Jane Doe'
});
assert.equal(unknownAuditPersistencePreview.ok, false);
assert.equal(unknownAuditPersistencePreview.storageObjectLabel, 'unknown_audit_storage_object');
assert.equal(unknownAuditPersistencePreview.auditOperationId, 'unknown_audit_operation');
assert.equal(unknownAuditPersistencePreview.tenantLabel, 'unknown_tenant_label');
assert.equal(unknownAuditPersistencePreview.rawInputEchoed, false);
assert.equal(JSON.stringify(unknownAuditPersistencePreview).includes('Jane Doe'), false);
assert.equal(JSON.stringify(unknownAuditPersistencePreview).includes('MRN-secret-audit-route'), false);
assert.equal(JSON.stringify(unknownAuditPersistencePreview).includes('patient payload'), false);

const auditPersistenceDecisionReport = buildApiAuditPersistenceImplementationDecisionReport();
assert.equal(validateApiAuditPersistenceImplementationDecision().ok, true);
assert.equal(report.auditPersistenceImplementationDecision.policy.status, 'resolved');
assert.equal(auditPersistenceDecisionReport.auditSourceInventory.auditStorageObjectCount, 4);
assert.equal(auditPersistenceDecisionReport.auditSourceInventory.auditOperationCount, 30);
assert.equal(auditPersistenceDecisionReport.auditSourceInventory.auditOperationModuleCount, 30);
assert(auditPersistenceDecisionReport.auditSourceInventory.auditStorageObjectLabels.includes('aura.audit_log'));
assert(auditPersistenceDecisionReport.auditSourceInventory.auditOperationIds.includes('getApiV61M07Audit'));
assert(auditPersistenceDecisionReport.auditSourceInventory.authorizedRoleLabels.includes('auditor, compliance'));
assert.equal(auditPersistenceDecisionReport.auditSourceInventory.auditOperationsDisabledDescriptorOnly, true);
assert.equal(auditPersistenceDecisionReport.routeCount, 0);
assert.equal(auditPersistenceDecisionReport.activeRouteCountOnImport, 0);
assert.equal(auditPersistenceDecisionReport.productionExposedRouteCount, 0);
assert.equal(auditPersistenceDecisionReport.auditRef, 'not_persisted');
assert.equal(auditPersistenceDecisionReport.permissions.enforcesRbac, false);
assert.deepEqual(auditPersistenceDecisionReport.forbiddenMatches, []);

assert.equal(runtimeTransitionCheckpoints84to93Policy.status, 'resolved');
assert.deepEqual(runtimeTransitionCheckpoints84to93Policy.specGapRange, [
  'SPEC_GAP-1175',
  'SPEC_GAP-1176',
  'SPEC_GAP-1177',
  'SPEC_GAP-1178',
  'SPEC_GAP-1179',
  'SPEC_GAP-1180',
  'SPEC_GAP-1181',
  'SPEC_GAP-1182',
  'SPEC_GAP-1183',
  'SPEC_GAP-1184'
]);
assert.equal(runtimeTransitionCheckpoints84to93Policy.productionExposureAuthorized, false);
assert.equal(runtimeTransitionCheckpoints84to93DecisionMatrix.length, 10);
assert.equal(runtimeTransitionCheckpoints84to93DecisionMatrix[0].order, 84);
assert.equal(runtimeTransitionCheckpoints84to93DecisionMatrix[9].order, 93);
assert(runtimeTransitionCheckpoints84to93DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(runtimeTransitionCheckpoints84to93DecisionMatrix.every((checkpoint) => checkpoint.selectedOption.startsWith('metadata_only')));
assert(runtimeTransitionCheckpoints84to93DecisionMatrix.every((checkpoint) => checkpoint.blockedRuntimeBehaviors.length >= 4));
assert.equal(runtimeTransitionCheckpoints84to93Safety.syntheticDataOnly, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.checkpointPackageImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.runtimeReviewPackagingImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.authRbacAuditReadinessDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.identityProviderBoundaryDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.tokenSessionBoundaryDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.routeActionGuardBoundaryDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.deniedActionBreakGlassConsentBoundaryDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.auditMigrationReadinessDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.workflowRuntimeReadinessDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.workflowTransitionSemanticsDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.workflowSlaEscalationDecisionImplemented, true);
assert.equal(runtimeTransitionCheckpoints84to93Safety.identityProviderCallsAuthorized, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.validatesTokens, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.createsSessions, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.enforcesRbac, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.enforcesAbac, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.authorizesActions, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.createsAuditRecords, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.persistsAuditRecords, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.writesDeniedActionAudit, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.executesBreakGlass, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.evaluatesConsent, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.performsDatabaseAccess, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.sqlMigrationAdded, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.startsEventBus, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.emitsEvents, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.consumesEvents, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.startsWorker, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.registersQueueRunner, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.registersScheduler, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.performsWorkflowRouting, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.persistsWorkflowRecords, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.performsClinicalDecisioning, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.performsBillingCodingOrClaimActions, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.performsAiBehavior, false);
assert.equal(runtimeTransitionCheckpoints84to93Safety.productBehaviorImplemented, false);

const checkpoint84to93Report = buildRuntimeTransitionCheckpoints84to93Report();
assert.equal(validateRuntimeTransitionCheckpoints84to93().ok, true);
assert.equal(report.runtimeTransitionCheckpoints84to93.policy.status, 'resolved');
assert.equal(checkpoint84to93Report.checkpointCount, 10);
assert.deepEqual(checkpoint84to93Report.checkpointOrderRange, [84, 93]);
assert.equal(checkpoint84to93Report.predecessorValidations.rbacEnforcementImplementationDecision.ok, true);
assert.equal(checkpoint84to93Report.predecessorValidations.auditPersistenceImplementationDecision.ok, true);
assert.equal(checkpoint84to93Report.predecessorEvidence.rbacGrantRowCount, 570);
assert.equal(checkpoint84to93Report.predecessorEvidence.auditStorageObjectCount, 4);
assert.equal(checkpoint84to93Report.predecessorEvidence.auditOperationCount, 30);
assert.equal(checkpoint84to93Report.routeCount, 0);
assert.equal(checkpoint84to93Report.explicitStartDevRouteCount, 0);
assert.equal(checkpoint84to93Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint84to93Report.productionExposedRouteCount, 0);
assert.equal(checkpoint84to93Report.auditRef, 'not_persisted');
assert.equal(checkpoint84to93Report.permissions.enforcesRbac, false);
assert.deepEqual(checkpoint84to93Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint84to93Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint84to93Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint84to93Report).includes('secret token'), false);

assert.equal(productionReadinessCheckpoints94to108Policy.status, 'resolved');
assert.deepEqual(productionReadinessCheckpoints94to108Policy.specGapRange, [
  'SPEC_GAP-1186',
  'SPEC_GAP-1187',
  'SPEC_GAP-1188',
  'SPEC_GAP-1189',
  'SPEC_GAP-1190',
  'SPEC_GAP-1191',
  'SPEC_GAP-1192',
  'SPEC_GAP-1193',
  'SPEC_GAP-1194',
  'SPEC_GAP-1195',
  'SPEC_GAP-1196',
  'SPEC_GAP-1197',
  'SPEC_GAP-1198',
  'SPEC_GAP-1199',
  'SPEC_GAP-1200'
]);
assert.equal(productionReadinessCheckpoints94to108Policy.productionExposureAuthorized, false);
assert.equal(productionReadinessCheckpoints94to108DecisionMatrix.length, 15);
assert.equal(productionReadinessCheckpoints94to108DecisionMatrix[0].order, 94);
assert.equal(productionReadinessCheckpoints94to108DecisionMatrix[14].order, 108);
assert(productionReadinessCheckpoints94to108DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(productionReadinessCheckpoints94to108DecisionMatrix.every((checkpoint) => checkpoint.runtimeImplementationStatus !== 'authorized'));
assert(productionReadinessCheckpoints94to108DecisionMatrix.every((checkpoint) => checkpoint.requiredFutureGate));
assert.equal(productionReadinessCheckpoints94to108Safety.syntheticDataOnly, true);
assert.equal(productionReadinessCheckpoints94to108Safety.checkpointPackageImplemented, true);
assert.equal(productionReadinessCheckpoints94to108Safety.databasePlatformDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints94to108Safety.readOnlyApiRuntimeFoundationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints94to108Safety.mergesPullRequests, false);
assert.equal(productionReadinessCheckpoints94to108Safety.selectsFinalDatabasePlatform, false);
assert.equal(productionReadinessCheckpoints94to108Safety.createsMigrationRunner, false);
assert.equal(productionReadinessCheckpoints94to108Safety.generatesSqlMigrations, false);
assert.equal(productionReadinessCheckpoints94to108Safety.executesSql, false);
assert.equal(productionReadinessCheckpoints94to108Safety.liveDatabaseConnectionConfigured, false);
assert.equal(productionReadinessCheckpoints94to108Safety.performsDatabaseAccess, false);
assert.equal(productionReadinessCheckpoints94to108Safety.createsDurableSeedData, false);
assert.equal(productionReadinessCheckpoints94to108Safety.persistsM07TaskState, false);
assert.equal(productionReadinessCheckpoints94to108Safety.persistsM04WorkflowState, false);
assert.equal(productionReadinessCheckpoints94to108Safety.persistsCrossModuleState, false);
assert.equal(productionReadinessCheckpoints94to108Safety.registersRuntimeHandlers, false);
assert.equal(productionReadinessCheckpoints94to108Safety.exposesPublicApiRoutes, false);
assert.equal(productionReadinessCheckpoints94to108Safety.exposesProductionListener, false);
assert.equal(productionReadinessCheckpoints94to108Safety.validatesTokens, false);
assert.equal(productionReadinessCheckpoints94to108Safety.enforcesRbac, false);
assert.equal(productionReadinessCheckpoints94to108Safety.persistsAuditRecords, false);
assert.equal(productionReadinessCheckpoints94to108Safety.startsWorkflowWorker, false);
assert.equal(productionReadinessCheckpoints94to108Safety.performsWorkflowRouting, false);
assert.equal(productionReadinessCheckpoints94to108Safety.startsEventBus, false);
assert.equal(productionReadinessCheckpoints94to108Safety.performsAiBehavior, false);
assert.equal(productionReadinessCheckpoints94to108Safety.performsClinicalDecisioning, false);
assert.equal(productionReadinessCheckpoints94to108Safety.performsBillingCodingOrClaimActions, false);
assert.equal(productionReadinessCheckpoints94to108Safety.deploysProductionInfrastructure, false);
assert.equal(productionReadinessCheckpoints94to108Safety.authorizesProductionLaunch, false);
assert.equal(productionReadinessCheckpoints94to108Safety.productBehaviorImplemented, false);

const checkpoint94to108Report = buildProductionReadinessCheckpoints94to108Report();
assert.equal(validateProductionReadinessCheckpoints94to108().ok, true);
assert.equal(report.productionReadinessCheckpoints94to108.policy.status, 'resolved');
assert.equal(checkpoint94to108Report.checkpointCount, 15);
assert.deepEqual(checkpoint94to108Report.checkpointOrderRange, [94, 108]);
assert.equal(checkpoint94to108Report.routeCount, 0);
assert.equal(checkpoint94to108Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint94to108Report.productionExposedRouteCount, 0);
assert.equal(checkpoint94to108Report.auditRef, 'not_persisted');
assert.equal(checkpoint94to108Report.permissions.enforcesRbac, false);
assert.deepEqual(checkpoint94to108Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint94to108Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint94to108Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint94to108Report).includes('secret token'), false);

assert.equal(productionReadinessCheckpoints109to123Policy.status, 'resolved');
assert.deepEqual(productionReadinessCheckpoints109to123Policy.specGapRange, [
  'SPEC_GAP-1201',
  'SPEC_GAP-1202',
  'SPEC_GAP-1203',
  'SPEC_GAP-1204',
  'SPEC_GAP-1205',
  'SPEC_GAP-1206',
  'SPEC_GAP-1207',
  'SPEC_GAP-1208',
  'SPEC_GAP-1209',
  'SPEC_GAP-1210',
  'SPEC_GAP-1211',
  'SPEC_GAP-1212',
  'SPEC_GAP-1213',
  'SPEC_GAP-1214',
  'SPEC_GAP-1215'
]);
assert.equal(productionReadinessCheckpoints109to123Policy.productionExposureAuthorized, false);
assert.equal(productionReadinessCheckpoints109to123DecisionMatrix.length, 15);
assert.equal(productionReadinessCheckpoints109to123DecisionMatrix[0].order, 109);
assert.equal(productionReadinessCheckpoints109to123DecisionMatrix[14].order, 123);
assert(productionReadinessCheckpoints109to123DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(productionReadinessCheckpoints109to123DecisionMatrix.every((checkpoint) => checkpoint.runtimeImplementationStatus !== 'authorized'));
assert(productionReadinessCheckpoints109to123DecisionMatrix.every((checkpoint) => checkpoint.requiredFutureGate));
assert.equal(productionReadinessCheckpoints109to123Safety.syntheticDataOnly, true);
assert.equal(productionReadinessCheckpoints109to123Safety.checkpointPackageImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.devDemoBrowserApiClientTransportDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.productionListenerBoundaryDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.entraOidcSamlImplementationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.tokenSessionRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.roleGroupMappingRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.rbacAbacRouteGuardRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.actionGuardRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.deniedActionAuditRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.breakGlassRuntimePolicyDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.consentRoiPrivacyGuardRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.auditStorageMigrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.auditWriterRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.accessLogSecurityTelemetryRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.workflowRuntimeImplementationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.m04WorkflowTransitionRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints109to123Safety.browserClientTransportConfigured, false);
assert.equal(productionReadinessCheckpoints109to123Safety.browserNetworkCallsConfigured, false);
assert.equal(productionReadinessCheckpoints109to123Safety.productionBrowserTransportConfigured, false);
assert.equal(productionReadinessCheckpoints109to123Safety.readsCredentials, false);
assert.equal(productionReadinessCheckpoints109to123Safety.startsServerOnImport, false);
assert.equal(productionReadinessCheckpoints109to123Safety.registersRuntimeHandlers, false);
assert.equal(productionReadinessCheckpoints109to123Safety.exposesPublicApiRoutes, false);
assert.equal(productionReadinessCheckpoints109to123Safety.exposesProductionListener, false);
assert.equal(productionReadinessCheckpoints109to123Safety.callsIdentityProvider, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsOidcDiscovery, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsSamlProcessing, false);
assert.equal(productionReadinessCheckpoints109to123Safety.fetchesJwks, false);
assert.equal(productionReadinessCheckpoints109to123Safety.validatesTokens, false);
assert.equal(productionReadinessCheckpoints109to123Safety.createsSessions, false);
assert.equal(productionReadinessCheckpoints109to123Safety.mapsGroupsToRoles, false);
assert.equal(productionReadinessCheckpoints109to123Safety.enforcesRbac, false);
assert.equal(productionReadinessCheckpoints109to123Safety.enforcesAbac, false);
assert.equal(productionReadinessCheckpoints109to123Safety.registersRouteGuards, false);
assert.equal(productionReadinessCheckpoints109to123Safety.registersActionGuards, false);
assert.equal(productionReadinessCheckpoints109to123Safety.authorizesActions, false);
assert.equal(productionReadinessCheckpoints109to123Safety.createsDeniedActionAuditRecords, false);
assert.equal(productionReadinessCheckpoints109to123Safety.executesBreakGlass, false);
assert.equal(productionReadinessCheckpoints109to123Safety.evaluatesConsentOrRoi, false);
assert.equal(productionReadinessCheckpoints109to123Safety.createsAuditStorageMigration, false);
assert.equal(productionReadinessCheckpoints109to123Safety.createsAuditWriter, false);
assert.equal(productionReadinessCheckpoints109to123Safety.writesAuditRecords, false);
assert.equal(productionReadinessCheckpoints109to123Safety.persistsAuditRecords, false);
assert.equal(productionReadinessCheckpoints109to123Safety.writesAccessLogs, false);
assert.equal(productionReadinessCheckpoints109to123Safety.emitsSecurityTelemetry, false);
assert.equal(productionReadinessCheckpoints109to123Safety.generatesSqlMigrations, false);
assert.equal(productionReadinessCheckpoints109to123Safety.executesSql, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsDatabaseAccess, false);
assert.equal(productionReadinessCheckpoints109to123Safety.startsEventBus, false);
assert.equal(productionReadinessCheckpoints109to123Safety.emitsEvents, false);
assert.equal(productionReadinessCheckpoints109to123Safety.consumesEvents, false);
assert.equal(productionReadinessCheckpoints109to123Safety.startsWorkflowWorker, false);
assert.equal(productionReadinessCheckpoints109to123Safety.registersQueueRunner, false);
assert.equal(productionReadinessCheckpoints109to123Safety.registersScheduler, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsWorkflowRouting, false);
assert.equal(productionReadinessCheckpoints109to123Safety.mutatesWorkflowTasks, false);
assert.equal(productionReadinessCheckpoints109to123Safety.executesWorkflowTransitions, false);
assert.equal(productionReadinessCheckpoints109to123Safety.persistsWorkflowRecords, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsAiBehavior, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsClinicalDecisioning, false);
assert.equal(productionReadinessCheckpoints109to123Safety.performsBillingCodingOrClaimActions, false);
assert.equal(productionReadinessCheckpoints109to123Safety.productBehaviorImplemented, false);

const checkpoint109to123Report = buildProductionReadinessCheckpoints109to123Report();
assert.equal(validateProductionReadinessCheckpoints109to123().ok, true);
assert.equal(report.productionReadinessCheckpoints109to123.policy.status, 'resolved');
assert.equal(checkpoint109to123Report.checkpointCount, 15);
assert.deepEqual(checkpoint109to123Report.checkpointOrderRange, [109, 123]);
assert.equal(checkpoint109to123Report.routeCount, 0);
assert.equal(checkpoint109to123Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint109to123Report.productionExposedRouteCount, 0);
assert.equal(checkpoint109to123Report.auditRef, 'not_persisted');
assert.equal(checkpoint109to123Report.permissions.enforcesRbac, false);
assert.equal(checkpoint109to123Report.permissions.enforcesAbac, false);
assert.deepEqual(checkpoint109to123Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint109to123Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint109to123Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint109to123Report).includes('secret token'), false);
assert.equal(JSON.stringify(checkpoint109to123Report).includes('Authorization: Bearer'), false);
assert.equal(JSON.stringify(checkpoint109to123Report).includes('access_token'), false);

assert.equal(productionReadinessCheckpoints124to138Policy.status, 'resolved');
assert.deepEqual(productionReadinessCheckpoints124to138Policy.specGapRange, [
  'SPEC_GAP-1216',
  'SPEC_GAP-1217',
  'SPEC_GAP-1218',
  'SPEC_GAP-1219',
  'SPEC_GAP-1220',
  'SPEC_GAP-1221',
  'SPEC_GAP-1222',
  'SPEC_GAP-1223',
  'SPEC_GAP-1224',
  'SPEC_GAP-1225',
  'SPEC_GAP-1226',
  'SPEC_GAP-1227',
  'SPEC_GAP-1228',
  'SPEC_GAP-1229',
  'SPEC_GAP-1230'
]);
assert.equal(productionReadinessCheckpoints124to138Policy.productionExposureAuthorized, false);
assert.equal(productionReadinessCheckpoints124to138DecisionMatrix.length, 15);
assert.equal(productionReadinessCheckpoints124to138DecisionMatrix[0].order, 124);
assert.equal(productionReadinessCheckpoints124to138DecisionMatrix[14].order, 138);
assert(productionReadinessCheckpoints124to138DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(productionReadinessCheckpoints124to138DecisionMatrix.every((checkpoint) => checkpoint.runtimeImplementationStatus !== 'authorized'));
assert(productionReadinessCheckpoints124to138DecisionMatrix.every((checkpoint) => checkpoint.requiredFutureGate));
assert.equal(productionReadinessCheckpoints124to138Safety.syntheticDataOnly, true);
assert.equal(productionReadinessCheckpoints124to138Safety.checkpointPackageImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.taskAssignmentOwnershipRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.taskCompletionRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.slaTimerRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.escalationRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.workflowWorkerRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.workflowObservabilityDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.eventRuntimeImplementationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.eventEnvelopeDurableStorageDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.eventProducerRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.eventConsumerRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.deadLetterRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.replayRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.eventToWorkflowRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.integrationArchitectureDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.smartFhirReadOnlyIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints124to138Safety.startsServerOnImport, false);
assert.equal(productionReadinessCheckpoints124to138Safety.registersRuntimeHandlers, false);
assert.equal(productionReadinessCheckpoints124to138Safety.exposesPublicApiRoutes, false);
assert.equal(productionReadinessCheckpoints124to138Safety.exposesProductionListener, false);
assert.equal(productionReadinessCheckpoints124to138Safety.readsCredentials, false);
assert.equal(productionReadinessCheckpoints124to138Safety.callsExternalSystems, false);
assert.equal(productionReadinessCheckpoints124to138Safety.callsSmartLauncher, false);
assert.equal(productionReadinessCheckpoints124to138Safety.callsFhirServer, false);
assert.equal(productionReadinessCheckpoints124to138Safety.requestsOauthScopes, false);
assert.equal(productionReadinessCheckpoints124to138Safety.readsPatientContext, false);
assert.equal(productionReadinessCheckpoints124to138Safety.readsEncounterContext, false);
assert.equal(productionReadinessCheckpoints124to138Safety.createsIntegrationClient, false);
assert.equal(productionReadinessCheckpoints124to138Safety.generatesSqlMigrations, false);
assert.equal(productionReadinessCheckpoints124to138Safety.executesSql, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsDatabaseAccess, false);
assert.equal(productionReadinessCheckpoints124to138Safety.persistsTaskAssignments, false);
assert.equal(productionReadinessCheckpoints124to138Safety.completesWorkflowTasks, false);
assert.equal(productionReadinessCheckpoints124to138Safety.mutatesWorkflowTasks, false);
assert.equal(productionReadinessCheckpoints124to138Safety.startsSlaTimers, false);
assert.equal(productionReadinessCheckpoints124to138Safety.escalatesWork, false);
assert.equal(productionReadinessCheckpoints124to138Safety.sendsNotifications, false);
assert.equal(productionReadinessCheckpoints124to138Safety.startsWorkflowWorker, false);
assert.equal(productionReadinessCheckpoints124to138Safety.registersQueueRunner, false);
assert.equal(productionReadinessCheckpoints124to138Safety.registersScheduler, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsWorkflowRouting, false);
assert.equal(productionReadinessCheckpoints124to138Safety.executesWorkflowTransitions, false);
assert.equal(productionReadinessCheckpoints124to138Safety.persistsWorkflowRecords, false);
assert.equal(productionReadinessCheckpoints124to138Safety.recordsWorkflowHistory, false);
assert.equal(productionReadinessCheckpoints124to138Safety.emitsQueueMetrics, false);
assert.equal(productionReadinessCheckpoints124to138Safety.startsEventBus, false);
assert.equal(productionReadinessCheckpoints124to138Safety.emitsEvents, false);
assert.equal(productionReadinessCheckpoints124to138Safety.consumesEvents, false);
assert.equal(productionReadinessCheckpoints124to138Safety.persistsEventEnvelopes, false);
assert.equal(productionReadinessCheckpoints124to138Safety.createsEventProducerRuntime, false);
assert.equal(productionReadinessCheckpoints124to138Safety.createsEventConsumerRuntime, false);
assert.equal(productionReadinessCheckpoints124to138Safety.createsDeadLetterRuntime, false);
assert.equal(productionReadinessCheckpoints124to138Safety.persistsDeadLetters, false);
assert.equal(productionReadinessCheckpoints124to138Safety.executesReplayRuntime, false);
assert.equal(productionReadinessCheckpoints124to138Safety.persistsReplayJobs, false);
assert.equal(productionReadinessCheckpoints124to138Safety.advancesWorkflowFromEvent, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsWriteback, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsAiBehavior, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsClinicalDecisioning, false);
assert.equal(productionReadinessCheckpoints124to138Safety.performsBillingCodingOrClaimActions, false);
assert.equal(productionReadinessCheckpoints124to138Safety.productBehaviorImplemented, false);

const checkpoint124to138Report = buildProductionReadinessCheckpoints124to138Report();
assert.equal(validateProductionReadinessCheckpoints124to138().ok, true);
assert.equal(report.productionReadinessCheckpoints124to138.policy.status, 'resolved');
assert.equal(checkpoint124to138Report.checkpointCount, 15);
assert.deepEqual(checkpoint124to138Report.checkpointOrderRange, [124, 138]);
assert.equal(checkpoint124to138Report.routeCount, 0);
assert.equal(checkpoint124to138Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint124to138Report.productionExposedRouteCount, 0);
assert.equal(checkpoint124to138Report.auditRef, 'not_persisted');
assert.equal(checkpoint124to138Report.permissions.enforcesRbac, false);
assert.equal(checkpoint124to138Report.permissions.enforcesAbac, false);
assert.deepEqual(checkpoint124to138Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('secret token'), false);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('Authorization: Bearer'), false);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('access_token'), false);
assert.equal(JSON.stringify(checkpoint124to138Report).includes('refresh_token'), false);

assert.equal(productionReadinessCheckpoints139to153Policy.status, 'resolved');
assert.deepEqual(productionReadinessCheckpoints139to153Policy.specGapRange, [
  'SPEC_GAP-1231',
  'SPEC_GAP-1232',
  'SPEC_GAP-1233',
  'SPEC_GAP-1234',
  'SPEC_GAP-1235',
  'SPEC_GAP-1236',
  'SPEC_GAP-1237',
  'SPEC_GAP-1238',
  'SPEC_GAP-1239',
  'SPEC_GAP-1240',
  'SPEC_GAP-1241',
  'SPEC_GAP-1242',
  'SPEC_GAP-1243',
  'SPEC_GAP-1244',
  'SPEC_GAP-1245'
]);
assert.equal(productionReadinessCheckpoints139to153Policy.productionExposureAuthorized, false);
assert.equal(productionReadinessCheckpoints139to153DecisionMatrix.length, 15);
assert.equal(productionReadinessCheckpoints139to153DecisionMatrix[0].order, 139);
assert.equal(productionReadinessCheckpoints139to153DecisionMatrix[14].order, 153);
assert(productionReadinessCheckpoints139to153DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(productionReadinessCheckpoints139to153DecisionMatrix.every((checkpoint) => checkpoint.runtimeImplementationStatus !== 'authorized'));
assert(productionReadinessCheckpoints139to153DecisionMatrix.every((checkpoint) => checkpoint.requiredFutureGate));
assert.equal(productionReadinessCheckpoints139to153Safety.syntheticDataOnly, true);
assert.equal(productionReadinessCheckpoints139to153Safety.checkpointPackageImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.hl7AdtIngestionDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.recordsHieRetrievalIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.eligibilityPayerApiIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.priorAuthReferralIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.patientMessagingIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.paymentEstimateIntegrationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.rtlsSimulatorLiveBoundaryDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.ehrPmWritebackDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.lowRiskWritebackPilotDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.dataPlatformDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.analyticsIngestionPipelineDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.metricDefinitionsSemanticLayerDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.reportingDashboardRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.dataQualityMonitorDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.retentionDeletionRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints139to153Safety.startsServerOnImport, false);
assert.equal(productionReadinessCheckpoints139to153Safety.registersRuntimeHandlers, false);
assert.equal(productionReadinessCheckpoints139to153Safety.exposesPublicApiRoutes, false);
assert.equal(productionReadinessCheckpoints139to153Safety.exposesProductionListener, false);
assert.equal(productionReadinessCheckpoints139to153Safety.readsCredentials, false);
assert.equal(productionReadinessCheckpoints139to153Safety.callsExternalSystems, false);
assert.equal(productionReadinessCheckpoints139to153Safety.createsIntegrationClient, false);
assert.equal(productionReadinessCheckpoints139to153Safety.parsesHl7Messages, false);
assert.equal(productionReadinessCheckpoints139to153Safety.ingestsAdtFeeds, false);
assert.equal(productionReadinessCheckpoints139to153Safety.quarantinesIntegrationPayloads, false);
assert.equal(productionReadinessCheckpoints139to153Safety.retrievesRecordsFromHie, false);
assert.equal(productionReadinessCheckpoints139to153Safety.callsPayerApis, false);
assert.equal(productionReadinessCheckpoints139to153Safety.checksEligibilityRuntime, false);
assert.equal(productionReadinessCheckpoints139to153Safety.submitsPriorAuthRequests, false);
assert.equal(productionReadinessCheckpoints139to153Safety.sendsPatientCommunications, false);
assert.equal(productionReadinessCheckpoints139to153Safety.sendsSmsOrWebMessages, false);
assert.equal(productionReadinessCheckpoints139to153Safety.callsPaymentProcessor, false);
assert.equal(productionReadinessCheckpoints139to153Safety.generatesPatientEstimates, false);
assert.equal(productionReadinessCheckpoints139to153Safety.ingestsLiveRtls, false);
assert.equal(productionReadinessCheckpoints139to153Safety.tracksStaffLocation, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsWriteback, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsLowRiskWritebackPilot, false);
assert.equal(productionReadinessCheckpoints139to153Safety.generatesSqlMigrations, false);
assert.equal(productionReadinessCheckpoints139to153Safety.executesSql, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsDatabaseAccess, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsDatabaseReads, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsDatabaseWrites, false);
assert.equal(productionReadinessCheckpoints139to153Safety.startsDataPlatformRuntime, false);
assert.equal(productionReadinessCheckpoints139to153Safety.startsWarehouseRuntime, false);
assert.equal(productionReadinessCheckpoints139to153Safety.runsAnalyticsIngestion, false);
assert.equal(productionReadinessCheckpoints139to153Safety.computesMetricSemanticLayer, false);
assert.equal(productionReadinessCheckpoints139to153Safety.startsReportingRuntime, false);
assert.equal(productionReadinessCheckpoints139to153Safety.generatesDashboardRuntimeExports, false);
assert.equal(productionReadinessCheckpoints139to153Safety.runsDataQualityJobs, false);
assert.equal(productionReadinessCheckpoints139to153Safety.runsRetentionJobs, false);
assert.equal(productionReadinessCheckpoints139to153Safety.runsDeletionJobs, false);
assert.equal(productionReadinessCheckpoints139to153Safety.appliesLegalHold, false);
assert.equal(productionReadinessCheckpoints139to153Safety.persistsAuditRecords, false);
assert.equal(productionReadinessCheckpoints139to153Safety.startsEventBus, false);
assert.equal(productionReadinessCheckpoints139to153Safety.emitsEvents, false);
assert.equal(productionReadinessCheckpoints139to153Safety.consumesEvents, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsWorkflowRouting, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsAiBehavior, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsClinicalDecisioning, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsBillingCodingOrClaimActions, false);
assert.equal(productionReadinessCheckpoints139to153Safety.performsMedicalNecessityDecisioning, false);
assert.equal(productionReadinessCheckpoints139to153Safety.productBehaviorImplemented, false);

const checkpoint139to153Report = buildProductionReadinessCheckpoints139to153Report();
assert.equal(validateProductionReadinessCheckpoints139to153().ok, true);
assert.equal(report.productionReadinessCheckpoints139to153.policy.status, 'resolved');
assert.equal(checkpoint139to153Report.checkpointCount, 15);
assert.deepEqual(checkpoint139to153Report.checkpointOrderRange, [139, 153]);
assert.equal(checkpoint139to153Report.routeCount, 0);
assert.equal(checkpoint139to153Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint139to153Report.productionExposedRouteCount, 0);
assert.equal(checkpoint139to153Report.auditRef, 'not_persisted');
assert.equal(checkpoint139to153Report.permissions.enforcesRbac, false);
assert.equal(checkpoint139to153Report.permissions.enforcesAbac, false);
assert.deepEqual(checkpoint139to153Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('secret token'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('Authorization: Bearer'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('access_token'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('refresh_token'), false);
assert.equal(JSON.stringify(checkpoint139to153Report).includes('patient payload'), false);

assert.equal(productionReadinessCheckpoints154to163Policy.status, 'resolved');
assert.deepEqual(productionReadinessCheckpoints154to163Policy.specGapRange, [
  'SPEC_GAP-1246',
  'SPEC_GAP-1247',
  'SPEC_GAP-1248',
  'SPEC_GAP-1249',
  'SPEC_GAP-1250',
  'SPEC_GAP-1251',
  'SPEC_GAP-1252',
  'SPEC_GAP-1253',
  'SPEC_GAP-1254',
  'SPEC_GAP-1255'
]);
assert.equal(productionReadinessCheckpoints154to163Policy.productionExposureAuthorized, false);
assert.equal(productionReadinessCheckpoints154to163DecisionMatrix.length, 10);
assert.equal(productionReadinessCheckpoints154to163DecisionMatrix[0].order, 154);
assert.equal(productionReadinessCheckpoints154to163DecisionMatrix[9].order, 163);
assert(productionReadinessCheckpoints154to163DecisionMatrix.every((checkpoint) => checkpoint.status === 'resolved'));
assert(productionReadinessCheckpoints154to163DecisionMatrix.every((checkpoint) => checkpoint.runtimeImplementationStatus !== 'authorized'));
assert(productionReadinessCheckpoints154to163DecisionMatrix.every((checkpoint) => checkpoint.requiredFutureGate));
assert.equal(productionReadinessCheckpoints154to163Safety.syntheticDataOnly, true);
assert.equal(productionReadinessCheckpoints154to163Safety.checkpointPackageImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.aiRuntimeImplementationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.promptRegistryRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.ragSourceIngestionDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.draftOnlyCopilotRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.toolApprovalRuntimeDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.aiEvaluationSafetyHarnessDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.aiGovernanceEvidenceDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.clinicalSafetyValidationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.revenueIntegrityValidationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.infectionControlValidationDecisionImplemented, true);
assert.equal(productionReadinessCheckpoints154to163Safety.startsServerOnImport, false);
assert.equal(productionReadinessCheckpoints154to163Safety.registersRuntimeHandlers, false);
assert.equal(productionReadinessCheckpoints154to163Safety.exposesPublicApiRoutes, false);
assert.equal(productionReadinessCheckpoints154to163Safety.exposesProductionListener, false);
assert.equal(productionReadinessCheckpoints154to163Safety.readsCredentials, false);
assert.equal(productionReadinessCheckpoints154to163Safety.callsExternalSystems, false);
assert.equal(productionReadinessCheckpoints154to163Safety.startsModelGateway, false);
assert.equal(productionReadinessCheckpoints154to163Safety.callsModelProvider, false);
assert.equal(productionReadinessCheckpoints154to163Safety.executesPrompts, false);
assert.equal(productionReadinessCheckpoints154to163Safety.runsRagRetrieval, false);
assert.equal(productionReadinessCheckpoints154to163Safety.ingestsRagSources, false);
assert.equal(productionReadinessCheckpoints154to163Safety.indexesRagCorpus, false);
assert.equal(productionReadinessCheckpoints154to163Safety.generatesAiOutput, false);
assert.equal(productionReadinessCheckpoints154to163Safety.createsAgentRuns, false);
assert.equal(productionReadinessCheckpoints154to163Safety.executesTools, false);
assert.equal(productionReadinessCheckpoints154to163Safety.approvesTools, false);
assert.equal(productionReadinessCheckpoints154to163Safety.persistsPromptRegistry, false);
assert.equal(productionReadinessCheckpoints154to163Safety.storesPromptVersions, false);
assert.equal(productionReadinessCheckpoints154to163Safety.runsAiEvaluations, false);
assert.equal(productionReadinessCheckpoints154to163Safety.runsBiasDriftEvaluation, false);
assert.equal(productionReadinessCheckpoints154to163Safety.publishesModelCards, false);
assert.equal(productionReadinessCheckpoints154to163Safety.opensAiGovernanceIncidents, false);
assert.equal(productionReadinessCheckpoints154to163Safety.persistsAiAuditRecords, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsClinicalDecisioning, false);
assert.equal(productionReadinessCheckpoints154to163Safety.diagnosesPatients, false);
assert.equal(productionReadinessCheckpoints154to163Safety.createsOrders, false);
assert.equal(productionReadinessCheckpoints154to163Safety.deniesCare, false);
assert.equal(productionReadinessCheckpoints154to163Safety.finalizesMedicalNecessity, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsBillingCodingOrClaimActions, false);
assert.equal(productionReadinessCheckpoints154to163Safety.finalizesCodes, false);
assert.equal(productionReadinessCheckpoints154to163Safety.capturesCharges, false);
assert.equal(productionReadinessCheckpoints154to163Safety.submitsClaims, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsRiskAdjustmentAutomation, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsInfectionControlDecisioning, false);
assert.equal(productionReadinessCheckpoints154to163Safety.releasesRoomsForInfectionControl, false);
assert.equal(productionReadinessCheckpoints154to163Safety.overridesPpeOrCleaningPolicy, false);
assert.equal(productionReadinessCheckpoints154to163Safety.sendsPatientCommunications, false);
assert.equal(productionReadinessCheckpoints154to163Safety.executesSql, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsDatabaseAccess, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsDatabaseReads, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsDatabaseWrites, false);
assert.equal(productionReadinessCheckpoints154to163Safety.persistsAuditRecords, false);
assert.equal(productionReadinessCheckpoints154to163Safety.startsEventBus, false);
assert.equal(productionReadinessCheckpoints154to163Safety.emitsEvents, false);
assert.equal(productionReadinessCheckpoints154to163Safety.consumesEvents, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsWorkflowRouting, false);
assert.equal(productionReadinessCheckpoints154to163Safety.executesWorkflowTransitions, false);
assert.equal(productionReadinessCheckpoints154to163Safety.performsWriteback, false);
assert.equal(productionReadinessCheckpoints154to163Safety.productBehaviorImplemented, false);

const checkpoint154to163Report = buildProductionReadinessCheckpoints154to163Report();
assert.equal(validateProductionReadinessCheckpoints154to163().ok, true);
assert.equal(report.productionReadinessCheckpoints154to163.policy.status, 'resolved');
assert.equal(checkpoint154to163Report.checkpointCount, 10);
assert.deepEqual(checkpoint154to163Report.checkpointOrderRange, [154, 163]);
assert.equal(checkpoint154to163Report.routeCount, 0);
assert.equal(checkpoint154to163Report.activeRouteCountOnImport, 0);
assert.equal(checkpoint154to163Report.productionExposedRouteCount, 0);
assert.equal(checkpoint154to163Report.auditRef, 'not_persisted');
assert.equal(checkpoint154to163Report.permissions.enforcesRbac, false);
assert.equal(checkpoint154to163Report.permissions.enforcesAbac, false);
assert.deepEqual(checkpoint154to163Report.forbiddenMatches, []);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('Jane Doe'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('MRN 123'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('secret token'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('Authorization: Bearer'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('access_token'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('refresh_token'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('patient payload'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('AI-generated diagnosis'), false);
assert.equal(JSON.stringify(checkpoint154to163Report).includes('final charge'), false);

const healthStub = getApiOperationStub('getApiV61M07Health');
assert.equal(healthStub?.operationId, 'getApiV61M07Health');
assert.equal(healthStub?.moduleId, 'M07');
assert.equal(healthStub?.method, 'GET');
assert.equal(healthStub?.runtimeHandlerImplemented, false);
assert.deepEqual(healthStub?.responseEnvelopeFields, apiResponseEnvelopeContract.fields);

assert.equal(getApiOperationStub('unknown-operation'), undefined);
assert.equal(getApiOperationStubsForModule('M07').length, 39);
assert.deepEqual(getApiOperationStubsForModule('UNKNOWN'), []);
assert.equal(apiOperationStubs.every((stub) => stub.implementationStatus === 'contract_stub_only'), true);

const validation = validateApiStubRegistry();
assert.equal(validation.ok, true);
assert.equal(validation.generatedSpecGaps, 0);
assert.equal(validation.operationCount, 1278);
assert.equal(validation.moduleCount, 36);
assert.deepEqual(validation.operationsMissingOperationId, []);
assert.deepEqual(validation.operationsMissingPath, []);
assert.deepEqual(validation.operationsMissingModuleId, []);
assert.equal(validation.operationsMissingAuthorizedRoleCount, 738);
assert.deepEqual(validation.operationsWithRuntimeBehavior, []);
assert.equal(validation.sourceGapStatus, 'resolved');
assert.equal(validation.runtimeBoundaryStatus, 'resolved');
assert.equal(validation.disabledRuntimeShellApproved, true);
assert.equal(validation.runtimeServerImplemented, false);
assert.equal(validation.executableHandlersBlocked, true);
assert.equal(validation.disabledRuntimeShellStartsServer, false);
assert.equal(validation.runtimeSpecGapId, 'SPEC_GAP-0039');
assert.equal(validation.routeDescriptorCount, 1278);
assert.equal(validation.activeRouteCount, 0);

console.log('AURA API operation-stub registry smoke checks passed');
