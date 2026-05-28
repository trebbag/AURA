'use client';

import { useMemo, useReducer } from 'react';

import { m33SyntheticValueStudioScenario } from '../m33-synthetic-value-studio-slice.mjs';

export const syntheticValueStudioRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  importsContracts: false,
  calculatesContractPerformance: false,
  publishesStarsHedisMeasures: false,
  performsRiskAdjustmentActions: false,
  finalizesRiskAdjustment: false,
  updatesAttribution: false,
  closesQualityGaps: false,
  exportsPayerFiles: false,
  modelsIncentives: false,
  determinesIncentives: false,
  sendsPayerSubmissions: false,
  runsAnalyticsComputation: false,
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

const valueTemplates = Object.freeze([
  Object.freeze({
    routeLaneLabel: 'contract_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '73',
    reviewTypeLabel: 'Value-based contract cockpit review',
    contractLabel: 'contract performance label not calculated',
    starsHedisLabel: 'Stars HEDIS readiness label',
    riskLabel: 'risk evidence review boundary',
    attributionLabel: 'attribution source label only',
    incentiveLabel: 'incentive opportunity not modeled',
    payerSubmissionLabel: 'payer reporting blocked'
  }),
  Object.freeze({
    routeLaneLabel: 'quality_performance_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '87',
    reviewTypeLabel: 'Stars HEDIS performance review',
    contractLabel: 'contract measure source label',
    starsHedisLabel: 'quality measure publication blocked',
    riskLabel: 'risk evidence not finalized',
    attributionLabel: 'attribution context unchanged',
    incentiveLabel: 'performance lever label only',
    payerSubmissionLabel: 'quality file export disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'risk_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '46',
    reviewTypeLabel: 'risk adjustment review',
    contractLabel: 'contract risk dependency label',
    starsHedisLabel: 'measure dependency label',
    riskLabel: 'risk adjustment finalization blocked',
    attributionLabel: 'attribution dependency label',
    incentiveLabel: 'incentive impact not calculated',
    payerSubmissionLabel: 'payer export disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '25',
    reviewTypeLabel: 'attribution and incentive decision review',
    contractLabel: 'contract update blocked',
    starsHedisLabel: 'quality gap closure blocked',
    riskLabel: 'risk action blocked',
    attributionLabel: 'attribution update blocked',
    incentiveLabel: 'incentive determination blocked',
    payerSubmissionLabel: 'payer submission blocked'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'contract', label: 'Contract source', fieldName: 'contractLabel', dueLabel: 'review only' }),
  Object.freeze({ itemKey: 'stars-hedis', label: 'Stars HEDIS boundary', fieldName: 'starsHedisLabel', dueLabel: 'no publication' }),
  Object.freeze({ itemKey: 'risk', label: 'Risk adjustment boundary', fieldName: 'riskLabel', dueLabel: 'no finalization' }),
  Object.freeze({ itemKey: 'attribution', label: 'Attribution boundary', fieldName: 'attributionLabel', dueLabel: 'no update' }),
  Object.freeze({ itemKey: 'incentive', label: 'Incentive boundary', fieldName: 'incentiveLabel', dueLabel: 'no modeling' }),
  Object.freeze({ itemKey: 'payer', label: 'Payer reporting boundary', fieldName: 'payerSubmissionLabel', dueLabel: 'no submission' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  risk_review: 1,
  attribution_review: 2,
  contract_review: 3,
  quality_performance_review: 4,
  incentive_review: 5,
  ready_for_staff_review: 6
});

function buildValueRows() {
  return m33SyntheticValueStudioScenario.contexts.map((context, index) => {
    const template = valueTemplates[index] ?? valueTemplates[0];
    return {
      valueItemKey: context.contextKey,
      visitLabel: context.sourceVisitLabel.replace('Synthetic Visit', 'Synthetic Patient'),
      timeLabel: index === 0 ? '08:00' : index === 1 ? '08:30' : index === 2 ? '09:00' : '09:30',
      dueWindowLabel: context.dueWindowLabel,
      ownerLabel: context.ownerLabel,
      valueOwnerLabel: index === 0 ? 'Value contract lead' : index === 1 ? 'Quality performance lead' : index === 2 ? 'Risk review lead' : 'Payer attribution lead',
      npOwnerLabel: index === 0 ? 'NP Owner' : `Supervised NP ${index}`,
      sourceLabel: context.sourceLabel,
      blockerLabel: context.blockerLabel,
      auditRef: context.auditRef,
      ...template
    };
  });
}

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.valueItemKey] ?? row.routeLaneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.valueItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_staff_review' || laneLabel === 'quality_performance_review') return 'readiness_green';
  if (laneLabel === 'contract_review' || laneLabel === 'attribution_review' || laneLabel === 'incentive_review') return 'readiness_yellow';
  if (laneLabel === 'risk_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '87';
  if (readinessLabel === 'readiness_yellow') return '73';
  if (readinessLabel === 'readiness_red') return '46';
  if (readinessLabel === 'readiness_black') return '25';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    valueItemKey: row.valueItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.valueItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticValueStudioInitialState() {
  return {
    selectedValueItemKey: m33SyntheticValueStudioScenario.contexts[0].contextKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    contractNotes: [],
    qualityNotes: [],
    riskNotes: [],
    attributionNotes: [],
    incentiveNotes: [],
    actionLog: ['Synthetic Value Studio module opened']
  };
}

export function syntheticValueStudioReducer(state, action) {
  if (action.type === 'select_value_item') return { ...state, selectedValueItemKey: action.valueItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_value_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.valueItemKey]: action.laneLabel },
      actionLog: [`Set synthetic Value Studio lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.valueItemKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} Value Studio evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.valueItemKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} Value Studio section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.valueItemKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic Value Studio owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_contract_note') {
    return {
      ...state,
      contractNotes: [{ noteKey: `m33-contract-note-${state.contractNotes.length + 1}`, valueItemKey: action.valueItemKey, label: action.label }, ...state.contractNotes],
      actionLog: ['Added synthetic contract review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_quality_note') {
    return {
      ...state,
      qualityNotes: [{ noteKey: `m33-quality-note-${state.qualityNotes.length + 1}`, valueItemKey: action.valueItemKey, label: action.label }, ...state.qualityNotes],
      actionLog: ['Added synthetic Stars HEDIS note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_risk_note') {
    return {
      ...state,
      riskNotes: [{ noteKey: `m33-risk-note-${state.riskNotes.length + 1}`, valueItemKey: action.valueItemKey, label: action.label }, ...state.riskNotes],
      actionLog: ['Added synthetic risk review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_attribution_note') {
    return {
      ...state,
      attributionNotes: [{ noteKey: `m33-attribution-note-${state.attributionNotes.length + 1}`, valueItemKey: action.valueItemKey, label: action.label }, ...state.attributionNotes],
      actionLog: ['Added synthetic attribution review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_incentive_note') {
    return {
      ...state,
      incentiveNotes: [{ noteKey: `m33-incentive-note-${state.incentiveNotes.length + 1}`, valueItemKey: action.valueItemKey, label: action.label }, ...state.incentiveNotes],
      actionLog: ['Added synthetic incentive review note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticValueStudioView(state) {
  const allRows = buildValueRows().map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveValueScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_staff_review', 'quality_performance_review', 'contract_review', 'attribution_review', 'incentive_review', 'risk_review', 'human_decision_needed'];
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
  const selectedRow = allRows.find((row) => row.valueItemKey === state.selectedValueItemKey) ?? allRows[0];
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
    contractNoteCount: state.contractNotes.length,
    qualityNoteCount: state.qualityNotes.length,
    riskNoteCount: state.riskNotes.length,
    attributionNoteCount: state.attributionNotes.length,
    incentiveNoteCount: state.incentiveNotes.length,
    openValueRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticValueStudioStore() {
  const [state, dispatch] = useReducer(syntheticValueStudioReducer, undefined, buildSyntheticValueStudioInitialState);
  const view = useMemo(() => deriveSyntheticValueStudioView(state), [state]);
  return { state, view, dispatch };
}
