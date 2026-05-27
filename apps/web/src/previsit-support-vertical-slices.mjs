import { accessRuntimeRoutes, accessShellSafety } from './access-shells.mjs';
import { authRuntimeRoutes, authShellSafety } from './auth-shells.mjs';
import { medicationSentinelRuntimeRoutes, medicationSentinelShellSafety } from './medication-sentinel-shells.mjs';
import { panelRuntimeRoutes, panelShellSafety } from './panel-shells.mjs';
import { recordsRuntimeRoutes, recordsShellSafety } from './records-shells.mjs';
import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';

const commonSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  callsApi: false,
  persistsData: false,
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
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

function screensFor(moduleId, routeSource, productSurface) {
  return Object.freeze(
    routeSource.map((route, index) =>
      Object.freeze({
        moduleId,
        screenId: route.screenId,
        route: route.route,
        title: route.screenName,
        sequence: index + 1,
        productSurface,
        sourceStatus: 'source_backed_route_runtime_disabled'
      })
    )
  );
}

const statePack = Object.freeze([
  Object.freeze({ stateKey: 'loading', label: 'loading source labels only', behavior: 'show skeleton state without fetching live data' }),
  Object.freeze({ stateKey: 'empty', label: 'empty review label', behavior: 'show no synthetic work without creating records' }),
  Object.freeze({ stateKey: 'error', label: 'safe degraded error label', behavior: 'show PHI-safe error without raw values' }),
  Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'do not enforce RBAC or reveal sensitive data' }),
  Object.freeze({ stateKey: 'offline-degraded', label: 'offline support label', behavior: 'show local synthetic labels only' }),
  Object.freeze({ stateKey: 'human-review-required', label: 'human review required', behavior: 'disable finalization, routing, writeback, and message actions' })
]);

const visitRows = Object.freeze(
  m07SyntheticPreVisitScenario.visits.map((visit, index) =>
    Object.freeze({
      visitKey: `support-${visit.visitKey}`,
      visitLabel: visit.visitLabel,
      visitTypeLabel: visit.visitTypeLabel,
      ownerLabel: visit.ownerLabel,
      readinessLabel: visit.readinessLabel,
      dueWindowLabel: index === 0 ? 'first wave' : index === 1 ? 'mid-morning' : index === 2 ? 'midday' : 'afternoon',
      sourceStatusLabel: 'source_metadata_only',
      auditRef: 'not_persisted',
      priorityLabel: index === 0 ? 'first_wave_review' : index === 1 ? 'exception_watch' : index === 2 ? 'routine_review' : 'human_review_required'
    })
  )
);

const moduleConfigs = Object.freeze({
  M05: Object.freeze({
    title: 'AURA Panel',
    productMarker: 'data-m05-product-ui-finalized',
    moduleFocus: 'panel risk, recall, no-show, outreach, and value-based opportunity labels',
    routeSource: panelRuntimeRoutes,
    safety: Object.freeze({
      ...panelShellSafety,
      ...commonSafety,
      calculatesPanelRisk: false,
      launchesCampaigns: false,
      sendsOutreach: false,
      segmentsNoShowRisk: false,
      createsRecallTasks: false,
      determinesValueBasedOpportunity: false
    }),
    disabledActionLabels: Object.freeze([
      'refresh panel disabled',
      'calculate panel risk disabled',
      'launch campaign disabled',
      'send outreach disabled',
      'create recall task disabled',
      'segment no-show risk disabled',
      'publish opportunity disabled',
      'write audit note disabled',
      'writeback disabled'
    ]),
    screenPanels: Object.freeze({
      'M05-S01': Object.freeze({ title: 'Panel risk registry', roleLabel: 'risk labels without calculation', rows: Object.freeze(['panel review label', 'risk tier label only', 'owner review label', 'risk calculation disabled']) }),
      'M05-S02': Object.freeze({ title: 'Outreach campaign builder', roleLabel: 'campaign draft boundary', rows: Object.freeze(['campaign source label', 'cohort label only', 'patient outreach disabled', 'campaign launch disabled']) }),
      'M05-S03': Object.freeze({ title: 'Recall gap board', roleLabel: 'recall labels without task creation', rows: Object.freeze(['recall gap label', 'owner label', 'due-window label', 'recall task creation disabled']) }),
      'M05-S04': Object.freeze({ title: 'No-show risk segmenter', roleLabel: 'no-show labels without prediction', rows: Object.freeze(['attendance risk label', 'schedule pressure label', 'intervention label disabled', 'segmentation disabled']) }),
      'M05-S05': Object.freeze({ title: 'Value-based opportunity explorer', roleLabel: 'opportunity labels without determination', rows: Object.freeze(['opportunity source label', 'contract context label', 'human review required', 'publish opportunity disabled']) })
    })
  }),
  M06: Object.freeze({
    title: 'AURA Access',
    productMarker: 'data-m06-product-ui-finalized',
    moduleFocus: 'schedule, capacity, visit-type, slot-template, and continuity labels',
    routeSource: accessRuntimeRoutes,
    safety: Object.freeze({
      ...accessShellSafety,
      ...commonSafety,
      requestsAppointments: false,
      reservesSlots: false,
      classifiesVisitTypes: false,
      simulatesCapacity: false,
      publishesSlotTemplates: false,
      changesProviderContinuity: false
    }),
    disabledActionLabels: Object.freeze([
      'request appointment disabled',
      'reserve slot disabled',
      'classify visit type disabled',
      'run capacity simulator disabled',
      'publish slot template disabled',
      'change continuity map disabled',
      'send patient message disabled',
      'write audit note disabled',
      'writeback disabled'
    ]),
    screenPanels: Object.freeze({
      'M06-S01': Object.freeze({ title: 'Smart schedule board', roleLabel: 'schedule readiness without booking', rows: Object.freeze(['schedule pressure label', 'visit timing label', 'slot readiness label', 'appointment request disabled']) }),
      'M06-S02': Object.freeze({ title: 'Capacity simulator', roleLabel: 'capacity labels without simulation', rows: Object.freeze(['capacity pressure label', 'provider pod label', 'MA pod label', 'simulator execution disabled']) }),
      'M06-S03': Object.freeze({ title: 'Visit-type classifier', roleLabel: 'visit-type labels without classification', rows: Object.freeze(['visit type source label', 'service mix label', 'human review needed', 'classifier disabled']) }),
      'M06-S04': Object.freeze({ title: 'Slot template studio', roleLabel: 'template draft boundary', rows: Object.freeze(['slot pattern label', 'template draft label', 'approval needed label', 'publish disabled']) }),
      'M06-S05': Object.freeze({ title: 'Provider-MA continuity map', roleLabel: 'continuity labels without assignment', rows: Object.freeze(['NP pod label', 'MA pod label', 'continuity review label', 'assignment update disabled']) })
    })
  }),
  M09: Object.freeze({
    title: 'AURA Records',
    productMarker: 'data-m09-product-ui-finalized',
    moduleFocus: 'records retrieval, ADT, missing data, outside document, and source provenance labels',
    routeSource: recordsRuntimeRoutes,
    safety: Object.freeze({
      ...recordsShellSafety,
      ...commonSafety,
      requestsExternalRecords: false,
      receivesRecords: false,
      consumesAdtFeeds: false,
      summarizesDocuments: false,
      createsMissingDataTasks: false,
      validatesSourceProvenance: false
    }),
    disabledActionLabels: Object.freeze([
      'request external records disabled',
      'receive record disabled',
      'consume ADT feed disabled',
      'summarize document disabled',
      'create missing-data task disabled',
      'validate source provenance disabled',
      'write audit note disabled',
      'writeback disabled'
    ]),
    screenPanels: Object.freeze({
      'M09-S01': Object.freeze({ title: 'Records retrieval workbench', roleLabel: 'records labels without retrieval', rows: Object.freeze(['outside record source label', 'retrieval readiness label', 'owner label', 'external request disabled']) }),
      'M09-S02': Object.freeze({ title: 'ADT event feed', roleLabel: 'ADT labels without feed consumption', rows: Object.freeze(['ADT source label', 'event freshness label', 'review required label', 'feed consumption disabled']) }),
      'M09-S03': Object.freeze({ title: 'Outside document summarizer', roleLabel: 'document labels without summarization', rows: Object.freeze(['document source label', 'summarization boundary label', 'human review required', 'AI summary disabled']) }),
      'M09-S04': Object.freeze({ title: 'Missing data queue', roleLabel: 'missing-data labels without task creation', rows: Object.freeze(['missing source label', 'owner label', 'due-window label', 'task creation disabled']) }),
      'M09-S05': Object.freeze({ title: 'Source provenance viewer', roleLabel: 'provenance labels without validation', rows: Object.freeze(['source system label', 'freshness label', 'confidence label only', 'provenance validation disabled']) })
    })
  }),
  M10: Object.freeze({
    title: 'AURA Medication Sentinel',
    productMarker: 'data-m10-product-ui-finalized',
    moduleFocus: 'medication review, fill-history, formulary, PDMP, and refill synchronization labels',
    routeSource: medicationSentinelRuntimeRoutes,
    safety: Object.freeze({
      ...medicationSentinelShellSafety,
      ...commonSafety,
      reconcilesMedications: false,
      interpretsFillHistory: false,
      detectsFormularyBarriers: false,
      queriesPdmp: false,
      synchronizesRefills: false,
      placesOrders: false
    }),
    disabledActionLabels: Object.freeze([
      'reconcile medications disabled',
      'interpret fill history disabled',
      'detect formulary barrier disabled',
      'query PDMP disabled',
      'synchronize refill disabled',
      'place order disabled',
      'send pharmacy message disabled',
      'write audit note disabled',
      'writeback disabled'
    ]),
    screenPanels: Object.freeze({
      'M10-S01': Object.freeze({ title: 'Medication review workbench', roleLabel: 'medication labels without reconciliation', rows: Object.freeze(['medication freshness label', 'review owner label', 'source label', 'reconciliation disabled']) }),
      'M10-S02': Object.freeze({ title: 'Fill history timeline', roleLabel: 'fill-history labels without interpretation', rows: Object.freeze(['fill source label', 'freshness label', 'gap label only', 'interpretation disabled']) }),
      'M10-S03': Object.freeze({ title: 'Formulary barrier queue', roleLabel: 'formulary labels without payer action', rows: Object.freeze(['barrier source label', 'payer review label', 'human review required', 'barrier detection disabled']) }),
      'M10-S04': Object.freeze({ title: 'PDMP workflow tracker', roleLabel: 'PDMP labels without query', rows: Object.freeze(['PDMP review label', 'source unavailable label', 'safety boundary label', 'PDMP query disabled']) }),
      'M10-S05': Object.freeze({ title: 'Refill synchronization panel', roleLabel: 'refill labels without synchronization', rows: Object.freeze(['refill readiness label', 'pharmacy source label', 'NP review needed', 'refill synchronization disabled']) })
    })
  }),
  M12: Object.freeze({
    title: 'AURA Auth',
    productMarker: 'data-m12-product-ui-finalized',
    moduleFocus: 'payer rules, authorization, referral, medical-necessity, and denial-prevention labels',
    routeSource: authRuntimeRoutes,
    safety: Object.freeze({
      ...authShellSafety,
      ...commonSafety,
      evaluatesPayerRules: false,
      createsAuthorizations: false,
      tracksReferrals: false,
      determinesMedicalNecessity: false,
      preventsDenials: false,
      submitsPayerRequests: false
    }),
    disabledActionLabels: Object.freeze([
      'evaluate payer rule disabled',
      'create authorization disabled',
      'submit payer request disabled',
      'track referral disabled',
      'check medical necessity disabled',
      'prevent denial disabled',
      'write audit note disabled',
      'writeback disabled'
    ]),
    screenPanels: Object.freeze({
      'M12-S01': Object.freeze({ title: 'Payer rules library', roleLabel: 'payer-rule labels without evaluation', rows: Object.freeze(['payer rule source label', 'coverage context label', 'human review required', 'rule evaluation disabled']) }),
      'M12-S02': Object.freeze({ title: 'Authorization workbench', roleLabel: 'authorization labels without submission', rows: Object.freeze(['auth required label', 'source label', 'owner label', 'payer request disabled']) }),
      'M12-S03': Object.freeze({ title: 'Referral tracker', roleLabel: 'referral labels without tracking', rows: Object.freeze(['referral source label', 'status label only', 'owner label', 'tracking update disabled']) }),
      'M12-S04': Object.freeze({ title: 'Medical necessity checker', roleLabel: 'medical-necessity labels without determination', rows: Object.freeze(['necessity risk label', 'evidence label only', 'human review required', 'medical necessity decision disabled']) }),
      'M12-S05': Object.freeze({ title: 'Denial prevention queue', roleLabel: 'denial-prevention labels without payer action', rows: Object.freeze(['denial risk label', 'prevention label only', 'owner review label', 'payer action disabled']) })
    })
  })
});

function makeScenario(moduleId) {
  const config = moduleConfigs[moduleId];
  const screens = screensFor(moduleId, config.routeSource, `synthetic_${moduleId.toLowerCase()}_previsit_support`);

  return Object.freeze({
    scenarioId: `${moduleId.toLowerCase()}-synthetic-previsit-support-vertical-slice`,
    specGapId: 'SPEC_GAP-0967',
    moduleId,
    title: config.title,
    productMarker: config.productMarker,
    moduleFocus: config.moduleFocus,
    siteLabel: m07SyntheticPreVisitScenario.siteLabel,
    sourcePreVisitScenarioId: m07SyntheticPreVisitScenario.scenarioId,
    routeCount: screens.length,
    screens,
    visitRows,
    screenPanels: config.screenPanels,
    disabledActionLabels: config.disabledActionLabels,
    statePack,
    sourceArtifacts: Object.freeze([
      'AGENTS.md',
      `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#${moduleId}`,
      `docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#${moduleId}`,
      'apps/web/src/m07-synthetic-previsit-slice.mjs',
      'apps/web/src/previsit-support-vertical-slices.mjs',
      'docs/spec-gaps/SPEC_GAP-0967-previsit-support-vertical-slices.md'
    ]),
    safety: config.safety
  });
}

export const m05SyntheticPanelScenario = makeScenario('M05');
export const m06SyntheticAccessScenario = makeScenario('M06');
export const m09SyntheticRecordsScenario = makeScenario('M09');
export const m10SyntheticMedicationSentinelScenario = makeScenario('M10');
export const m12SyntheticAuthScenario = makeScenario('M12');

export const previsitSupportVerticalSliceScenarios = Object.freeze([
  m05SyntheticPanelScenario,
  m06SyntheticAccessScenario,
  m09SyntheticRecordsScenario,
  m10SyntheticMedicationSentinelScenario,
  m12SyntheticAuthScenario
]);

const scenariosByModuleId = new Map(previsitSupportVerticalSliceScenarios.map((scenario) => [scenario.moduleId, scenario]));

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
  'diagnosisText',
  'medicationText',
  'billingText',
  'payload',
  'token',
  'secret'
]);

export function getPreVisitSupportVerticalSliceScenario(moduleId) {
  return scenariosByModuleId.get(moduleId) ?? null;
}

export function getPreVisitSupportVerticalSliceScreen(moduleId, screenId) {
  return getPreVisitSupportVerticalSliceScenario(moduleId)?.screens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildPreVisitSupportVerticalSlicesReport() {
  const routeCount = previsitSupportVerticalSliceScenarios.reduce((count, scenario) => count + scenario.routeCount, 0);
  const serialized = JSON.stringify(previsitSupportVerticalSliceScenarios);

  return Object.freeze({
    scenarioIds: Object.freeze(previsitSupportVerticalSliceScenarios.map((scenario) => scenario.scenarioId)),
    specGapId: 'SPEC_GAP-0967',
    moduleCount: previsitSupportVerticalSliceScenarios.length,
    routeCount,
    visitCount: visitRows.length,
    productBehaviorImplemented: false,
    callsApi: false,
    performsWorkflowRouting: false,
    performsBillingCodingOrClaimActions: false,
    performsClinicalDecisioning: false,
    forbiddenHits: Object.freeze(forbiddenSubstrings.filter((value) => serialized.includes(value)))
  });
}

export function validatePreVisitSupportVerticalSlices() {
  const report = buildPreVisitSupportVerticalSlicesReport();
  const errors = [];

  if (report.moduleCount !== 5) errors.push('PreVisit support vertical slices must cover five modules');
  if (report.routeCount !== 25) errors.push('PreVisit support vertical slices must cover twenty-five source-backed routes');
  if (report.visitCount !== 4) errors.push('PreVisit support vertical slices must reuse four synthetic visit labels');
  if (report.forbiddenHits.length !== 0) errors.push(`PreVisit support scenarios include forbidden labels: ${report.forbiddenHits.join(', ')}`);

  for (const scenario of previsitSupportVerticalSliceScenarios) {
    if (scenario.routeCount !== 5) errors.push(`${scenario.moduleId} must expose five source-backed routes`);
    if (scenario.safety.productUiFinalized !== true) errors.push(`${scenario.moduleId} product UI must be finalized`);
    for (const [key, value] of Object.entries(scenario.safety)) {
      if (
        key === 'syntheticDataOnly' ||
        key === 'browserVisibleProductSurface' ||
        key === 'routeToRouteContextImplemented' ||
        key === 'productUiFinalized' ||
        key === 'runtimeAppImplemented' ||
        key === 'runtimeShellImplemented'
      ) {
        continue;
      }
      if (value !== false) errors.push(`${scenario.moduleId}.${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
