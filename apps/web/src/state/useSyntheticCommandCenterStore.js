'use client';

import { useMemo, useReducer } from 'react';

import { m19SyntheticCommandCenterScenario } from '../m19-synthetic-command-center-slice.mjs';

export const syntheticCommandCenterRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  readsLiveRtls: false,
  predictsDelays: false,
  calculatesWaitTimes: false,
  recommendsOptimization: false,
  approvesInterventions: false,
  changesFlowSequences: false,
  updatesStaffLoad: false,
  assignsRooms: false,
  rebalancesStaff: false,
  convertsTelehealth: false,
  sendsWaitTimeMessages: false,
  runsAutopilotRecommendations: false,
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

const flowTemplates = Object.freeze([
  Object.freeze({
    routeLaneLabel: 'flow_watch',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    reviewTypeLabel: 'Flow command center review',
    schedulePressureLabel: 'second-wave schedule pressure',
    roomStateLabel: 'room state label only',
    staffLoadLabel: 'MA Pod 1 load watch',
    bottleneckLabel: 'rooming handoff watch',
    interventionLabel: 'intervention approval blocked',
    autopilotLabel: 'autopilot disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'sequence_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '86',
    reviewTypeLabel: 'Dynamic sequence review',
    schedulePressureLabel: 'sequence stable label',
    roomStateLabel: 'room availability label',
    staffLoadLabel: 'NP Pod 2 balanced',
    bottleneckLabel: 'no active blocker label',
    interventionLabel: 'sequence change disabled',
    autopilotLabel: 'autopilot disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'bottleneck_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '48',
    reviewTypeLabel: 'Staff load and bottleneck review',
    schedulePressureLabel: 'late arrival watch label',
    roomStateLabel: 'turnover pressure label',
    staffLoadLabel: 'MA Pod 3 overloaded label',
    bottleneckLabel: 'equipment dependency label',
    interventionLabel: 'staff rebalance blocked',
    autopilotLabel: 'autopilot disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '24',
    reviewTypeLabel: 'Autopilot governance review',
    schedulePressureLabel: 'hard stop review label',
    roomStateLabel: 'infection safety boundary label',
    staffLoadLabel: 'human safety review required',
    bottleneckLabel: 'root-cause calculation blocked',
    interventionLabel: 'autopilot execution blocked',
    autopilotLabel: 'human review required'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'schedule', label: 'Schedule pressure', fieldName: 'schedulePressureLabel', dueLabel: 'review only' }),
  Object.freeze({ itemKey: 'room', label: 'Room state', fieldName: 'roomStateLabel', dueLabel: 'no room assignment' }),
  Object.freeze({ itemKey: 'staff', label: 'Staff load', fieldName: 'staffLoadLabel', dueLabel: 'no rebalance' }),
  Object.freeze({ itemKey: 'bottleneck', label: 'Bottleneck source', fieldName: 'bottleneckLabel', dueLabel: 'no calculation' }),
  Object.freeze({ itemKey: 'intervention', label: 'Intervention boundary', fieldName: 'interventionLabel', dueLabel: 'approval disabled' }),
  Object.freeze({ itemKey: 'autopilot', label: 'Autopilot boundary', fieldName: 'autopilotLabel', dueLabel: 'execution disabled' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  bottleneck_review: 1,
  flow_watch: 2,
  sequence_review: 3,
  staff_load_review: 4,
  ready_for_huddle_review: 5
});

function buildFlowRows() {
  return m19SyntheticCommandCenterScenario.contexts.map((context, index) => {
    const template = flowTemplates[index] ?? flowTemplates[0];
    return {
      commandItemKey: context.contextKey,
      visitLabel: context.sourceVisitLabel.replace('Synthetic Visit', 'Synthetic Patient'),
      timeLabel: index === 0 ? '08:00' : index === 1 ? '08:30' : index === 2 ? '09:00' : '09:30',
      dueWindowLabel: context.dueWindowLabel,
      ownerLabel: context.ownerLabel,
      flowOwnerLabel: context.ownerLabel,
      podLabel: context.podLabel,
      maPodLabel: context.maPodLabel,
      sourceLabel: context.sourceLabel,
      blockerLabel: context.blockerLabel,
      auditRef: context.auditRef,
      ...template
    };
  });
}

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.commandItemKey] ?? row.routeLaneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.commandItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_huddle_review' || laneLabel === 'sequence_review') return 'readiness_green';
  if (laneLabel === 'flow_watch' || laneLabel === 'staff_load_review') return 'readiness_yellow';
  if (laneLabel === 'bottleneck_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '86';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '48';
  if (readinessLabel === 'readiness_black') return '24';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    commandItemKey: row.commandItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.commandItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticCommandCenterInitialState() {
  return {
    selectedCommandItemKey: m19SyntheticCommandCenterScenario.contexts[0].contextKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'pressure',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    recoveryNotes: [],
    staffNotes: [],
    bottleneckNotes: [],
    autopilotNotes: [],
    actionLog: ['Synthetic Command Center module opened']
  };
}

export function syntheticCommandCenterReducer(state, action) {
  if (action.type === 'select_command_item') return { ...state, selectedCommandItemKey: action.commandItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_flow_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.commandItemKey]: action.laneLabel },
      actionLog: [`Set synthetic Command Center lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.commandItemKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} Command Center evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.commandItemKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} Command Center section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.commandItemKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic Command Center owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_recovery_note') {
    return {
      ...state,
      recoveryNotes: [{ noteKey: `m19-recovery-note-${state.recoveryNotes.length + 1}`, commandItemKey: action.commandItemKey, label: action.label }, ...state.recoveryNotes],
      actionLog: ['Added synthetic recovery review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_staff_note') {
    return {
      ...state,
      staffNotes: [{ noteKey: `m19-staff-note-${state.staffNotes.length + 1}`, commandItemKey: action.commandItemKey, label: action.label }, ...state.staffNotes],
      actionLog: ['Added synthetic staff load note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_bottleneck_note') {
    return {
      ...state,
      bottleneckNotes: [{ noteKey: `m19-bottleneck-note-${state.bottleneckNotes.length + 1}`, commandItemKey: action.commandItemKey, label: action.label }, ...state.bottleneckNotes],
      actionLog: ['Added synthetic bottleneck note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_autopilot_note') {
    return {
      ...state,
      autopilotNotes: [{ noteKey: `m19-autopilot-note-${state.autopilotNotes.length + 1}`, commandItemKey: action.commandItemKey, label: action.label }, ...state.autopilotNotes],
      actionLog: ['Added synthetic autopilot governance note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticCommandCenterView(state) {
  const allRows = buildFlowRows().map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments),
      effectiveReadinessLabel,
      effectiveFlowScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel)
    };
  });

  let rows = allRows;
  if (state.laneFilter !== 'all') rows = rows.filter((row) => row.effectiveLaneLabel === state.laneFilter);
  if (state.ownerFilter !== 'all') rows = rows.filter((row) => row.effectiveOwnerLabel === state.ownerFilter);
  if (state.sortMode === 'owner') rows = [...rows].sort((a, b) => a.effectiveOwnerLabel.localeCompare(b.effectiveOwnerLabel));
  else if (state.sortMode === 'time') rows = [...rows].sort((a, b) => a.timeLabel.localeCompare(b.timeLabel));
  else rows = [...rows].sort((a, b) => (laneRank[a.effectiveLaneLabel] ?? 9) - (laneRank[b.effectiveLaneLabel] ?? 9));

  const selectedRow = allRows.find((row) => row.commandItemKey === state.selectedCommandItemKey) ?? allRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allRows.filter((row) => row.effectiveReadinessLabel === readinessLabel).length
  }));
  const laneDistribution = [...new Set(allRows.map((row) => row.effectiveLaneLabel))].map((laneLabel) => ({
    laneLabel,
    count: allRows.filter((row) => row.effectiveLaneLabel === laneLabel).length
  }));

  return {
    allRows,
    rows,
    selectedRow,
    selectedEvidenceRows,
    readinessDistribution,
    laneDistribution,
    laneOptions: ['all', ...new Set(allRows.map((row) => row.effectiveLaneLabel))],
    ownerOptions: ['all', ...new Set(allRows.map((row) => row.effectiveOwnerLabel))],
    sortOptions: ['pressure', 'owner', 'time'],
    openFlowRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    reviewedEvidenceCount: state.reviewedEvidence.length,
    recoveryNoteCount: state.recoveryNotes.length,
    actionLog: state.actionLog
  };
}

export function useSyntheticCommandCenterStore() {
  const [state, dispatch] = useReducer(syntheticCommandCenterReducer, undefined, buildSyntheticCommandCenterInitialState);
  const view = useMemo(() => deriveSyntheticCommandCenterView(state), [state]);
  return { state, view, dispatch };
}
