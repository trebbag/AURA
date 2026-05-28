'use client';

import { useMemo, useReducer } from 'react';

import { m04SyntheticWorkScenario } from '../m04-synthetic-work-slice.mjs';

export const syntheticWorkQueueRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  persistsTasks: false,
  mutatesQueues: false,
  createsTasks: false,
  updatesTasks: false,
  assignsRealTasks: false,
  completesRealTasks: false,
  escalatesRealTasks: false,
  startsWorkflowRuns: false,
  signalsWorkflowRuns: false,
  retriesWorkflowRuns: false,
  replaysEvents: false,
  createsDeadLetters: false,
  executesCompensation: false,
  evaluatesSlaPolicies: false,
  evaluatesEscalationRules: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  productBehaviorImplemented: false
});

const evidenceItems = Object.freeze([
  Object.freeze({ itemKey: 'source', label: 'Source packet review', domainLabel: 'Source', dueLabel: 'Before queue review' }),
  Object.freeze({ itemKey: 'owner', label: 'Owner and due-window review', domainLabel: 'Owner', dueLabel: 'Before shift huddle' }),
  Object.freeze({ itemKey: 'sla', label: 'SLA pressure label review', domainLabel: 'SLA', dueLabel: 'Before due window' }),
  Object.freeze({ itemKey: 'workflow', label: 'Workflow trace label review', domainLabel: 'Workflow', dueLabel: 'Visibility only' }),
  Object.freeze({ itemKey: 'escalation', label: 'Escalation label review', domainLabel: 'Escalation', dueLabel: 'Human review only' }),
  Object.freeze({ itemKey: 'audit', label: 'Audit boundary review', domainLabel: 'Audit', dueLabel: 'not_persisted' })
]);

const slaRank = Object.freeze({
  blocked: 0,
  at_risk: 1,
  due_soon: 2,
  on_track: 3
});

function slaForTask(task, overrides = {}) {
  return overrides[task.taskKey] ?? task.slaLabel;
}

function ownerForTask(task, ownerAssignments = {}) {
  return ownerAssignments[task.taskKey] ?? task.ownerLabel;
}

function valueForEvidence(task, itemKey) {
  if (itemKey === 'source') return task.sourceStatusLabel;
  if (itemKey === 'owner') return `${task.ownerLabel} / ${task.dueWindowLabel}`;
  if (itemKey === 'sla') return task.slaLabel;
  if (itemKey === 'workflow') return task.workflowTraceLabel;
  if (itemKey === 'escalation') return task.escalationLabel;
  return task.auditRef;
}

function buildEvidenceRows(task, state) {
  return evidenceItems.map((item) => ({
    ...item,
    taskKey: task.taskKey,
    ownerLabel: ownerForTask(task, state.ownerAssignments),
    valueLabel: valueForEvidence(task, item.itemKey),
    reviewed: state.reviewedItems.includes(`${task.taskKey}:${item.itemKey}`)
  }));
}

export function buildSyntheticWorkQueueInitialState() {
  return {
    selectedTaskKey: m04SyntheticWorkScenario.taskRows[0].taskKey,
    queueFilter: 'all',
    ownerFilter: 'all',
    slaFilter: 'all',
    sortMode: 'sla',
    drawerOpen: true,
    slaOverrides: {},
    ownerAssignments: {},
    reviewedItems: [],
    traceNotes: [],
    reviewedTraceSections: [],
    blockers: m04SyntheticWorkScenario.taskRows
      .filter((task) => task.readinessLabel === 'readiness_red' || task.readinessLabel === 'readiness_black')
      .map((task, index) => ({
        blockerKey: `m04-blocker-${index + 1}`,
        taskKey: task.taskKey,
        label: `${task.escalationLabel} / ${task.dueWindowLabel}`,
        ownerLabel: task.ownerLabel,
        discussed: false
      })),
    actionLog: ['Synthetic Work module opened']
  };
}

export function syntheticWorkQueueReducer(state, action) {
  if (action.type === 'select_task') return { ...state, selectedTaskKey: action.taskKey, drawerOpen: true };
  if (action.type === 'set_queue_filter') return { ...state, queueFilter: action.queueFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sla_filter') return { ...state, slaFilter: action.slaFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_sla_lane') {
    return {
      ...state,
      slaOverrides: { ...state.slaOverrides, [action.taskKey]: action.slaLabel },
      actionLog: [`Set synthetic SLA lane ${action.slaLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_item_reviewed') {
    const key = `${action.taskKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedItems: [...new Set([...state.reviewedItems, key])],
      actionLog: [`Marked synthetic ${action.itemKey} evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.taskKey]: action.ownerLabel },
      blockers: state.blockers.map((blocker) => (blocker.taskKey === action.taskKey ? { ...blocker, ownerLabel: action.ownerLabel } : blocker)),
      actionLog: [`Assigned synthetic owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_blocker') {
    const blocker = {
      blockerKey: `local-m04-blocker-${state.blockers.length + 1}`,
      taskKey: action.taskKey,
      label: 'Local synthetic blocker label',
      ownerLabel: ownerForTask(m04SyntheticWorkScenario.taskRows.find((task) => task.taskKey === action.taskKey) ?? m04SyntheticWorkScenario.taskRows[0], state.ownerAssignments),
      discussed: false
    };
    return {
      ...state,
      blockers: [blocker, ...state.blockers],
      actionLog: ['Added synthetic blocker label', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_blocker_discussed') {
    return {
      ...state,
      blockers: state.blockers.map((blocker) => (blocker.blockerKey === action.blockerKey ? { ...blocker, discussed: true } : blocker)),
      actionLog: ['Marked synthetic blocker discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_trace_note') {
    return {
      ...state,
      traceNotes: [{ noteKey: `m04-trace-note-${state.traceNotes.length + 1}`, taskKey: action.taskKey, label: action.label }, ...state.traceNotes],
      actionLog: ['Added synthetic trace note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_trace_reviewed') {
    const key = `${action.taskKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedTraceSections: [...new Set([...state.reviewedTraceSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} trace reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticWorkQueueView(state) {
  const allTasks = m04SyntheticWorkScenario.taskRows.map((task) => ({
    ...task,
    effectiveSlaLabel: slaForTask(task, state.slaOverrides),
    effectiveOwnerLabel: ownerForTask(task, state.ownerAssignments)
  }));
  const ownerOptions = ['all', ...new Set(allTasks.map((task) => task.effectiveOwnerLabel))];
  const queueOptions = ['all', ...new Set(allTasks.map((task) => task.queueLabel))];
  const slaOptions = ['all', 'on_track', 'due_soon', 'at_risk', 'blocked'];
  const tasks = allTasks
    .filter((task) => {
      const queueMatches = state.queueFilter === 'all' || task.queueLabel === state.queueFilter;
      const ownerMatches = state.ownerFilter === 'all' || task.effectiveOwnerLabel === state.ownerFilter;
      const slaMatches = state.slaFilter === 'all' || task.effectiveSlaLabel === state.slaFilter;
      return queueMatches && ownerMatches && slaMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'module') return left.dependencyModuleId.localeCompare(right.dependencyModuleId);
      return slaRank[left.effectiveSlaLabel] - slaRank[right.effectiveSlaLabel];
    });
  const selectedBaseTask = allTasks.find((task) => task.taskKey === state.selectedTaskKey) ?? allTasks[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedBaseTask, state);
  const slaDistribution = ['on_track', 'due_soon', 'at_risk', 'blocked'].map((slaLabel) => ({
    slaLabel,
    count: allTasks.filter((task) => task.effectiveSlaLabel === slaLabel).length
  }));
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allTasks.filter((task) => task.readinessLabel === readinessLabel).length
  }));

  return {
    allTasks,
    tasks,
    selectedTask: selectedBaseTask,
    selectedEvidenceRows,
    ownerOptions,
    queueOptions,
    slaOptions,
    sortOptions: ['sla', 'owner', 'module'],
    slaDistribution,
    readinessDistribution,
    blockers: state.blockers,
    selectedBlockers: state.blockers.filter((blocker) => blocker.taskKey === selectedBaseTask.taskKey),
    traceNotes: state.traceNotes.filter((note) => note.taskKey === selectedBaseTask.taskKey),
    reviewedTraceSections: state.reviewedTraceSections.filter((key) => key.startsWith(`${selectedBaseTask.taskKey}:`)),
    openBlockerCount: state.blockers.filter((blocker) => !blocker.discussed).length,
    reviewedItemCount: state.reviewedItems.length,
    traceNoteCount: state.traceNotes.length,
    reviewedTraceCount: state.reviewedTraceSections.length,
    blockedTaskCount: allTasks.filter((task) => task.effectiveSlaLabel === 'blocked').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticWorkQueueStore() {
  const [state, dispatch] = useReducer(syntheticWorkQueueReducer, undefined, buildSyntheticWorkQueueInitialState);
  const view = useMemo(() => deriveSyntheticWorkQueueView(state), [state]);
  return { state, view, dispatch };
}
