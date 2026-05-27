export type M07SyntheticPreVisitScreenId = 'M07-S01' | 'M07-S02' | 'M07-S03' | 'M07-S04' | 'M07-S05';
export type M07SyntheticPreVisitRoutePath =
  | '/app/m07/pre-visit-command-center'
  | '/app/m07/day-before-scrub-board'
  | '/app/m07/huddle-board'
  | '/app/m07/readiness-lock-console'
  | '/app/m07/np-handoff-builder';

export interface M07SyntheticPreVisitSliceSafety {
  readonly syntheticDataOnly: true;
  readonly localSyntheticWorkflowImplemented: true;
  readonly productUiRecoveryImplemented: true;
  readonly traceabilityPrimarySurface: false;
  readonly productBehaviorImplemented: false;
  readonly containsPhi: false;
  readonly containsPatientLikeIdentifiers: false;
  readonly callsApi: false;
  readonly performsAuthorization: false;
  readonly enforcesRbac: false;
  readonly createsAuditRecords: false;
  readonly persistsAuditRecords: false;
  readonly performsDatabaseAccess: false;
  readonly emitsEvents: false;
  readonly consumesEvents: false;
  readonly performsWorkflowRouting: false;
  readonly callsExternalSystems: false;
  readonly performsWriteback: false;
  readonly sendsPatientCommunications: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsInfectionControlDecisioning: false;
  readonly performsAiBehavior: false;
}

export interface M07SyntheticPreVisitScreen {
  readonly screenId: M07SyntheticPreVisitScreenId;
  readonly screenName: string;
  readonly route: M07SyntheticPreVisitRoutePath;
  readonly role: string;
  readonly primarySections: readonly string[];
}

export interface M07SyntheticPreVisitTask {
  readonly taskKey: string;
  readonly visitKey: string;
  readonly taskLabel: string;
  readonly ownerLabel: string;
  readonly status: string;
  readonly priorityLabel: string;
  readonly dueWindowLabel: string;
  readonly readinessLabel: string;
  readonly sourceRef: string;
  readonly disabledAction: string;
}

export interface M07SyntheticPreVisitReport {
  readonly specGapId: 'SPEC_GAP-0896';
  readonly moduleId: 'M07';
  readonly routeCount: number;
  readonly visitCount: number;
  readonly taskCount: number;
  readonly huddleItemCount: number;
  readonly draftHandoffSectionCount: number;
  readonly statePackCount: number;
  readonly disabledActionCount: number;
  readonly allLocksBlocked: boolean;
  readonly productUiRecoveryImplemented: true;
  readonly traceabilityPrimarySurface: false;
  readonly serviceMixCount: number;
  readonly hasReadinessScoreBreakdown: boolean;
  readonly forbiddenMatches: readonly string[];
  readonly productBehaviorImplemented: false;
  readonly callsApi: false;
  readonly emitsEvents: false;
  readonly persistsAuditRecords: false;
  readonly performsWriteback: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsAiBehavior: false;
}

export interface M07SyntheticHandoffBridgeReport {
  readonly bridgeId: 'm07-m16-m17-synthetic-handoff-bridge';
  readonly sourceScreenCount: number;
  readonly visitSummaryCount: number;
  readonly bridgeSectionCount: number;
  readonly statePackCount: number;
  readonly disabledRuntimeActionCount: number;
  readonly localSelectionPersists: false;
  readonly localSelectionRoutesWorkflow: false;
  readonly forbiddenMatches: readonly string[];
  readonly productBehaviorImplemented: false;
  readonly callsApi: false;
  readonly createsAuditRecords: false;
  readonly persistsAuditRecords: false;
  readonly performsDatabaseAccess: false;
  readonly emitsEvents: false;
  readonly performsWorkflowRouting: false;
  readonly performsWriteback: false;
  readonly sendsPatientCommunications: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsInfectionControlDecisioning: false;
  readonly performsAiBehavior: false;
}

export const m07SyntheticPreVisitSliceSafety: M07SyntheticPreVisitSliceSafety;
export const m07SyntheticPreVisitScreens: readonly M07SyntheticPreVisitScreen[];
export const m07SyntheticPreVisitStatePack: readonly Readonly<Record<string, string>>[];
export const m07SyntheticPreVisitScenario: Readonly<Record<string, unknown>>;
export const m07SyntheticPreVisitHandoffPreview: Readonly<Record<string, unknown>>;
export const m07M16M17SyntheticHandoffBridge: Readonly<Record<string, unknown>>;

export function getM07SyntheticPreVisitScreen(screenId: M07SyntheticPreVisitScreenId | string): M07SyntheticPreVisitScreen | undefined;
export function getM07SyntheticPreVisitTasksForVisit(visitKey: string): readonly M07SyntheticPreVisitTask[];
export function buildM07SyntheticPreVisitReport(): M07SyntheticPreVisitReport;
export function buildM07M16M17SyntheticHandoffBridgeReport(): M07SyntheticHandoffBridgeReport;
export function validateM07SyntheticPreVisitSlice(): {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: M07SyntheticPreVisitReport;
};
export function validateM07M16M17SyntheticHandoffBridge(): {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: M07SyntheticHandoffBridgeReport;
};
