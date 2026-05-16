import type {
  BacklogId,
  DatabaseTableContract,
  EventName,
  OperationId,
  RbacPermissionContract,
  RbacPermissionName,
  TestRef
} from '@aura/contracts';

export interface PreVisitScaffoldSafety {
  readonly moduleId: 'M07';
  readonly syntheticDataOnly: true;
  readonly sourceOfTruthOnly: true;
  readonly metadataOnly: true;
  readonly productBehaviorImplemented: false;
  readonly apiHandlersImplemented: false;
  readonly requestValidationImplemented: false;
  readonly responseEnvelopeImplemented: false;
  readonly authorizationImplemented: false;
  readonly rbacEvaluationImplemented: false;
  readonly permissionDeniedUiImplemented: false;
  readonly auditPersistenceImplemented: false;
  readonly auditLoggerImplemented: false;
  readonly eventBusImplemented: false;
  readonly eventProducerImplemented: false;
  readonly eventConsumerImplemented: false;
  readonly eventPayloadValidationImplemented: false;
  readonly retryPolicyImplemented: false;
  readonly deadLetterPolicyImplemented: false;
  readonly databaseAccessImplemented: false;
  readonly workflowRoutingImplemented: false;
  readonly writebackImplemented: false;
  readonly liveIntegrationImplemented: false;
  readonly sendsPatientCommunications: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsMedicalNecessityDecisioning: false;
  readonly performsInfectionControlRouting: false;
  readonly performsSupervisionDecisioning: false;
  readonly performsAiBehavior: false;
}

export interface PreVisitScaffoldSourceTrace {
  readonly moduleId: 'M07';
  readonly operationIds: readonly OperationId[];
  readonly eventNames: readonly EventName[];
  readonly rbacRoles: readonly string[];
  readonly databaseObjects: readonly string[];
  readonly testRefs: readonly TestRef[];
  readonly backlogIds: readonly BacklogId[];
  readonly sourceArtifacts: readonly string[];
}

export interface PreVisitApiOperationStub {
  readonly moduleId: 'M07';
  readonly operationId: OperationId;
  readonly method: string;
  readonly path: string;
  readonly authorizedRoles: string;
  readonly summary: string;
  readonly handlerImplemented: false;
  readonly requestValidationImplemented: false;
  readonly responseEnvelopeImplemented: false;
  readonly authorizationImplemented: false;
  readonly auditHookImplemented: false;
  readonly callsDatabase: false;
  readonly emitsEvents: false;
  readonly performsWorkflowRouting: false;
  readonly performsWriteback: false;
  readonly productBehaviorImplemented: false;
  readonly sourceTrace: PreVisitScaffoldSourceTrace;
}

export interface PreVisitEventInterface {
  readonly moduleId: 'M07';
  readonly eventName: EventName;
  readonly schemaVersion: string;
  readonly requiredEnvelopeFields: readonly string[];
  readonly producers: readonly string[];
  readonly consumers: readonly string[];
  readonly contractStatus: string;
  readonly idempotencyKeyRequired: boolean;
  readonly auditConsumerDeclared: boolean;
  readonly payloadSchemaImplemented: false;
  readonly validatorImplemented: false;
  readonly producerImplemented: false;
  readonly consumerImplemented: false;
  readonly retryPolicyImplemented: false;
  readonly deadLetterPolicyImplemented: false;
  readonly productBehaviorImplemented: false;
  readonly sourceTrace: PreVisitScaffoldSourceTrace;
}

export interface PreVisitRbacScaffold {
  readonly moduleId: 'M07';
  readonly role: string;
  readonly grantedPermissions: readonly RbacPermissionName[];
  readonly rule: string;
  readonly permissionDeniedStateRequired: true;
  readonly denyByDefaultRuleCaptured: boolean;
  readonly highRiskApprovalPermissionPresent: boolean;
  readonly metadataOnly: true;
  readonly rendererImplemented: false;
  readonly evaluatorImplemented: false;
  readonly authorizationImplemented: false;
  readonly auditOnDeniedActionImplemented: false;
  readonly productBehaviorImplemented: false;
  readonly sourceTrace: PreVisitScaffoldSourceTrace;
}

export interface PreVisitAuditScaffold {
  readonly moduleId: 'M07';
  readonly auditOperationIds: readonly OperationId[];
  readonly auditConsumerEventNames: readonly EventName[];
  readonly auditTableNames: readonly string[];
  readonly stateChangeAuditRequiredForFutureBehavior: true;
  readonly deniedActionAuditRequiredForFutureBehavior: true;
  readonly metadataOnly: true;
  readonly auditLoggerImplemented: false;
  readonly auditPersistenceImplemented: false;
  readonly eventEmissionImplemented: false;
  readonly databaseAccessImplemented: false;
  readonly recordsPhi: false;
  readonly productBehaviorImplemented: false;
  readonly sourceTrace: PreVisitScaffoldSourceTrace;
}

export interface PreVisitScaffoldContract {
  readonly moduleId: 'M07';
  readonly safety: PreVisitScaffoldSafety;
  readonly apiOperationStubs: readonly PreVisitApiOperationStub[];
  readonly eventInterfaces: readonly PreVisitEventInterface[];
  readonly rbacScaffolds: readonly PreVisitRbacScaffold[];
  readonly auditScaffold: PreVisitAuditScaffold;
  readonly databaseObjects: readonly DatabaseTableContract[];
  readonly tests: ReadonlyArray<Record<string, unknown>>;
  readonly backlogItems: ReadonlyArray<Record<string, unknown>>;
  readonly sourceTrace: PreVisitScaffoldSourceTrace;
}

export const preVisitScaffoldSafety: PreVisitScaffoldSafety;
export const expectedPreVisitOperationIds: readonly OperationId[];
export const expectedPreVisitEventNames: readonly EventName[];
export const preVisitApiOperationStubs: readonly PreVisitApiOperationStub[];
export const preVisitEventInterfaces: readonly PreVisitEventInterface[];
export const preVisitRbacScaffolds: readonly PreVisitRbacScaffold[];
export const preVisitAuditScaffold: PreVisitAuditScaffold;
export const preVisitScaffoldContract: PreVisitScaffoldContract;

export function getPreVisitApiOperationStub(operationId: OperationId | string): PreVisitApiOperationStub | undefined;
export function getPreVisitEventInterface(eventName: EventName | string): PreVisitEventInterface | undefined;
export function getPreVisitRbacScaffoldForRole(role: string): PreVisitRbacScaffold | undefined;
export function getPreVisitScaffoldTests(testFamily?: string): ReadonlyArray<Record<string, unknown>>;
export function validatePreVisitScaffoldContract(): {
  readonly ok: boolean;
  readonly generatedSpecGaps: number;
  readonly operationStubCount: number;
  readonly eventInterfaceCount: number;
  readonly rbacScaffoldCount: number;
  readonly databaseObjectCount: number;
  readonly testReferenceCount: number;
  readonly backlogItemCount: number;
  readonly permissionNames: readonly RbacPermissionName[];
  readonly missingExpectedOperations: readonly string[];
  readonly missingExpectedEvents: readonly string[];
  readonly apiStubsWithBehavior: readonly string[];
  readonly eventInterfacesWithBehavior: readonly string[];
  readonly rbacScaffoldsWithBehavior: readonly string[];
  readonly rolesMissingDeniedState: readonly string[];
  readonly missingAuditCoverage: readonly string[];
};

export default preVisitScaffoldContract;
