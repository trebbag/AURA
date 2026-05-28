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

export interface StaticShellQaEvidenceReport {
  readonly sourceHealth: {
    readonly generatedSpecGaps: number;
    readonly productBehaviorImplemented: boolean;
  };
  readonly specGapRange: readonly string[];
  readonly status: string;
  readonly selectedOption: string;
  readonly implementation: string;
  readonly moduleCount: number;
  readonly screenCount: number;
  readonly routeCount: number;
  readonly routeReachabilityMatrix: Readonly<Record<string, unknown>>;
  readonly sourceIdCoverageMatrix: Readonly<Record<string, unknown>>;
  readonly disabledControlCoverage: Readonly<Record<string, unknown>>;
  readonly crosslinkCountReconciliation: Readonly<Record<string, unknown>>;
  readonly accessibilityLabelMatrix: Readonly<Record<string, unknown>>;
  readonly keyboardNavigationPolicy: Readonly<Record<string, unknown>>;
  readonly responsiveLayoutEvidence: Readonly<Record<string, unknown>>;
  readonly unknownRouteSafety: Readonly<Record<string, unknown>>;
  readonly productBehaviorImplemented: false;
  readonly safety: Record<string, boolean>;
}

export interface StaticShellQaEvidenceValidation {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: StaticShellQaEvidenceReport;
}

export interface PostSpree277StaticShellQaReport {
  readonly sourceHealth: {
    readonly generatedSpecGaps: number;
    readonly productBehaviorImplemented: boolean;
  };
  readonly specGapRange: readonly string[];
  readonly status: string;
  readonly selectedOption: string;
  readonly implementation: string;
  readonly routeUrlInventory: Readonly<Record<string, unknown>>;
  readonly routeParamPolicy: Readonly<Record<string, unknown>>;
  readonly notFoundEvidence: Readonly<Record<string, unknown>>;
  readonly sourceReferenceRenderPolicy: Readonly<Record<string, unknown>>;
  readonly disabledActionTaxonomy: Readonly<Record<string, unknown>>;
  readonly disabledActionTestMatrix: Readonly<Record<string, unknown>>;
  readonly crosslinkRenderContract: Readonly<Record<string, unknown>>;
  readonly accessibilityRegressionPack: Readonly<Record<string, unknown>>;
  readonly visualRegressionReadinessPolicy: Readonly<Record<string, unknown>>;
  readonly staticQaCheckpoint: Readonly<Record<string, unknown>>;
  readonly productBehaviorImplemented: false;
  readonly safety: Record<string, boolean>;
}

export interface PostSpree277StaticShellQaValidation {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: PostSpree277StaticShellQaReport;
}

export interface PostSpree327ReviewPackagingHarnessReport {
  readonly sourceHealth: {
    readonly generatedSpecGaps: number;
    readonly productBehaviorImplemented: boolean;
  };
  readonly specGapRange: readonly string[];
  readonly status: string;
  readonly selectedOption: string;
  readonly implementation: string;
  readonly dirtyWorktreeSnapshot: Readonly<Record<string, unknown>>;
  readonly reviewBatchManifest: readonly Readonly<Record<string, unknown>>[];
  readonly acceptedUntrackedStagingMap: Readonly<Record<string, unknown>>;
  readonly commandPack: readonly string[];
  readonly staticShellReviewPack: Readonly<Record<string, unknown>>;
  readonly generatedControlFreshness: Readonly<Record<string, unknown>>;
  readonly cachePolicy: Readonly<Record<string, unknown>>;
  readonly guardrails: Readonly<Record<string, unknown>>;
  readonly productBehaviorImplemented: false;
  readonly safety: Record<string, boolean>;
}

export interface PostSpree327ReviewPackagingHarnessValidation {
  readonly ok: boolean;
  readonly errors: readonly string[];
  readonly report: PostSpree327ReviewPackagingHarnessReport;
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
export function buildStaticShellQaEvidenceReport(): StaticShellQaEvidenceReport;
export function validateStaticShellQaEvidence(): StaticShellQaEvidenceValidation;
export function buildPostSpree277StaticShellQaReport(): PostSpree277StaticShellQaReport;
export function validatePostSpree277StaticShellQa(): PostSpree277StaticShellQaValidation;
export function buildPostSpree327ReviewPackagingHarnessReport(): PostSpree327ReviewPackagingHarnessReport;
export function validatePostSpree327ReviewPackagingHarness(): PostSpree327ReviewPackagingHarnessValidation;
export function buildApiContractReadinessReport(): ApiContractReadinessReport;
export function validateApiContractReadiness(): ApiContractReadinessValidation;

declare const defaultExport: {
  readonly apiContractReadinessBlocker: typeof apiContractReadinessBlocker;
  readonly apiContractReadinessSafety: typeof apiContractReadinessSafety;
  readonly apiEnvelopeAuthorities: typeof apiEnvelopeAuthorities;
  readonly buildApiContractReadinessReport: typeof buildApiContractReadinessReport;
  readonly buildPostSpree277StaticShellQaReport: typeof buildPostSpree277StaticShellQaReport;
  readonly buildPostSpree327ReviewPackagingHarnessReport: typeof buildPostSpree327ReviewPackagingHarnessReport;
  readonly buildShellHarnessReport: typeof buildShellHarnessReport;
  readonly buildStaticShellQaEvidenceReport: typeof buildStaticShellQaEvidenceReport;
  readonly getShellHarnessModule: typeof getShellHarnessModule;
  readonly shellHarnessModules: typeof shellHarnessModules;
  readonly shellHarnessSafety: typeof shellHarnessSafety;
  readonly validateApiContractReadiness: typeof validateApiContractReadiness;
  readonly validatePostSpree277StaticShellQa: typeof validatePostSpree277StaticShellQa;
  readonly validatePostSpree327ReviewPackagingHarness: typeof validatePostSpree327ReviewPackagingHarness;
  readonly validateShellHarnessCoverage: typeof validateShellHarnessCoverage;
  readonly validateStaticShellQaEvidence: typeof validateStaticShellQaEvidence;
};

export default defaultExport;
