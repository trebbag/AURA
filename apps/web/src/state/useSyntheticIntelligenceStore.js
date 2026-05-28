'use client';

import { useMemo, useReducer } from 'react';

export const syntheticIntelligenceRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  computesAnalytics: false,
  refreshesMetrics: false,
  generatesInsights: false,
  runsForecasting: false,
  exportsDashboards: false,
  startsImprovementWorkflows: false,
  callsAnalyticsWarehouse: false,
  publishesMetricSnapshots: false,
  runsPredictiveModels: false,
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

const intelligenceRows = Object.freeze([
  Object.freeze({
    intelligenceKey: 'intelligence-context-a',
    cohortLabel: 'Synthetic Cohort A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Executive dashboard readiness review',
    ownerLabel: 'Clinic Manager',
    laneLabel: 'executive_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '76',
    metricLabel: 'metric snapshot display label',
    qualityLabel: 'quality trend display label',
    revenueLabel: 'revenue trend display label',
    outcomesLabel: 'outcomes trend display label',
    equityLabel: 'equity stratification display label',
    forecastLabel: 'forecast scenario review label',
    drilldownLabel: 'metric drilldown display label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    intelligenceKey: 'intelligence-context-b',
    cohortLabel: 'Synthetic Cohort B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Quality revenue outcomes cockpit review',
    ownerLabel: 'Quality Analyst',
    laneLabel: 'metric_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '43',
    metricLabel: 'metric refresh blocked label',
    qualityLabel: 'quality metric human review label',
    revenueLabel: 'revenue metric stale-source label',
    outcomesLabel: 'outcomes measure source review label',
    equityLabel: 'equity denominator review label',
    forecastLabel: 'forecasting disabled label',
    drilldownLabel: 'drilldown evidence needs owner label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    intelligenceKey: 'intelligence-context-c',
    cohortLabel: 'Synthetic Cohort C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Equity stratification explorer review',
    ownerLabel: 'Revenue Integrity',
    laneLabel: 'intelligence_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    metricLabel: 'metric display ready label',
    qualityLabel: 'quality trend ready label',
    revenueLabel: 'revenue trend ready label',
    outcomesLabel: 'outcomes display ready label',
    equityLabel: 'equity stratifier ready label',
    forecastLabel: 'forecast scenario display ready label',
    drilldownLabel: 'metric drilldown ready label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    intelligenceKey: 'intelligence-context-d',
    cohortLabel: 'Synthetic Cohort D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Forecasting and control limit safety review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '17',
    metricLabel: 'metric computation blocked label',
    qualityLabel: 'quality interpretation blocked label',
    revenueLabel: 'revenue insight publication blocked label',
    outcomesLabel: 'outcomes analysis blocked label',
    equityLabel: 'equity signal detector blocked label',
    forecastLabel: 'forecast run blocked label',
    drilldownLabel: 'dashboard export blocked label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'metric', label: 'Metric snapshot', fieldName: 'metricLabel', dueLabel: 'no metric refresh' }),
  Object.freeze({ itemKey: 'quality', label: 'Quality trend', fieldName: 'qualityLabel', dueLabel: 'no quality calculation' }),
  Object.freeze({ itemKey: 'revenue', label: 'Revenue trend', fieldName: 'revenueLabel', dueLabel: 'no revenue calculation' }),
  Object.freeze({ itemKey: 'outcomes', label: 'Outcomes trend', fieldName: 'outcomesLabel', dueLabel: 'no outcomes computation' }),
  Object.freeze({ itemKey: 'equity', label: 'Equity stratification', fieldName: 'equityLabel', dueLabel: 'no stratifier execution' }),
  Object.freeze({ itemKey: 'forecast', label: 'Forecast scenario', fieldName: 'forecastLabel', dueLabel: 'no forecasting run' }),
  Object.freeze({ itemKey: 'drilldown', label: 'Metric drilldown', fieldName: 'drilldownLabel', dueLabel: 'no dashboard export' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  metric_review: 1,
  equity_review: 2,
  forecasting_review: 3,
  drilldown_review: 4,
  executive_review: 5,
  intelligence_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.intelligenceKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.intelligenceKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'intelligence_ready') return 'readiness_green';
  if (laneLabel === 'executive_review' || laneLabel === 'forecasting_review' || laneLabel === 'drilldown_review') return 'readiness_yellow';
  if (laneLabel === 'metric_review' || laneLabel === 'equity_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '76';
  if (readinessLabel === 'readiness_red') return '43';
  if (readinessLabel === 'readiness_black') return '17';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    intelligenceKey: row.intelligenceKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.intelligenceKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticIntelligenceInitialState() {
  return {
    selectedIntelligenceKey: intelligenceRows[0].intelligenceKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    metricNotes: [],
    qualityNotes: [],
    equityNotes: [],
    forecastNotes: [],
    drilldownNotes: [],
    actionLog: ['Synthetic Intelligence module opened']
  };
}

export function syntheticIntelligenceReducer(state, action) {
  if (action.type === 'select_intelligence') return { ...state, selectedIntelligenceKey: action.intelligenceKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_intelligence_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.intelligenceKey]: action.laneLabel },
      actionLog: [`Moved ${action.intelligenceKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.intelligenceKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.intelligenceKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.intelligenceKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_metric_note') return { ...state, metricNotes: [{ intelligenceKey: action.intelligenceKey, label: action.label }, ...state.metricNotes].slice(0, 4), actionLog: [`Added metric note locally for ${action.intelligenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_quality_note') return { ...state, qualityNotes: [{ intelligenceKey: action.intelligenceKey, label: action.label }, ...state.qualityNotes].slice(0, 4), actionLog: [`Added quality note locally for ${action.intelligenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_equity_note') return { ...state, equityNotes: [{ intelligenceKey: action.intelligenceKey, label: action.label }, ...state.equityNotes].slice(0, 4), actionLog: [`Added equity note locally for ${action.intelligenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_forecast_note') return { ...state, forecastNotes: [{ intelligenceKey: action.intelligenceKey, label: action.label }, ...state.forecastNotes].slice(0, 4), actionLog: [`Added forecast note locally for ${action.intelligenceKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_drilldown_note') return { ...state, drilldownNotes: [{ intelligenceKey: action.intelligenceKey, label: action.label }, ...state.drilldownNotes].slice(0, 4), actionLog: [`Added drilldown note locally for ${action.intelligenceKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticIntelligenceView(state) {
  const rows = intelligenceRows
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

  const selectedRow = rows.find((row) => row.intelligenceKey === state.selectedIntelligenceKey) ?? rows[0] ?? intelligenceRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = intelligenceRows.reduce(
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
    totalItems: intelligenceRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Clinic Manager', 'Quality Analyst', 'Revenue Integrity', 'Compliance Lead', 'Executive Leader'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticIntelligenceStore() {
  const [state, dispatch] = useReducer(syntheticIntelligenceReducer, undefined, buildSyntheticIntelligenceInitialState);
  const view = useMemo(() => deriveSyntheticIntelligenceView(state), [state]);
  return { state, dispatch, view };
}
