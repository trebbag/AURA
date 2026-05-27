export interface RemainingModuleM07DepthRouteRow {
  readonly rowKey: string;
  readonly label: string;
  readonly ownerLabel: string;
  readonly domainLabel: string;
  readonly stageLabel: string;
  readonly statusLabel: string;
}

export interface RemainingModuleM07DepthScreen {
  readonly screenId: string;
  readonly route: string;
  readonly title: string;
  readonly routeLayoutLabel: string;
  readonly workbenchTitle: string;
  readonly productIntent: string;
  readonly primaryLocalControl: string;
  readonly secondaryLocalControl: string;
  readonly routeSpecificRows: readonly RemainingModuleM07DepthRouteRow[];
  readonly safeStateLabel: string;
  readonly stageLabel: string;
}

export interface RemainingModuleM07DepthScenario {
  readonly scenarioId: string;
  readonly specGapId: string;
  readonly checkpointSpecGapId: string;
  readonly moduleId: string;
  readonly title: string;
  readonly productDepthLevel: string;
  readonly sharedRendererPrimary: boolean;
  readonly moduleSpecificClientRequired: boolean;
  readonly batchId: string;
  readonly operatingModelLabel: string;
  readonly workflowNoun: string;
  readonly queueLabel: string;
  readonly evidenceLabel: string;
  readonly disabledRuntimeLabel: string;
  readonly routeSpecificSections: readonly RemainingModuleM07DepthScreen[];
  readonly localInteractionLabels: readonly string[];
  readonly routeSpecificLayoutsImplemented: boolean;
  readonly m07StyleSyntheticDepthImplemented: boolean;
  readonly safety: Readonly<Record<string, boolean>>;
}

export const remainingModuleM07DepthSpecGaps: Readonly<Record<string, string>>;
export const remainingModuleM07DepthBatches: readonly { readonly batchId: string; readonly moduleIds: readonly string[] }[];
export const remainingModuleM07DepthScenarios: readonly RemainingModuleM07DepthScenario[];

export function getRemainingModuleM07DepthScenario(moduleId: string): RemainingModuleM07DepthScenario | null;
export function getRemainingModuleM07DepthScreen(moduleId: string, screenId: string): RemainingModuleM07DepthScreen | null;
export function buildRemainingModuleM07DepthReport(): Readonly<Record<string, unknown>>;
export function validateRemainingModuleM07DepthSlices(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
