import {
  getInfectionShieldScreenShell,
  infectionShieldRuntimeRoutes,
  infectionShieldShellCatalog,
  infectionShieldShellSafety
} from './infectionshield-shells.mjs';
import {
  syntheticClinicDayScenario,
  syntheticClinicDayWorkflowRoutes
} from './synthetic-clinic-day-readiness.mjs';

export const m14SyntheticInfectionShieldSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  connectedToClinicDayWorkflow: true,
  connectedClinicDayRouteCount: 40,
  routeCount: 5,
  productBehaviorImplemented: false,
  containsPhi: false,
  callsApi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  screensInfectionRisk: false,
  determinesDirectRooming: false,
  convertsVisitToTelehealth: false,
  assignsRooms: false,
  releasesRooms: false,
  createsCleaningTasks: false,
  verifiesRoomCleanState: false,
  startsContactTimeTimers: false,
  completesContactTime: false,
  confirmsPpeReadiness: false,
  updatesPpeInventory: false,
  recordsEquipmentCleaning: false,
  performsExposureReconstruction: false,
  calculatesExposureWindows: false,
  publishesExposureFindings: false,
  usesStaffLocationAnalytics: false,
  overridesInfectionControlPolicy: false,
  determinesClinicalAppropriateness: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsAiBehavior: false
});

export const m14SyntheticSafetyContexts = Object.freeze([
  Object.freeze({
    contextKey: 'safety-context-a',
    contextLabel: 'Synthetic Safety Context A',
    siteLabel: 'Reference Site 01',
    zoneLabel: 'Room Readiness Zone 1',
    ownerLabel: 'EVS / cleaning staff',
    readinessLabel: 'safety_yellow',
    dueWindowLabel: 'before first wave',
    blockerLabel: 'room_release_blocked_until_human_review',
    sourceLabel: 'room_clean_state_metadata_only',
    evidenceLabel: 'contact_time_label_pending',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    contextKey: 'safety-context-b',
    contextLabel: 'Synthetic Safety Context B',
    siteLabel: 'Reference Site 01',
    zoneLabel: 'PPE Readiness Zone 1',
    ownerLabel: 'MA Pod 2',
    readinessLabel: 'safety_red',
    dueWindowLabel: 'mid-morning',
    blockerLabel: 'ppe_requirement_review_required',
    sourceLabel: 'ppe_requirement_metadata_only',
    evidenceLabel: 'inventory_status_label_only',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    contextKey: 'safety-context-c',
    contextLabel: 'Synthetic Safety Context C',
    siteLabel: 'Reference Site 01',
    zoneLabel: 'Equipment Readiness Zone 1',
    ownerLabel: 'MA Pod 3',
    readinessLabel: 'safety_green',
    dueWindowLabel: 'midday',
    blockerLabel: 'equipment_clean_state_source_link_pending',
    sourceLabel: 'equipment_clean_state_metadata_only',
    evidenceLabel: 'source_link_review_required',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    contextKey: 'safety-context-d',
    contextLabel: 'Synthetic Safety Context D',
    siteLabel: 'Reference Site 01',
    zoneLabel: 'Exposure Review Zone 1',
    ownerLabel: 'infection-control lead',
    readinessLabel: 'safety_black',
    dueWindowLabel: 'afternoon',
    blockerLabel: 'exposure_review_requires_future_policy',
    sourceLabel: 'exposure_window_metadata_only',
    evidenceLabel: 'no_exposure_conclusion_rendered',
    auditRef: 'not_persisted'
  })
]);

export const m14SyntheticInfectionShieldScreens = Object.freeze([
  Object.freeze({
    screenId: 'M14-S01',
    route: '/app/m14/infectionshield-room-board',
    title: 'InfectionShield room board',
    eyebrow: 'Room safety readiness',
    subtitle: 'Review synthetic room-readiness blockers, contact-time labels, PPE labels, and human-review state before the clinic day starts.',
    primaryMetric: 'Room release boundary',
    boardLabel: 'Room readiness lanes',
    surfaceRows: Object.freeze([
      'room readiness label / no room release',
      'cleaning state label / no verification',
      'contact-time label / no timer',
      'direct-rooming label / no routing decision'
    ]),
    disabledActionLabels: Object.freeze([
      'release room disabled',
      'assign room disabled',
      'start contact-time timer disabled',
      'verify room clean disabled',
      'send arrival instruction disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M14-S02',
    route: '/app/m14/ppe-readiness-panel',
    title: 'PPE readiness panel',
    eyebrow: 'PPE safety readiness',
    subtitle: 'Surface synthetic PPE requirement labels and review needs without confirming readiness, updating inventory, or issuing instructions.',
    primaryMetric: 'PPE review boundary',
    boardLabel: 'PPE readiness lanes',
    surfaceRows: Object.freeze([
      'ppe requirement label / no confirmation',
      'inventory status label / no update',
      'role readiness label / no assignment',
      'exception label / human review required'
    ]),
    disabledActionLabels: Object.freeze([
      'confirm PPE readiness disabled',
      'update inventory disabled',
      'request exception disabled',
      'assign PPE task disabled',
      'send staff instruction disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M14-S03',
    route: '/app/m14/cleaning-task-board',
    title: 'Cleaning task board',
    eyebrow: 'Cleaning readiness',
    subtitle: 'Show synthetic cleaning-task status labels and source references while keeping task creation, completion, and audit writes disabled.',
    primaryMetric: 'Cleaning task boundary',
    boardLabel: 'Cleaning readiness lanes',
    surfaceRows: Object.freeze([
      'cleaning task label / no task creation',
      'owner label / no assignment',
      'contact-time label / no completion',
      'room state label / no verification'
    ]),
    disabledActionLabels: Object.freeze([
      'create cleaning task disabled',
      'complete cleaning disabled',
      'assign EVS task disabled',
      'save audit note disabled',
      'release room disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M14-S04',
    route: '/app/m14/exposure-reconstruction-graph',
    title: 'Exposure reconstruction graph',
    eyebrow: 'Exposure review boundary',
    subtitle: 'Preview synthetic exposure-review labels and source gaps without reconstructing exposures, calculating windows, or exporting findings.',
    primaryMetric: 'Exposure conclusion boundary',
    boardLabel: 'Exposure review lanes',
    surfaceRows: Object.freeze([
      'exposure window label / no calculation',
      'source freshness label / no conclusion',
      'review owner label / no investigation start',
      'export label / export disabled'
    ]),
    disabledActionLabels: Object.freeze([
      'calculate exposure window disabled',
      'start investigation disabled',
      'publish exposure finding disabled',
      'export evidence disabled',
      'create task from finding disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M14-S05',
    route: '/app/m14/equipment-contamination-queue',
    title: 'Equipment contamination queue',
    eyebrow: 'Equipment readiness',
    subtitle: 'Track synthetic equipment clean-state labels and blocked-room dependencies without recording cleaning or releasing equipment.',
    primaryMetric: 'Equipment release boundary',
    boardLabel: 'Equipment readiness lanes',
    surfaceRows: Object.freeze([
      'equipment clean-state label / no recording',
      'blocked-room dependency label / no release',
      'owner role label / no assignment',
      'source-link label / review required'
    ]),
    disabledActionLabels: Object.freeze([
      'record equipment cleaning disabled',
      'release equipment disabled',
      'block room disabled',
      'assign equipment task disabled',
      'save audit note disabled'
    ])
  })
]);

export const m14SyntheticInfectionShieldScenario = Object.freeze({
  scenarioId: 'M14_SYNTHETIC_INFECTIONSHIELD_SAFETY_SLICE',
  moduleId: 'M14',
  moduleName: infectionShieldShellCatalog.module?.name ?? 'AURA InfectionShield',
  routeCount: m14SyntheticInfectionShieldScreens.length,
  connectedClinicDayRouteCount: syntheticClinicDayWorkflowRoutes.length,
  clinicDayScenarioId: syntheticClinicDayScenario.scenarioId,
  siteLabel: 'Reference Site 01',
  operatingMode: 'synthetic_safety_review_only',
  auditRef: 'not_persisted',
  safetyContexts: m14SyntheticSafetyContexts,
  screens: m14SyntheticInfectionShieldScreens,
  disabledBehaviorLabels: Object.freeze([
    'no_infection_risk_screening',
    'no_direct_rooming_decision',
    'no_room_release',
    'no_cleaning_verification',
    'no_contact_timer',
    'no_ppe_confirmation',
    'no_exposure_reconstruction',
    'no_patient_instruction',
    'no_policy_override',
    'no_runtime_side_effects'
  ]),
  sourceArtifacts: Object.freeze([
    'docs/generated/spec-index.md#M14',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M14',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M14',
    'apps/web/src/infectionshield-shells.mjs',
    'SPEC_GAP-0960-m14-synthetic-infectionshield-safety-slice.md'
  ]),
  safety: m14SyntheticInfectionShieldSafety
});

export function getM14SyntheticInfectionShieldScreen(screenId) {
  return m14SyntheticInfectionShieldScreens.find((screen) => screen.screenId === screenId);
}

export function buildM14SyntheticInfectionShieldReport() {
  return Object.freeze({
    scenarioId: m14SyntheticInfectionShieldScenario.scenarioId,
    moduleId: 'M14',
    routeCount: m14SyntheticInfectionShieldScenario.routeCount,
    connectedClinicDayRouteCount: m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount,
    runtimeRouteCount: infectionShieldRuntimeRoutes.length,
    screenIds: Object.freeze(m14SyntheticInfectionShieldScreens.map((screen) => screen.screenId)),
    routes: Object.freeze(m14SyntheticInfectionShieldScreens.map((screen) => screen.route)),
    contextCount: m14SyntheticSafetyContexts.length,
    disabledBehaviorLabels: m14SyntheticInfectionShieldScenario.disabledBehaviorLabels,
    sourceArtifacts: m14SyntheticInfectionShieldScenario.sourceArtifacts,
    safety: m14SyntheticInfectionShieldSafety
  });
}

const forbiddenKeys = new Set([
  'address',
  'dateOfBirth',
  'dob',
  'email',
  'externalId',
  'firstName',
  'lastName',
  'memberId',
  'mrn',
  'patientName',
  'phone',
  'ssn',
  'token'
]);

function collectForbiddenKeys(value, path = '$', findings = []) {
  if (!value || typeof value !== 'object') return findings;
  for (const [key, nestedValue] of Object.entries(value)) {
    if (forbiddenKeys.has(key)) findings.push(`${path}.${key}`);
    collectForbiddenKeys(nestedValue, `${path}.${key}`, findings);
  }
  return findings;
}

export function validateM14SyntheticInfectionShieldSlice() {
  const missingScreens = m14SyntheticInfectionShieldScreens
    .filter((screen) => !getInfectionShieldScreenShell(screen.screenId))
    .map((screen) => screen.screenId);
  const missingRoutes = m14SyntheticInfectionShieldScreens
    .filter((screen) => !infectionShieldRuntimeRoutes.some((route) => route.route === screen.route))
    .map((screen) => screen.route);
  const enabledRuntimeFlags = Object.entries(m14SyntheticInfectionShieldSafety)
    .filter(([key, value]) => key !== 'syntheticDataOnly' && key !== 'browserVisibleProductSurface' && key !== 'connectedToClinicDayWorkflow' && key !== 'connectedClinicDayRouteCount' && key !== 'routeCount' && value !== false)
    .map(([key]) => key);
  const forbiddenFixtureKeys = collectForbiddenKeys(m14SyntheticInfectionShieldScenario);

  return Object.freeze({
    ok:
      missingScreens.length === 0 &&
      missingRoutes.length === 0 &&
      enabledRuntimeFlags.length === 0 &&
      forbiddenFixtureKeys.length === 0 &&
      infectionShieldShellSafety.productBehaviorImplemented === false &&
      m14SyntheticInfectionShieldScenario.routeCount === 5 &&
      m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount === 40,
    missingScreens: Object.freeze(missingScreens),
    missingRoutes: Object.freeze(missingRoutes),
    enabledRuntimeFlags: Object.freeze(enabledRuntimeFlags),
    forbiddenFixtureKeys: Object.freeze(forbiddenFixtureKeys),
    routeCount: m14SyntheticInfectionShieldScenario.routeCount,
    connectedClinicDayRouteCount: m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount,
    productBehaviorImplemented: m14SyntheticInfectionShieldSafety.productBehaviorImplemented
  });
}

export default m14SyntheticInfectionShieldScenario;
