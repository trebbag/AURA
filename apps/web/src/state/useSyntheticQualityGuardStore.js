'use client';

import { useMemo, useReducer } from 'react';

import { m13SyntheticQualityGuardScenario } from '../m13-synthetic-qualityguard-slice.mjs';

export const syntheticQualityGuardRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  evaluatesMeasures: false,
  performsMeasureEvaluation: false,
  classifiesCareGaps: false,
  createsQualityTasks: false,
  recordsExclusions: false,
  recordsDeclinations: false,
  closesCareGaps: false,
  publishesMeasureVersions: false,
  refreshesOutcomeMetrics: false,
  calculatesQualityScores: false,
  exportsRegistryReports: false,
  submitsQualityReports: false,
  sendsQualityOutreach: false,
  performsStandingOrderDetection: false,
  determinesClinicalAppropriateness: false,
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
  Object.freeze({ itemKey: 'measure', label: 'Measure context source', fieldName: 'measureContextLabel', dueLabel: 'before scrub' }),
  Object.freeze({ itemKey: 'gap', label: 'Care-gap context', fieldName: 'careGapLabel', dueLabel: 'before huddle' }),
  Object.freeze({ itemKey: 'exclusion', label: 'Exclusion placeholder', fieldName: 'exclusionLabel', dueLabel: 'human review only' }),
  Object.freeze({ itemKey: 'trend', label: 'Outcome trend source', fieldName: 'trendLabel', dueLabel: 'review only' }),
  Object.freeze({ itemKey: 'source', label: 'Source confidence', fieldName: 'sourceStatusLabel', dueLabel: 'metadata only' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  source_review: 1,
  gap_review: 2,
  ready_for_review: 3
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.qualityKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.qualityKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_review') return 'readiness_green';
  if (laneLabel === 'gap_review') return 'readiness_yellow';
  if (laneLabel === 'source_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '89';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '52';
  if (readinessLabel === 'readiness_black') return '31';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    qualityKey: row.qualityKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.qualityKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticQualityGuardInitialState() {
  return {
    selectedQualityKey: m13SyntheticQualityGuardScenario.qualityRows[0].qualityKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    gapNotes: [],
    measureNotes: [],
    exclusionNotes: [],
    trendNotes: [],
    actionLog: ['Synthetic QualityGuard module opened']
  };
}

export function syntheticQualityGuardReducer(state, action) {
  if (action.type === 'select_quality_item') return { ...state, selectedQualityKey: action.qualityKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_quality_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.qualityKey]: action.laneLabel },
      actionLog: [`Set synthetic quality lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.qualityKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} quality evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.qualityKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.qualityKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic QualityGuard owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_gap_note') {
    return {
      ...state,
      gapNotes: [{ noteKey: `m13-gap-note-${state.gapNotes.length + 1}`, qualityKey: action.qualityKey, label: action.label }, ...state.gapNotes],
      actionLog: ['Added synthetic care-gap review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_measure_note') {
    return {
      ...state,
      measureNotes: [{ noteKey: `m13-measure-note-${state.measureNotes.length + 1}`, qualityKey: action.qualityKey, label: action.label }, ...state.measureNotes],
      actionLog: ['Added synthetic measure boundary note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_exclusion_note') {
    return {
      ...state,
      exclusionNotes: [{ noteKey: `m13-exclusion-note-${state.exclusionNotes.length + 1}`, qualityKey: action.qualityKey, label: action.label }, ...state.exclusionNotes],
      actionLog: ['Added synthetic exclusion review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_trend_note') {
    return {
      ...state,
      trendNotes: [{ noteKey: `m13-trend-note-${state.trendNotes.length + 1}`, qualityKey: action.qualityKey, label: action.label }, ...state.trendNotes],
      actionLog: ['Added synthetic outcome trend note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticQualityGuardView(state) {
  const allRows = m13SyntheticQualityGuardScenario.qualityRows.map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveQualityScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.qualityScoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_review', 'gap_review', 'source_review', 'human_decision_needed'];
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
  const selectedRow = allRows.find((row) => row.qualityKey === state.selectedQualityKey) ?? allRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allRows.filter((row) => row.effectiveReadinessLabel === readinessLabel).length
  }));
  const laneDistribution = laneOptions
    .filter((laneLabel) => laneLabel !== 'all')
    .map((laneLabel) => ({ laneLabel, count: allRows.filter((row) => row.effectiveLaneLabel === laneLabel).length }));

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
    gapNoteCount: state.gapNotes.length,
    measureNoteCount: state.measureNotes.length,
    exclusionNoteCount: state.exclusionNotes.length,
    trendNoteCount: state.trendNotes.length,
    openQualityRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticQualityGuardStore() {
  const [state, dispatch] = useReducer(syntheticQualityGuardReducer, undefined, buildSyntheticQualityGuardInitialState);
  const view = useMemo(() => deriveSyntheticQualityGuardView(state), [state]);
  return { state, view, dispatch };
}
