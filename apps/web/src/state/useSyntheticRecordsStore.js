'use client';

import { useMemo, useReducer } from 'react';

export const syntheticRecordsRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  requestsExternalRecords: false,
  receivesRecords: false,
  consumesAdtFeeds: false,
  summarizesDocuments: false,
  createsMissingDataTasks: false,
  validatesSourceProvenance: false,
  callsHieNetworks: false,
  callsEhrPmSystems: false,
  callsDiagnosticInterfaces: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  productBehaviorImplemented: false
});

const recordsRows = Object.freeze([
  Object.freeze({
    recordKey: 'records-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'TCM record readiness review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Records Coordinator',
    laneLabel: 'retrieval_readiness',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    requestLabel: 'outside record request draft label',
    adtLabel: 'ADT source status display label',
    documentLabel: 'outside document index label',
    diagnosticLabel: 'diagnostic result source label',
    missingDataLabel: 'missing discharge packet label',
    provenanceLabel: 'source provenance linked label',
    handoffLabel: 'NP handoff evidence pending label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    recordKey: 'records-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'AWV registry and specialist review',
    podLabel: 'NP Pod 2',
    ownerLabel: 'MA Pod 2',
    laneLabel: 'missing_data_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '46',
    requestLabel: 'registry source unavailable label',
    adtLabel: 'no ADT feed consumption label',
    documentLabel: 'specialist document missing label',
    diagnosticLabel: 'lab source freshness review label',
    missingDataLabel: 'quality evidence source missing label',
    provenanceLabel: 'source conflict review label',
    handoffLabel: 'human review needed before handoff label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    recordKey: 'records-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Chronic follow-up source review',
    podLabel: 'NP Pod 3',
    ownerLabel: 'RN Care Manager',
    laneLabel: 'source_provenance_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    requestLabel: 'record request not needed label',
    adtLabel: 'ADT status current label',
    documentLabel: 'document source linked label',
    diagnosticLabel: 'diagnostic source current label',
    missingDataLabel: 'no missing source label',
    provenanceLabel: 'source provenance ready label',
    handoffLabel: 'handoff source-ready label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    recordKey: 'records-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day source safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '18',
    requestLabel: 'external retrieval blocked label',
    adtLabel: 'source authority review required label',
    documentLabel: 'document summarization blocked label',
    diagnosticLabel: 'urgent result display blocked label',
    missingDataLabel: 'hard stop source gap label',
    provenanceLabel: 'provenance validation blocked label',
    handoffLabel: 'human source review required label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'request', label: 'Record request', fieldName: 'requestLabel', dueLabel: 'no external retrieval' }),
  Object.freeze({ itemKey: 'adt', label: 'ADT source', fieldName: 'adtLabel', dueLabel: 'no feed consumption' }),
  Object.freeze({ itemKey: 'document', label: 'Outside document', fieldName: 'documentLabel', dueLabel: 'no document summary' }),
  Object.freeze({ itemKey: 'diagnostic', label: 'Diagnostic source', fieldName: 'diagnosticLabel', dueLabel: 'no result ingestion' }),
  Object.freeze({ itemKey: 'missing', label: 'Missing data', fieldName: 'missingDataLabel', dueLabel: 'no task creation' }),
  Object.freeze({ itemKey: 'provenance', label: 'Source provenance', fieldName: 'provenanceLabel', dueLabel: 'no validation runtime' }),
  Object.freeze({ itemKey: 'handoff', label: 'Handoff evidence', fieldName: 'handoffLabel', dueLabel: 'no writeback' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  missing_data_review: 1,
  retrieval_readiness: 2,
  adt_review: 3,
  document_review: 4,
  source_provenance_ready: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.recordKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.recordKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'source_provenance_ready') return 'readiness_green';
  if (laneLabel === 'retrieval_readiness' || laneLabel === 'adt_review' || laneLabel === 'document_review') return 'readiness_yellow';
  if (laneLabel === 'missing_data_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '46';
  if (readinessLabel === 'readiness_black') return '18';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    recordKey: row.recordKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.recordKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticRecordsInitialState() {
  return {
    selectedRecordKey: recordsRows[0].recordKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    retrievalNotes: [],
    adtNotes: [],
    documentNotes: [],
    diagnosticNotes: [],
    missingDataNotes: [],
    provenanceNotes: [],
    actionLog: ['Synthetic Records module opened']
  };
}

export function syntheticRecordsReducer(state, action) {
  if (action.type === 'select_record') return { ...state, selectedRecordKey: action.recordKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_record_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.recordKey]: action.laneLabel },
      actionLog: [`Moved ${action.recordKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.recordKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.recordKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.recordKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_retrieval_note') return { ...state, retrievalNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.retrievalNotes].slice(0, 4), actionLog: [`Added retrieval note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_adt_note') return { ...state, adtNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.adtNotes].slice(0, 4), actionLog: [`Added ADT note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_document_note') return { ...state, documentNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.documentNotes].slice(0, 4), actionLog: [`Added document note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_diagnostic_note') return { ...state, diagnosticNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.diagnosticNotes].slice(0, 4), actionLog: [`Added diagnostic note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_missing_data_note') return { ...state, missingDataNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.missingDataNotes].slice(0, 4), actionLog: [`Added missing-data note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_provenance_note') return { ...state, provenanceNotes: [{ recordKey: action.recordKey, label: action.label }, ...state.provenanceNotes].slice(0, 4), actionLog: [`Added provenance note locally for ${action.recordKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticRecordsView(state) {
  const rows = recordsRows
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

  const selectedRow = rows.find((row) => row.recordKey === state.selectedRecordKey) ?? rows[0] ?? recordsRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = recordsRows.reduce(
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
    totalItems: recordsRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Records Coordinator', 'MA Pod 2', 'RN Care Manager', 'Compliance Lead'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticRecordsStore() {
  const [state, dispatch] = useReducer(syntheticRecordsReducer, undefined, buildSyntheticRecordsInitialState);
  const view = useMemo(() => deriveSyntheticRecordsView(state), [state]);
  return { state, dispatch, view };
}
