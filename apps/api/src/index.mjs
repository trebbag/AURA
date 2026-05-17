import { contracts, modules as contractModules, operations } from '../../../packages/contracts/src/index.mjs';

export const apiStubSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  startsServer: false,
  implementsRuntimeEndpointHandlers: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  generatesApiClients: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

export const apiResponseEnvelopeContract = Object.freeze({
  sourceGapId: 'SPEC_GAP-0038',
  sourceGapStatus: 'resolved',
  canonicalSource:
    'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md',
  openApiSource: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
  fields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']),
  productBehaviorImplemented: false
});

export const apiRuntimeReadinessBlocker = Object.freeze({
  specGapId: 'SPEC_GAP-0039',
  status: 'resolved',
  reason:
    'Option 1 approved a disabled TypeScript API runtime shell with NestJS-style modularity and source-backed runtime boundary decisions before any executable handler work.',
  safeFallback:
    'Keep the API package metadata-only: no server listener, executable handlers, request validation, response serialization, generated client, RBAC enforcement, audit persistence, database access, events, workflow routing, writeback, or product behavior are implemented in this tranche.'
});

export const apiRuntimeBoundaryContract = Object.freeze({
  sourceGapId: apiRuntimeReadinessBlocker.specGapId,
  sourceGapStatus: apiRuntimeReadinessBlocker.status,
  selectedOption: 'option-1',
  resolutionDate: '2026-05-16',
  sourceBackedDecisions: Object.freeze({
    backendLanguage: 'TypeScript',
    apiStyle: 'OpenAPI-first',
    serviceBoundary: 'modular-api-service',
    preferredRuntimeModularity: 'NestJS-style',
    responseEnvelope: apiResponseEnvelopeContract.fields
  }),
  runtimeServerPackage: Object.freeze({
    primaryPackage: '@nestjs/core',
    companionPackages: Object.freeze(['@nestjs/common', '@nestjs/platform-express', 'reflect-metadata', 'rxjs']),
    installStatus: 'not_installed_in_disabled_shell',
    bootstrapShape: 'future NestFactory.create(AuraApiRuntimeModule) with listen disabled until endpoint handlers are approved'
  }),
  validationLibrary: Object.freeze({
    packages: Object.freeze(['class-validator', 'class-transformer']),
    integrationPoint: 'future NestJS ValidationPipe',
    validationErrorEnvelopeMapping: 'map validation errors into the canonical errors field without product decisions'
  }),
  responseSerialization: Object.freeze({
    helperName: 'future serializeAuraApiEnvelope',
    successShape: 'requestId, tenantId, data, warnings, empty errors, auditRef, permissions',
    errorShape: 'requestId, tenantId, null data, warnings, errors, auditRef, permissions'
  }),
  deniedAuthorization: Object.freeze({
    httpStatus: 403,
    errorCode: 'AURA_PERMISSION_DENIED',
    auditEventName: 'access.denied',
    responsePermissionMetadata: 'permissions metadata must remain descriptive and must not infer authorization grants',
    implementationStatus: 'not_implemented'
  }),
  generatedClient: Object.freeze({
    toolchain: 'openapi-typescript',
    source: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    output: 'packages/api-client/src/generated/aura-openapi.d.ts',
    implementationStatus: 'not_implemented'
  }),
  auditPersistence: Object.freeze({
    storageObject: 'aura.audit_log',
    failureMode: 'future state-changing handlers must fail closed or open a SPEC_GAP if audit persistence cannot be guaranteed',
    implementationStatus: 'not_implemented'
  }),
  idempotencyPolicy: Object.freeze({
    headerName: 'Idempotency-Key',
    appliesTo: 'future state-changing handlers, especially repeated writes',
    storageConstraint: 'aura.workflow_state unique tenant_id plus idempotency_key',
    implementationStatus: 'not_implemented'
  }),
  disabledRuntimeShellApproved: true,
  runtimeServerFrameworkSelected: true,
  runtimeServerImplemented: false,
  executableHandlersBlocked: true,
  productRuntimeBehaviorImplemented: false,
  productBehaviorImplemented: false
});

function freezeOperationStub(operation) {
  return Object.freeze({
    operationId: operation.operationId,
    method: operation.method,
    path: operation.path,
    moduleId: operation.moduleId,
    authorizedRoles: operation.authorizedRoles,
    summary: operation.summary,
    implementationStatus: 'contract_stub_only',
    responseEnvelopeFields: apiResponseEnvelopeContract.fields,
    productBehaviorImplemented: false,
    runtimeHandlerImplemented: false,
    requestValidationImplemented: false,
    responseSerializationImplemented: false,
    generatedClientImplemented: false,
    authorizationEnforcementImplemented: false,
    rbacEnforcementImplemented: false,
    auditPersistenceImplemented: false,
    databaseAccessImplemented: false,
    eventEmissionImplemented: false,
    workflowRoutingImplemented: false,
    externalCallsImplemented: false,
    writebackImplemented: false
  });
}

export const apiOperationStubs = Object.freeze(operations.map(freezeOperationStub));

export const apiOperationStubsById = Object.freeze(
  Object.fromEntries(apiOperationStubs.map((stub) => [stub.operationId, stub]))
);

export const apiOperationStubsByModule = Object.freeze(
  apiOperationStubs.reduce((accumulator, stub) => {
    accumulator[stub.moduleId] ??= [];
    accumulator[stub.moduleId].push(stub);
    return accumulator;
  }, {})
);

for (const moduleId of Object.keys(apiOperationStubsByModule)) {
  Object.freeze(apiOperationStubsByModule[moduleId]);
}

const disabledRuntimeModuleSlices = Object.freeze(
  contractModules.map((module) =>
    Object.freeze({
      moduleId: module.moduleId,
      moduleName: module.name,
      operationCount: getApiOperationStubsForModule(module.moduleId).length,
      moduleClassName: `${module.moduleId}ApiModule`,
      controllerClassName: `${module.moduleId}ControllerStub`,
      providerClassName: `${module.moduleId}OperationRegistryProvider`,
      runtimeHandlersImplemented: false,
      productBehaviorImplemented: false
    })
  )
);

export const apiDisabledRuntimeShell = Object.freeze({
  sourceGapId: apiRuntimeBoundaryContract.sourceGapId,
  sourceGapStatus: apiRuntimeBoundaryContract.sourceGapStatus,
  selectedOption: apiRuntimeBoundaryContract.selectedOption,
  shellName: 'AURA API disabled runtime shell',
  rootModule: 'AuraApiRuntimeModule',
  modulePattern: 'NestJS-style module/controller/provider boundaries',
  runtimeServerPackage: apiRuntimeBoundaryContract.runtimeServerPackage.primaryPackage,
  validationLibrary: apiRuntimeBoundaryContract.validationLibrary.packages,
  responseEnvelopeFields: apiResponseEnvelopeContract.fields,
  deniedAuthorizationEventName: apiRuntimeBoundaryContract.deniedAuthorization.auditEventName,
  auditStorageObject: apiRuntimeBoundaryContract.auditPersistence.storageObject,
  idempotencyHeaderName: apiRuntimeBoundaryContract.idempotencyPolicy.headerName,
  moduleCount: disabledRuntimeModuleSlices.length,
  operationCount: apiOperationStubs.length,
  moduleSlices: disabledRuntimeModuleSlices,
  startsServer: false,
  listensOnPort: false,
  registersRuntimeHandlers: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  generatesApiClients: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  productBehaviorImplemented: false
});

export function getApiOperationStub(operationId) {
  return apiOperationStubsById[operationId];
}

export function getApiOperationStubsForModule(moduleId) {
  return apiOperationStubsByModule[moduleId] ?? [];
}

export function buildApiStubRegistryReport() {
  const modules = [...new Set(apiOperationStubs.map((stub) => stub.moduleId))].sort();
  const missingOperationIds = apiOperationStubs.filter((stub) => !stub.operationId).map((stub) => stub.path);
  const missingPaths = apiOperationStubs.filter((stub) => !stub.path).map((stub) => stub.operationId);
  const missingModuleIds = apiOperationStubs.filter((stub) => !stub.moduleId).map((stub) => stub.operationId);
  const operationsMissingAuthorizedRoles = apiOperationStubs
    .filter((stub) => !stub.authorizedRoles)
    .map((stub) => stub.operationId);
  const operationsWithRuntimeBehavior = apiOperationStubs
    .filter(
      (stub) =>
        stub.productBehaviorImplemented ||
        stub.runtimeHandlerImplemented ||
        stub.requestValidationImplemented ||
        stub.responseSerializationImplemented ||
        stub.authorizationEnforcementImplemented ||
        stub.rbacEnforcementImplemented ||
        stub.auditPersistenceImplemented ||
        stub.databaseAccessImplemented ||
        stub.eventEmissionImplemented ||
        stub.workflowRoutingImplemented ||
        stub.externalCallsImplemented ||
        stub.writebackImplemented
    )
    .map((stub) => stub.operationId);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    operationCount: apiOperationStubs.length,
    moduleCount: modules.length,
    modules: Object.freeze(modules),
    operationsMissingOperationId: Object.freeze(missingOperationIds),
    operationsMissingPath: Object.freeze(missingPaths),
    operationsMissingModuleId: Object.freeze(missingModuleIds),
    operationsMissingAuthorizedRoles: Object.freeze(operationsMissingAuthorizedRoles),
    operationsMissingAuthorizedRoleCount: operationsMissingAuthorizedRoles.length,
    operationsWithRuntimeBehavior: Object.freeze(operationsWithRuntimeBehavior),
    responseEnvelope: apiResponseEnvelopeContract,
    runtimeBoundary: apiRuntimeBoundaryContract,
    runtimeBlocker: apiRuntimeReadinessBlocker,
    disabledRuntimeShell: apiDisabledRuntimeShell,
    safety: apiStubSafety
  });
}

export function validateApiStubRegistry() {
  const report = buildApiStubRegistryReport();

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      report.operationCount === 1278 &&
      report.moduleCount === 36 &&
      report.operationsMissingOperationId.length === 0 &&
      report.operationsMissingPath.length === 0 &&
      report.operationsMissingModuleId.length === 0 &&
      report.operationsWithRuntimeBehavior.length === 0 &&
      report.responseEnvelope.sourceGapStatus === 'resolved' &&
      report.responseEnvelope.productBehaviorImplemented === false &&
      report.runtimeBoundary.sourceGapStatus === 'resolved' &&
      report.runtimeBoundary.selectedOption === 'option-1' &&
      report.runtimeBoundary.disabledRuntimeShellApproved === true &&
      report.runtimeBoundary.runtimeServerFrameworkSelected === true &&
      report.runtimeBoundary.runtimeServerImplemented === false &&
      report.runtimeBoundary.executableHandlersBlocked === true &&
      report.runtimeBoundary.productRuntimeBehaviorImplemented === false &&
      report.disabledRuntimeShell.sourceGapStatus === 'resolved' &&
      report.disabledRuntimeShell.selectedOption === 'option-1' &&
      report.disabledRuntimeShell.moduleCount === 36 &&
      report.disabledRuntimeShell.operationCount === 1278 &&
      report.disabledRuntimeShell.startsServer === false &&
      report.disabledRuntimeShell.registersRuntimeHandlers === false &&
      report.disabledRuntimeShell.productBehaviorImplemented === false &&
      apiStubSafety.productBehaviorImplemented === false &&
      apiStubSafety.implementsRuntimeEndpointHandlers === false,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    operationCount: report.operationCount,
    moduleCount: report.moduleCount,
    operationsMissingOperationId: report.operationsMissingOperationId,
    operationsMissingPath: report.operationsMissingPath,
    operationsMissingModuleId: report.operationsMissingModuleId,
    operationsMissingAuthorizedRoleCount: report.operationsMissingAuthorizedRoleCount,
    operationsWithRuntimeBehavior: report.operationsWithRuntimeBehavior,
    sourceGapStatus: report.responseEnvelope.sourceGapStatus,
    runtimeBoundaryStatus: report.runtimeBoundary.sourceGapStatus,
    disabledRuntimeShellApproved: report.runtimeBoundary.disabledRuntimeShellApproved,
    runtimeServerImplemented: report.runtimeBoundary.runtimeServerImplemented,
    executableHandlersBlocked: report.runtimeBoundary.executableHandlersBlocked,
    disabledRuntimeShellStartsServer: report.disabledRuntimeShell.startsServer,
    runtimeSpecGapId: report.runtimeBlocker.specGapId
  });
}

export default Object.freeze({
  apiOperationStubs,
  apiOperationStubsById,
  apiOperationStubsByModule,
  apiDisabledRuntimeShell,
  apiResponseEnvelopeContract,
  apiRuntimeBoundaryContract,
  apiRuntimeReadinessBlocker,
  apiStubSafety,
  buildApiStubRegistryReport,
  getApiOperationStub,
  getApiOperationStubsForModule,
  validateApiStubRegistry
});
