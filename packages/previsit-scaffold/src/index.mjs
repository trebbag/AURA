import {
  backlogItems,
  contracts,
  databaseObjects,
  events,
  getEvent,
  getOperation,
  getTestsForModule,
  operations,
  rbacGrants
} from '../../contracts/src/index.mjs';

export const preVisitScaffoldSafety = Object.freeze({
  moduleId: 'M07',
  syntheticDataOnly: true,
  sourceOfTruthOnly: true,
  metadataOnly: true,
  productBehaviorImplemented: false,
  apiHandlersImplemented: false,
  requestValidationImplemented: false,
  responseEnvelopeImplemented: false,
  authorizationImplemented: false,
  rbacEvaluationImplemented: false,
  permissionDeniedUiImplemented: false,
  auditPersistenceImplemented: false,
  auditLoggerImplemented: false,
  eventBusImplemented: false,
  eventProducerImplemented: false,
  eventConsumerImplemented: false,
  eventPayloadValidationImplemented: false,
  retryPolicyImplemented: false,
  deadLetterPolicyImplemented: false,
  databaseAccessImplemented: false,
  workflowRoutingImplemented: false,
  writebackImplemented: false,
  liveIntegrationImplemented: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsMedicalNecessityDecisioning: false,
  performsInfectionControlRouting: false,
  performsSupervisionDecisioning: false,
  performsAiBehavior: false
});

export const expectedPreVisitOperationIds = Object.freeze([
  'getApiV61M07Health',
  'getApiV61M07Dashboard',
  'postApiV61M07Search',
  'postApiV61M07ActionsValidate',
  'postApiV61M07ActionsApprove',
  'getApiV61M07Audit'
]);

export const expectedPreVisitEventNames = Object.freeze([
  'previsit.plan.created',
  'chart.scrub.started',
  'readiness.locked',
  'huddle.item.created',
  'handoff.ready',
  'previsit.defect.logged'
]);

const m07Operations = Object.freeze(
  operations
    .filter((operation) => operation.moduleId === 'M07')
    .sort((left, right) => left.operationId.localeCompare(right.operationId))
);
const m07Events = Object.freeze(
  events.filter((event) => event.moduleId === 'M07').sort((left, right) => left.eventName.localeCompare(right.eventName))
);
const m07RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M07').sort((left, right) => left.role.localeCompare(right.role)));
const m07Tables = Object.freeze(databaseObjects.tables.filter((table) => /^aura\.m07_/u.test(table.name)).sort((left, right) => left.name.localeCompare(right.name)));
const m07TestRefs = Object.freeze(getTestsForModule('M07'));
const m07BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M07'));
const m07AuditOperations = Object.freeze(m07Operations.filter((operation) => /audit/iu.test(`${operation.operationId} ${operation.path}`)));
const m07AuditEventNames = Object.freeze(
  m07Events.filter((event) => event.consumers.includes('audit-service')).map((event) => event.eventName)
);
const auditTableNames = Object.freeze(databaseObjects.tables.filter((table) => /audit_log/u.test(table.name)).map((table) => table.name).sort());

function unique(values) {
  return Object.freeze([...new Set(values)]);
}

function sourceTrace() {
  return Object.freeze({
    moduleId: 'M07',
    operationIds: Object.freeze(m07Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m07Events.map((event) => event.eventName)),
    rbacRoles: Object.freeze(m07RbacGrants.map((grant) => grant.role)),
    databaseObjects: Object.freeze(m07Tables.map((table) => table.name)),
    testRefs: Object.freeze(m07TestRefs.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m07BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json'
    ])
  });
}

export const preVisitApiOperationStubs = Object.freeze(
  m07Operations.map((operation) =>
    Object.freeze({
      moduleId: 'M07',
      operationId: operation.operationId,
      method: operation.method,
      path: operation.path,
      authorizedRoles: operation.authorizedRoles,
      summary: operation.summary,
      handlerImplemented: false,
      requestValidationImplemented: false,
      responseEnvelopeImplemented: false,
      authorizationImplemented: false,
      auditHookImplemented: false,
      callsDatabase: false,
      emitsEvents: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      productBehaviorImplemented: false,
      sourceTrace: sourceTrace()
    })
  )
);

export const preVisitEventInterfaces = Object.freeze(
  m07Events.map((event) =>
    Object.freeze({
      moduleId: 'M07',
      eventName: event.eventName,
      schemaVersion: event.schemaVersion,
      requiredEnvelopeFields: Object.freeze([...event.requiredEnvelopeFields]),
      producers: Object.freeze([...event.producers]),
      consumers: Object.freeze([...event.consumers]),
      contractStatus: event.contractStatus,
      idempotencyKeyRequired: event.requiredEnvelopeFields.includes('idempotency_key'),
      auditConsumerDeclared: event.consumers.includes('audit-service'),
      payloadSchemaImplemented: false,
      validatorImplemented: false,
      producerImplemented: false,
      consumerImplemented: false,
      retryPolicyImplemented: false,
      deadLetterPolicyImplemented: false,
      productBehaviorImplemented: false,
      sourceTrace: sourceTrace()
    })
  )
);

export const preVisitRbacScaffolds = Object.freeze(
  m07RbacGrants.map((grant) =>
    Object.freeze({
      moduleId: 'M07',
      role: grant.role,
      grantedPermissions: Object.freeze([...grant.grantedPermissions]),
      rule: grant.rule,
      permissionDeniedStateRequired: true,
      denyByDefaultRuleCaptured: grant.rule.includes('deny-by-default'),
      highRiskApprovalPermissionPresent: grant.grantedPermissions.includes('approve_high_risk'),
      metadataOnly: true,
      rendererImplemented: false,
      evaluatorImplemented: false,
      authorizationImplemented: false,
      auditOnDeniedActionImplemented: false,
      productBehaviorImplemented: false,
      sourceTrace: sourceTrace()
    })
  )
);

export const preVisitAuditScaffold = Object.freeze({
  moduleId: 'M07',
  auditOperationIds: Object.freeze(m07AuditOperations.map((operation) => operation.operationId)),
  auditConsumerEventNames: m07AuditEventNames,
  auditTableNames,
  stateChangeAuditRequiredForFutureBehavior: true,
  deniedActionAuditRequiredForFutureBehavior: true,
  metadataOnly: true,
  auditLoggerImplemented: false,
  auditPersistenceImplemented: false,
  eventEmissionImplemented: false,
  databaseAccessImplemented: false,
  recordsPhi: false,
  productBehaviorImplemented: false,
  sourceTrace: sourceTrace()
});

export const preVisitScaffoldContract = Object.freeze({
  moduleId: 'M07',
  safety: preVisitScaffoldSafety,
  apiOperationStubs: preVisitApiOperationStubs,
  eventInterfaces: preVisitEventInterfaces,
  rbacScaffolds: preVisitRbacScaffolds,
  auditScaffold: preVisitAuditScaffold,
  databaseObjects: m07Tables,
  tests: m07TestRefs,
  backlogItems: m07BacklogItems,
  sourceTrace: sourceTrace()
});

const apiStubsByOperationId = Object.freeze(Object.fromEntries(preVisitApiOperationStubs.map((stub) => [stub.operationId, stub])));
const eventInterfacesByName = Object.freeze(Object.fromEntries(preVisitEventInterfaces.map((eventInterface) => [eventInterface.eventName, eventInterface])));
const rbacScaffoldsByRole = Object.freeze(Object.fromEntries(preVisitRbacScaffolds.map((scaffold) => [scaffold.role, scaffold])));

export function getPreVisitApiOperationStub(operationId) {
  return apiStubsByOperationId[operationId];
}

export function getPreVisitEventInterface(eventName) {
  return eventInterfacesByName[eventName];
}

export function getPreVisitRbacScaffoldForRole(role) {
  return rbacScaffoldsByRole[role];
}

export function getPreVisitScaffoldTests(testFamily) {
  if (!testFamily) return m07TestRefs;
  return Object.freeze(m07TestRefs.filter((testRef) => testRef.testFamily === testFamily));
}

export function validatePreVisitScaffoldContract() {
  const missingExpectedOperations = expectedPreVisitOperationIds.filter((operationId) => !getOperation(operationId));
  const missingExpectedEvents = expectedPreVisitEventNames.filter((eventName) => !getEvent(eventName));
  const apiStubsWithBehavior = preVisitApiOperationStubs.filter(
    (stub) =>
      stub.handlerImplemented ||
      stub.requestValidationImplemented ||
      stub.authorizationImplemented ||
      stub.callsDatabase ||
      stub.emitsEvents ||
      stub.productBehaviorImplemented
  );
  const eventInterfacesWithBehavior = preVisitEventInterfaces.filter(
    (eventInterface) =>
      eventInterface.payloadSchemaImplemented ||
      eventInterface.validatorImplemented ||
      eventInterface.producerImplemented ||
      eventInterface.consumerImplemented ||
      eventInterface.productBehaviorImplemented
  );
  const rbacScaffoldsWithBehavior = preVisitRbacScaffolds.filter(
    (scaffold) => scaffold.evaluatorImplemented || scaffold.authorizationImplemented || scaffold.productBehaviorImplemented
  );
  const rolesMissingDeniedState = preVisitRbacScaffolds.filter((scaffold) => !scaffold.permissionDeniedStateRequired).map((scaffold) => scaffold.role);
  const missingAuditCoverage = expectedPreVisitEventNames.filter((eventName) => !m07AuditEventNames.includes(eventName));

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      preVisitScaffoldSafety.productBehaviorImplemented === false &&
      preVisitScaffoldSafety.syntheticDataOnly === true &&
      missingExpectedOperations.length === 0 &&
      missingExpectedEvents.length === 0 &&
      apiStubsWithBehavior.length === 0 &&
      eventInterfacesWithBehavior.length === 0 &&
      rbacScaffoldsWithBehavior.length === 0 &&
      rolesMissingDeniedState.length === 0 &&
      missingAuditCoverage.length === 0 &&
      preVisitAuditScaffold.auditLoggerImplemented === false &&
      preVisitAuditScaffold.auditPersistenceImplemented === false,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    operationStubCount: preVisitApiOperationStubs.length,
    eventInterfaceCount: preVisitEventInterfaces.length,
    rbacScaffoldCount: preVisitRbacScaffolds.length,
    databaseObjectCount: m07Tables.length,
    testReferenceCount: m07TestRefs.length,
    backlogItemCount: m07BacklogItems.length,
    permissionNames: unique(m07RbacGrants.flatMap((grant) => grant.grantedPermissions)),
    missingExpectedOperations: Object.freeze(missingExpectedOperations),
    missingExpectedEvents: Object.freeze(missingExpectedEvents),
    apiStubsWithBehavior: Object.freeze(apiStubsWithBehavior.map((stub) => stub.operationId)),
    eventInterfacesWithBehavior: Object.freeze(eventInterfacesWithBehavior.map((eventInterface) => eventInterface.eventName)),
    rbacScaffoldsWithBehavior: Object.freeze(rbacScaffoldsWithBehavior.map((scaffold) => scaffold.role)),
    rolesMissingDeniedState: Object.freeze(rolesMissingDeniedState),
    missingAuditCoverage: Object.freeze(missingAuditCoverage)
  });
}

export default preVisitScaffoldContract;
