'use client';

import { useMemo, useReducer } from 'react';

export const syntheticExcellenceRuntimeSafety = Object.freeze({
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
  createsDefects: false,
  assignsRootCause: false,
  createsImprovementActions: false,
  assignsTraining: false,
  publishesPlaybooks: false,
  routesExcellenceWorkflows: false,
  productBehaviorImplemented: false
});

const excellenceRows = Object.freeze([
  Object.freeze({
    excellenceKey: 'excellence-package-a',
    packageLabel: 'Synthetic Excellence Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Excellence Loop board review',
    ownerLabel: 'Excellence Lead',
    laneLabel: 'excellence_loop_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    defectLabel: 'defect pattern display label',
    rootCauseLabel: 'root cause assignment blocked label',
    correctiveActionLabel: 'improvement action creation blocked label',
    trainingLabel: 'training assignment blocked label',
    playbookLabel: 'playbook publishing blocked label',
    reliabilityMetricLabel: 'reliability metric display label',
    reviewMeetingLabel: 'review meeting display-only label',
    experimentLabel: 'experiment routing blocked label',
    verificationLabel: 'verification display label',
    noBlameLabel: 'no-blame review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    excellenceKey: 'excellence-package-b',
    packageLabel: 'Synthetic Excellence Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Defect log review',
    ownerLabel: 'Defect Reviewer',
    laneLabel: 'defect_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    defectLabel: 'defect creation blocked label',
    rootCauseLabel: 'RCA source needed label',
    correctiveActionLabel: 'corrective action display label',
    trainingLabel: 'training dependency display label',
    playbookLabel: 'playbook dependency display label',
    reliabilityMetricLabel: 'defect reliability metric label',
    reviewMeetingLabel: 'review meeting queue label',
    experimentLabel: 'experiment dependency label',
    verificationLabel: 'defect verification label',
    noBlameLabel: 'no-blame language review label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    excellenceKey: 'excellence-package-c',
    packageLabel: 'Synthetic Excellence Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Training assignment tracker review',
    ownerLabel: 'Training Reviewer',
    laneLabel: 'training_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    defectLabel: 'training defect source label',
    rootCauseLabel: 'training root cause display label',
    correctiveActionLabel: 'training corrective action label',
    trainingLabel: 'training assignment blocked label',
    playbookLabel: 'training playbook source label',
    reliabilityMetricLabel: 'training metric display label',
    reviewMeetingLabel: 'training review queue label',
    experimentLabel: 'training experiment label',
    verificationLabel: 'training verification label',
    noBlameLabel: 'staff-safe learning label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    excellenceKey: 'excellence-package-d',
    packageLabel: 'Synthetic Excellence Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Root cause analysis canvas review',
    ownerLabel: 'RCA Reviewer',
    laneLabel: 'rca_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    defectLabel: 'RCA defect label',
    rootCauseLabel: 'root cause assignment blocked label',
    correctiveActionLabel: 'RCA corrective action label',
    trainingLabel: 'RCA training dependency label',
    playbookLabel: 'RCA playbook dependency label',
    reliabilityMetricLabel: 'RCA metric display label',
    reviewMeetingLabel: 'RCA review meeting label',
    experimentLabel: 'RCA experiment option label',
    verificationLabel: 'RCA verification label',
    noBlameLabel: 'no-blame RCA label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    excellenceKey: 'excellence-package-e',
    packageLabel: 'Synthetic Excellence Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Improvement experiment tracker review',
    ownerLabel: 'Improvement Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    defectLabel: 'experiment defect source label',
    rootCauseLabel: 'experiment RCA human review label',
    correctiveActionLabel: 'improvement action creation blocked label',
    trainingLabel: 'training assignment blocked label',
    playbookLabel: 'playbook publishing blocked label',
    reliabilityMetricLabel: 'experiment metric review label',
    reviewMeetingLabel: 'human review meeting required label',
    experimentLabel: 'experiment routing blocked label',
    verificationLabel: 'experiment verification human review label',
    noBlameLabel: 'no-blame safety review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    excellenceKey: 'excellence-package-f',
    packageLabel: 'Synthetic Excellence Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Excellence ready review',
    ownerLabel: 'Excellence Reviewer',
    laneLabel: 'excellence_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    defectLabel: 'defect review ready label',
    rootCauseLabel: 'root cause review ready label',
    correctiveActionLabel: 'improvement action review ready label',
    trainingLabel: 'training review ready label',
    playbookLabel: 'playbook review ready label',
    reliabilityMetricLabel: 'reliability metric ready label',
    reviewMeetingLabel: 'review meeting ready label',
    experimentLabel: 'experiment review ready label',
    verificationLabel: 'verification ready label',
    noBlameLabel: 'no-blame review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'defect', label: 'Defect', fieldName: 'defectLabel', dueLabel: 'no defect creation' }),
  Object.freeze({ itemKey: 'root-cause', label: 'Root cause', fieldName: 'rootCauseLabel', dueLabel: 'no root-cause assignment' }),
  Object.freeze({ itemKey: 'action', label: 'Corrective action', fieldName: 'correctiveActionLabel', dueLabel: 'no action creation' }),
  Object.freeze({ itemKey: 'training', label: 'Training', fieldName: 'trainingLabel', dueLabel: 'no training assignment' }),
  Object.freeze({ itemKey: 'playbook', label: 'Playbook', fieldName: 'playbookLabel', dueLabel: 'no playbook publishing' }),
  Object.freeze({ itemKey: 'metric', label: 'Reliability metric', fieldName: 'reliabilityMetricLabel', dueLabel: 'no metric persistence' }),
  Object.freeze({ itemKey: 'meeting', label: 'Review meeting', fieldName: 'reviewMeetingLabel', dueLabel: 'no meeting routing' }),
  Object.freeze({ itemKey: 'experiment', label: 'Experiment', fieldName: 'experimentLabel', dueLabel: 'no experiment routing' }),
  Object.freeze({ itemKey: 'verification', label: 'Verification', fieldName: 'verificationLabel', dueLabel: 'no verification writeback' }),
  Object.freeze({ itemKey: 'no-blame', label: 'No-blame review', fieldName: 'noBlameLabel', dueLabel: 'no HR action' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  defect_review: 1,
  training_review: 2,
  rca_review: 3,
  experiment_review: 4,
  excellence_loop_review: 5,
  excellence_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.excellenceKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.excellenceKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'excellence_ready') return 'readiness_green';
  if (laneLabel === 'excellence_loop_review' || laneLabel === 'rca_review' || laneLabel === 'experiment_review') return 'readiness_yellow';
  if (laneLabel === 'defect_review' || laneLabel === 'training_review') return 'readiness_red';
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
    excellenceKey: row.excellenceKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.excellenceKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticExcellenceInitialState() {
  return {
    selectedExcellenceKey: excellenceRows[0].excellenceKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    defectNotes: [],
    rootCauseNotes: [],
    actionNotes: [],
    trainingNotes: [],
    playbookNotes: [],
    experimentNotes: [],
    actionLog: ['Synthetic Excellence module opened']
  };
}

export function syntheticExcellenceReducer(state, action) {
  if (action.type === 'select_excellence') return { ...state, selectedExcellenceKey: action.excellenceKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_excellence_lane') return { ...state, laneOverrides: { ...state.laneOverrides, [action.excellenceKey]: action.laneLabel }, actionLog: [`Moved ${action.excellenceKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'assign_owner') return { ...state, ownerAssignments: { ...state.ownerAssignments, [action.excellenceKey]: action.ownerLabel }, actionLog: [`Assigned ${action.excellenceKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.excellenceKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_defect_note') return { ...state, defectNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.defectNotes].slice(0, 4), actionLog: [`Added defect note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_root_cause_note') return { ...state, rootCauseNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.rootCauseNotes].slice(0, 4), actionLog: [`Added root-cause note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_action_note') return { ...state, actionNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.actionNotes].slice(0, 4), actionLog: [`Added action note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_training_note') return { ...state, trainingNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.trainingNotes].slice(0, 4), actionLog: [`Added training note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_playbook_note') return { ...state, playbookNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.playbookNotes].slice(0, 4), actionLog: [`Added playbook note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_experiment_note') return { ...state, experimentNotes: [{ excellenceKey: action.excellenceKey, label: action.label }, ...state.experimentNotes].slice(0, 4), actionLog: [`Added experiment note locally for ${action.excellenceKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticExcellenceView(state) {
  const rows = excellenceRows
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

  const selectedRow = rows.find((row) => row.excellenceKey === state.selectedExcellenceKey) ?? rows[0] ?? excellenceRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = excellenceRows.reduce(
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
    totalItems: excellenceRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Excellence Lead', 'Defect Reviewer', 'Training Reviewer', 'RCA Reviewer', 'Improvement Reviewer', 'Excellence Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticExcellenceStore() {
  const [state, dispatch] = useReducer(syntheticExcellenceReducer, undefined, buildSyntheticExcellenceInitialState);
  const view = useMemo(() => deriveSyntheticExcellenceView(state), [state]);
  return { state, dispatch, view };
}
