export const m21SyntheticChargeIntegritySafety: Readonly<Record<string, boolean>>;
export const m21SyntheticChargeIntegrityContexts: readonly Readonly<Record<string, string>>[];
export const m21SyntheticChargeIntegrityScreens: readonly Readonly<Record<string, unknown>>[];
export const m21SyntheticChargeIntegrityScenario: Readonly<Record<string, unknown>>;

export function getM21SyntheticChargeIntegrityScreen(screenId: string): Readonly<Record<string, unknown>> | undefined;
export function buildM21SyntheticChargeIntegrityReport(): Readonly<Record<string, unknown>>;
export function validateM21SyntheticChargeIntegritySlice(): Readonly<{
  ok: boolean;
  errors: readonly string[];
  report: Readonly<Record<string, unknown>>;
}>;

export default m21SyntheticChargeIntegrityScenario;
