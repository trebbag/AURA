export declare const M07_SYNTHETIC_TASK_STATE_MEMORY_SCOPE: 'aura:m07:synthetic-task-state:memory:v1';

export declare const m07SyntheticTaskStateRuntimeSafety: Readonly<{
  syntheticDataOnly: true;
  browserLocalPersistenceImplemented: false;
  persistsSyntheticTaskState: false;
  storageMedium: 'react_in_memory_state';
  storesPhi: false;
  storesPatientLikeIdentifiers: false;
  storesClinicalText: false;
  storesBillingText: false;
  callsApi: false;
  startsServer: false;
  performsAuthorization: false;
  enforcesRbac: false;
  createsAuditRecords: false;
  persistsAuditRecords: false;
  performsDatabaseAccess: false;
  emitsEvents: false;
  consumesEvents: false;
  performsWorkflowRouting: false;
  performsWriteback: false;
  sendsPatientCommunications: false;
  performsClinicalDecisioning: false;
  performsBillingCodingOrClaimActions: false;
  performsInfectionControlDecisioning: false;
  performsAiBehavior: false;
  productionBehaviorImplemented: false;
}>;

export declare const m07TaskStatePersistenceDecisionPacket: Readonly<Record<string, unknown>>;

export declare function buildInitialM07SyntheticTaskState(): Readonly<Record<string, unknown>>;
export declare function sanitizeM07SyntheticTaskState(candidate: unknown): Readonly<Record<string, unknown>>;
export declare function markM07SyntheticTaskReviewed(currentState: unknown, taskKey: string): Readonly<Record<string, unknown>>;
export declare function resetM07SyntheticTaskState(): Readonly<Record<string, unknown>>;
export declare function serializeM07SyntheticTaskState(state: unknown): string;
export declare function buildM07SyntheticTaskStateRuntimeReport(): Readonly<Record<string, unknown>>;
export declare function validateM07SyntheticTaskStateRuntime(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
