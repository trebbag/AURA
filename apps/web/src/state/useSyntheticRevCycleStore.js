'use client';

import { useMemo, useReducer } from 'react';

import { m11SyntheticRevCycleScenario } from '../m11-synthetic-revcycle-slice.mjs';

export const syntheticRevCycleRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  callsPayerSystems: false,
  performsEligibilityChecks: false,
  decidesEligibility: false,
  verifiesBenefits: false,
  generatesEstimates: false,
  generatesGoodFaithEstimates: false,
  collectsPayments: false,
  createsPaymentPlans: false,
  routesFinancialAssistance: false,
  performsPayerNoticeDecisioning: false,
  finalizesCharges: false,
  finalizesCodes: false,
  submitsClaims: false,
  performsCollectionsPressure: false,
  deniesCare: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  productBehaviorImplemented: false
});

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'eligibility', label: 'Eligibility source freshness', fieldName: 'eligibilityLabel', dueLabel: 'before check-in' }),
  Object.freeze({ itemKey: 'benefit', label: 'Benefits context', fieldName: 'benefitLabel', dueLabel: 'before rooming' }),
  Object.freeze({ itemKey: 'estimate', label: 'Estimate readiness', fieldName: 'estimateLabel', dueLabel: 'before arrival' }),
  Object.freeze({ itemKey: 'gfe', label: 'GFE boundary', fieldName: 'gfeLabel', dueLabel: 'human review only' }),
  Object.freeze({ itemKey: 'responsibility', label: 'Patient responsibility prep', fieldName: 'responsibilityLabel', dueLabel: 'front desk review' }),
  Object.freeze({ itemKey: 'assistance', label: 'Assistance prompt', fieldName: 'assistanceLabel', dueLabel: 'human review only' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  payer_exception_watch: 1,
  estimate_review: 2,
  ready_for_review: 3
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.revenueKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.revenueKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_review') return 'readiness_green';
  if (laneLabel === 'estimate_review') return 'readiness_yellow';
  if (laneLabel === 'payer_exception_watch') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '91';
  if (readinessLabel === 'readiness_yellow') return '78';
  if (readinessLabel === 'readiness_red') return '54';
  if (readinessLabel === 'readiness_black') return '32';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    revenueKey: row.revenueKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.revenueKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticRevCycleInitialState() {
  return {
    selectedRevenueKey: m11SyntheticRevCycleScenario.revenueRows[0].revenueKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    estimateNotes: [],
    assistanceNotes: [],
    actionLog: ['Synthetic RevCycle module opened']
  };
}

export function syntheticRevCycleReducer(state, action) {
  if (action.type === 'select_revenue_item') return { ...state, selectedRevenueKey: action.revenueKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_revenue_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.revenueKey]: action.laneLabel },
      actionLog: [`Set synthetic revenue lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.revenueKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} revenue evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.revenueKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.revenueKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic revenue owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_estimate_note') {
    return {
      ...state,
      estimateNotes: [{ noteKey: `m11-estimate-note-${state.estimateNotes.length + 1}`, revenueKey: action.revenueKey, label: action.label }, ...state.estimateNotes],
      actionLog: ['Added synthetic estimate note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_assistance_note') {
    return {
      ...state,
      assistanceNotes: [{ noteKey: `m11-assistance-note-${state.assistanceNotes.length + 1}`, revenueKey: action.revenueKey, label: action.label }, ...state.assistanceNotes],
      actionLog: ['Added synthetic assistance note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticRevCycleView(state) {
  const allRows = m11SyntheticRevCycleScenario.revenueRows.map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveRevenueScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.revenueScoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_review', 'estimate_review', 'payer_exception_watch', 'human_decision_needed'];
  const ownerOptions = ['all', ...new Set(allRows.map((row) => row.effectiveOwnerLabel))];
  const rows = allRows
    .filter((row) => {
      const laneMatches = state.laneFilter === 'all' || row.effectiveLaneLabel === state.laneFilter;
      const ownerMatches = state.ownerFilter === 'all' || row.effectiveOwnerLabel === state.ownerFilter;
      return laneMatches && ownerMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'time') return left.timeLabel.localeCompare(right.timeLabel);
      return laneRank[left.effectiveLaneLabel] - laneRank[right.effectiveLaneLabel];
    });
  const selectedRow = allRows.find((row) => row.revenueKey === state.selectedRevenueKey) ?? allRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allRows.filter((row) => row.effectiveReadinessLabel === readinessLabel).length
  }));
  const laneDistribution = laneOptions
    .filter((laneLabel) => laneLabel !== 'all')
    .map((laneLabel) => ({ laneLabel, count: allRows.filter((row) => row.effectiveLaneLabel === laneLabel).length }));
  const selectedEstimateNotes = state.estimateNotes.filter((note) => note.revenueKey === selectedRow.revenueKey);
  const selectedAssistanceNotes = state.assistanceNotes.filter((note) => note.revenueKey === selectedRow.revenueKey);

  return {
    allRows,
    rows,
    selectedRow,
    selectedEvidenceRows,
    laneOptions,
    ownerOptions,
    sortOptions: ['risk', 'owner', 'time'],
    readinessDistribution,
    laneDistribution,
    reviewedEvidenceCount: state.reviewedEvidence.length,
    reviewedSectionCount: state.reviewedSections.length,
    estimateNoteCount: state.estimateNotes.length,
    assistanceNoteCount: state.assistanceNotes.length,
    selectedEstimateNotes,
    selectedAssistanceNotes,
    openRevenueRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticRevCycleStore() {
  const [state, dispatch] = useReducer(syntheticRevCycleReducer, undefined, buildSyntheticRevCycleInitialState);
  const view = useMemo(() => deriveSyntheticRevCycleView(state), [state]);
  return { state, view, dispatch };
}
