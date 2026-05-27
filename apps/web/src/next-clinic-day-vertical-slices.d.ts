export interface NextClinicDayVerticalSliceScreen {
  readonly moduleId: string;
  readonly screenId: string;
  readonly route: string;
  readonly title: string;
  readonly sequence: number;
  readonly productSurface: string;
  readonly sourceStatus: string;
}

export interface NextClinicDayVerticalSliceScenario {
  readonly scenarioId: string;
  readonly specGapId: string;
  readonly moduleId: string;
  readonly siteLabel: string;
  readonly dayLabel: string;
  readonly routeCount: number;
  readonly sourceClinicDayScenarioId: string;
  readonly title: string;
  readonly productMarker: string;
  readonly moduleFocus: string;
  readonly visitRows: readonly Record<string, string>[];
  readonly screens: readonly NextClinicDayVerticalSliceScreen[];
  readonly screenPanels: Readonly<Record<string, { readonly title: string; readonly roleLabel: string; readonly rows: readonly string[] }>>;
  readonly disabledActionLabels: readonly string[];
  readonly statePack: readonly { readonly stateKey: string; readonly label: string; readonly behavior: string }[];
  readonly sourceArtifacts: readonly string[];
  readonly safety: Readonly<Record<string, boolean>>;
}

export const m11SyntheticRevCycleSafety: Readonly<Record<string, boolean>>;
export const m13SyntheticQualityGuardSafety: Readonly<Record<string, boolean>>;
export const m19SyntheticCommandCenterSafety: Readonly<Record<string, boolean>>;
export const m11SyntheticRevCycleScenario: NextClinicDayVerticalSliceScenario;
export const m13SyntheticQualityGuardScenario: NextClinicDayVerticalSliceScenario;
export const m19SyntheticCommandCenterScenario: NextClinicDayVerticalSliceScenario;
export const nextClinicDayVerticalSliceScenarios: readonly NextClinicDayVerticalSliceScenario[];

export function getNextClinicDayVerticalSliceScenario(moduleId: string): NextClinicDayVerticalSliceScenario | null;
export function getNextClinicDayVerticalSliceScreen(moduleId: string, screenId: string): NextClinicDayVerticalSliceScreen | null;
export function buildNextClinicDayVerticalSlicesReport(): Readonly<Record<string, unknown>>;
export function validateNextClinicDayVerticalSlices(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
