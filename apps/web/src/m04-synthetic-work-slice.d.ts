export const m04SyntheticWorkSafety: Readonly<Record<string, boolean>>;

export const m04SyntheticWorkScreens: readonly Readonly<{
  moduleId: string;
  screenId: string;
  route: string;
  title: string;
  sequence: number;
  productSurface: string;
  sourceStatus: string;
}>[];

export const m04OrderedProductFinalizationRoutes: readonly Readonly<{
  moduleId: string;
  screenId: string;
  route: string;
  title: string;
  sequence: number;
  phaseLabel: string;
}>[];

export const m04SyntheticWorkScenario: Readonly<Record<string, unknown>>;

export function getM04SyntheticWorkScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;

export function getM04SyntheticWorkTask(taskKey: string): Readonly<Record<string, unknown>> | undefined;

export function buildM04SyntheticWorkReport(): Readonly<Record<string, unknown>>;

export function validateM04SyntheticWorkSlice(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;
