import { m07SyntheticPreVisitHandoffPreview, m07SyntheticPreVisitSliceSafety } from './m07-synthetic-previsit-slice.mjs';

export const m16M17SyntheticWorkflowSafety = Object.freeze({
  ...m07SyntheticPreVisitSliceSafety,
  recordsVitals: false,
  performsScreening: false,
  performsStandingOrders: false,
  performsTelehealthPreRooming: false,
  performsRoomingCompletion: false,
  performsRedFlagTriage: false,
  finalizesHandoff: false,
  performsNpDecisionSupport: false,
  acknowledgesDecisionPrompts: false,
  completesEncounterSupport: false,
  routesSupervisionReviews: false,
  completesChartReviews: false,
  performsMedicalDirectorReview: false
});

const sourceArtifacts = Object.freeze([
  'AGENTS.md',
  'docs/generated/spec-index.md',
  'docs/design-handoff/route-map.md',
  'docs/design-handoff/screen-inventory.md',
  'docs/spec-gaps/SPEC_GAP-0927-m16-synthetic-rooming-workbench-activation.md',
  'docs/spec-gaps/SPEC_GAP-0937-m17-readonly-np-cockpit-activation.md',
  'apps/web/src/m07-synthetic-previsit-slice.mjs',
  'apps/web/src/rooming-shells.mjs',
  'apps/web/src/np-cockpit-shells.mjs'
]);

export const m16SyntheticRoomingScreens = Object.freeze([
  Object.freeze({
    screenId: 'M16-S01',
    route: '/app/m16/ma-rooming-cockpit',
    workbenchRole: 'rooming_command_center',
    title: 'MA rooming cockpit',
    summaryLabel: 'Synthetic rooming queue',
    primaryPanelTitle: 'Rooming readiness command view',
    panelRows: Object.freeze([
      'Agenda confirmation label pending human review',
      'Rooming prep ownership labels grouped by role',
      'Safety escalation labels visible but non-executable'
    ])
  }),
  Object.freeze({
    screenId: 'M16-S02',
    route: '/app/m16/telehealth-pre-rooming-panel',
    workbenchRole: 'telehealth_pre_rooming_review',
    title: 'Telehealth pre-rooming panel',
    summaryLabel: 'Synthetic telehealth readiness',
    primaryPanelTitle: 'Telehealth readiness labels',
    panelRows: Object.freeze([
      'Identity and location checks are future labels only',
      'Emergency backup and privacy labels require human review',
      'Technology readiness is local metadata only'
    ])
  }),
  Object.freeze({
    screenId: 'M16-S03',
    route: '/app/m16/vitals-protocol-assistant',
    workbenchRole: 'vitals_protocol_preview',
    title: 'Vitals protocol assistant',
    summaryLabel: 'Synthetic vitals protocol preview',
    primaryPanelTitle: 'Vitals protocol labels',
    panelRows: Object.freeze([
      'Repeat measurement protocol is represented as metadata only',
      'Home reading labels are not entered, stored, or interpreted',
      'Clinical escalation labels require future human-reviewed workflow'
    ])
  }),
  Object.freeze({
    screenId: 'M16-S04',
    route: '/app/m16/standing-order-panel',
    workbenchRole: 'standing_order_preview',
    title: 'Standing order panel',
    summaryLabel: 'Synthetic standing-order readiness',
    primaryPanelTitle: 'Standing-order safety labels',
    panelRows: Object.freeze([
      'Eligibility labels are not evaluated',
      'Order suggestion labels are not placed or routed',
      'Specimen and vaccine labels remain disabled metadata'
    ])
  }),
  Object.freeze({
    screenId: 'M16-S05',
    route: '/app/m16/final-handoff-screen',
    workbenchRole: 'handoff_bridge_receiver',
    title: 'Final handoff screen',
    summaryLabel: 'Read-only M07 handoff bridge',
    primaryPanelTitle: 'Synthetic handoff receiver',
    panelRows: Object.freeze([
      'Draft M07 handoff is visible as source-linked labels',
      'Rooming completion and handoff finalization remain disabled',
      'Writeback, audit persistence, and patient messaging remain blocked'
    ])
  })
]);

export const m17SyntheticNpCockpitScreens = Object.freeze([
  Object.freeze({
    screenId: 'M17-S01',
    route: '/app/m17/np-decision-cockpit',
    workbenchRole: 'np_readonly_command_center',
    title: 'NP Decision Cockpit',
    summaryLabel: 'Synthetic NP encounter readiness',
    primaryPanelTitle: 'Read-only NP cockpit command view',
    panelRows: Object.freeze([
      'M07 and M16 readiness labels are visible for review only',
      'Decision support is not active',
      'Clinical plan, orders, coding, and billing actions are disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M17-S02',
    route: '/app/m17/clinical-agenda-panel',
    workbenchRole: 'clinical_agenda_preview',
    title: 'Clinical agenda panel',
    summaryLabel: 'Synthetic agenda labels',
    primaryPanelTitle: 'Agenda labels requiring NP review',
    panelRows: Object.freeze([
      'Agenda sections are labels, not clinical findings',
      'No diagnosis, medication, order, or plan text is generated',
      'Human review remains required before future documentation use'
    ])
  }),
  Object.freeze({
    screenId: 'M17-S03',
    route: '/app/m17/decision-required-list',
    workbenchRole: 'decision_required_preview',
    title: 'Decision-required list',
    summaryLabel: 'Synthetic decision-needed queue',
    primaryPanelTitle: 'Decision-needed labels',
    panelRows: Object.freeze([
      'Decision-needed rows are source labels only',
      'Prompt acknowledgement remains disabled',
      'Encounter support completion remains disabled'
    ])
  }),
  Object.freeze({
    screenId: 'M17-S04',
    route: '/app/m17/source-linked-handoff-viewer',
    workbenchRole: 'handoff_bridge_viewer',
    title: 'Source-linked handoff viewer',
    summaryLabel: 'Read-only M07 handoff bridge',
    primaryPanelTitle: 'Synthetic handoff viewer',
    panelRows: Object.freeze([
      'Draft M07 handoff is visible as source-linked labels',
      'Handoff acknowledgement and decision support remain disabled',
      'Writeback, audit persistence, and workflow routing remain blocked'
    ])
  }),
  Object.freeze({
    screenId: 'M17-S05',
    route: '/app/m17/supervision-review-queue',
    workbenchRole: 'supervision_review_preview',
    title: 'Supervision review queue',
    summaryLabel: 'Synthetic supervision labels',
    primaryPanelTitle: 'Supervision review labels',
    panelRows: Object.freeze([
      'Supervision rows are static review labels only',
      'Chart review completion is not active',
      'Medical-director review remains future human-reviewed behavior'
    ])
  })
]);

export const m16SyntheticRoomingWorkbench = Object.freeze({
  workbenchId: 'm16-synthetic-rooming-workbench',
  specGapRange: 'SPEC_GAP-0927-through-SPEC_GAP-0936',
  moduleId: 'M16',
  sourceArtifacts,
  screens: m16SyntheticRoomingScreens,
  visitRows: m07SyntheticPreVisitHandoffPreview.visitSummaries,
  roomingSections: Object.freeze([
    Object.freeze({
      sectionId: 'rooming_readiness',
      title: 'Rooming readiness labels',
      rows: Object.freeze(['agenda_label_review', 'source_link_review', 'safety_boundary_review'])
    }),
    Object.freeze({
      sectionId: 'telehealth_readiness',
      title: 'Telehealth readiness labels',
      rows: Object.freeze(['identity_label_future', 'location_label_future', 'privacy_label_future'])
    }),
    Object.freeze({
      sectionId: 'vitals_protocol',
      title: 'Vitals protocol labels',
      rows: Object.freeze(['repeat_measurement_label', 'home_reading_label', 'escalation_label'])
    }),
    Object.freeze({
      sectionId: 'standing_order_safety',
      title: 'Standing-order safety labels',
      rows: Object.freeze(['eligibility_label_not_evaluated', 'order_label_disabled', 'specimen_label_disabled'])
    })
  ]),
  disabledActionLabels: Object.freeze([
    'complete rooming disabled',
    'record vitals disabled',
    'perform screening disabled',
    'execute standing order disabled',
    'verify telehealth identity disabled',
    'triage red flag disabled',
    'finalize handoff disabled',
    'writeback disabled',
    'audit persistence disabled',
    'patient message disabled'
  ]),
  safety: m16M17SyntheticWorkflowSafety
});

export const m17SyntheticNpCockpitReadOnlyWorkbench = Object.freeze({
  workbenchId: 'm17-readonly-np-cockpit-workbench',
  specGapRange: 'SPEC_GAP-0937-through-SPEC_GAP-0946',
  moduleId: 'M17',
  sourceArtifacts,
  screens: m17SyntheticNpCockpitScreens,
  visitRows: m07SyntheticPreVisitHandoffPreview.visitSummaries,
  cockpitSections: Object.freeze([
    Object.freeze({
      sectionId: 'np_readiness_context',
      title: 'NP readiness context labels',
      rows: Object.freeze(['handoff_ready_label', 'source_link_review', 'human_review_required'])
    }),
    Object.freeze({
      sectionId: 'agenda_preview',
      title: 'Agenda preview labels',
      rows: Object.freeze(['agenda_label_only', 'no_clinical_free_text', 'no_ai_output'])
    }),
    Object.freeze({
      sectionId: 'decision_needed',
      title: 'Decision-needed labels',
      rows: Object.freeze(['decision_label_only', 'prompt_acknowledgement_disabled', 'encounter_support_disabled'])
    }),
    Object.freeze({
      sectionId: 'supervision_preview',
      title: 'Supervision preview labels',
      rows: Object.freeze(['supervision_label_only', 'chart_review_disabled', 'medical_director_review_disabled'])
    })
  ]),
  disabledActionLabels: Object.freeze([
    'NP decision support disabled',
    'acknowledge prompt disabled',
    'complete encounter support disabled',
    'complete chart review disabled',
    'route supervision review disabled',
    'medical director review disabled',
    'place order disabled',
    'finalize coding disabled',
    'writeback disabled',
    'audit persistence disabled'
  ]),
  safety: m16M17SyntheticWorkflowSafety
});

const forbiddenSubstrings = Object.freeze([
  'patientName',
  'firstName',
  'lastName',
  'mrn',
  'dateOfBirth',
  'dob',
  'ssn',
  'phone',
  'email',
  'address',
  'externalId',
  'payerId',
  'memberId',
  'claimId',
  'diagnosisText',
  'medicationText',
  'billingText',
  'clinicalText',
  'aiOutput',
  'payloadSnippet',
  'secret',
  'token'
]);

function forbiddenMatchesFor(value) {
  const serialized = JSON.stringify(value).toLowerCase();
  return Object.freeze(forbiddenSubstrings.filter((substring) => serialized.includes(substring.toLowerCase())));
}

export function getM16SyntheticRoomingScreen(screenId) {
  return m16SyntheticRoomingScreens.find((screen) => screen.screenId === screenId);
}

export function getM17SyntheticNpCockpitScreen(screenId) {
  return m17SyntheticNpCockpitScreens.find((screen) => screen.screenId === screenId);
}

export function buildM16SyntheticRoomingWorkbenchReport() {
  return Object.freeze({
    workbenchId: m16SyntheticRoomingWorkbench.workbenchId,
    moduleId: 'M16',
    screenCount: m16SyntheticRoomingWorkbench.screens.length,
    visitRowCount: m16SyntheticRoomingWorkbench.visitRows.length,
    roomingSectionCount: m16SyntheticRoomingWorkbench.roomingSections.length,
    disabledActionCount: m16SyntheticRoomingWorkbench.disabledActionLabels.length,
    forbiddenMatches: forbiddenMatchesFor(m16SyntheticRoomingWorkbench),
    productBehaviorImplemented: m16M17SyntheticWorkflowSafety.productBehaviorImplemented,
    callsApi: m16M17SyntheticWorkflowSafety.callsApi,
    persistsAuditRecords: m16M17SyntheticWorkflowSafety.persistsAuditRecords,
    performsDatabaseAccess: m16M17SyntheticWorkflowSafety.performsDatabaseAccess,
    emitsEvents: m16M17SyntheticWorkflowSafety.emitsEvents,
    performsWorkflowRouting: m16M17SyntheticWorkflowSafety.performsWorkflowRouting,
    performsWriteback: m16M17SyntheticWorkflowSafety.performsWriteback,
    sendsPatientCommunications: m16M17SyntheticWorkflowSafety.sendsPatientCommunications,
    recordsVitals: m16M17SyntheticWorkflowSafety.recordsVitals,
    performsScreening: m16M17SyntheticWorkflowSafety.performsScreening,
    performsStandingOrders: m16M17SyntheticWorkflowSafety.performsStandingOrders,
    performsTelehealthPreRooming: m16M17SyntheticWorkflowSafety.performsTelehealthPreRooming,
    performsRoomingCompletion: m16M17SyntheticWorkflowSafety.performsRoomingCompletion,
    finalizesHandoff: m16M17SyntheticWorkflowSafety.finalizesHandoff
  });
}

export function buildM17SyntheticNpCockpitReadOnlyReport() {
  return Object.freeze({
    workbenchId: m17SyntheticNpCockpitReadOnlyWorkbench.workbenchId,
    moduleId: 'M17',
    screenCount: m17SyntheticNpCockpitReadOnlyWorkbench.screens.length,
    visitRowCount: m17SyntheticNpCockpitReadOnlyWorkbench.visitRows.length,
    cockpitSectionCount: m17SyntheticNpCockpitReadOnlyWorkbench.cockpitSections.length,
    disabledActionCount: m17SyntheticNpCockpitReadOnlyWorkbench.disabledActionLabels.length,
    forbiddenMatches: forbiddenMatchesFor(m17SyntheticNpCockpitReadOnlyWorkbench),
    productBehaviorImplemented: m16M17SyntheticWorkflowSafety.productBehaviorImplemented,
    callsApi: m16M17SyntheticWorkflowSafety.callsApi,
    persistsAuditRecords: m16M17SyntheticWorkflowSafety.persistsAuditRecords,
    performsDatabaseAccess: m16M17SyntheticWorkflowSafety.performsDatabaseAccess,
    emitsEvents: m16M17SyntheticWorkflowSafety.emitsEvents,
    performsWorkflowRouting: m16M17SyntheticWorkflowSafety.performsWorkflowRouting,
    performsWriteback: m16M17SyntheticWorkflowSafety.performsWriteback,
    sendsPatientCommunications: m16M17SyntheticWorkflowSafety.sendsPatientCommunications,
    performsClinicalDecisioning: m16M17SyntheticWorkflowSafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: m16M17SyntheticWorkflowSafety.performsBillingCodingOrClaimActions,
    performsNpDecisionSupport: m16M17SyntheticWorkflowSafety.performsNpDecisionSupport,
    acknowledgesDecisionPrompts: m16M17SyntheticWorkflowSafety.acknowledgesDecisionPrompts,
    completesEncounterSupport: m16M17SyntheticWorkflowSafety.completesEncounterSupport,
    routesSupervisionReviews: m16M17SyntheticWorkflowSafety.routesSupervisionReviews,
    completesChartReviews: m16M17SyntheticWorkflowSafety.completesChartReviews,
    performsMedicalDirectorReview: m16M17SyntheticWorkflowSafety.performsMedicalDirectorReview
  });
}

export function validateM16SyntheticRoomingWorkbench() {
  const report = buildM16SyntheticRoomingWorkbenchReport();
  const errors = [];

  if (report.screenCount !== 5) errors.push('M16 synthetic rooming workbench must cover five M16 screens');
  if (report.visitRowCount !== 4) errors.push('M16 synthetic rooming workbench must reuse four synthetic visit rows');
  if (report.roomingSectionCount < 4) errors.push('M16 synthetic rooming workbench must include rooming, telehealth, vitals, and standing-order sections');
  if (report.disabledActionCount < 8) errors.push('M16 synthetic rooming workbench must keep high-risk actions disabled');
  if (report.forbiddenMatches.length !== 0) errors.push(`M16 synthetic rooming workbench includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m16M17SyntheticWorkflowSafety)) {
    if (key === 'syntheticDataOnly' || key === 'localSyntheticWorkflowImplemented' || key === 'productUiRecoveryImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'traceabilityPrimarySurface') {
      if (value !== false) errors.push(`${key} must remain false`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}

export function validateM17SyntheticNpCockpitReadOnlyWorkbench() {
  const report = buildM17SyntheticNpCockpitReadOnlyReport();
  const errors = [];

  if (report.screenCount !== 5) errors.push('M17 read-only NP Cockpit workbench must cover five M17 screens');
  if (report.visitRowCount !== 4) errors.push('M17 read-only NP Cockpit workbench must reuse four synthetic visit rows');
  if (report.cockpitSectionCount < 4) errors.push('M17 read-only NP Cockpit workbench must include readiness, agenda, decision, and supervision sections');
  if (report.disabledActionCount < 8) errors.push('M17 read-only NP Cockpit workbench must keep high-risk actions disabled');
  if (report.forbiddenMatches.length !== 0) errors.push(`M17 read-only NP Cockpit workbench includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m16M17SyntheticWorkflowSafety)) {
    if (key === 'syntheticDataOnly' || key === 'localSyntheticWorkflowImplemented' || key === 'productUiRecoveryImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'traceabilityPrimarySurface') {
      if (value !== false) errors.push(`${key} must remain false`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({ ok: errors.length === 0, errors: Object.freeze(errors), report });
}
