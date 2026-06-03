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

declare const defaultExport: Readonly<{
  syntheticWorkflowRuntimePolicy: typeof syntheticWorkflowRuntimePolicy;
  syntheticWorkflowRuntimeStore: typeof syntheticWorkflowRuntimeStore;
  handleSyntheticWorkflowRuntimeRequest: typeof handleSyntheticWorkflowRuntimeRequest;
  resetSyntheticWorkflowRuntimeStore: typeof resetSyntheticWorkflowRuntimeStore;
  buildSyntheticWorkflowRuntimeReport: typeof buildSyntheticWorkflowRuntimeReport;
  validateSyntheticWorkflowRuntime: typeof validateSyntheticWorkflowRuntime;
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
}>;
export default defaultExport;
