export interface M07M16M17SyntheticClinicWorkflowRoute {
  readonly moduleId: 'M07' | 'M16' | 'M17';
  readonly screenId: string;
  readonly route: string;
  readonly title: string;
  readonly phaseId: 'previsit_preparation' | 'rooming_review' | 'np_review';
  readonly phaseLabel: string;
  readonly sequence: number;
  readonly primaryContextLabel: string;
}

export interface M07M16M17SyntheticClinicWorkflowReport {
  readonly workflowId: 'm07-m16-m17-first-end-to-end-synthetic-clinic-workflow';
  readonly specGapRange: 'SPEC_GAP-0947-through-SPEC_GAP-0956';
  readonly milestoneCount: number;
  readonly moduleCount: number;
  readonly routeCount: number;
  readonly m07RouteCount: number;
  readonly m16RouteCount: number;
  readonly m17RouteCount: number;
  readonly visitCount: number;
  readonly designFigmaReady: true;
  readonly workflowContinuityImplemented: true;
  readonly routeToRouteContextImplemented: true;
  readonly browserVerificationRequired: true;
  readonly screenshotsRequired: true;
  readonly localSelectionPersists: false;
  readonly localSelectionRoutesWorkflow: false;
  readonly forbiddenMatches: readonly string[];
  readonly productBehaviorImplemented: false;
  readonly callsApi: false;
  readonly performsAuthorization: false;
  readonly enforcesRbac: false;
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

export const m07M16M17SyntheticClinicWorkflowSafety: Readonly<Record<string, boolean>>;
export const m07M16M17WorkflowMilestones: readonly Readonly<Record<string, string>>[];
export const m07M16M17SyntheticClinicWorkflowRoutes: readonly M07M16M17SyntheticClinicWorkflowRoute[];
export const m07M16M17SyntheticClinicWorkflow: Readonly<Record<string, unknown>>;

export function getM07M16M17SyntheticClinicWorkflowRoute(screenId: string): M07M16M17SyntheticClinicWorkflowRoute | undefined;
export function getM07M16M17SyntheticClinicWorkflowPhaseRoutes(phaseId: string): readonly M07M16M17SyntheticClinicWorkflowRoute[];
export function buildM07M16M17SyntheticClinicWorkflowReport(): M07M16M17SyntheticClinicWorkflowReport;
export function validateM07M16M17SyntheticClinicWorkflow(): {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: M07M16M17SyntheticClinicWorkflowReport;
};
