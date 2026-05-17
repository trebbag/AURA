import {
  contracts,
  getRoute,
  getScreen
} from '../../contracts/src/index.mjs';
import {
  careOpsRuntimeRoutes,
  careOpsShellCatalog,
  copilotRuntimeRoutes,
  copilotShellCatalog,
  flowRtlsRuntimeRoutes,
  flowRtlsShellCatalog,
  frontDeskRuntimeRoutes,
  frontDeskShellCatalog,
  infectionShieldRuntimeRoutes,
  infectionShieldShellCatalog,
  preVisitRuntimeRoutes,
  preVisitShellCatalog,
  qualityGuardRuntimeRoutes,
  qualityGuardShellCatalog,
  revCycleRuntimeRoutes,
  revCycleShellCatalog,
  roomingRuntimeRoutes,
  roomingShellCatalog,
  validateCareOpsShellCatalog,
  validateCopilotShellCatalog,
  validateFlowRtlsShellCatalog,
  validateFrontDeskShellCatalog,
  validateInfectionShieldShellCatalog,
  validatePreVisitShellCatalog,
  validateQualityGuardShellCatalog,
  validateRevCycleShellCatalog,
  validateRoomingShellCatalog
} from '../../../apps/web/src/index.mjs';

export const shellHarnessSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
  callsApi: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  performsWriteback: false,
  emitsEvents: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  implementsRuntimeBehavior: false
});

const moduleDefinitions = [
  {
    moduleId: 'M02',
    label: 'Flow RTLS',
    catalog: flowRtlsShellCatalog,
    runtimeRoutes: flowRtlsRuntimeRoutes,
    validate: validateFlowRtlsShellCatalog,
    disabledBoundaryFlags: Object.freeze([
      'performsRtlsIngestion',
      'callsVendorRtlsAdapter',
      'callsAzureIotHub',
      'readsEdgeGateway',
      'normalizesLocationPings',
      'assignsRooms'
    ])
  },
  {
    moduleId: 'M07',
    label: 'PreVisit',
    catalog: preVisitShellCatalog,
    runtimeRoutes: preVisitRuntimeRoutes,
    validate: validatePreVisitShellCatalog,
    disabledBoundaryFlags: Object.freeze(['performsWorkflowRouting', 'performsClinicalDecisioning', 'performsSupervisionDecisioning'])
  },
  {
    moduleId: 'M08',
    label: 'FrontDesk',
    catalog: frontDeskShellCatalog,
    runtimeRoutes: frontDeskRuntimeRoutes,
    validate: validateFrontDeskShellCatalog,
    disabledBoundaryFlags: Object.freeze(['performsIdentityVerification', 'performsEligibilityDecisioning', 'performsFinancialCounseling'])
  },
  {
    moduleId: 'M11',
    label: 'RevCycle',
    catalog: revCycleShellCatalog,
    runtimeRoutes: revCycleRuntimeRoutes,
    validate: validateRevCycleShellCatalog,
    disabledBoundaryFlags: Object.freeze(['performsEligibilityChecks', 'generatesEstimates', 'collectsPayments', 'submitsClaims'])
  },
  {
    moduleId: 'M13',
    label: 'QualityGuard',
    catalog: qualityGuardShellCatalog,
    runtimeRoutes: qualityGuardRuntimeRoutes,
    validate: validateQualityGuardShellCatalog,
    disabledBoundaryFlags: Object.freeze(['performsMeasureEvaluation', 'classifiesCareGaps', 'submitsQualityReports'])
  },
  {
    moduleId: 'M14',
    label: 'InfectionShield',
    catalog: infectionShieldShellCatalog,
    runtimeRoutes: infectionShieldRuntimeRoutes,
    validate: validateInfectionShieldShellCatalog,
    disabledBoundaryFlags: Object.freeze(['performsInfectionRiskScreening', 'performsDirectRoomingDecisioning', 'releasesRooms'])
  },
  {
    moduleId: 'M15',
    label: 'CareOps',
    catalog: careOpsShellCatalog,
    runtimeRoutes: careOpsRuntimeRoutes,
    validate: validateCareOpsShellCatalog,
    disabledBoundaryFlags: Object.freeze(['detectsCareManagementEligibility', 'activatesCarePrograms', 'calculatesBillingReadiness'])
  },
  {
    moduleId: 'M16',
    label: 'Rooming',
    catalog: roomingShellCatalog,
    runtimeRoutes: roomingRuntimeRoutes,
    validate: validateRoomingShellCatalog,
    disabledBoundaryFlags: Object.freeze(['recordsVitals', 'performsStandingOrders', 'finalizesHandoff'])
  },
  {
    moduleId: 'M23',
    label: 'Copilot',
    catalog: copilotShellCatalog,
    runtimeRoutes: copilotRuntimeRoutes,
    validate: validateCopilotShellCatalog,
    disabledBoundaryFlags: Object.freeze([
      'callsModelGateway',
      'callsAzureOpenAi',
      'performsRagRetrieval',
      'executesPrompts',
      'executesTools',
      'generatesAiOutput'
    ])
  }
];

export const shellHarnessModules = Object.freeze(
  moduleDefinitions.map((definition) =>
    Object.freeze({
      moduleId: definition.moduleId,
      label: definition.label,
      expectedScreenCount: 5,
      expectedRouteCount: 5,
      disabledBoundaryFlags: definition.disabledBoundaryFlags
    })
  )
);

export function getShellHarnessModule(moduleId) {
  return shellHarnessModules.find((module) => module.moduleId === moduleId);
}

function toModuleReport(definition) {
  const validation = definition.validate();
  const screens = definition.catalog.screens ?? [];
  const routes = definition.runtimeRoutes ?? [];
  const routeContractMismatches = routes
    .filter((runtimeRoute) => {
      const contractRoute = getRoute(runtimeRoute.route);
      return !contractRoute || contractRoute.moduleId !== definition.moduleId || contractRoute.screenId !== runtimeRoute.screenId;
    })
    .map((runtimeRoute) => runtimeRoute.route);
  const screenContractMismatches = screens
    .filter((shell) => {
      const contractScreen = getScreen(shell.screenId);
      return !contractScreen || contractScreen.moduleId !== definition.moduleId || contractScreen.route !== shell.route;
    })
    .map((shell) => shell.screenId);
  const enabledActions = screens
    .filter((shell) => shell.actionSurface?.allActionsDisabled !== true)
    .map((shell) => shell.screenId);
  const enabledRuntimeRoutes = routes
    .filter((runtimeRoute) => runtimeRoute.actionsEnabled !== false || runtimeRoute.productBehaviorImplemented !== false)
    .map((runtimeRoute) => runtimeRoute.route);
  const missingDisabledBoundaryFlags = definition.disabledBoundaryFlags.filter((flag) => definition.catalog.safety?.[flag] !== false);

  return Object.freeze({
    moduleId: definition.moduleId,
    label: definition.label,
    validationOk: validation.ok === true,
    generatedSpecGaps: validation.generatedSpecGaps,
    screenCount: screens.length,
    routeCount: routes.length,
    operationCount: definition.catalog.operations?.length ?? 0,
    eventCount: definition.catalog.events?.length ?? 0,
    databaseObjectCount: definition.catalog.databaseObjects?.length ?? 0,
    rbacGrantCount: definition.catalog.rbacGrants?.length ?? 0,
    testCount: definition.catalog.tests?.length ?? 0,
    routes: Object.freeze(routes.map((runtimeRoute) => runtimeRoute.route)),
    routeContractMismatches: Object.freeze(routeContractMismatches),
    screenContractMismatches: Object.freeze(screenContractMismatches),
    enabledActions: Object.freeze(enabledActions),
    enabledRuntimeRoutes: Object.freeze(enabledRuntimeRoutes),
    missingDisabledBoundaryFlags: Object.freeze(missingDisabledBoundaryFlags),
    productBehaviorImplemented: definition.catalog.safety?.productBehaviorImplemented === true
  });
}

export function buildShellHarnessReport() {
  const modules = Object.freeze(moduleDefinitions.map(toModuleReport));

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    expectedModuleCount: shellHarnessModules.length,
    expectedScreenCount: shellHarnessModules.length * 5,
    expectedRouteCount: shellHarnessModules.length * 5,
    modules,
    safety: shellHarnessSafety
  });
}

export function validateShellHarnessCoverage() {
  const report = buildShellHarnessReport();
  const modulesWithValidationFailures = report.modules.filter((module) => !module.validationOk).map((module) => module.moduleId);
  const modulesWithWrongScreenCount = report.modules.filter((module) => module.screenCount !== 5).map((module) => module.moduleId);
  const modulesWithWrongRouteCount = report.modules.filter((module) => module.routeCount !== 5).map((module) => module.moduleId);
  const modulesWithEnabledActions = report.modules.filter((module) => module.enabledActions.length > 0).map((module) => module.moduleId);
  const modulesWithEnabledRuntimeRoutes = report.modules
    .filter((module) => module.enabledRuntimeRoutes.length > 0)
    .map((module) => module.moduleId);
  const modulesWithContractMismatches = report.modules
    .filter((module) => module.routeContractMismatches.length > 0 || module.screenContractMismatches.length > 0)
    .map((module) => module.moduleId);
  const modulesWithMissingDisabledBoundaryFlags = report.modules
    .filter((module) => module.missingDisabledBoundaryFlags.length > 0)
    .map((module) => module.moduleId);
  const modulesWithProductBehavior = report.modules.filter((module) => module.productBehaviorImplemented).map((module) => module.moduleId);

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      shellHarnessSafety.productBehaviorImplemented === false &&
      modulesWithValidationFailures.length === 0 &&
      modulesWithWrongScreenCount.length === 0 &&
      modulesWithWrongRouteCount.length === 0 &&
      modulesWithEnabledActions.length === 0 &&
      modulesWithEnabledRuntimeRoutes.length === 0 &&
      modulesWithContractMismatches.length === 0 &&
      modulesWithMissingDisabledBoundaryFlags.length === 0 &&
      modulesWithProductBehavior.length === 0,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    modulesWithValidationFailures: Object.freeze(modulesWithValidationFailures),
    modulesWithWrongScreenCount: Object.freeze(modulesWithWrongScreenCount),
    modulesWithWrongRouteCount: Object.freeze(modulesWithWrongRouteCount),
    modulesWithEnabledActions: Object.freeze(modulesWithEnabledActions),
    modulesWithEnabledRuntimeRoutes: Object.freeze(modulesWithEnabledRuntimeRoutes),
    modulesWithContractMismatches: Object.freeze(modulesWithContractMismatches),
    modulesWithMissingDisabledBoundaryFlags: Object.freeze(modulesWithMissingDisabledBoundaryFlags),
    modulesWithProductBehavior: Object.freeze(modulesWithProductBehavior)
  });
}

export const apiContractReadinessSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  implementsEndpointHandlers: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const apiEnvelopeAuthorities = Object.freeze([
  Object.freeze({
    sourceId: 'qa-controlled-technical-spec',
    sourcePath: 'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md',
    sourceRank: 3,
    envelopeName: 'Required envelope for API responses',
    successFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']),
    errorFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions'])
  }),
  Object.freeze({
    sourceId: 'openapi-expanded-contract',
    sourcePath: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    sourceRank: 6,
    envelopeName: 'SuccessEnvelope/ErrorEnvelope',
    successFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']),
    errorFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions'])
  })
]);

export const apiContractReadinessBlocker = Object.freeze({
  specGapId: 'SPEC_GAP-0038',
  status: 'resolved',
  reason: 'API response envelope fields are aligned between the QA-controlled technical specification and OpenAPI schemas.',
  safeFallback: 'Endpoint handler work may proceed only as a separately selected source-traceable stub task with product behavior disabled.'
});

function countBy(value, selector) {
  const counts = new Map();
  for (const item of value) {
    const key = selector(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Object.freeze(Object.fromEntries([...counts.entries()].sort(([left], [right]) => left.localeCompare(right))));
}

function getEnvelopeFieldConflicts() {
  const [qaSpecEnvelope, openApiEnvelope] = apiEnvelopeAuthorities;
  const qaSuccess = new Set(qaSpecEnvelope.successFields);
  const openApiSuccess = new Set(openApiEnvelope.successFields);
  const qaError = new Set(qaSpecEnvelope.errorFields);
  const openApiError = new Set(openApiEnvelope.errorFields);

  return Object.freeze({
    successOnlyInQaSpec: Object.freeze(qaSpecEnvelope.successFields.filter((field) => !openApiSuccess.has(field))),
    successOnlyInOpenApi: Object.freeze(openApiEnvelope.successFields.filter((field) => !qaSuccess.has(field))),
    errorOnlyInQaSpec: Object.freeze(qaSpecEnvelope.errorFields.filter((field) => !openApiError.has(field))),
    errorOnlyInOpenApi: Object.freeze(openApiEnvelope.errorFields.filter((field) => !qaError.has(field)))
  });
}

export function buildApiContractReadinessReport() {
  const operations = contracts.openapiOperations ?? [];
  const envelopeFieldConflicts = getEnvelopeFieldConflicts();
  const modules = [...new Set(operations.map((operation) => operation.moduleId))].sort();
  const operationsMissingAuthorizedRoles = operations
    .filter((operation) => !operation.authorizedRoles)
    .map((operation) => operation.operationId);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    operationCount: operations.length,
    moduleCount: modules.length,
    modules: Object.freeze(modules),
    methodCounts: countBy(operations, (operation) => operation.method),
    operationsMissingOperationId: Object.freeze(operations.filter((operation) => !operation.operationId).map((operation) => operation.path)),
    operationsMissingPath: Object.freeze(operations.filter((operation) => !operation.path).map((operation) => operation.operationId)),
    operationsMissingModuleId: Object.freeze(operations.filter((operation) => !operation.moduleId).map((operation) => operation.operationId)),
    operationsMissingAuthorizedRoles: Object.freeze(operationsMissingAuthorizedRoles),
    operationsMissingAuthorizedRoleCount: operationsMissingAuthorizedRoles.length,
    envelopeAuthorities: apiEnvelopeAuthorities,
    envelopeFieldConflicts,
    responseEnvelopeConflictOpen: false,
    handlerImplementationBlocked: false,
    blocker: apiContractReadinessBlocker,
    safety: apiContractReadinessSafety
  });
}

export function validateApiContractReadiness() {
  const report = buildApiContractReadinessReport();
  const hasEnvelopeFieldConflict =
    report.envelopeFieldConflicts.successOnlyInQaSpec.length > 0 ||
    report.envelopeFieldConflicts.successOnlyInOpenApi.length > 0 ||
    report.envelopeFieldConflicts.errorOnlyInQaSpec.length > 0 ||
    report.envelopeFieldConflicts.errorOnlyInOpenApi.length > 0;

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      report.operationCount === 1278 &&
      report.moduleCount === 36 &&
      report.operationsMissingOperationId.length === 0 &&
      report.operationsMissingPath.length === 0 &&
      report.operationsMissingModuleId.length === 0 &&
      hasEnvelopeFieldConflict === false &&
      report.responseEnvelopeConflictOpen === false &&
      report.handlerImplementationBlocked === false &&
      apiContractReadinessSafety.productBehaviorImplemented === false &&
      apiContractReadinessSafety.implementsEndpointHandlers === false,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    operationCount: report.operationCount,
    moduleCount: report.moduleCount,
    operationsMissingOperationId: report.operationsMissingOperationId,
    operationsMissingPath: report.operationsMissingPath,
    operationsMissingModuleId: report.operationsMissingModuleId,
    operationsMissingAuthorizedRoleCount: report.operationsMissingAuthorizedRoleCount,
    responseEnvelopeConflictOpen: report.responseEnvelopeConflictOpen,
    handlerImplementationBlocked: report.handlerImplementationBlocked,
    specGapId: report.blocker.specGapId
  });
}

export default Object.freeze({
  apiContractReadinessBlocker,
  apiContractReadinessSafety,
  apiEnvelopeAuthorities,
  buildApiContractReadinessReport,
  buildShellHarnessReport,
  getShellHarnessModule,
  shellHarnessModules,
  shellHarnessSafety,
  validateApiContractReadiness,
  validateShellHarnessCoverage
});
