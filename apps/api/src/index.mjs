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

export const apiRuntimeDependencyDecision = Object.freeze({
  specGapId: 'SPEC_GAP-0055',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_dependency_policy',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0039-api-runtime-behavior-boundary.md',
    'docs/spec-gaps/SPEC_GAP-0054-api-runtime-dependency-request-boundary-policy.md',
    'docs/spec-gaps/SPEC_GAP-0055-api-runtime-shell-dependency-policy.md'
  ]),
  selectedRuntimeBoundary: 'disabled TypeScript/NestJS-style API shell metadata',
  runtimeDependenciesInstalled: false,
  startsServer: false,
  registersEndpointHandlers: false,
  performsRequestProcessing: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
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
  sourceGapId: 'SPEC_GAP-0056',
  sourceGapStatus: apiRuntimeBoundaryContract.sourceGapStatus,
  selectedOption: apiRuntimeBoundaryContract.selectedOption,
  shellName: 'AURA API disabled runtime shell',
  bootstrapStatus: 'importable_disabled_shell_only',
  dependencyPolicySpecGapId: apiRuntimeDependencyDecision.specGapId,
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

export function createDisabledApiRuntimeShell() {
  return Object.freeze({
    specGapId: 'SPEC_GAP-0056',
    shell: apiDisabledRuntimeShell,
    safeToImportInTests: true,
    startsServer: false,
    listensOnPort: false,
    registersRuntimeHandlers: false,
    performsRequestProcessing: false,
    productBehaviorImplemented: false
  });
}

function freezeRouteDescriptor(stub) {
  return Object.freeze({
    specGapId: 'SPEC_GAP-0057',
    operationId: stub.operationId,
    method: stub.method,
    path: stub.path,
    moduleId: stub.moduleId,
    screenIds: Object.freeze([]),
    handlerStatus: 'disabled_handler_descriptor_only',
    sourceArtifact: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    registersRuntimeHandler: false,
    validatesLiveRequests: false,
    serializesRuntimeResponses: false,
    performsDatabaseAccess: false,
    productBehaviorImplemented: false
  });
}

export const apiRouteDescriptors = Object.freeze(apiOperationStubs.map(freezeRouteDescriptor));

export const apiRouteDescriptorsByOperationId = Object.freeze(
  Object.fromEntries(apiRouteDescriptors.map((descriptor) => [descriptor.operationId, descriptor]))
);

export const apiRouteDescriptorsByPath = Object.freeze(
  apiRouteDescriptors.reduce((accumulator, descriptor) => {
    accumulator[descriptor.path] ??= [];
    accumulator[descriptor.path].push(descriptor);
    return accumulator;
  }, {})
);

for (const path of Object.keys(apiRouteDescriptorsByPath)) {
  Object.freeze(apiRouteDescriptorsByPath[path]);
}

export function getApiOperationStub(operationId) {
  return apiOperationStubsById[operationId];
}

export function getApiOperationStubsForModule(moduleId) {
  return apiOperationStubsByModule[moduleId] ?? [];
}

export function getApiRouteDescriptor(operationId) {
  return apiRouteDescriptorsByOperationId[operationId];
}

export function getApiRouteDescriptorsForPath(routePath) {
  return Object.freeze([...(apiRouteDescriptorsByPath[routePath] ?? [])]);
}

function safeKnownOperation(operationId) {
  return typeof operationId === 'string' && apiOperationStubsById[operationId]
    ? apiOperationStubsById[operationId]
    : undefined;
}

function safeKnownMethod(method) {
  if (typeof method !== 'string') return 'missing_method';
  const upperMethod = method.toUpperCase();
  return ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(upperMethod) ? upperMethod : 'unknown_method';
}

export function previewApiRequestValidation(input = {}) {
  const operation = safeKnownOperation(input.operationId);
  const method = safeKnownMethod(input.method);
  const suppliedPath = typeof input.path === 'string' ? input.path : undefined;
  const errors = [];

  if (!operation) {
    errors.push(Object.freeze({ code: 'UNKNOWN_OPERATION_ID', fieldPath: '$.operationId' }));
  }

  if (method === 'missing_method') {
    errors.push(Object.freeze({ code: 'METHOD_MISSING', fieldPath: '$.method' }));
  } else if (operation && method !== operation.method) {
    errors.push(Object.freeze({ code: 'METHOD_UNSUPPORTED_FOR_OPERATION', fieldPath: '$.method', expected: operation.method, receivedType: 'string' }));
  }

  if (!suppliedPath) {
    errors.push(Object.freeze({ code: 'PATH_MISSING', fieldPath: '$.path' }));
  } else if (operation && suppliedPath !== operation.path) {
    errors.push(Object.freeze({ code: 'PATH_UNSUPPORTED_FOR_OPERATION', fieldPath: '$.path', expected: operation.path, receivedType: 'string' }));
  }

  return Object.freeze({
    specGapId: 'SPEC_GAP-0058',
    helperName: 'previewApiRequestValidation',
    ok: errors.length === 0,
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    operationId: operation?.operationId ?? (typeof input.operationId === 'string' ? 'unknown_operation' : 'missing_operation_id'),
    method,
    path: operation?.path ?? (suppliedPath ? 'unknown_path' : 'missing_path'),
    moduleId: operation?.moduleId ?? 'unknown_module',
    errors: Object.freeze(errors),
    rejectedInputValuePolicy: 'raw request values are never echoed',
    validatesLiveRequests: false,
    callsEndpointHandlers: false,
    performsDatabaseAccess: false,
    productBehaviorImplemented: false
  });
}

export function buildApiResponseEnvelopePreview(input = {}) {
  const operation = safeKnownOperation(input.operationId);
  const outcome = input.outcome === 'error' ? 'error' : input.outcome === 'success' ? 'success' : 'unknown_outcome';
  const missingFieldLabels = apiResponseEnvelopeContract.fields.filter((field) => {
    if (field === 'data' || field === 'errors' || field === 'warnings' || field === 'auditRef' || field === 'permissions') return false;
    return typeof input[field] !== 'string';
  });

  return Object.freeze({
    specGapId: 'SPEC_GAP-0059',
    helperName: 'buildApiResponseEnvelopePreview',
    sideEffectFree: true,
    metadataOnlyOutput: true,
    phiSafe: true,
    operationId: operation?.operationId ?? (typeof input.operationId === 'string' ? 'unknown_operation' : 'missing_operation_id'),
    outcome,
    envelopeFields: apiResponseEnvelopeContract.fields,
    missingFieldLabels: Object.freeze(missingFieldLabels),
    dataPolicy: 'data payloads are not generated or echoed in this preview',
    errorPolicy: 'error details are field-path and code labels only',
    serializesRuntimeResponses: false,
    sendsHttpResponses: false,
    productBehaviorImplemented: false
  });
}

export function previewApiGovernanceForOperation(input = {}) {
  const requestValidation = previewApiRequestValidation(input);

  return Object.freeze({
    specGapId: 'SPEC_GAP-0060',
    helperName: 'previewApiGovernanceForOperation',
    sideEffectFree: true,
    nonAuthoritative: true,
    metadataOnlyOutput: true,
    operationId: requestValidation.operationId,
    moduleId: requestValidation.moduleId,
    governancePreviews: Object.freeze({
      requestValidation: requestValidation.ok ? 'preview_passed' : 'preview_failed',
      authorization: 'not_enforced_preview_only',
      auditEnvelope: 'not_persisted_preview_only',
      idempotency: 'not_deduplicated_preview_only'
    }),
    sourceArtifacts: Object.freeze([
      'docs/spec-gaps/SPEC_GAP-0058-api-request-validation-preview-contract.md',
      'docs/spec-gaps/SPEC_GAP-0059-api-response-envelope-preview-contract.md',
      'docs/spec-gaps/SPEC_GAP-0060-api-auth-audit-idempotency-preview-integration.md'
    ]),
    enforcesAuthorization: false,
    createsAuditRecords: false,
    performsIdempotencyDeduplication: false,
    routesRequests: false,
    performsDatabaseAccess: false,
    productBehaviorImplemented: false
  });
}

export const apiRuntimeDisabledShellSmokeGate = Object.freeze({
  specGapId: 'SPEC_GAP-0061',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'deterministic_disabled_shell_smoke_gate',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0055-api-runtime-shell-dependency-policy.md',
    'docs/spec-gaps/SPEC_GAP-0056-api-runtime-disabled-server-shell.md',
    'docs/spec-gaps/SPEC_GAP-0061-api-runtime-disabled-shell-smoke-gate.md'
  ]),
  provesNoActiveRoutes: true,
  provesNoListeners: true,
  provesNoDatabaseCalls: true,
  provesNoAuditPersistence: true,
  provesNoEventEmission: true,
  provesNoWorkflowRouting: true,
  provesNoProductBehavior: true,
  startsServer: false,
  registersEndpointHandlers: false,
  activeRouteCount: 0,
  productBehaviorImplemented: false
});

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
    runtimeDependencyDecision: apiRuntimeDependencyDecision,
    runtimeBoundary: apiRuntimeBoundaryContract,
    runtimeBlocker: apiRuntimeReadinessBlocker,
    disabledRuntimeShell: apiDisabledRuntimeShell,
    routeDescriptorCount: apiRouteDescriptors.length,
    runtimeDisabledShellSmokeGate: apiRuntimeDisabledShellSmokeGate,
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
      report.runtimeDependencyDecision.runtimeDependenciesInstalled === false &&
      report.routeDescriptorCount === 1278 &&
      report.runtimeDisabledShellSmokeGate.activeRouteCount === 0 &&
      report.runtimeDisabledShellSmokeGate.productBehaviorImplemented === false &&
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
    runtimeSpecGapId: report.runtimeBlocker.specGapId,
    routeDescriptorCount: report.routeDescriptorCount,
    activeRouteCount: report.runtimeDisabledShellSmokeGate.activeRouteCount
  });
}

export default Object.freeze({
  apiOperationStubs,
  apiOperationStubsById,
  apiOperationStubsByModule,
  apiRouteDescriptors,
  apiRouteDescriptorsByOperationId,
  apiRouteDescriptorsByPath,
  apiDisabledRuntimeShell,
  apiRuntimeDependencyDecision,
  apiRuntimeDisabledShellSmokeGate,
  apiResponseEnvelopeContract,
  apiRuntimeBoundaryContract,
  apiRuntimeReadinessBlocker,
  apiStubSafety,
  buildApiResponseEnvelopePreview,
  buildApiStubRegistryReport,
  createDisabledApiRuntimeShell,
  getApiOperationStub,
  getApiOperationStubsForModule,
  getApiRouteDescriptor,
  getApiRouteDescriptorsForPath,
  previewApiGovernanceForOperation,
  previewApiRequestValidation,
  validateApiStubRegistry
});
