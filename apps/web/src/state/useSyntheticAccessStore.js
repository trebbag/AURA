'use client';

import { useMemo, useReducer } from 'react';

export const syntheticAccessRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  classifiesVisitTypes: false,
  runsCapacitySimulation: false,
  scoresScheduleRisk: false,
  reservesSlots: false,
  booksAppointments: false,
  publishesSlotTemplates: false,
  sendsPatientMessages: false,
  callsSchedulingSystems: false,
  callsPatientPortals: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  productBehaviorImplemented: false
});

const accessRows = Object.freeze([
  Object.freeze({
    accessKey: 'access-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV access readiness review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Scheduler',
    laneLabel: 'schedule_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    appointmentRequestLabel: 'appointment request display label',
    scheduleLabel: 'schedule board review label',
    capacityLabel: 'capacity pressure display label',
    visitTypeDecisionLabel: 'visit type classification review label',
    slotTemplateLabel: 'slot template draft label',
    continuityLabel: 'provider MA continuity display label',
    scheduleRiskLabel: 'schedule risk display label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    accessKey: 'access-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM access capacity review',
    podLabel: 'NP Pod 2',
    ownerLabel: 'Access Center',
    laneLabel: 'capacity_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    appointmentRequestLabel: 'appointment request human review label',
    scheduleLabel: 'schedule conflict display label',
    capacityLabel: 'capacity pressure needs owner label',
    visitTypeDecisionLabel: 'visit type decision blocked label',
    slotTemplateLabel: 'slot reservation blocked label',
    continuityLabel: 'continuity mismatch review label',
    scheduleRiskLabel: 'schedule risk scoring blocked label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    accessKey: 'access-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Chronic follow-up continuity review',
    podLabel: 'NP Pod 3',
    ownerLabel: 'Front Desk',
    laneLabel: 'access_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    appointmentRequestLabel: 'appointment request ready label',
    scheduleLabel: 'schedule board ready label',
    capacityLabel: 'capacity display ready label',
    visitTypeDecisionLabel: 'visit type review ready label',
    slotTemplateLabel: 'slot template display ready label',
    continuityLabel: 'provider MA continuity ready label',
    scheduleRiskLabel: 'schedule risk display ready label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    accessKey: 'access-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day access safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'Flow Captain',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '18',
    appointmentRequestLabel: 'appointment booking blocked label',
    scheduleLabel: 'schedule mutation blocked label',
    capacityLabel: 'capacity simulation blocked label',
    visitTypeDecisionLabel: 'visit type classifier blocked label',
    slotTemplateLabel: 'slot template publish blocked label',
    continuityLabel: 'continuity decision blocked label',
    scheduleRiskLabel: 'schedule risk scoring blocked label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'appointment-request', label: 'Appointment request', fieldName: 'appointmentRequestLabel', dueLabel: 'no appointment booking' }),
  Object.freeze({ itemKey: 'schedule', label: 'Schedule board', fieldName: 'scheduleLabel', dueLabel: 'no schedule mutation' }),
  Object.freeze({ itemKey: 'capacity', label: 'Capacity pressure', fieldName: 'capacityLabel', dueLabel: 'no capacity simulation' }),
  Object.freeze({ itemKey: 'visit-type', label: 'Visit type decision', fieldName: 'visitTypeDecisionLabel', dueLabel: 'no visit-type classification' }),
  Object.freeze({ itemKey: 'slot-template', label: 'Slot template', fieldName: 'slotTemplateLabel', dueLabel: 'no slot reservation or publishing' }),
  Object.freeze({ itemKey: 'continuity', label: 'Provider MA continuity', fieldName: 'continuityLabel', dueLabel: 'no continuity decision' }),
  Object.freeze({ itemKey: 'schedule-risk', label: 'Schedule risk', fieldName: 'scheduleRiskLabel', dueLabel: 'no risk scoring' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  capacity_review: 1,
  classification_review: 2,
  template_review: 3,
  continuity_review: 4,
  schedule_review: 5,
  access_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.accessKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.accessKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'access_ready') return 'readiness_green';
  if (laneLabel === 'schedule_review' || laneLabel === 'template_review' || laneLabel === 'continuity_review') return 'readiness_yellow';
  if (laneLabel === 'capacity_review' || laneLabel === 'classification_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '42';
  if (readinessLabel === 'readiness_black') return '18';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    accessKey: row.accessKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.accessKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticAccessInitialState() {
  return {
    selectedAccessKey: accessRows[0].accessKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    scheduleNotes: [],
    capacityNotes: [],
    classificationNotes: [],
    templateNotes: [],
    continuityNotes: [],
    actionLog: ['Synthetic Access module opened']
  };
}

export function syntheticAccessReducer(state, action) {
  if (action.type === 'select_access') return { ...state, selectedAccessKey: action.accessKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_access_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.accessKey]: action.laneLabel },
      actionLog: [`Moved ${action.accessKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.accessKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.accessKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.accessKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_schedule_note') return { ...state, scheduleNotes: [{ accessKey: action.accessKey, label: action.label }, ...state.scheduleNotes].slice(0, 4), actionLog: [`Added schedule note locally for ${action.accessKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_capacity_note') return { ...state, capacityNotes: [{ accessKey: action.accessKey, label: action.label }, ...state.capacityNotes].slice(0, 4), actionLog: [`Added capacity note locally for ${action.accessKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_classification_note') return { ...state, classificationNotes: [{ accessKey: action.accessKey, label: action.label }, ...state.classificationNotes].slice(0, 4), actionLog: [`Added classification note locally for ${action.accessKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_template_note') return { ...state, templateNotes: [{ accessKey: action.accessKey, label: action.label }, ...state.templateNotes].slice(0, 4), actionLog: [`Added template note locally for ${action.accessKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_continuity_note') return { ...state, continuityNotes: [{ accessKey: action.accessKey, label: action.label }, ...state.continuityNotes].slice(0, 4), actionLog: [`Added continuity note locally for ${action.accessKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticAccessView(state) {
  const rows = accessRows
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

  const selectedRow = rows.find((row) => row.accessKey === state.selectedAccessKey) ?? rows[0] ?? accessRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = accessRows.reduce(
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
    totalItems: accessRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Scheduler', 'Access Center', 'Front Desk', 'Flow Captain', 'Access Coordinator'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticAccessStore() {
  const [state, dispatch] = useReducer(syntheticAccessReducer, undefined, buildSyntheticAccessInitialState);
  const view = useMemo(() => deriveSyntheticAccessView(state), [state]);
  return { state, dispatch, view };
}
