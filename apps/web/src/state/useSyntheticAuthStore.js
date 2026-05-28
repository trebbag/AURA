'use client';

import { useMemo, useReducer } from 'react';

import { m12SyntheticAuthScenario } from '../m12-synthetic-auth-slice.mjs';

export const syntheticAuthRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  callsPayerSystems: false,
  evaluatesPayerRules: false,
  submitsAuthorizations: false,
  ingestsPayerDecisions: false,
  routesReferrals: false,
  checksMedicalNecessity: false,
  determinesMedicalNecessity: false,
  updatesDenialRules: false,
  preventsDenialsAutomatically: false,
  deniesCare: false,
  performsAuthorization: false,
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
  Object.freeze({ itemKey: 'rule', label: 'Payer rule source freshness', fieldName: 'ruleStatusLabel', dueLabel: 'before scrub' }),
  Object.freeze({ itemKey: 'authorization', label: 'Authorization packet', fieldName: 'authorizationStatusLabel', dueLabel: 'before check-in' }),
  Object.freeze({ itemKey: 'referral', label: 'Referral source status', fieldName: 'referralStatusLabel', dueLabel: 'front desk review' }),
  Object.freeze({ itemKey: 'necessity', label: 'Medical necessity boundary', fieldName: 'medicalNecessityLabel', dueLabel: 'human review only' }),
  Object.freeze({ itemKey: 'denial', label: 'Denial-prevention watch', fieldName: 'denialPreventionLabel', dueLabel: 'human review only' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  referral_watch: 1,
  auth_review: 2,
  ready_for_review: 3
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.authKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.authKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_review') return 'readiness_green';
  if (laneLabel === 'auth_review') return 'readiness_yellow';
  if (laneLabel === 'referral_watch') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '76';
  if (readinessLabel === 'readiness_red') return '49';
  if (readinessLabel === 'readiness_black') return '29';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    authKey: row.authKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.authKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticAuthInitialState() {
  return {
    selectedAuthKey: m12SyntheticAuthScenario.authRows[0].authKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    authNotes: [],
    referralNotes: [],
    necessityNotes: [],
    denialWatchNotes: [],
    actionLog: ['Synthetic Auth module opened']
  };
}

export function syntheticAuthReducer(state, action) {
  if (action.type === 'select_auth_item') return { ...state, selectedAuthKey: action.authKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_auth_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.authKey]: action.laneLabel },
      actionLog: [`Set synthetic auth lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.authKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} auth evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.authKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.authKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic Auth owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_auth_note') {
    return {
      ...state,
      authNotes: [{ noteKey: `m12-auth-note-${state.authNotes.length + 1}`, authKey: action.authKey, label: action.label }, ...state.authNotes],
      actionLog: ['Added synthetic authorization review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_referral_note') {
    return {
      ...state,
      referralNotes: [{ noteKey: `m12-referral-note-${state.referralNotes.length + 1}`, authKey: action.authKey, label: action.label }, ...state.referralNotes],
      actionLog: ['Added synthetic referral review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_necessity_note') {
    return {
      ...state,
      necessityNotes: [{ noteKey: `m12-necessity-note-${state.necessityNotes.length + 1}`, authKey: action.authKey, label: action.label }, ...state.necessityNotes],
      actionLog: ['Added synthetic medical-necessity boundary note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_denial_watch_note') {
    return {
      ...state,
      denialWatchNotes: [{ noteKey: `m12-denial-watch-note-${state.denialWatchNotes.length + 1}`, authKey: action.authKey, label: action.label }, ...state.denialWatchNotes],
      actionLog: ['Added synthetic denial-prevention watch note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticAuthView(state) {
  const allRows = m12SyntheticAuthScenario.authRows.map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveAuthScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.authScoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_review', 'auth_review', 'referral_watch', 'human_decision_needed'];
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
  const selectedRow = allRows.find((row) => row.authKey === state.selectedAuthKey) ?? allRows[0];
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
    authNoteCount: state.authNotes.length,
    referralNoteCount: state.referralNotes.length,
    necessityNoteCount: state.necessityNotes.length,
    denialWatchNoteCount: state.denialWatchNotes.length,
    openAuthRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticAuthStore() {
  const [state, dispatch] = useReducer(syntheticAuthReducer, undefined, buildSyntheticAuthInitialState);
  const view = useMemo(() => deriveSyntheticAuthView(state), [state]);
  return { state, view, dispatch };
}
