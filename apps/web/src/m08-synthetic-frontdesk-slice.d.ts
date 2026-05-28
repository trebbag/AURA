export declare const m08SyntheticFrontDeskSafety: Readonly<Record<string, boolean>>;

export interface M08SyntheticFrontDeskScreen {
  moduleId: 'M08';
  screenId: string;
  route: string;
  title: string;
  sequence: number;
  productSurface: string;
  sourceStatus: string;
}

export interface M08SyntheticFrontDeskReport {
  scenarioId: string;
  moduleId: 'M08';
  routeCount: number;
  visitCount: number;
  disabledActionCount: number;
  stateCount: number;
  productBehaviorImplemented: boolean;
  callsApi: boolean;
  completesCheckIn: boolean;
  checksEligibility: boolean;
  capturesConsent: boolean;
  collectsPayment: boolean;
}

export declare const m08SyntheticFrontDeskScreens: readonly M08SyntheticFrontDeskScreen[];
export declare const m08SyntheticFrontDeskScenario: Readonly<Record<string, unknown>>;
export declare function getM08SyntheticFrontDeskScreen(screenId: string): M08SyntheticFrontDeskScreen | null;
export declare function buildM08SyntheticFrontDeskReport(): M08SyntheticFrontDeskReport;
export declare function validateM08SyntheticFrontDeskSlice(): Readonly<{
  ok: boolean;
  forbiddenHits: readonly string[];
  flags: M08SyntheticFrontDeskReport;
}>;
