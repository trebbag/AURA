import { frontDeskRuntimeRoutes, frontDeskShellSafety } from './frontdesk-shells.mjs';
import { m04SyntheticWorkScenario } from './m04-synthetic-work-slice.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';

export const m08SyntheticFrontDeskSafety = Object.freeze({
  ...frontDeskShellSafety,
  productUiFinalized: true,
  browserVisibleProductSurface: true,
  routeToRouteContextImplemented: true,
  verifiesIdentity: false,
  capturesConsent: false,
  checksEligibility: false,
  collectsPayment: false,
  performsFinancialCounseling: false,
  completesCheckIn: false,
  callsPayerSystems: false,
  callsIdentitySystems: false,
  createsTasks: false,
  routesWorkflows: false,
  productBehaviorImplemented: false
});

export const m08SyntheticFrontDeskScreens = Object.freeze(
  frontDeskRuntimeRoutes.map((route, index) =>
    Object.freeze({
      moduleId: 'M08',
      screenId: route.screenId,
      route: route.route,
      title: route.screenName,
      sequence: index + 1,
      productSurface: 'synthetic_frontdesk_arrival_readiness',
      sourceStatus: 'source_backed_route_runtime_disabled'
    })
  )
);

const screenPanels = Object.freeze({
  'M08-S01': Object.freeze({
    title: 'Front desk arrival cockpit',
    roleLabel: 'arrival readiness command view',
    rows: Object.freeze([
      'arrival pressure by due window',
      'identity and consent status labels',
      'eligibility and estimate readiness labels',
      'disabled check-in and patient-message controls'
    ])
  }),
  'M08-S02': Object.freeze({
    title: 'Identity and consent readiness',
    roleLabel: 'identity review without verification',
    rows: Object.freeze([
      'identity evidence label',
      'consent source label',
      'caregiver and ROI review placeholder',
      'verification action disabled'
    ])
  }),
  'M08-S03': Object.freeze({
    title: 'Eligibility exception review',
    roleLabel: 'payer exception labels without payer calls',
    rows: Object.freeze([
      'eligibility source freshness label',
      'coverage exception label',
      'estimate dependency label',
      'payer call and resolution actions disabled'
    ])
  }),
  'M08-S04': Object.freeze({
    title: 'Financial script boundary',
    roleLabel: 'draft-only financial conversation guardrails',
    rows: Object.freeze([
      'estimate readiness language label',
      'financial assistance routing label',
      'no collection pressure boundary',
      'patient-facing send action disabled'
    ])
  }),
  'M08-S05': Object.freeze({
    title: 'Check-in queue',
    roleLabel: 'queue visibility without check-in completion',
    rows: Object.freeze([
      'arrival queue status label',
      'front desk owner label',
      'visit timing pressure label',
      'complete check-in action disabled'
    ])
  })
});

export const m08SyntheticFrontDeskScenario = Object.freeze({
  scenarioId: 'm08-synthetic-frontdesk-vertical-slice',
  specGapId: 'SPEC_GAP-0965',
  siteLabel: 'Reference Site 01',
  moduleId: 'M08',
  routeCount: m08SyntheticFrontDeskScreens.length,
  sourcePreVisitScenarioId: m07SyntheticPreVisitScenario.scenarioId,
  linkedWorkScenarioId: m04SyntheticWorkScenario.scenarioId,
  visitRows: Object.freeze([
    Object.freeze({
      visitKey: 'frontdesk-visit-a',
      visitLabel: 'Synthetic Patient A',
      visitTypeLabel: 'AWV + vaccine readiness',
      arrivalWindowLabel: '08:00 arrival',
      ownerLabel: 'Front Desk Lead',
      identityStatusLabel: 'identity_review_ready',
      consentStatusLabel: 'consent_source_present',
      eligibilityStatusLabel: 'eligibility_review_needed',
      estimateStatusLabel: 'estimate_label_ready',
      formsStatusLabel: 'forms_packet_ready',
      interpreterStatusLabel: 'interpreter_not_needed_label',
      accommodationStatusLabel: 'mobility_support_not_flagged',
      infectionScreenLabel: 'infection_screen_standard_review',
      timingPressureLabel: 'on_time_arrival_window',
      scriptBoundaryLabel: 'respectful_estimate_language_only',
      readinessLabel: 'readiness_yellow',
      exceptionLabel: 'manual_review_required',
      sourceStatusLabel: 'source_metadata_only',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'frontdesk-visit-b',
      visitLabel: 'Synthetic Patient B',
      visitTypeLabel: 'TCM + labs readiness',
      arrivalWindowLabel: '08:40 arrival',
      ownerLabel: 'Front Desk 2',
      identityStatusLabel: 'identity_review_pending',
      consentStatusLabel: 'consent_source_pending',
      eligibilityStatusLabel: 'coverage_exception_label',
      estimateStatusLabel: 'estimate_dependency_open',
      formsStatusLabel: 'transition_forms_review_needed',
      interpreterStatusLabel: 'interpreter_need_not_flagged',
      accommodationStatusLabel: 'arrival_support_review_needed',
      infectionScreenLabel: 'respiratory_screen_review_label',
      timingPressureLabel: 'rooming_delay_risk',
      scriptBoundaryLabel: 'financial_counselor_routing_label',
      readinessLabel: 'readiness_red',
      exceptionLabel: 'front_desk_exception_watch',
      sourceStatusLabel: 'source_metadata_only',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'frontdesk-visit-c',
      visitLabel: 'Synthetic Patient C',
      visitTypeLabel: 'Chronic follow-up + RPM readiness',
      arrivalWindowLabel: '10:00 arrival',
      ownerLabel: 'Front Desk 3',
      identityStatusLabel: 'identity_review_ready',
      consentStatusLabel: 'consent_source_present',
      eligibilityStatusLabel: 'eligibility_label_ready',
      estimateStatusLabel: 'estimate_label_ready',
      formsStatusLabel: 'forms_packet_ready',
      interpreterStatusLabel: 'interpreter_not_needed_label',
      accommodationStatusLabel: 'accommodation_not_flagged',
      infectionScreenLabel: 'infection_screen_clear_label',
      timingPressureLabel: 'on_time_arrival_window',
      scriptBoundaryLabel: 'standard_arrival_language_label',
      readinessLabel: 'readiness_green',
      exceptionLabel: 'no_exception_label',
      sourceStatusLabel: 'source_metadata_only',
      auditRef: 'not_persisted'
    }),
    Object.freeze({
      visitKey: 'frontdesk-visit-d',
      visitLabel: 'Synthetic Patient D',
      visitTypeLabel: 'Preventive + E/M telehealth urgent/same-day readiness',
      arrivalWindowLabel: '13:30 arrival',
      ownerLabel: 'Front Desk 4',
      identityStatusLabel: 'telehealth_identity_review_needed',
      consentStatusLabel: 'consent_source_review_needed',
      eligibilityStatusLabel: 'eligibility_label_blocked',
      estimateStatusLabel: 'estimate_not_ready',
      formsStatusLabel: 'same_day_forms_incomplete',
      interpreterStatusLabel: 'communication_support_review_needed',
      accommodationStatusLabel: 'telehealth_support_review_needed',
      infectionScreenLabel: 'human_review_before_waiting_area',
      timingPressureLabel: 'urgent_same_day_pressure',
      scriptBoundaryLabel: 'no_collection_pressure_assistance_route',
      readinessLabel: 'readiness_black',
      exceptionLabel: 'human_review_required',
      sourceStatusLabel: 'source_metadata_only',
      auditRef: 'not_persisted'
    })
  ]),
  screenPanels,
  disabledActionLabels: Object.freeze([
    'verify identity disabled',
    'capture consent disabled',
    'run eligibility disabled',
    'resolve payer exception disabled',
    'send patient message disabled',
    'collect payment disabled',
    'complete check-in disabled',
    'route workflow disabled',
    'write audit note disabled',
    'writeback disabled'
  ]),
  statePack: Object.freeze([
    Object.freeze({ stateKey: 'loading', label: 'loading arrival labels only', behavior: 'show skeleton state without fetching arrival data' }),
    Object.freeze({ stateKey: 'empty', label: 'empty arrival queue label', behavior: 'show no arrival work without creating check-in records' }),
    Object.freeze({ stateKey: 'error', label: 'safe front-desk error label', behavior: 'show PHI-safe error without raw values' }),
    Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal sensitive data' }),
    Object.freeze({ stateKey: 'offline-degraded', label: 'degraded arrival label', behavior: 'show local synthetic labels only' }),
    Object.freeze({ stateKey: 'human-review-required', label: 'human review label', behavior: 'disable check-in, payment, message, and writeback actions' })
  ]),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M08',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M08',
    'apps/web/src/frontdesk-shells.mjs',
    'apps/web/src/m08-synthetic-frontdesk-slice.mjs',
    'docs/spec-gaps/SPEC_GAP-0965-ordered-vertical-slice-continuation.md'
  ]),
  safety: m08SyntheticFrontDeskSafety
});

const forbiddenSubstrings = Object.freeze([
  'mrn',
  'dob',
  'ssn',
  'address',
  'phone',
  'email',
  'memberId',
  'payerId',
  'claimId',
  'chartId',
  'diagnosis',
  'medication',
  'billingText',
  'payload',
  'token',
  'secret'
]);

export function getM08SyntheticFrontDeskScreen(screenId) {
  return m08SyntheticFrontDeskScreens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildM08SyntheticFrontDeskReport() {
  return Object.freeze({
    scenarioId: m08SyntheticFrontDeskScenario.scenarioId,
    moduleId: 'M08',
    routeCount: m08SyntheticFrontDeskScreens.length,
    visitCount: m08SyntheticFrontDeskScenario.visitRows.length,
    disabledActionCount: m08SyntheticFrontDeskScenario.disabledActionLabels.length,
    stateCount: m08SyntheticFrontDeskScenario.statePack.length,
    productBehaviorImplemented: m08SyntheticFrontDeskSafety.productBehaviorImplemented,
    callsApi: m08SyntheticFrontDeskSafety.callsApi,
    completesCheckIn: m08SyntheticFrontDeskSafety.completesCheckIn,
    checksEligibility: m08SyntheticFrontDeskSafety.checksEligibility,
    capturesConsent: m08SyntheticFrontDeskSafety.capturesConsent,
    collectsPayment: m08SyntheticFrontDeskSafety.collectsPayment
  });
}

export function validateM08SyntheticFrontDeskSlice() {
  const serialized = JSON.stringify(m08SyntheticFrontDeskScenario);
  const forbiddenHits = forbiddenSubstrings.filter((value) => serialized.includes(value));
  const flags = buildM08SyntheticFrontDeskReport();

  return Object.freeze({
    ok:
      m08SyntheticFrontDeskScreens.length === 5 &&
      m08SyntheticFrontDeskScenario.visitRows.length === 4 &&
      flags.productBehaviorImplemented === false &&
      flags.callsApi === false &&
      flags.completesCheckIn === false &&
      flags.checksEligibility === false &&
      flags.capturesConsent === false &&
      flags.collectsPayment === false &&
      forbiddenHits.length === 0,
    forbiddenHits,
    flags
  });
}
