import type {
  DatabaseTableContract,
  EventContract,
  ModuleContract,
  OpenApiOperationContract,
  RbacPermissionContract
} from '@aura/contracts';

export type PreVisitScreenId = 'M07-S01' | 'M07-S02' | 'M07-S03' | 'M07-S04' | 'M07-S05';
export type PreVisitRoutePath =
  | '/app/m07/pre-visit-command-center'
  | '/app/m07/day-before-scrub-board'
  | '/app/m07/huddle-board'
  | '/app/m07/readiness-lock-console'
  | '/app/m07/np-handoff-builder';
export type PreVisitStateKey =
  | 'loading'
  | 'empty'
  | 'ready'
  | 'needs-review'
  | 'human-review-required'
  | 'integration-stale'
  | 'offline-degraded'
  | 'permission-denied'
  | 'error';

export interface PreVisitShellSafety {
  readonly syntheticDataOnly: true;
  readonly productBehaviorImplemented: false;
  readonly runtimeAppImplemented: true;
  readonly runtimeShellImplemented: true;
  readonly nextRuntimeAdded: true;
  readonly containsPhi: false;
  readonly performsAuthorization: false;
  readonly enforcesRbac: false;
  readonly performsValidation: false;
  readonly callsApi: false;
  readonly performsWorkflowRouting: false;
  readonly performsDatabaseAccess: false;
  readonly performsWriteback: false;
  readonly emitsEvents: false;
  readonly sendsPatientCommunications: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly performsInfectionControlRouting: false;
  readonly performsSupervisionDecisioning: false;
}

export interface PreVisitShellState {
  readonly stateKey: PreVisitStateKey;
  readonly requiredBySpec: boolean;
  readonly shellOnly: true;
  readonly productBehaviorImplemented: false;
}

export interface PreVisitScreenDetailBlueprint {
  readonly sourceStatus: string;
  readonly productBehaviorImplemented: false;
  readonly sourceArtifacts: readonly string[];
  readonly requiredLayoutZones: readonly string[];
  readonly viewModelFields: readonly string[];
  readonly dataRequirements: readonly string[];
  readonly stateBehavior: Readonly<Record<PreVisitStateKey, string>>;
  readonly guardrails: readonly string[];
  readonly primaryActions: readonly string[];
  readonly uiTestCases: readonly string[];
}

export interface PreVisitScreenShell {
  readonly moduleId: 'M07';
  readonly moduleName?: string;
  readonly screenId: PreVisitScreenId;
  readonly screenName: string;
  readonly route: PreVisitRoutePath;
  readonly archetype: string;
  readonly primaryUsers: readonly string[];
  readonly layoutZones: readonly string[];
  readonly componentNames: readonly string[];
  readonly viewEntities: readonly string[];
  readonly apiDependencies: readonly string[];
  readonly eventNames: readonly string[];
  readonly validationRules: readonly string[];
  readonly states: readonly PreVisitShellState[];
  readonly detailBlueprint?: PreVisitScreenDetailBlueprint;
  readonly acceptanceCriteria: readonly string[];
  readonly actionSurface: {
    readonly primaryActions: readonly string[];
    readonly allActionsDisabled: true;
    readonly noMutationHandlers: true;
    readonly highRiskActionsRequireFutureHumanApproval: true;
    readonly noRuntimeTelemetryEmission: true;
  };
  readonly dataPolicy: {
    readonly displaysSyntheticFixtureOnly: true;
    readonly displaysPhi: false;
    readonly liveIntegrationReads: false;
    readonly liveIntegrationWrites: false;
    readonly staleIntegrationBannerRequired: true;
    readonly sourceEvidenceRequiredBeforeFutureOperationalData: true;
  };
  readonly accessibilityShell: {
    readonly landmarksRequired: readonly string[];
    readonly keyboardNavigationRequired: true;
    readonly screenReaderLabelsRequired: true;
    readonly colorIndependentStatusRequired: true;
    readonly reducedMotionRequired: true;
  };
  readonly sourceTrace: {
    readonly moduleId: 'M07';
    readonly screenId: PreVisitScreenId;
    readonly route: PreVisitRoutePath;
    readonly operationIds: readonly string[];
    readonly eventNames: readonly string[];
    readonly databaseObjects: readonly string[];
    readonly rbacRoles: readonly string[];
    readonly testRefs: readonly string[];
    readonly backlogIds: readonly string[];
    readonly sourceArtifacts: readonly string[];
  };
  readonly syntheticScenarioIds: readonly string[];
  readonly safety: PreVisitShellSafety;
}

export interface PreVisitRuntimeRoute {
  readonly moduleId: 'M07';
  readonly screenId: PreVisitScreenId;
  readonly screenName: string;
  readonly route: PreVisitRoutePath;
  readonly screenSlug: string;
  readonly productBehaviorImplemented: false;
  readonly actionsEnabled: false;
  readonly callsApi: false;
  readonly emitsEvents: false;
  readonly performsDatabaseAccess: false;
  readonly performsWorkflowRouting: false;
  readonly performsWriteback: false;
}

export interface PreVisitShellCatalog {
  readonly module?: ModuleContract;
  readonly screens: readonly PreVisitScreenShell[];
  readonly routes: readonly PreVisitRoutePath[];
  readonly operations: readonly OpenApiOperationContract[];
  readonly events: readonly EventContract[];
  readonly databaseObjects: readonly DatabaseTableContract[];
  readonly rbacGrants: readonly RbacPermissionContract[];
  readonly tests: readonly Readonly<Record<string, unknown>>[];
  readonly syntheticScenarioIds: readonly string[];
  readonly safety: PreVisitShellSafety;
}

export const preVisitShellSafety: PreVisitShellSafety;
export const preVisitStateKeys: readonly PreVisitStateKey[];
export const preVisitScreenIds: readonly PreVisitScreenId[];
export const preVisitScreenDetailBlueprintsById: Readonly<Partial<Record<PreVisitScreenId, PreVisitScreenDetailBlueprint>>>;
export const preVisitScreenShells: readonly PreVisitScreenShell[];
export const preVisitShellsByScreenId: Readonly<Record<PreVisitScreenId, PreVisitScreenShell>>;
export const preVisitShellsByRoute: Readonly<Record<PreVisitRoutePath, PreVisitScreenShell>>;
export const preVisitRuntimeRoutes: readonly PreVisitRuntimeRoute[];
export const preVisitRuntimeRoutesBySlug: Readonly<Record<string, PreVisitRuntimeRoute>>;
export const preVisitShellCatalog: PreVisitShellCatalog;

export function getPreVisitScreenShell(screenId: PreVisitScreenId | string): PreVisitScreenShell | undefined;
export function getPreVisitRouteShell(routePath: PreVisitRoutePath | string): PreVisitScreenShell | undefined;
export function getPreVisitRouteShellBySlug(screenSlug: string): PreVisitScreenShell | undefined;
export function getPreVisitShellsForState(stateKey: PreVisitStateKey | string): readonly PreVisitScreenShell[];
export function renderPreVisitShell(screenId: PreVisitScreenId | string, options?: { readonly stateKey?: PreVisitStateKey }): string | undefined;
export function validatePreVisitShellCatalog(): {
  readonly ok: boolean;
  readonly generatedSpecGaps: number;
  readonly missingScreens: readonly string[];
  readonly missingRoutes: readonly string[];
  readonly shellsMissingStates: readonly string[];
  readonly shellsWithEnabledActions: readonly string[];
};

export default preVisitShellCatalog;
