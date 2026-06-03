'use client';

import { useMemo, useReducer } from 'react';

import { referenceClinic, referenceClinicOwnerLabels } from '../fixtures/reference-clinic.js';
import { preVisitHandoffs } from '../fixtures/previsit-handoffs.js';
import { preVisitHuddleItems } from '../fixtures/previsit-huddle-items.js';
import { preVisitReadinessScores } from '../fixtures/previsit-readiness-scores.js';
import { preVisitSyntheticTasks } from '../fixtures/previsit-synthetic-tasks.js';
import { preVisitSyntheticVisits } from '../fixtures/previsit-synthetic-visits.js';
import { buildM07DevRuntimeBridgeStatus } from '../m07-dev-runtime-bridge.mjs';

export const syntheticPreVisitRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  performsAiExecution: false,
  finalizesClinicalOrders: false,
  finalizesDiagnosis: false,
  finalizesCoding: false,
  finalizesChargeOrClaim: false,
  releasesInfectionControlRoom: false
});

export function buildSyntheticPreVisitInitialState() {
  return {
    selectedVisitKey: preVisitSyntheticVisits[0].visitKey,
    selectedTaskKey: preVisitSyntheticTasks[0].taskKey,
    npFilter: 'all',
    readinessFilter: 'all',
    sortMode: 'time',
    drawerOpen: true,
    tasks: preVisitSyntheticTasks.map((task) => ({ ...task, completed: false })),
    huddleItems: preVisitHuddleItems.map((item) => ({ ...item })),
    handoffs: preVisitHandoffs.map((handoff) => ({ ...handoff })),
    readinessOverrides: {},
    huddlePlans: {},
    overrideRequested: false,
    overrideReason: '',
    readinessLockStatus: 'human_review_required',
    recalculationRunCount: 0,
    verifiedHandoffSections: [],
    compactHandoffPreview: false,
    devRuntimeBridge: buildM07DevRuntimeBridgeStatus(),
    actionLog: ['Synthetic command center opened']
  };
}

export function syntheticPreVisitReducer(state, action) {
  if (action.type === 'select_visit') return { ...state, selectedVisitKey: action.visitKey, drawerOpen: true };
  if (action.type === 'select_task') return { ...state, selectedTaskKey: action.taskKey, drawerOpen: true };
  if (action.type === 'set_np_filter') return { ...state, npFilter: action.npFilter };
  if (action.type === 'set_readiness_filter') return { ...state, readinessFilter: action.readinessFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'complete_task') {
    return {
      ...state,
      tasks: state.tasks.map((task) => (task.taskKey === action.taskKey ? { ...task, completed: true } : task)),
      actionLog: [`Completed synthetic task ${action.taskKey}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      tasks: state.tasks.map((task) => (task.taskKey === action.taskKey ? { ...task, ownerLabel: action.ownerLabel } : task)),
      actionLog: [`Assigned synthetic owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'move_readiness') {
    return {
      ...state,
      readinessOverrides: { ...state.readinessOverrides, [action.visitKey]: action.color },
      actionLog: [`Moved synthetic visit to ${action.color} readiness`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_huddle_item') {
    const item = {
      huddleKey: `local-huddle-${state.huddleItems.length + 1}`,
      visitKey: action.visitKey,
      label: 'Local synthetic huddle item added',
      ownerLabel: 'MA Pod 1',
      impactLabel: 'Local demo state only',
      discussed: false
    };
    return { ...state, huddleItems: [item, ...state.huddleItems], actionLog: ['Added synthetic huddle item', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'mark_huddle_discussed') {
    return {
      ...state,
      huddleItems: state.huddleItems.map((item) => (item.huddleKey === action.huddleKey ? { ...item, discussed: true } : item)),
      actionLog: ['Marked synthetic huddle issue discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'set_same_day_plan') {
    return {
      ...state,
      huddlePlans: { ...state.huddlePlans, [action.huddleKey]: action.planLabel },
      actionLog: [`Set synthetic same-day plan ${action.planLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_handoff_item') {
    const item = {
      handoffKey: `local-handoff-${state.handoffs.length + 1}`,
      visitKey: action.visitKey,
      sectionLabel: 'Local synthetic handoff item',
      textLabel: 'Added in local demo state only.'
    };
    return { ...state, handoffs: [item, ...state.handoffs], actionLog: ['Added synthetic handoff item', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'mark_handoff_verified') {
    return {
      ...state,
      verifiedHandoffSections: [...new Set([...state.verifiedHandoffSections, action.handoffKey])],
      actionLog: ['Marked synthetic handoff section staff-verified', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'flag_np_decision_needed') {
    const item = {
      handoffKey: `local-np-decision-${state.handoffs.length + 1}`,
      visitKey: action.visitKey,
      sectionLabel: 'NP decisions needed',
      textLabel: 'Local synthetic NP-decision flag added for review only.'
    };
    return {
      ...state,
      handoffs: [item, ...state.handoffs],
      actionLog: ['Flagged synthetic NP decision needed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'toggle_compact_handoff') return { ...state, compactHandoffPreview: !state.compactHandoffPreview };
  if (action.type === 'run_recalculation') {
    return {
      ...state,
      recalculationRunCount: state.recalculationRunCount + 1,
      actionLog: ['Ran synthetic readiness recalculation', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'lock_readiness') {
    return {
      ...state,
      readinessLockStatus: 'synthetic_lock_requested_human_review_required',
      actionLog: ['Requested synthetic readiness lock', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'request_override') {
    return {
      ...state,
      overrideRequested: true,
      actionLog: ['Requested synthetic readiness override', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'set_override_reason') {
    return {
      ...state,
      overrideReason: action.reasonLabel,
      actionLog: ['Added synthetic override reason', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

function scoreForVisit(visitKey) {
  return preVisitReadinessScores.find((score) => score.visitKey === visitKey) ?? preVisitReadinessScores[0];
}

function buildEffectiveScores(readinessOverrides) {
  return preVisitReadinessScores.map((score) => {
    const color = readinessOverrides[score.visitKey] ?? score.color;
    if (color === score.color) return score;
    return { ...score, color, label: `${color[0].toUpperCase()}${color.slice(1)} readiness` };
  });
}

export function derivePreVisitCommandCenterView(state) {
  const effectiveScores = buildEffectiveScores(state.readinessOverrides);
  const scoreByVisit = new Map(effectiveScores.map((score) => [score.visitKey, score]));
  const filteredVisits = preVisitSyntheticVisits.filter((visit) => {
    const score = scoreByVisit.get(visit.visitKey);
    const npMatches = state.npFilter === 'all' || visit.npLabel === state.npFilter;
    const readinessMatches = state.readinessFilter === 'all' || score?.color === state.readinessFilter;
    return npMatches && readinessMatches;
  }).slice().sort((left, right) => {
    if (state.sortMode === 'readiness') return (scoreByVisit.get(left.visitKey)?.score ?? 0) - (scoreByVisit.get(right.visitKey)?.score ?? 0);
    if (state.sortMode === 'tasks') return right.openTaskCount - left.openTaskCount;
    return left.timeLabel.localeCompare(right.timeLabel);
  });
  const selectedVisit = preVisitSyntheticVisits.find((visit) => visit.visitKey === state.selectedVisitKey) ?? preVisitSyntheticVisits[0];
  const selectedScore = scoreByVisit.get(selectedVisit.visitKey) ?? scoreForVisit(selectedVisit.visitKey);
  const selectedTasks = state.tasks.filter((task) => task.visitKey === selectedVisit.visitKey);
  const selectedHandoffs = state.handoffs.filter((handoff) => handoff.visitKey === selectedVisit.visitKey);
  const selectedTask = state.tasks.find((task) => task.taskKey === state.selectedTaskKey) ?? selectedTasks[0] ?? state.tasks[0];
  const huddleExceptionVisits = preVisitSyntheticVisits.filter((visit) => state.huddleItems.some((item) => item.visitKey === visit.visitKey));
  const readinessDistribution = ['green', 'yellow', 'red', 'black'].map((color) => ({
    color,
    count: effectiveScores.filter((score) => score.color === color).length
  }));

  return {
    referenceClinic,
    owners: referenceClinicOwnerLabels,
    npOptions: ['all', ...referenceClinic.pods.map((pod) => pod.npLabel)],
    readinessOptions: ['all', 'green', 'yellow', 'red', 'black'],
    sortOptions: ['time', 'readiness', 'tasks'],
    visits: filteredVisits,
    allVisits: preVisitSyntheticVisits,
    effectiveScores,
    scoreByVisit,
    selectedVisit,
    selectedScore,
    selectedTask,
    selectedTasks,
    selectedHandoffs,
    huddleItems: state.huddleItems,
    huddleExceptionVisits,
    readinessDistribution,
    openTaskCount: state.tasks.filter((task) => !task.completed).length,
    revenueRiskCount: preVisitSyntheticVisits.filter((visit) => visit.revenueRisk.toLowerCase().includes('risk')).length,
    qualityReadyCount: preVisitSyntheticVisits.filter((visit) => visit.qualityStatus.toLowerCase().includes('ready')).length,
    careManagementCount: preVisitSyntheticVisits.filter((visit) => !visit.careManagementStatus.toLowerCase().includes('no care')).length,
    hardStopCount: effectiveScores.filter((score) => score.color === 'black').length,
    warningCount: effectiveScores.filter((score) => score.color === 'yellow' || score.color === 'red').length,
    devRuntimeBridge: state.devRuntimeBridge,
    actionLog: state.actionLog
  };
}

export function useSyntheticPreVisitStore() {
  const [state, dispatch] = useReducer(syntheticPreVisitReducer, undefined, buildSyntheticPreVisitInitialState);
  const view = useMemo(() => derivePreVisitCommandCenterView(state), [state]);
  return { state, view, dispatch };
}
