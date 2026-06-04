import type { EventName, ModuleId } from '../../contracts/src/index.d.ts';

export type SyntheticWorkflowRuntimeAction =
  | 'read_workflow_snapshot'
  | 'start_synthetic_workflow_preview'
  | 'assign_synthetic_task'
  | 'complete_synthetic_task'
  | 'reset_synthetic_workflows';

export interface SyntheticWorkflowRuntimeRequest {
  action?: SyntheticWorkflowRuntimeAction | string;
  workflowKey?: string;
  workflowRunKey?: string;
  taskKey?: string;
  ownerRoleLabel?: string;
  outcomeLabel?: string;
  requestId?: string;
  tenantLabel?: string;
  actorRoleLabel?: string;
  clientStateVersion?: string;
}

export interface SyntheticWorkflowRuntimeEventCorrelationLabel {
  eventName: EventName;
  moduleId: ModuleId;
  schemaVersion: string;
  correlationOnly: true;
  emitted: false;
  consumed: false;
}

export interface SyntheticWorkflowDefinition {
  workflowKey: string;
  workflowLabel: string;
  moduleId: 'M04';
  queueLabel: string;
  sourceReferences: readonly string[];
  eventCorrelationLabels: readonly EventName[];
  previewOnly: true;
  productBehaviorImplemented: false;
}

export interface SyntheticWorkflowRun {
  workflowRunKey: string;
  workflowKey: string;
  moduleId: 'M04';
  runStatusLabel: string;
  queueLabel: string;
  startedLocally: true;
  eventCorrelationLabels: readonly EventName[];
  sourceReferences: readonly string[];
  disabledBehaviorFlags: Readonly<Record<string, false>>;
}

export interface SyntheticWorkflowTask {
  taskKey: string;
  workflowKey: string;
  taskLabel: string;
  queueLabel: string;
  ownerRoleLabel: string;
  dueWindowLabel: string;
  statusLabel: string;
  outcomeLabels: readonly string[];
  sourceReferences: readonly string[];
  localAssignmentOnly: true;
  localCompletionOnly: true;
  disabledBehaviorFlags: Readonly<Record<string, false>>;
}

export interface SyntheticWorkflowRuntimeSnapshot {
  version: number;
  runtimeName: string;
  storeScope: 'import_only_synthetic_workflow_runtime';
  storeType: 'process_local_in_memory_synthetic_workflow_store';
  workflowDefinitions: readonly SyntheticWorkflowDefinition[];
  workflowRuns: readonly SyntheticWorkflowRun[];
  tasks: readonly SyntheticWorkflowTask[];
  eventCorrelationLabels: readonly SyntheticWorkflowRuntimeEventCorrelationLabel[];
}

export interface SyntheticWorkflowRuntimeError {
  code: string;
  fieldPath: string;
  message: string;
  rawValueEchoed: false;
}

export interface SyntheticWorkflowRuntimeEnvelope {
  requestId: string;
  tenantId: string;
  data: null | Readonly<{
    moduleId: 'M04';
    runtimeName: string;
    actionLabel: string;
    storeScope: SyntheticWorkflowRuntimeSnapshot['storeScope'];
    storeType: SyntheticWorkflowRuntimeSnapshot['storeType'];
    workflowDefinitionCount: number;
    workflowRunCount: number;
    taskCount: number;
    openTaskCount: number;
    completedTaskCount: number;
    workflowDefinitions: readonly SyntheticWorkflowDefinition[];
    workflowRuns: readonly SyntheticWorkflowRun[];
    tasks: readonly SyntheticWorkflowTask[];
    eventCorrelationLabels: readonly SyntheticWorkflowRuntimeEventCorrelationLabel[];
    sourceLabels: readonly string[];
    disabledBehaviorFlags: Readonly<Record<string, false>>;
  }>;
  warnings: readonly Readonly<{ code: string; message: string }>[];
  errors: readonly SyntheticWorkflowRuntimeError[];
  auditRef: 'not_persisted';
  permissions: Readonly<{
    mode: 'visible_role_scaffolding_only';
    enforcesRbac: false;
    actorRoleLabel: string;
  }>;
}

export declare const syntheticWorkflowRuntimePolicy: Readonly<Record<string, unknown>>;
export declare const syntheticWorkflowRuntimeStore: Readonly<{
  storeScope: 'import_only_synthetic_workflow_runtime';
  storeType: 'process_local_in_memory_synthetic_workflow_store';
  readSnapshot: () => SyntheticWorkflowRuntimeSnapshot;
  reset: typeof resetSyntheticWorkflowRuntimeStore;
}>;
export declare function handleSyntheticWorkflowRuntimeRequest(request?: SyntheticWorkflowRuntimeRequest): SyntheticWorkflowRuntimeEnvelope;
export declare function resetSyntheticWorkflowRuntimeStore(): SyntheticWorkflowRuntimeSnapshot;
export declare function buildSyntheticWorkflowRuntimeReport(): Readonly<{
  policy: typeof syntheticWorkflowRuntimePolicy;
  snapshot: SyntheticWorkflowRuntimeSnapshot;
  validation: ReturnType<typeof validateSyntheticWorkflowRuntime>;
  knownWorkflowResponse: SyntheticWorkflowRuntimeEnvelope;
  knownTaskResponse: SyntheticWorkflowRuntimeEnvelope;
  unknownTaskResponse: SyntheticWorkflowRuntimeEnvelope;
}>;
export declare function validateSyntheticWorkflowRuntime(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  specGapId: unknown;
  moduleId: unknown;
  workflowDefinitionCount: number;
  workflowRunCount: number;
  taskCount: number;
  eventCorrelationLabelCount: number;
  importOnlyRuntimeImplemented: unknown;
  eventBehaviorImplemented: false;
  workflowRoutingImplemented: false;
  productBehaviorImplemented: false;
}>;

export declare const m04SyntheticWorkflowPersistenceDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04SyntheticWorkflowPersistenceDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04SyntheticWorkflowPersistenceDecisionMatrix: readonly Readonly<Record<string, unknown>>[];
export declare const m04SyntheticWorkflowPersistenceAcceptanceCriteria: readonly Readonly<Record<string, unknown>>[];
export declare function buildM04SyntheticWorkflowPersistenceDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateM04SyntheticWorkflowPersistenceDecision(): Readonly<Record<string, unknown>>;
export declare const m04SyntheticWorkflowDatabaseRepositoryPolicy: Readonly<Record<string, unknown>>;
export declare const m04SyntheticWorkflowDatabaseRepositorySafety: Readonly<Record<string, boolean>>;
export declare const m04SyntheticWorkflowDatabaseRepository: Readonly<{
  storeScope: string;
  storeType: string;
  readSnapshot: () => Readonly<Record<string, unknown>>;
  reset: typeof resetM04SyntheticWorkflowDatabaseRepository;
}>;
export declare function handleM04SyntheticWorkflowDatabaseRequest(
  request?: Readonly<Record<string, unknown>>
): SyntheticWorkflowRuntimeEnvelope | Readonly<Record<string, unknown>>;
export declare function resetM04SyntheticWorkflowDatabaseRepository(): Readonly<Record<string, unknown>>;
export declare function runM04SyntheticWorkflowDatabaseRollbackProbe(): Readonly<Record<string, unknown>>;
export declare function buildM04SyntheticWorkflowDatabaseRepositoryReport(): Readonly<Record<string, unknown>>;
export declare function validateM04SyntheticWorkflowDatabaseRepository(): Readonly<Record<string, unknown>>;
export declare const m04WorkflowDbSchemaDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04WorkflowDbSchemaDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04WorkflowSqlMigrationDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04WorkflowSqlMigrationDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04WorkflowDbAdapterPreviewPolicy: Readonly<Record<string, unknown>>;
export declare const m04WorkflowDbAdapterPreviewSafety: Readonly<Record<string, boolean>>;
export declare function previewM04WorkflowDatabaseAdapterCall(
  input?: Readonly<Record<string, unknown>>
): Readonly<Record<string, unknown>>;
export declare function buildM04RuntimeTransitionCheckpoints70to72Report(): Readonly<Record<string, unknown>>;
export declare function validateM04RuntimeTransitionCheckpoints70to72(): Readonly<Record<string, unknown>>;
export declare const m04SyntheticEventWorkflowCorrelationDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04SyntheticEventWorkflowCorrelationDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04SyntheticEventWorkflowCorrelationMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildM04SyntheticEventWorkflowCorrelationDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateM04SyntheticEventWorkflowCorrelationDecision(): Readonly<Record<string, unknown>>;
export declare const m04SyntheticEventWorkflowCorrelationPreviewPolicy: Readonly<Record<string, unknown>>;
export declare const m04SyntheticEventWorkflowCorrelationPreviewSafety: Readonly<Record<string, boolean>>;
export declare const m04SyntheticEventWorkflowCorrelationPreviewRows: readonly Readonly<Record<string, unknown>>[];
export declare function previewM04SyntheticEventWorkflowCorrelation(
  input?: Readonly<Record<string, unknown>>
): Readonly<Record<string, unknown>>;
export declare function buildM04SyntheticEventWorkflowCorrelationPreviewReport(): Readonly<Record<string, unknown>>;
export declare function validateM04SyntheticEventWorkflowCorrelationPreview(): Readonly<Record<string, unknown>>;
export declare const m04EventWorkflowCorrelationPersistenceDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04EventWorkflowCorrelationPersistenceDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04EventWorkflowCorrelationPersistenceDecisionMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildM04EventWorkflowCorrelationPersistenceDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateM04EventWorkflowCorrelationPersistenceDecision(): Readonly<Record<string, unknown>>;
export declare const m04WorkflowWorkerActivationDecisionPolicy: Readonly<Record<string, unknown>>;
export declare const m04WorkflowWorkerActivationDecisionSafety: Readonly<Record<string, boolean>>;
export declare const m04WorkflowWorkerActivationPrerequisiteMatrix: readonly Readonly<Record<string, unknown>>[];
export declare function buildM04WorkflowWorkerActivationDecisionReport(): Readonly<Record<string, unknown>>;
export declare function validateM04WorkflowWorkerActivationDecision(): Readonly<Record<string, unknown>>;

declare const defaultExport: Readonly<{
  syntheticWorkflowRuntimePolicy: typeof syntheticWorkflowRuntimePolicy;
  syntheticWorkflowRuntimeStore: typeof syntheticWorkflowRuntimeStore;
  handleSyntheticWorkflowRuntimeRequest: typeof handleSyntheticWorkflowRuntimeRequest;
  resetSyntheticWorkflowRuntimeStore: typeof resetSyntheticWorkflowRuntimeStore;
  buildSyntheticWorkflowRuntimeReport: typeof buildSyntheticWorkflowRuntimeReport;
  validateSyntheticWorkflowRuntime: typeof validateSyntheticWorkflowRuntime;
  m04SyntheticWorkflowPersistenceDecisionPolicy: typeof m04SyntheticWorkflowPersistenceDecisionPolicy;
  m04SyntheticWorkflowPersistenceDecisionSafety: typeof m04SyntheticWorkflowPersistenceDecisionSafety;
  m04SyntheticWorkflowPersistenceDecisionMatrix: typeof m04SyntheticWorkflowPersistenceDecisionMatrix;
  m04SyntheticWorkflowPersistenceAcceptanceCriteria: typeof m04SyntheticWorkflowPersistenceAcceptanceCriteria;
  buildM04SyntheticWorkflowPersistenceDecisionReport: typeof buildM04SyntheticWorkflowPersistenceDecisionReport;
  validateM04SyntheticWorkflowPersistenceDecision: typeof validateM04SyntheticWorkflowPersistenceDecision;
  m04SyntheticWorkflowDatabaseRepositoryPolicy: typeof m04SyntheticWorkflowDatabaseRepositoryPolicy;
  m04SyntheticWorkflowDatabaseRepositorySafety: typeof m04SyntheticWorkflowDatabaseRepositorySafety;
  m04SyntheticWorkflowDatabaseRepository: typeof m04SyntheticWorkflowDatabaseRepository;
  handleM04SyntheticWorkflowDatabaseRequest: typeof handleM04SyntheticWorkflowDatabaseRequest;
  resetM04SyntheticWorkflowDatabaseRepository: typeof resetM04SyntheticWorkflowDatabaseRepository;
  runM04SyntheticWorkflowDatabaseRollbackProbe: typeof runM04SyntheticWorkflowDatabaseRollbackProbe;
  buildM04SyntheticWorkflowDatabaseRepositoryReport: typeof buildM04SyntheticWorkflowDatabaseRepositoryReport;
  validateM04SyntheticWorkflowDatabaseRepository: typeof validateM04SyntheticWorkflowDatabaseRepository;
  m04WorkflowDbSchemaDecisionPolicy: typeof m04WorkflowDbSchemaDecisionPolicy;
  m04WorkflowDbSchemaDecisionSafety: typeof m04WorkflowDbSchemaDecisionSafety;
  m04WorkflowSqlMigrationDecisionPolicy: typeof m04WorkflowSqlMigrationDecisionPolicy;
  m04WorkflowSqlMigrationDecisionSafety: typeof m04WorkflowSqlMigrationDecisionSafety;
  m04WorkflowDbAdapterPreviewPolicy: typeof m04WorkflowDbAdapterPreviewPolicy;
  m04WorkflowDbAdapterPreviewSafety: typeof m04WorkflowDbAdapterPreviewSafety;
  previewM04WorkflowDatabaseAdapterCall: typeof previewM04WorkflowDatabaseAdapterCall;
  buildM04RuntimeTransitionCheckpoints70to72Report: typeof buildM04RuntimeTransitionCheckpoints70to72Report;
  validateM04RuntimeTransitionCheckpoints70to72: typeof validateM04RuntimeTransitionCheckpoints70to72;
  m04SyntheticEventWorkflowCorrelationDecisionPolicy: typeof m04SyntheticEventWorkflowCorrelationDecisionPolicy;
  m04SyntheticEventWorkflowCorrelationDecisionSafety: typeof m04SyntheticEventWorkflowCorrelationDecisionSafety;
  m04SyntheticEventWorkflowCorrelationMatrix: typeof m04SyntheticEventWorkflowCorrelationMatrix;
  buildM04SyntheticEventWorkflowCorrelationDecisionReport: typeof buildM04SyntheticEventWorkflowCorrelationDecisionReport;
  validateM04SyntheticEventWorkflowCorrelationDecision: typeof validateM04SyntheticEventWorkflowCorrelationDecision;
  m04SyntheticEventWorkflowCorrelationPreviewPolicy: typeof m04SyntheticEventWorkflowCorrelationPreviewPolicy;
  m04SyntheticEventWorkflowCorrelationPreviewSafety: typeof m04SyntheticEventWorkflowCorrelationPreviewSafety;
  m04SyntheticEventWorkflowCorrelationPreviewRows: typeof m04SyntheticEventWorkflowCorrelationPreviewRows;
  previewM04SyntheticEventWorkflowCorrelation: typeof previewM04SyntheticEventWorkflowCorrelation;
  buildM04SyntheticEventWorkflowCorrelationPreviewReport: typeof buildM04SyntheticEventWorkflowCorrelationPreviewReport;
  validateM04SyntheticEventWorkflowCorrelationPreview: typeof validateM04SyntheticEventWorkflowCorrelationPreview;
  m04EventWorkflowCorrelationPersistenceDecisionPolicy: typeof m04EventWorkflowCorrelationPersistenceDecisionPolicy;
  m04EventWorkflowCorrelationPersistenceDecisionSafety: typeof m04EventWorkflowCorrelationPersistenceDecisionSafety;
  m04EventWorkflowCorrelationPersistenceDecisionMatrix: typeof m04EventWorkflowCorrelationPersistenceDecisionMatrix;
  buildM04EventWorkflowCorrelationPersistenceDecisionReport: typeof buildM04EventWorkflowCorrelationPersistenceDecisionReport;
  validateM04EventWorkflowCorrelationPersistenceDecision: typeof validateM04EventWorkflowCorrelationPersistenceDecision;
  m04WorkflowWorkerActivationDecisionPolicy: typeof m04WorkflowWorkerActivationDecisionPolicy;
  m04WorkflowWorkerActivationDecisionSafety: typeof m04WorkflowWorkerActivationDecisionSafety;
  m04WorkflowWorkerActivationPrerequisiteMatrix: typeof m04WorkflowWorkerActivationPrerequisiteMatrix;
  buildM04WorkflowWorkerActivationDecisionReport: typeof buildM04WorkflowWorkerActivationDecisionReport;
  validateM04WorkflowWorkerActivationDecision: typeof validateM04WorkflowWorkerActivationDecision;
}>;
export default defaultExport;
