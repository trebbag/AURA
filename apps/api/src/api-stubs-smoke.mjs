import assert from 'node:assert/strict';

import {
  apiDisabledRuntimeShell,
  apiOperationStubs,
  apiRouteDescriptors,
  apiResponseEnvelopeContract,
  apiRuntimeDependencyDecision,
  apiRuntimeDisabledShellSmokeGate,
  apiRuntimeBoundaryContract,
  apiRuntimeReadinessBlocker,
  apiStubSafety,
  apiDisabledValidationShellErrorCatalog,
  apiDisabledValidationShellPolicy,
  apiDisabledValidationShellReadinessMatrix,
  apiDisabledValidationShellSafety,
  buildApiDisabledValidationShellReport,
  buildApiResponseEnvelopePreview,
  buildApiStubRegistryReport,
  createDisabledApiRuntimeShell,
  getApiOperationStub,
  getApiOperationStubsForModule,
  getApiRouteDescriptor,
  getApiRouteDescriptorsForPath,
  previewApiGovernanceForOperation,
  previewApiDisabledValidationShell,
  previewApiRequestValidation,
  validateApiDisabledValidationShell,
  validateApiStubRegistry
} from './index.mjs';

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
