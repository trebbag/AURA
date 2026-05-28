'use client';

import { useMemo, useReducer } from 'react';

export const syntheticIntegrateRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  performsAiBehavior: false,
  callsFhirApis: false,
  processesHl7Messages: false,
  processesX12Transactions: false,
  callsRtlsAdapters: false,
  replaysDeadLetters: false,
  performsEhrWriteback: false,
  usesCredentials: false,
  updatesIntegrationConnections: false,
  updatesAdapters: false,
  updatesMappingProfiles: false,
  updatesWebhookSubscriptions: false,
  productBehaviorImplemented: false
});

const integrateRows = Object.freeze([
  Object.freeze({
    integrateKey: 'integrate-package-a',
    packageLabel: 'Synthetic Integration Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Integration hub review',
    ownerLabel: 'Integration Lead',
    laneLabel: 'integration_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    connectionLabel: 'connection metadata display label',
    adapterLabel: 'adapter readiness display label',
    mappingProfileLabel: 'mapping profile review label',
    fhirLabel: 'FHIR API calls blocked label',
    hl7Label: 'HL7 message processing blocked label',
    x12Label: 'X12 transaction processing blocked label',
    rtlsLabel: 'RTLS adapter calls blocked label',
    webhookLabel: 'webhook subscription display label',
    syncJobLabel: 'sync job display-only label',
    deadLetterLabel: 'dead-letter replay blocked label',
    errorLabel: 'integration error review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    integrateKey: 'integrate-package-b',
    packageLabel: 'Synthetic Integration Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'FHIR mapping viewer review',
    ownerLabel: 'FHIR Mapper',
    laneLabel: 'fhir_mapping_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    connectionLabel: 'EHR connection display-only label',
    adapterLabel: 'FHIR adapter review label',
    mappingProfileLabel: 'FHIR mapping profile display label',
    fhirLabel: 'FHIR map publishing blocked label',
    hl7Label: 'HL7 dependency display label',
    x12Label: 'X12 dependency display label',
    rtlsLabel: 'RTLS dependency not applicable label',
    webhookLabel: 'webhook mapping review label',
    syncJobLabel: 'sync started event display-only label',
    deadLetterLabel: 'dead-letter handling review label',
    errorLabel: 'integration error placeholder label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    integrateKey: 'integrate-package-c',
    packageLabel: 'Synthetic Integration Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'HL7 v2 feed monitor review',
    ownerLabel: 'Interface Analyst',
    laneLabel: 'hl7_feed_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    connectionLabel: 'feed connection source label',
    adapterLabel: 'HL7 adapter display label',
    mappingProfileLabel: 'HL7 mapping profile review label',
    fhirLabel: 'FHIR dependency display label',
    hl7Label: 'HL7 consumption blocked label',
    x12Label: 'X12 routing not active label',
    rtlsLabel: 'RTLS adapter not active label',
    webhookLabel: 'webhook inactive label',
    syncJobLabel: 'sync completion display-only label',
    deadLetterLabel: 'dead-letter replay disabled label',
    errorLabel: 'feed error review label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    integrateKey: 'integrate-package-d',
    packageLabel: 'Synthetic Integration Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'X12 transaction dashboard review',
    ownerLabel: 'Payer Integration Analyst',
    laneLabel: 'x12_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    connectionLabel: 'payer connection display label',
    adapterLabel: 'clearinghouse adapter review label',
    mappingProfileLabel: 'X12 mapping profile display label',
    fhirLabel: 'FHIR dependency display label',
    hl7Label: 'HL7 dependency display label',
    x12Label: 'X12 transaction processing blocked label',
    rtlsLabel: 'RTLS dependency not applicable label',
    webhookLabel: 'payer webhook display label',
    syncJobLabel: 'sync job not started label',
    deadLetterLabel: 'dead-letter review label',
    errorLabel: 'payer integration error placeholder label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    integrateKey: 'integrate-package-e',
    packageLabel: 'Synthetic Integration Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'RTLS adapter console review',
    ownerLabel: 'RTLS Integration Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    connectionLabel: 'RTLS connection human review label',
    adapterLabel: 'RTLS adapter execution blocked label',
    mappingProfileLabel: 'adapter mapping human review label',
    fhirLabel: 'FHIR API calls blocked label',
    hl7Label: 'HL7 processing blocked label',
    x12Label: 'X12 processing blocked label',
    rtlsLabel: 'RTLS adapter calls blocked label',
    webhookLabel: 'webhook subscription mutation blocked label',
    syncJobLabel: 'sync job execution blocked label',
    deadLetterLabel: 'dead-letter replay blocked label',
    errorLabel: 'integration error human review label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    integrateKey: 'integrate-package-f',
    packageLabel: 'Synthetic Integration Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Integration package ready review',
    ownerLabel: 'Integration Reviewer',
    laneLabel: 'integrate_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    connectionLabel: 'connection metadata ready label',
    adapterLabel: 'adapter review ready label',
    mappingProfileLabel: 'mapping profile review ready label',
    fhirLabel: 'FHIR metadata review ready label',
    hl7Label: 'HL7 metadata review ready label',
    x12Label: 'X12 metadata review ready label',
    rtlsLabel: 'RTLS adapter review ready label',
    webhookLabel: 'webhook review ready label',
    syncJobLabel: 'sync job metadata ready label',
    deadLetterLabel: 'dead-letter review ready label',
    errorLabel: 'integration error review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'connection', label: 'Connection', fieldName: 'connectionLabel', dueLabel: 'no connection mutation' }),
  Object.freeze({ itemKey: 'adapter', label: 'Adapter', fieldName: 'adapterLabel', dueLabel: 'no adapter execution' }),
  Object.freeze({ itemKey: 'mapping-profile', label: 'Mapping profile', fieldName: 'mappingProfileLabel', dueLabel: 'no map publishing' }),
  Object.freeze({ itemKey: 'fhir', label: 'FHIR', fieldName: 'fhirLabel', dueLabel: 'no FHIR API calls' }),
  Object.freeze({ itemKey: 'hl7', label: 'HL7', fieldName: 'hl7Label', dueLabel: 'no HL7 message processing' }),
  Object.freeze({ itemKey: 'x12', label: 'X12', fieldName: 'x12Label', dueLabel: 'no X12 transaction processing' }),
  Object.freeze({ itemKey: 'rtls', label: 'RTLS', fieldName: 'rtlsLabel', dueLabel: 'no RTLS adapter calls' }),
  Object.freeze({ itemKey: 'webhook', label: 'Webhook', fieldName: 'webhookLabel', dueLabel: 'no webhook mutation' }),
  Object.freeze({ itemKey: 'sync-job', label: 'Sync job', fieldName: 'syncJobLabel', dueLabel: 'no sync execution' }),
  Object.freeze({ itemKey: 'dead-letter', label: 'Dead letter', fieldName: 'deadLetterLabel', dueLabel: 'no dead-letter replay' }),
  Object.freeze({ itemKey: 'error', label: 'Integration error', fieldName: 'errorLabel', dueLabel: 'no error payload display' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  fhir_mapping_review: 1,
  hl7_feed_review: 2,
  x12_review: 3,
  rtls_adapter_review: 4,
  integration_review: 5,
  integrate_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.integrateKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.integrateKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'integrate_ready') return 'readiness_green';
  if (laneLabel === 'integration_review' || laneLabel === 'x12_review' || laneLabel === 'rtls_adapter_review') return 'readiness_yellow';
  if (laneLabel === 'fhir_mapping_review' || laneLabel === 'hl7_feed_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '42';
  if (readinessLabel === 'readiness_black') return '16';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    integrateKey: row.integrateKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.integrateKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticIntegrateInitialState() {
  return {
    selectedIntegrateKey: integrateRows[0].integrateKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    connectionNotes: [],
    mappingNotes: [],
    fhirNotes: [],
    hl7Notes: [],
    x12Notes: [],
    rtlsNotes: [],
    actionLog: ['Synthetic Integrate module opened']
  };
}

export function syntheticIntegrateReducer(state, action) {
  if (action.type === 'select_integrate') return { ...state, selectedIntegrateKey: action.integrateKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_integrate_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.integrateKey]: action.laneLabel },
      actionLog: [`Moved ${action.integrateKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.integrateKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.integrateKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.integrateKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_connection_note') return { ...state, connectionNotes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.connectionNotes].slice(0, 4), actionLog: [`Added connection note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_mapping_note') return { ...state, mappingNotes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.mappingNotes].slice(0, 4), actionLog: [`Added mapping note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_fhir_note') return { ...state, fhirNotes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.fhirNotes].slice(0, 4), actionLog: [`Added FHIR note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_hl7_note') return { ...state, hl7Notes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.hl7Notes].slice(0, 4), actionLog: [`Added HL7 note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_x12_note') return { ...state, x12Notes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.x12Notes].slice(0, 4), actionLog: [`Added X12 note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_rtls_note') return { ...state, rtlsNotes: [{ integrateKey: action.integrateKey, label: action.label }, ...state.rtlsNotes].slice(0, 4), actionLog: [`Added RTLS note locally for ${action.integrateKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticIntegrateView(state) {
  const rows = integrateRows
    .map((row) => {
      const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
      const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
      return {
        ...row,
        effectiveLaneLabel,
        effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments),
        effectiveReadinessLabel,
        effectiveScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel)
      };
    })
    .filter((row) => state.laneFilter === 'all' || row.effectiveLaneLabel === state.laneFilter)
    .filter((row) => state.ownerFilter === 'all' || row.effectiveOwnerLabel === state.ownerFilter)
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'time') return left.timeLabel.localeCompare(right.timeLabel);
      return (laneRank[left.effectiveLaneLabel] ?? 9) - (laneRank[right.effectiveLaneLabel] ?? 9);
    });

  const selectedRow = rows.find((row) => row.integrateKey === state.selectedIntegrateKey) ?? rows[0] ?? integrateRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = integrateRows.reduce(
    (counts, row) => {
      const readiness = readinessForLane(laneForRow(row, state.laneOverrides), row.readinessLabel).replace('readiness_', '');
      counts[readiness] += 1;
      return counts;
    },
    { green: 0, yellow: 0, red: 0, black: 0 }
  );

  return {
    rows,
    selectedRow,
    selectedEvidenceRows,
    readinessCounts,
    totalItems: integrateRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Integration Lead', 'FHIR Mapper', 'Interface Analyst', 'Payer Integration Analyst', 'RTLS Integration Reviewer', 'Integration Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticIntegrateStore() {
  const [state, dispatch] = useReducer(syntheticIntegrateReducer, undefined, buildSyntheticIntegrateInitialState);
  const view = useMemo(() => deriveSyntheticIntegrateView(state), [state]);
  return { state, dispatch, view };
}
