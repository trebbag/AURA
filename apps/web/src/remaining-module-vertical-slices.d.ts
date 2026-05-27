export interface RemainingModuleVerticalSliceScreen {
  readonly moduleId: string;
  readonly screenId: string;
  readonly route: string;
  readonly title: string;
  readonly sequence: number;
  readonly productSurface: string;
  readonly sourceStatus: string;
}

export interface RemainingModuleVerticalSliceScenario {
  readonly scenarioId: string;
  readonly specGapId: string;
  readonly moduleId: string;
  readonly title: string;
  readonly productMarker: string;
  readonly moduleFocus: string;
  readonly productBrief: string;
  readonly primaryUserLabels: readonly string[];
  readonly readinessDomains: readonly string[];
  readonly workflowStageLabels: readonly string[];
  readonly routeCount: number;
  readonly screens: readonly RemainingModuleVerticalSliceScreen[];
  readonly workstreams: readonly Record<string, string>[];
  readonly screenPanels: Readonly<Record<string, { readonly title: string; readonly roleLabel: string; readonly rows: readonly string[]; readonly sequence: number }>>;
  readonly disabledActionLabels: readonly string[];
  readonly statePack: readonly { readonly stateKey: string; readonly label: string; readonly behavior: string }[];
  readonly sourceArtifacts: readonly string[];
  readonly safety: Readonly<Record<string, boolean>>;
}

export const remainingVerticalSliceModuleIds: readonly string[];
export const remainingModuleVerticalSliceScenarios: readonly RemainingModuleVerticalSliceScenario[];

export function getRemainingModuleVerticalSliceScenario(moduleId: string): RemainingModuleVerticalSliceScenario | null;
export function getRemainingModuleVerticalSliceScreen(moduleId: string, screenId: string): RemainingModuleVerticalSliceScreen | null;
export function buildRemainingModuleVerticalSlicesReport(): Readonly<Record<string, unknown>>;
export function validateRemainingModuleVerticalSlices(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
