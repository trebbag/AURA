'use client';

import { useMemo, useReducer } from 'react';

export const syntheticMedicationSentinelRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  reconcilesMedications: false,
  createsMedicationDiscrepancies: false,
  detectsAdherenceRisk: false,
  checksFormularyBarriers: false,
  queriesPdmp: false,
  synchronizesRefills: false,
  callsPharmacies: false,
  sendsPharmacyMessages: false,
  placesOrders: false,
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

const medicationRows = Object.freeze([
  Object.freeze({
    medicationKey: 'medication-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'TCM medication readiness review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Pharmacy Tech',
    laneLabel: 'medication_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '70',
    medicationSourceLabel: 'medication source freshness label',
    fillHistoryLabel: 'fill history review label',
    adherenceLabel: 'adherence signal display label',
    formularyLabel: 'formulary barrier review label',
    pdmpLabel: 'PDMP workflow boundary label',
    refillLabel: 'refill synchronization review label',
    pharmacyTaskLabel: 'pharmacy task draft label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    medicationKey: 'medication-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'AWV medication source review',
    podLabel: 'NP Pod 2',
    ownerLabel: 'MA Pod 2',
    laneLabel: 'formulary_barrier_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '44',
    medicationSourceLabel: 'medication source conflict label',
    fillHistoryLabel: 'fill history gap label',
    adherenceLabel: 'adherence review required label',
    formularyLabel: 'coverage barrier human review label',
    pdmpLabel: 'PDMP not queried label',
    refillLabel: 'refill timing review label',
    pharmacyTaskLabel: 'pharmacy outreach blocked label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    medicationKey: 'medication-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Chronic follow-up medication check',
    podLabel: 'NP Pod 3',
    ownerLabel: 'RN Care Manager',
    laneLabel: 'source_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '89',
    medicationSourceLabel: 'medication source ready label',
    fillHistoryLabel: 'fill source current label',
    adherenceLabel: 'adherence display ready label',
    formularyLabel: 'no formulary action label',
    pdmpLabel: 'PDMP workflow not applicable label',
    refillLabel: 'refill review ready label',
    pharmacyTaskLabel: 'no pharmacy task label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    medicationKey: 'medication-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day medication safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'NP Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    medicationSourceLabel: 'medication reconciliation blocked label',
    fillHistoryLabel: 'fill history interpretation blocked label',
    adherenceLabel: 'adherence model blocked label',
    formularyLabel: 'formulary action blocked label',
    pdmpLabel: 'PDMP query blocked label',
    refillLabel: 'refill synchronization blocked label',
    pharmacyTaskLabel: 'order and pharmacy action blocked label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'source', label: 'Medication source', fieldName: 'medicationSourceLabel', dueLabel: 'no medication reconciliation' }),
  Object.freeze({ itemKey: 'fill', label: 'Fill history', fieldName: 'fillHistoryLabel', dueLabel: 'no fill interpretation' }),
  Object.freeze({ itemKey: 'adherence', label: 'Adherence signal', fieldName: 'adherenceLabel', dueLabel: 'no adherence-risk detection' }),
  Object.freeze({ itemKey: 'formulary', label: 'Formulary barrier', fieldName: 'formularyLabel', dueLabel: 'no payer or formulary action' }),
  Object.freeze({ itemKey: 'pdmp', label: 'PDMP workflow', fieldName: 'pdmpLabel', dueLabel: 'no PDMP query' }),
  Object.freeze({ itemKey: 'refill', label: 'Refill synchronization', fieldName: 'refillLabel', dueLabel: 'no refill synchronization' }),
  Object.freeze({ itemKey: 'pharmacy', label: 'Pharmacy task', fieldName: 'pharmacyTaskLabel', dueLabel: 'no pharmacy call or order' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  formulary_barrier_review: 1,
  medication_review: 2,
  fill_history_review: 3,
  refill_review: 4,
  source_ready: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.medicationKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.medicationKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'source_ready') return 'readiness_green';
  if (laneLabel === 'medication_review' || laneLabel === 'fill_history_review' || laneLabel === 'refill_review') return 'readiness_yellow';
  if (laneLabel === 'formulary_barrier_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '89';
  if (readinessLabel === 'readiness_yellow') return '70';
  if (readinessLabel === 'readiness_red') return '44';
  if (readinessLabel === 'readiness_black') return '16';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    medicationKey: row.medicationKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.medicationKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticMedicationSentinelInitialState() {
  return {
    selectedMedicationKey: medicationRows[0].medicationKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    sourceNotes: [],
    fillNotes: [],
    adherenceNotes: [],
    formularyNotes: [],
    pdmpNotes: [],
    refillNotes: [],
    pharmacyNotes: [],
    actionLog: ['Synthetic Medication Sentinel module opened']
  };
}

export function syntheticMedicationSentinelReducer(state, action) {
  if (action.type === 'select_medication') return { ...state, selectedMedicationKey: action.medicationKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_medication_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.medicationKey]: action.laneLabel },
      actionLog: [`Moved ${action.medicationKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.medicationKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.medicationKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.medicationKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_source_note') return { ...state, sourceNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.sourceNotes].slice(0, 4), actionLog: [`Added source note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_fill_note') return { ...state, fillNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.fillNotes].slice(0, 4), actionLog: [`Added fill note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_adherence_note') return { ...state, adherenceNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.adherenceNotes].slice(0, 4), actionLog: [`Added adherence note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_formulary_note') return { ...state, formularyNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.formularyNotes].slice(0, 4), actionLog: [`Added formulary note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_pdmp_note') return { ...state, pdmpNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.pdmpNotes].slice(0, 4), actionLog: [`Added PDMP note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_refill_note') return { ...state, refillNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.refillNotes].slice(0, 4), actionLog: [`Added refill note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_pharmacy_note') return { ...state, pharmacyNotes: [{ medicationKey: action.medicationKey, label: action.label }, ...state.pharmacyNotes].slice(0, 4), actionLog: [`Added pharmacy note locally for ${action.medicationKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticMedicationSentinelView(state) {
  const rows = medicationRows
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

  const selectedRow = rows.find((row) => row.medicationKey === state.selectedMedicationKey) ?? rows[0] ?? medicationRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = medicationRows.reduce(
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
    totalItems: medicationRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Pharmacy Tech', 'MA Pod 2', 'RN Care Manager', 'NP Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticMedicationSentinelStore() {
  const [state, dispatch] = useReducer(syntheticMedicationSentinelReducer, undefined, buildSyntheticMedicationSentinelInitialState);
  const view = useMemo(() => deriveSyntheticMedicationSentinelView(state), [state]);
  return { state, dispatch, view };
}
