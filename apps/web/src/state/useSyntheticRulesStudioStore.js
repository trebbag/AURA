'use client';

import { useMemo, useReducer } from 'react';

export const syntheticRulesStudioRuntimeSafety = Object.freeze({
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
  executesRuleAuthoring: false,
  runsRuleSimulation: false,
  approvesRules: false,
  activatesRules: false,
  rollsBackRules: false,
  enforcesPolicies: false,
  publishesRuleSets: false,
  productBehaviorImplemented: false
});

const rulesRows = Object.freeze([
  Object.freeze({
    rulesKey: 'rules-package-a',
    packageLabel: 'Synthetic Rules Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Rules Studio review',
    ownerLabel: 'Rules Lead',
    laneLabel: 'rules_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    ruleSetLabel: 'rule set draft display label',
    conditionLabel: 'condition grammar review label',
    actionLabel: 'action execution blocked label',
    standingOrderLabel: 'standing order activation blocked label',
    payerRuleLabel: 'payer rule evaluation blocked label',
    stopLogicLabel: 'stop logic enforcement blocked label',
    simulationLabel: 'simulation run blocked label',
    approvalLabel: 'rule approval blocked label',
    rollbackLabel: 'rollback execution blocked label',
    decisionTraceLabel: 'decision trace display-only label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    rulesKey: 'rules-package-b',
    packageLabel: 'Synthetic Rules Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Standing order builder review',
    ownerLabel: 'Standing Order Reviewer',
    laneLabel: 'standing_order_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    ruleSetLabel: 'standing order ruleset review label',
    conditionLabel: 'standing condition review label',
    actionLabel: 'order action activation blocked label',
    standingOrderLabel: 'standing order human review label',
    payerRuleLabel: 'payer dependency display label',
    stopLogicLabel: 'clinical stop logic display label',
    simulationLabel: 'standing order simulation blocked label',
    approvalLabel: 'medical director approval blocked label',
    rollbackLabel: 'rollback not active label',
    decisionTraceLabel: 'trace display label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    rulesKey: 'rules-package-c',
    packageLabel: 'Synthetic Rules Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Payer rule editor review',
    ownerLabel: 'Payer Rule Reviewer',
    laneLabel: 'payer_rule_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    ruleSetLabel: 'payer ruleset display label',
    conditionLabel: 'payer condition review label',
    actionLabel: 'payer action execution blocked label',
    standingOrderLabel: 'standing order dependency label',
    payerRuleLabel: 'payer rule evaluation blocked label',
    stopLogicLabel: 'medical necessity decision blocked label',
    simulationLabel: 'payer simulation blocked label',
    approvalLabel: 'payer rule approval blocked label',
    rollbackLabel: 'rollback review label',
    decisionTraceLabel: 'payer trace display-only label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    rulesKey: 'rules-package-d',
    packageLabel: 'Synthetic Rules Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Stop logic matrix review',
    ownerLabel: 'Safety Reviewer',
    laneLabel: 'stop_logic_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    ruleSetLabel: 'stop logic ruleset label',
    conditionLabel: 'stop condition display label',
    actionLabel: 'policy enforcement blocked label',
    standingOrderLabel: 'standing order stop dependency label',
    payerRuleLabel: 'payer stop dependency label',
    stopLogicLabel: 'stop logic enforcement blocked label',
    simulationLabel: 'stop logic simulation blocked label',
    approvalLabel: 'safety approval blocked label',
    rollbackLabel: 'rollback source review label',
    decisionTraceLabel: 'stop trace display-only label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    rulesKey: 'rules-package-e',
    packageLabel: 'Synthetic Rules Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Simulation test harness review',
    ownerLabel: 'Simulation Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    ruleSetLabel: 'rule set human review label',
    conditionLabel: 'condition human review label',
    actionLabel: 'rule action execution blocked label',
    standingOrderLabel: 'standing order activation blocked label',
    payerRuleLabel: 'payer rule evaluation blocked label',
    stopLogicLabel: 'stop logic human review label',
    simulationLabel: 'simulation execution blocked label',
    approvalLabel: 'approval execution blocked label',
    rollbackLabel: 'rollback execution blocked label',
    decisionTraceLabel: 'decision trace generation blocked label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    rulesKey: 'rules-package-f',
    packageLabel: 'Synthetic Rules Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Rules ready review',
    ownerLabel: 'Rules Reviewer',
    laneLabel: 'rules_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    ruleSetLabel: 'rule set review ready label',
    conditionLabel: 'condition review ready label',
    actionLabel: 'action review ready label',
    standingOrderLabel: 'standing order review ready label',
    payerRuleLabel: 'payer rule review ready label',
    stopLogicLabel: 'stop logic review ready label',
    simulationLabel: 'simulation metadata ready label',
    approvalLabel: 'approval metadata ready label',
    rollbackLabel: 'rollback metadata ready label',
    decisionTraceLabel: 'decision trace metadata ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'rule-set', label: 'Rule set', fieldName: 'ruleSetLabel', dueLabel: 'no rule publishing' }),
  Object.freeze({ itemKey: 'condition', label: 'Condition', fieldName: 'conditionLabel', dueLabel: 'no rule evaluation' }),
  Object.freeze({ itemKey: 'action', label: 'Action', fieldName: 'actionLabel', dueLabel: 'no action execution' }),
  Object.freeze({ itemKey: 'standing-order', label: 'Standing order', fieldName: 'standingOrderLabel', dueLabel: 'no standing-order activation' }),
  Object.freeze({ itemKey: 'payer-rule', label: 'Payer rule', fieldName: 'payerRuleLabel', dueLabel: 'no payer-rule evaluation' }),
  Object.freeze({ itemKey: 'stop-logic', label: 'Stop logic', fieldName: 'stopLogicLabel', dueLabel: 'no policy enforcement' }),
  Object.freeze({ itemKey: 'simulation', label: 'Simulation', fieldName: 'simulationLabel', dueLabel: 'no simulation execution' }),
  Object.freeze({ itemKey: 'approval', label: 'Approval', fieldName: 'approvalLabel', dueLabel: 'no approval execution' }),
  Object.freeze({ itemKey: 'rollback', label: 'Rollback', fieldName: 'rollbackLabel', dueLabel: 'no rollback execution' }),
  Object.freeze({ itemKey: 'trace', label: 'Decision trace', fieldName: 'decisionTraceLabel', dueLabel: 'no trace generation' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  standing_order_review: 1,
  payer_rule_review: 2,
  stop_logic_review: 3,
  simulation_review: 4,
  rules_review: 5,
  rules_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.rulesKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.rulesKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'rules_ready') return 'readiness_green';
  if (laneLabel === 'rules_review' || laneLabel === 'stop_logic_review' || laneLabel === 'simulation_review') return 'readiness_yellow';
  if (laneLabel === 'standing_order_review' || laneLabel === 'payer_rule_review') return 'readiness_red';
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
    rulesKey: row.rulesKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.rulesKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticRulesStudioInitialState() {
  return {
    selectedRulesKey: rulesRows[0].rulesKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    ruleSetNotes: [],
    conditionNotes: [],
    actionNotes: [],
    payerRuleNotes: [],
    stopLogicNotes: [],
    simulationNotes: [],
    actionLog: ['Synthetic Rules Studio module opened']
  };
}

export function syntheticRulesStudioReducer(state, action) {
  if (action.type === 'select_rules') return { ...state, selectedRulesKey: action.rulesKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_rules_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.rulesKey]: action.laneLabel },
      actionLog: [`Moved ${action.rulesKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.rulesKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.rulesKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.rulesKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_rule_set_note') return { ...state, ruleSetNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.ruleSetNotes].slice(0, 4), actionLog: [`Added rule-set note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_condition_note') return { ...state, conditionNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.conditionNotes].slice(0, 4), actionLog: [`Added condition note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_action_note') return { ...state, actionNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.actionNotes].slice(0, 4), actionLog: [`Added action note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_payer_rule_note') return { ...state, payerRuleNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.payerRuleNotes].slice(0, 4), actionLog: [`Added payer-rule note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_stop_logic_note') return { ...state, stopLogicNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.stopLogicNotes].slice(0, 4), actionLog: [`Added stop-logic note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_simulation_note') return { ...state, simulationNotes: [{ rulesKey: action.rulesKey, label: action.label }, ...state.simulationNotes].slice(0, 4), actionLog: [`Added simulation note locally for ${action.rulesKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticRulesStudioView(state) {
  const rows = rulesRows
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

  const selectedRow = rows.find((row) => row.rulesKey === state.selectedRulesKey) ?? rows[0] ?? rulesRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = rulesRows.reduce(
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
    totalItems: rulesRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Rules Lead', 'Standing Order Reviewer', 'Payer Rule Reviewer', 'Safety Reviewer', 'Simulation Reviewer', 'Rules Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticRulesStudioStore() {
  const [state, dispatch] = useReducer(syntheticRulesStudioReducer, undefined, buildSyntheticRulesStudioInitialState);
  const view = useMemo(() => deriveSyntheticRulesStudioView(state), [state]);
  return { state, dispatch, view };
}
