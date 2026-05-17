import assert from 'node:assert/strict';

import {
  apiDisabledRuntimeShell,
  apiOperationStubs,
  apiResponseEnvelopeContract,
  apiRuntimeBoundaryContract,
  apiRuntimeReadinessBlocker,
  apiStubSafety,
  buildApiStubRegistryReport,
  getApiOperationStub,
  getApiOperationStubsForModule,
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

assert.equal(apiDisabledRuntimeShell.sourceGapId, 'SPEC_GAP-0039');
assert.equal(apiDisabledRuntimeShell.sourceGapStatus, 'resolved');
assert.equal(apiDisabledRuntimeShell.selectedOption, 'option-1');
assert.equal(apiDisabledRuntimeShell.shellName, 'AURA API disabled runtime shell');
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

console.log('AURA API operation-stub registry smoke checks passed');
