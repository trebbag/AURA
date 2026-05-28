'use client';

import { useMemo, useReducer } from 'react';

export const syntheticPanelRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  performsPanelRiskScoring: false,
  createsOutreachCandidates: false,
  launchesOutreachCampaigns: false,
  closesRecallGaps: false,
  segmentsNoShowRisk: false,
  schedulesPatients: false,
  sendsPatientMessages: false,
  callsPatientPortals: false,
  callsPayerSystems: false,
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

const panelRows = Object.freeze([
  Object.freeze({
    panelKey: 'panel-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV panel readiness review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Quality Analyst',
    laneLabel: 'panel_risk_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '73',
    panelRiskLabel: 'panel risk display label',
    outreachLabel: 'outreach candidate review label',
    recallLabel: 'recall gap review label',
    noShowLabel: 'no-show risk display label',
    opportunityLabel: 'value-based opportunity review label',
    schedulingLabel: 'scheduling status display label',
    consentLabel: 'consent boundary review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    panelKey: 'panel-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM recall outreach review',
    podLabel: 'NP Pod 2',
    ownerLabel: 'MA Pod 2',
    laneLabel: 'recall_gap_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '45',
    panelRiskLabel: 'panel risk human review label',
    outreachLabel: 'outreach candidate blocked label',
    recallLabel: 'recall gap needs owner label',
    noShowLabel: 'no-show context display label',
    opportunityLabel: 'value-based opportunity pending label',
    schedulingLabel: 'scheduling action blocked label',
    consentLabel: 'consent status display only label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    panelKey: 'panel-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Chronic follow-up panel review',
    podLabel: 'NP Pod 3',
    ownerLabel: 'RN Care Manager',
    laneLabel: 'panel_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '91',
    panelRiskLabel: 'panel risk ready label',
    outreachLabel: 'outreach review ready label',
    recallLabel: 'no recall gap label',
    noShowLabel: 'no-show display ready label',
    opportunityLabel: 'value-based opportunity ready label',
    schedulingLabel: 'scheduling display ready label',
    consentLabel: 'consent review ready label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    panelKey: 'panel-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day panel safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '19',
    panelRiskLabel: 'panel risk scoring blocked label',
    outreachLabel: 'outreach creation blocked label',
    recallLabel: 'recall closure blocked label',
    noShowLabel: 'no-show segmentation blocked label',
    opportunityLabel: 'opportunity recommendation blocked label',
    schedulingLabel: 'patient scheduling blocked label',
    consentLabel: 'consent decision blocked label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'panel-risk', label: 'Panel risk', fieldName: 'panelRiskLabel', dueLabel: 'no calculated risk tier' }),
  Object.freeze({ itemKey: 'outreach', label: 'Outreach candidate', fieldName: 'outreachLabel', dueLabel: 'no candidate creation' }),
  Object.freeze({ itemKey: 'recall', label: 'Recall gap', fieldName: 'recallLabel', dueLabel: 'no gap closure' }),
  Object.freeze({ itemKey: 'no-show', label: 'No-show context', fieldName: 'noShowLabel', dueLabel: 'no segmentation' }),
  Object.freeze({ itemKey: 'opportunity', label: 'Value-based opportunity', fieldName: 'opportunityLabel', dueLabel: 'no opportunity calculation' }),
  Object.freeze({ itemKey: 'scheduling', label: 'Scheduling status', fieldName: 'schedulingLabel', dueLabel: 'no patient scheduling' }),
  Object.freeze({ itemKey: 'consent', label: 'Consent boundary', fieldName: 'consentLabel', dueLabel: 'no consent evaluation' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  recall_gap_review: 1,
  outreach_review: 2,
  panel_risk_review: 3,
  no_show_review: 4,
  opportunity_review: 5,
  panel_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.panelKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.panelKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'panel_ready') return 'readiness_green';
  if (laneLabel === 'panel_risk_review' || laneLabel === 'outreach_review' || laneLabel === 'opportunity_review') return 'readiness_yellow';
  if (laneLabel === 'recall_gap_review' || laneLabel === 'no_show_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '91';
  if (readinessLabel === 'readiness_yellow') return '73';
  if (readinessLabel === 'readiness_red') return '45';
  if (readinessLabel === 'readiness_black') return '19';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    panelKey: row.panelKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.panelKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticPanelInitialState() {
  return {
    selectedPanelKey: panelRows[0].panelKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    outreachNotes: [],
    recallNotes: [],
    noShowNotes: [],
    opportunityNotes: [],
    schedulingNotes: [],
    actionLog: ['Synthetic Panel module opened']
  };
}

export function syntheticPanelReducer(state, action) {
  if (action.type === 'select_panel') return { ...state, selectedPanelKey: action.panelKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_panel_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.panelKey]: action.laneLabel },
      actionLog: [`Moved ${action.panelKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.panelKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.panelKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.panelKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_outreach_note') return { ...state, outreachNotes: [{ panelKey: action.panelKey, label: action.label }, ...state.outreachNotes].slice(0, 4), actionLog: [`Added outreach note locally for ${action.panelKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_recall_note') return { ...state, recallNotes: [{ panelKey: action.panelKey, label: action.label }, ...state.recallNotes].slice(0, 4), actionLog: [`Added recall note locally for ${action.panelKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_no_show_note') return { ...state, noShowNotes: [{ panelKey: action.panelKey, label: action.label }, ...state.noShowNotes].slice(0, 4), actionLog: [`Added no-show note locally for ${action.panelKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_opportunity_note') return { ...state, opportunityNotes: [{ panelKey: action.panelKey, label: action.label }, ...state.opportunityNotes].slice(0, 4), actionLog: [`Added opportunity note locally for ${action.panelKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_scheduling_note') return { ...state, schedulingNotes: [{ panelKey: action.panelKey, label: action.label }, ...state.schedulingNotes].slice(0, 4), actionLog: [`Added scheduling note locally for ${action.panelKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticPanelView(state) {
  const rows = panelRows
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

  const selectedRow = rows.find((row) => row.panelKey === state.selectedPanelKey) ?? rows[0] ?? panelRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = panelRows.reduce(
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
    totalItems: panelRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Quality Analyst', 'MA Pod 2', 'RN Care Manager', 'Compliance Lead', 'Panel Coordinator'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticPanelStore() {
  const [state, dispatch] = useReducer(syntheticPanelReducer, undefined, buildSyntheticPanelInitialState);
  const view = useMemo(() => deriveSyntheticPanelView(state), [state]);
  return { state, dispatch, view };
}
