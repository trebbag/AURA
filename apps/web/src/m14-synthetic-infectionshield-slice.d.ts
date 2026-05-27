export declare const m14SyntheticInfectionShieldSafety: Readonly<Record<string, boolean | number>>;
export declare const m14SyntheticSafetyContexts: readonly Readonly<Record<string, string>>[];
export declare const m14SyntheticInfectionShieldScreens: readonly Readonly<{
  screenId: string;
  route: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  primaryMetric: string;
  boardLabel: string;
  surfaceRows: readonly string[];
  disabledActionLabels: readonly string[];
}>[];
export declare const m14SyntheticInfectionShieldScenario: Readonly<Record<string, unknown>>;
export declare function getM14SyntheticInfectionShieldScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;
export declare function buildM14SyntheticInfectionShieldReport(): Readonly<Record<string, unknown>>;
export declare function validateM14SyntheticInfectionShieldSlice(): Readonly<Record<string, unknown>>;
export default m14SyntheticInfectionShieldScenario;
