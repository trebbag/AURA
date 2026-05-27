export const syntheticClinicDaySafety: Readonly<Record<string, boolean>>;
export const syntheticClinicDayModules: readonly Readonly<{
  moduleId: string;
  phaseId: string;
  phaseLabel: string;
  roleLabel: string;
  routeCount: number;
  route: string;
}>[];
export const syntheticClinicDayWorkflowRoutes: readonly Readonly<{
  moduleId: string;
  screenId: string;
  route: string;
  title: string;
  phaseId: string;
  phaseLabel: string;
  sequence: number;
  primaryContextLabel: string;
}>[];
export const syntheticClinicDayScenario: Readonly<Record<string, unknown>>;
export function getSyntheticClinicDayModule(moduleId: string): Readonly<Record<string, unknown>> | undefined;
export function getSyntheticClinicDayRoute(screenId: string): Readonly<Record<string, unknown>> | undefined;
export function getSyntheticClinicDayModuleRoutes(moduleId: string): readonly Readonly<Record<string, unknown>>[];
export function buildSyntheticClinicDayReadinessReport(): Readonly<Record<string, unknown>>;
export function validateSyntheticClinicDayReadiness(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;

