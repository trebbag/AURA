export interface M16M17SyntheticWorkflowReport {
  readonly workbenchId: string;
  readonly moduleId: 'M16' | 'M17';
  readonly screenCount: number;
  readonly visitRowCount: number;
  readonly disabledActionCount: number;
  readonly forbiddenMatches: readonly string[];
  readonly productBehaviorImplemented: false;
  readonly callsApi: false;
  readonly persistsAuditRecords: false;
  readonly performsDatabaseAccess: false;
  readonly emitsEvents: false;
  readonly performsWorkflowRouting: false;
  readonly performsWriteback: false;
  readonly sendsPatientCommunications: false;
}

export const m16M17SyntheticWorkflowSafety: Readonly<Record<string, boolean>>;
export const m16SyntheticRoomingScreens: readonly Readonly<Record<string, unknown>>[];
export const m17SyntheticNpCockpitScreens: readonly Readonly<Record<string, unknown>>[];
export const m16SyntheticRoomingWorkbench: Readonly<Record<string, unknown>>;
export const m17SyntheticNpCockpitReadOnlyWorkbench: Readonly<Record<string, unknown>>;

export function getM16SyntheticRoomingScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;
export function getM17SyntheticNpCockpitScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;
export function buildM16SyntheticRoomingWorkbenchReport(): M16M17SyntheticWorkflowReport & {
  readonly roomingSectionCount: number;
  readonly recordsVitals: false;
  readonly performsScreening: false;
  readonly performsStandingOrders: false;
  readonly performsTelehealthPreRooming: false;
  readonly performsRoomingCompletion: false;
  readonly finalizesHandoff: false;
};
export function buildM17SyntheticNpCockpitReadOnlyReport(): M16M17SyntheticWorkflowReport & {
  readonly cockpitSectionCount: number;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsNpDecisionSupport: false;
  readonly acknowledgesDecisionPrompts: false;
  readonly completesEncounterSupport: false;
  readonly routesSupervisionReviews: false;
  readonly completesChartReviews: false;
  readonly performsMedicalDirectorReview: false;
};
export function validateM16SyntheticRoomingWorkbench(): {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: ReturnType<typeof buildM16SyntheticRoomingWorkbenchReport>;
};
export function validateM17SyntheticNpCockpitReadOnlyWorkbench(): {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: ReturnType<typeof buildM17SyntheticNpCockpitReadOnlyReport>;
};
