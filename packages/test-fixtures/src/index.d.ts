import type { ModuleId } from '@aura/contracts';

export type SyntheticScenarioId =
  | 'awv-ippe-readiness'
  | 'tcm-transition-readiness'
  | 'chronic-follow-up-readiness'
  | 'telehealth-readiness'
  | 'respiratory-risk-direct-rooming'
  | 'procedure-visit-readiness'
  | 'rpm-setup-readiness'
  | 'non-autonomous-np-chart-review'
  | 'auth-denial-review'
  | 'dirty-room-block';

export type SyntheticFixtureKey =
  | 'reference_four_np_site'
  | 'medicare_advantage_value_based_payer'
  | 'supervised_np_chart_review'
  | 'patient_visit_readiness_graph';

export interface SyntheticFixtureSafety {
  readonly syntheticDataOnly: true;
  readonly productBehaviorImplemented: false;
  readonly containsPhi: false;
  readonly containsSecrets: false;
  readonly performsAuthorization: false;
  readonly performsValidation: false;
  readonly performsWorkflowRouting: false;
  readonly performsDatabaseAccess: false;
  readonly performsWriteback: false;
  readonly performsClinicalDecisioning: false;
  readonly performsBillingCodingOrClaimActions: false;
  readonly emitsEvents: false;
  readonly sendsPatientCommunications: false;
}

export interface SyntheticSourceTrace {
  readonly moduleIds: readonly string[];
  readonly backlogIds: readonly string[];
  readonly storyIds: readonly string[];
  readonly fixtureKeys?: readonly SyntheticFixtureKey[];
  readonly testFixtureKeys?: readonly SyntheticFixtureKey[];
}

export interface SyntheticActor {
  readonly actorId: string;
  readonly roleKey?: string;
  readonly autonomyStatus?: 'autonomous' | 'non_autonomous';
  readonly chartReviewRequired?: boolean;
  readonly assignedNpActorId?: string;
  readonly reviewScope?: string;
  readonly governanceScope?: string;
}

export interface ReferenceClinicFixture {
  readonly fixtureKey: 'reference_four_np_site';
  readonly label: string;
  readonly moduleIds: readonly ModuleId[];
  readonly defaultSlotMinutes: 30;
  readonly careModel: {
    readonly npLed: true;
    readonly primaryCareReferenceImplementation: true;
    readonly medicareAdvantageValueBasedDefault: true;
    readonly liveIntegrationEnabled: false;
  };
  readonly personnel: {
    readonly nursePractitioners: readonly SyntheticActor[];
    readonly medicalAssistants: readonly SyntheticActor[];
    readonly collaboratingPhysician: SyntheticActor;
    readonly medicalDirector: SyntheticActor;
  };
  readonly sourceTrace: SyntheticSourceTrace;
  readonly safety: SyntheticFixtureSafety;
}

export interface SyntheticPayerFixture {
  readonly fixtureKey: 'medicare_advantage_value_based_payer';
  readonly label: string;
  readonly moduleIds: readonly string[];
  readonly liveEligibilityEnabled: false;
  readonly liveClaimsEnabled: false;
  readonly finalBillingDecisionAllowed: false;
  readonly sourceTrace: SyntheticSourceTrace;
}

export interface SyntheticScenario {
  readonly scenarioId: SyntheticScenarioId;
  readonly label: string;
  readonly visitFamily: string;
  readonly fixturePatientId: string;
  readonly owningModuleIds: readonly string[];
  readonly requiredSourceBacklogIds: readonly string[];
  readonly requiredStoryIds: readonly string[];
  readonly expectedMetadataAssertions: readonly string[];
  readonly sourceTrace: SyntheticSourceTrace;
  readonly safety: SyntheticFixtureSafety;
}

export interface SyntheticFixtureCatalog {
  readonly sourceRefs: {
    readonly governingArtifacts: readonly string[];
    readonly moduleIds: readonly string[];
    readonly backlogIds: readonly string[];
    readonly storyIds: readonly string[];
    readonly fixtureKeys: readonly SyntheticFixtureKey[];
  };
  readonly safety: SyntheticFixtureSafety;
  readonly referenceClinic: ReferenceClinicFixture;
  readonly payerFixtures: readonly SyntheticPayerFixture[];
  readonly scenarios: readonly SyntheticScenario[];
  readonly fieldAllowlist: typeof referenceClinicFixtureFieldAllowlist;
  readonly scenarioCatalog: typeof referenceClinicScenarioCatalog;
  readonly privacyHygieneGate: typeof syntheticFixturePrivacyHygieneGate;
}

export const syntheticFixtureSafety: SyntheticFixtureSafety;
export const referenceClinicFixtureFieldAllowlist: Readonly<Record<string, unknown>>;
export const referenceClinic: ReferenceClinicFixture;
export const syntheticPayerFixtures: readonly SyntheticPayerFixture[];
export const syntheticScenarios: readonly SyntheticScenario[];
export const referenceClinicScenarioCatalog: Readonly<Record<string, unknown>>;
export const syntheticFixturePrivacyHygieneGate: Readonly<Record<string, unknown>>;
export const syntheticFixtureCatalog: SyntheticFixtureCatalog;
export const scenarioById: Readonly<Record<SyntheticScenarioId, SyntheticScenario>>;
export const scenariosByModule: Readonly<Record<string, readonly SyntheticScenario[]>>;

export function getSyntheticScenario(scenarioId: SyntheticScenarioId | string): SyntheticScenario | undefined;
export function getScenariosForModule(moduleId: ModuleId | string): readonly SyntheticScenario[];
export function getReferenceClinic(): ReferenceClinicFixture;
export function getFixtureTestReferences(moduleId: ModuleId | string): readonly unknown[];
export function getFixtureSourceHealth(): {
  readonly generatedSpecGaps: number;
  readonly productBehaviorImplemented: false;
  readonly referencedModuleCount: number;
  readonly referencedBacklogCount: number;
  readonly referencedTestCount: number;
};
export function validateFixtureSourceTrace(): {
  readonly ok: boolean;
  readonly missingModules: readonly string[];
  readonly missingBacklog: readonly string[];
};
export function validateSyntheticFixturePrivacyHygiene(): {
  readonly ok: boolean;
  readonly specGapId: 'SPEC_GAP-0071';
  readonly generatedSpecGaps: number;
  readonly forbiddenKeyViolations: readonly string[];
  readonly createsPatientFixtures: false;
  readonly persistsFixtures: false;
  readonly productBehaviorImplemented: false;
};

export default syntheticFixtureCatalog;
