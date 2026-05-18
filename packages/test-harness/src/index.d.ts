export interface ShellHarnessModule {
  readonly moduleId: string;
  readonly label: string;
  readonly expectedScreenCount: number;
  readonly expectedRouteCount: number;
  readonly expectedRbacGrantCount: number;
  readonly expectedTestCount: number;
  readonly disabledBoundaryFlags: readonly string[];
}

export interface ShellHarnessModuleReport {
  readonly moduleId: string;
  readonly label: string;
  readonly validationOk: boolean;
  readonly generatedSpecGaps: number;
  readonly screenCount: number;
  readonly routeCount: number;
  readonly operationCount: number;
  readonly eventCount: number;
  readonly databaseObjectCount: number;
  readonly rbacGrantCount: number;
  readonly expectedRbacGrantCount: number;
  readonly testCount: number;
  readonly expectedTestCount: number;
  readonly routes: readonly string[];
  readonly routeContractMismatches: readonly string[];
  readonly screenContractMismatches: readonly string[];
  readonly enabledActions: readonly string[];
  readonly enabledRuntimeRoutes: readonly string[];
  readonly missingDisabledBoundaryFlags: readonly string[];
  readonly productBehaviorImplemented: boolean;
}

export interface ShellHarnessReport {
  readonly sourceHealth: {
    readonly generatedSpecGaps: number;
    readonly productBehaviorImplemented: boolean;
  };
  readonly expectedModuleCount: number;
  readonly expectedScreenCount: number;
  readonly expectedRouteCount: number;
  readonly modules: readonly ShellHarnessModuleReport[];
  readonly safety: Record<string, boolean>;
}

export interface ShellHarnessValidation {
  readonly ok: boolean;
  readonly generatedSpecGaps: number;
  readonly modulesWithValidationFailures: readonly string[];
  readonly modulesWithWrongScreenCount: readonly string[];
  readonly modulesWithWrongRouteCount: readonly string[];
  readonly modulesWithEnabledActions: readonly string[];
  readonly modulesWithEnabledRuntimeRoutes: readonly string[];
  readonly modulesWithContractMismatches: readonly string[];
  readonly modulesWithMissingDisabledBoundaryFlags: readonly string[];
  readonly modulesWithProductBehavior: readonly string[];
}

export interface ApiEnvelopeAuthority {
  readonly sourceId: string;
  readonly sourcePath: string;
  readonly sourceRank: number;
  readonly envelopeName: string;
  readonly successFields: readonly string[];
  readonly errorFields: readonly string[];
}

export interface ApiContractReadinessBlocker {
  readonly specGapId: string;
  readonly status: string;
  readonly reason: string;
  readonly safeFallback: string;
}

export interface ApiEnvelopeFieldConflicts {
  readonly successOnlyInQaSpec: readonly string[];
  readonly successOnlyInOpenApi: readonly string[];
  readonly errorOnlyInQaSpec: readonly string[];
  readonly errorOnlyInOpenApi: readonly string[];
}

export interface ApiContractReadinessReport {
  readonly sourceHealth: {
    readonly generatedSpecGaps: number;
    readonly productBehaviorImplemented: boolean;
  };
  readonly operationCount: number;
  readonly moduleCount: number;
  readonly modules: readonly string[];
  readonly methodCounts: Readonly<Record<string, number>>;
  readonly operationsMissingOperationId: readonly string[];
  readonly operationsMissingPath: readonly string[];
  readonly operationsMissingModuleId: readonly string[];
  readonly operationsMissingAuthorizedRoles: readonly string[];
  readonly operationsMissingAuthorizedRoleCount: number;
  readonly envelopeAuthorities: readonly ApiEnvelopeAuthority[];
  readonly envelopeFieldConflicts: ApiEnvelopeFieldConflicts;
  readonly responseEnvelopeConflictOpen: boolean;
  readonly handlerImplementationBlocked: boolean;
  readonly blocker: ApiContractReadinessBlocker;
  readonly safety: Record<string, boolean>;
}

export interface ApiContractReadinessValidation {
  readonly ok: boolean;
  readonly generatedSpecGaps: number;
  readonly operationCount: number;
  readonly moduleCount: number;
  readonly operationsMissingOperationId: readonly string[];
  readonly operationsMissingPath: readonly string[];
  readonly operationsMissingModuleId: readonly string[];
  readonly operationsMissingAuthorizedRoleCount: number;
  readonly responseEnvelopeConflictOpen: boolean;
  readonly handlerImplementationBlocked: boolean;
  readonly specGapId: string;
}

export const apiContractReadinessSafety: Readonly<Record<string, boolean>>;
export const apiEnvelopeAuthorities: readonly ApiEnvelopeAuthority[];
export const apiContractReadinessBlocker: ApiContractReadinessBlocker;
export const shellHarnessSafety: Readonly<Record<string, boolean>>;
export const shellHarnessModules: readonly ShellHarnessModule[];

export function getShellHarnessModule(moduleId: string): ShellHarnessModule | undefined;
export function buildShellHarnessReport(): ShellHarnessReport;
export function validateShellHarnessCoverage(): ShellHarnessValidation;
export function buildApiContractReadinessReport(): ApiContractReadinessReport;
export function validateApiContractReadiness(): ApiContractReadinessValidation;

declare const defaultExport: {
  readonly apiContractReadinessBlocker: typeof apiContractReadinessBlocker;
  readonly apiContractReadinessSafety: typeof apiContractReadinessSafety;
  readonly apiEnvelopeAuthorities: typeof apiEnvelopeAuthorities;
  readonly buildApiContractReadinessReport: typeof buildApiContractReadinessReport;
  readonly buildShellHarnessReport: typeof buildShellHarnessReport;
  readonly getShellHarnessModule: typeof getShellHarnessModule;
  readonly shellHarnessModules: typeof shellHarnessModules;
  readonly shellHarnessSafety: typeof shellHarnessSafety;
  readonly validateApiContractReadiness: typeof validateApiContractReadiness;
  readonly validateShellHarnessCoverage: typeof validateShellHarnessCoverage;
};

export default defaultExport;
