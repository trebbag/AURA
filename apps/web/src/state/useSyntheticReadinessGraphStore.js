'use client';

import { useMemo, useReducer } from 'react';

import { m03ReadinessGraphVerticalScenario } from '../m03-readiness-graph-vertical-slice.mjs';
import { m04SyntheticWorkScenario } from '../m04-synthetic-work-slice.mjs';

export const syntheticReadinessGraphRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  mutatesVisitGraphs: false,
  createsReadinessScores: false,
  calculatesReadinessScores: false,
  evaluatesReadinessDomains: false,
  validatesSourceLinks: false,
  resolvesBlockingIssues: false,
  locksReadiness: false,
  unlocksReadiness: false,
  routesTasks: false,
  executesStopRules: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  finalizesMedicalNecessity: false,
  performsInfectionControlDecisioning: false,
  productBehaviorImplemented: false
});

const domainTemplates = Object.freeze([
  Object.freeze({ domainKey: 'clinical', label: 'Clinical readiness label', baselineStatus: 'review_required', dueLabel: 'Before NP review' }),
  Object.freeze({ domainKey: 'revenue', label: 'Revenue readiness label', baselineStatus: 'source_context_only', dueLabel: 'Before check-in' }),
  Object.freeze({ domainKey: 'quality', label: 'Quality readiness label', baselineStatus: 'measure_context_label', dueLabel: 'Before huddle' }),
  Object.freeze({ domainKey: 'patient', label: 'Patient readiness label', baselineStatus: 'human_review_required', dueLabel: 'Before arrival' }),
  Object.freeze({ domainKey: 'flow', label: 'Flow readiness label', baselineStatus: 'dependency_visible', dueLabel: 'Before rooming' }),
  Object.freeze({ domainKey: 'np', label: 'NP readiness label', baselineStatus: 'handoff_context_only', dueLabel: 'Before encounter' }),
  Object.freeze({ domainKey: 'source', label: 'Source confidence label', baselineStatus: 'source_metadata_only', dueLabel: 'Review only' })
]);

const timelineTemplates = Object.freeze([
  Object.freeze({ stepKey: 'previsit', label: 'PreVisit prep label', moduleId: 'M07', statusLabel: 'prepared_context' }),
  Object.freeze({ stepKey: 'frontdesk', label: 'FrontDesk readiness label', moduleId: 'M08', statusLabel: 'arrival_dependency' }),
  Object.freeze({ stepKey: 'work', label: 'Work queue blocker label', moduleId: 'M04', statusLabel: 'task_visibility' }),
  Object.freeze({ stepKey: 'rooming', label: 'Rooming handoff label', moduleId: 'M16', statusLabel: 'rooming_context' }),
  Object.freeze({ stepKey: 'np', label: 'NP review label', moduleId: 'M17', statusLabel: 'decision_context' })
]);

const readinessRank = Object.freeze({
  readiness_black: 0,
  readiness_red: 1,
  readiness_yellow: 2,
  readiness_green: 3
});

function readinessForVisit(visit, overrides = {}) {
  return overrides[visit.visitKey] ?? visit.readinessLabel;
}

function ownerForVisit(visit, ownerAssignments = {}) {
  return ownerAssignments[visit.visitKey] ?? visit.ownerLabel;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '91';
  if (readinessLabel === 'readiness_yellow') return '78';
  if (readinessLabel === 'readiness_red') return '54';
  if (readinessLabel === 'readiness_black') return '32';
  return baselineScore;
}

function buildDomainRows(visit, state) {
  return domainTemplates.map((domain) => ({
    ...domain,
    visitKey: visit.visitKey,
    ownerLabel: ownerForVisit(visit, state.ownerAssignments),
    reviewed: state.reviewedDomains.includes(`${visit.visitKey}:${domain.domainKey}`),
    statusLabel: domain.domainKey === 'flow' ? visit.primaryBlockerLabel : domain.baselineStatus,
    readinessLabel: readinessForVisit(visit, state.readinessOverrides)
  }));
}

function buildTimelineRows(visit, state) {
  return timelineTemplates.map((step) => ({
    ...step,
    visitKey: visit.visitKey,
    reviewed: state.reviewedSourceSections.includes(`${visit.visitKey}:${step.stepKey}`),
    sourceLabel: visit.dependencyLabels.find((label) => label.includes(step.moduleId)) ?? step.statusLabel,
    ownerLabel: ownerForVisit(visit, state.ownerAssignments)
  }));
}

export function buildSyntheticReadinessGraphInitialState() {
  return {
    selectedVisitKey: m03ReadinessGraphVerticalScenario.visitRows[0].visitKey,
    readinessFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    readinessOverrides: {},
    ownerAssignments: {},
    reviewedDomains: [],
    reviewedSourceSections: [],
    sourceNotes: [],
    blockers: m03ReadinessGraphVerticalScenario.visitRows
      .filter((visit) => visit.readinessLabel === 'readiness_red' || visit.readinessLabel === 'readiness_black')
      .map((visit, index) => ({
        blockerKey: `m03-blocker-${index + 1}`,
        visitKey: visit.visitKey,
        label: visit.primaryBlockerLabel,
        ownerLabel: visit.ownerLabel,
        dependencyLabel: m04SyntheticWorkScenario.taskRows.find((task) => task.visitLabel === visit.visitLabel)?.taskLabel ?? 'M04 dependency label',
        discussed: false
      })),
    actionLog: ['Synthetic Readiness Graph module opened']
  };
}

export function syntheticReadinessGraphReducer(state, action) {
  if (action.type === 'select_visit') return { ...state, selectedVisitKey: action.visitKey, drawerOpen: true };
  if (action.type === 'set_readiness_filter') return { ...state, readinessFilter: action.readinessFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_readiness_lane') {
    return {
      ...state,
      readinessOverrides: { ...state.readinessOverrides, [action.visitKey]: action.readinessLabel },
      actionLog: [`Set synthetic readiness lane ${action.readinessLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_domain_reviewed') {
    const key = `${action.visitKey}:${action.domainKey}`;
    return {
      ...state,
      reviewedDomains: [...new Set([...state.reviewedDomains, key])],
      actionLog: [`Marked synthetic ${action.domainKey} domain reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.visitKey]: action.ownerLabel },
      blockers: state.blockers.map((blocker) => (blocker.visitKey === action.visitKey ? { ...blocker, ownerLabel: action.ownerLabel } : blocker)),
      actionLog: [`Assigned synthetic readiness owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_blocker') {
    const visit = m03ReadinessGraphVerticalScenario.visitRows.find((row) => row.visitKey === action.visitKey) ?? m03ReadinessGraphVerticalScenario.visitRows[0];
    const blocker = {
      blockerKey: `local-m03-blocker-${state.blockers.length + 1}`,
      visitKey: action.visitKey,
      label: 'Local synthetic readiness blocker label',
      ownerLabel: ownerForVisit(visit, state.ownerAssignments),
      dependencyLabel: 'local source review only',
      discussed: false
    };
    return {
      ...state,
      blockers: [blocker, ...state.blockers],
      actionLog: ['Added synthetic readiness blocker', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_blocker_discussed') {
    return {
      ...state,
      blockers: state.blockers.map((blocker) => (blocker.blockerKey === action.blockerKey ? { ...blocker, discussed: true } : blocker)),
      actionLog: ['Marked synthetic readiness blocker discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_source_note') {
    return {
      ...state,
      sourceNotes: [{ noteKey: `m03-source-note-${state.sourceNotes.length + 1}`, visitKey: action.visitKey, label: action.label }, ...state.sourceNotes],
      actionLog: ['Added synthetic source note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_source_reviewed') {
    const key = `${action.visitKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSourceSections: [...new Set([...state.reviewedSourceSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} source reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticReadinessGraphView(state) {
  const allVisits = m03ReadinessGraphVerticalScenario.visitRows.map((visit) => {
    const effectiveReadinessLabel = readinessForVisit(visit, state.readinessOverrides);
    return {
      ...visit,
      effectiveReadinessLabel,
      effectiveReadinessScoreLabel: scoreForReadiness(effectiveReadinessLabel, visit.readinessScoreLabel),
      effectiveOwnerLabel: ownerForVisit(visit, state.ownerAssignments)
    };
  });
  const readinessOptions = ['all', 'readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'];
  const ownerOptions = ['all', ...new Set(allVisits.map((visit) => visit.effectiveOwnerLabel))];
  const visits = allVisits
    .filter((visit) => {
      const readinessMatches = state.readinessFilter === 'all' || visit.effectiveReadinessLabel === state.readinessFilter;
      const ownerMatches = state.ownerFilter === 'all' || visit.effectiveOwnerLabel === state.ownerFilter;
      return readinessMatches && ownerMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'due') return left.dueWindowLabel.localeCompare(right.dueWindowLabel);
      return readinessRank[left.effectiveReadinessLabel] - readinessRank[right.effectiveReadinessLabel];
    });
  const selectedBaseVisit = allVisits.find((visit) => visit.visitKey === state.selectedVisitKey) ?? allVisits[0];
  const selectedDomainRows = buildDomainRows(selectedBaseVisit, state);
  const selectedTimelineRows = buildTimelineRows(selectedBaseVisit, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allVisits.filter((visit) => visit.effectiveReadinessLabel === readinessLabel).length
  }));
  const dependencyRows = m04SyntheticWorkScenario.taskRows.map((task) => ({
    dependencyKey: `${task.taskKey}:dependency`,
    visitLabel: task.visitLabel,
    moduleId: task.dependencyModuleId,
    label: task.taskLabel,
    ownerLabel: ownerForVisit(selectedBaseVisit, state.ownerAssignments),
    dueWindowLabel: task.dueWindowLabel,
    readinessLabel: task.readinessLabel,
    auditRef: task.auditRef
  }));

  return {
    allVisits,
    visits,
    selectedVisit: selectedBaseVisit,
    selectedDomainRows,
    selectedTimelineRows,
    dependencyRows,
    readinessOptions,
    ownerOptions,
    sortOptions: ['risk', 'owner', 'due'],
    readinessDistribution,
    blockers: state.blockers,
    selectedBlockers: state.blockers.filter((blocker) => blocker.visitKey === selectedBaseVisit.visitKey),
    sourceNotes: state.sourceNotes.filter((note) => note.visitKey === selectedBaseVisit.visitKey),
    openBlockerCount: state.blockers.filter((blocker) => !blocker.discussed).length,
    reviewedDomainCount: state.reviewedDomains.length,
    reviewedSourceCount: state.reviewedSourceSections.length,
    sourceNoteCount: state.sourceNotes.length,
    hardStopCount: allVisits.filter((visit) => visit.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticReadinessGraphStore() {
  const [state, dispatch] = useReducer(syntheticReadinessGraphReducer, undefined, buildSyntheticReadinessGraphInitialState);
  const view = useMemo(() => deriveSyntheticReadinessGraphView(state), [state]);
  return { state, view, dispatch };
}
