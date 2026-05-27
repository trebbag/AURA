export declare const m03ReadinessGraphVerticalSliceSafety: Readonly<Record<string, boolean>>;

export interface M03ReadinessGraphScreen {
  moduleId: 'M03';
  screenId: string;
  route: string;
  title: string;
  sequence: number;
  productSurface: string;
  sourceStatus: string;
}

export interface M03ReadinessGraphVerticalReport {
  scenarioId: string;
  moduleId: 'M03';
  routeCount: number;
  visitCount: number;
  disabledActionCount: number;
  stateCount: number;
  linkedScenarioCount: number;
  productBehaviorImplemented: boolean;
  callsApi: boolean;
  calculatesReadinessScores: boolean;
  locksReadiness: boolean;
  routesWorkflows: boolean;
}

export declare const m03ReadinessGraphScreens: readonly M03ReadinessGraphScreen[];
export declare const m03ReadinessGraphVerticalScenario: Readonly<Record<string, unknown>>;
export declare function getM03ReadinessGraphScreen(screenId: string): M03ReadinessGraphScreen | null;
export declare function buildM03ReadinessGraphVerticalReport(): M03ReadinessGraphVerticalReport;
export declare function validateM03ReadinessGraphVerticalSlice(): Readonly<{
  ok: boolean;
  forbiddenHits: readonly string[];
  flags: M03ReadinessGraphVerticalReport;
}>;
