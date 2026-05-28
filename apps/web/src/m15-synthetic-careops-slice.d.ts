export const m15SyntheticCareOpsSafety: Readonly<Record<string, boolean>>;
export const m15SyntheticCareOpsContexts: readonly Readonly<Record<string, string>>[];
export const m15SyntheticCareOpsScreens: readonly Readonly<Record<string, unknown>>[];
export const m15SyntheticCareOpsScenario: Readonly<Record<string, unknown>>;

export function getM15SyntheticCareOpsScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;
export function buildM15SyntheticCareOpsReport(): Readonly<Record<string, unknown>>;
export function validateM15SyntheticCareOpsSlice(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;

export default m15SyntheticCareOpsScenario;
