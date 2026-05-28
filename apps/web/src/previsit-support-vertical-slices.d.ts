export interface PreVisitSupportVerticalSliceScreen {
  readonly moduleId: string;
  readonly screenId: string;
  readonly route: string;
  readonly title: string;
  readonly sequence: number;
  readonly productSurface: string;
  readonly sourceStatus: string;
}

export interface PreVisitSupportVerticalSliceScenario {
  readonly scenarioId: string;
  readonly specGapId: string;
  readonly moduleId: string;
  readonly title: string;
  readonly productMarker: string;
  readonly moduleFocus: string;
  readonly siteLabel: string;
  readonly sourcePreVisitScenarioId: string;
  readonly routeCount: number;
  readonly screens: readonly PreVisitSupportVerticalSliceScreen[];
  readonly visitRows: readonly Record<string, string>[];
  readonly screenPanels: Readonly<Record<string, { readonly title: string; readonly roleLabel: string; readonly rows: readonly string[] }>>;
  readonly disabledActionLabels: readonly string[];
  readonly statePack: readonly { readonly stateKey: string; readonly label: string; readonly behavior: string }[];
  readonly sourceArtifacts: readonly string[];
  readonly safety: Readonly<Record<string, boolean>>;
}

export const m05SyntheticPanelScenario: PreVisitSupportVerticalSliceScenario;
export const m06SyntheticAccessScenario: PreVisitSupportVerticalSliceScenario;
export const m09SyntheticRecordsScenario: PreVisitSupportVerticalSliceScenario;
export const m10SyntheticMedicationSentinelScenario: PreVisitSupportVerticalSliceScenario;
export const m12SyntheticAuthScenario: PreVisitSupportVerticalSliceScenario;
export const previsitSupportVerticalSliceScenarios: readonly PreVisitSupportVerticalSliceScenario[];

export function getPreVisitSupportVerticalSliceScenario(moduleId: string): PreVisitSupportVerticalSliceScenario | null;
export function getPreVisitSupportVerticalSliceScreen(moduleId: string, screenId: string): PreVisitSupportVerticalSliceScreen | null;
export function buildPreVisitSupportVerticalSlicesReport(): Readonly<Record<string, unknown>>;
export function validatePreVisitSupportVerticalSlices(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
