'use client';

import { useMemo, useReducer } from 'react';

import { m15SyntheticCareOpsScenario } from '../m15-synthetic-careops-slice.mjs';

export const syntheticCareOpsRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  detectsCareManagementEligibility: false,
  determinesClinicalAppropriateness: false,
  determinesPayerCoverage: false,
  activatesCarePrograms: false,
  performsCareManagementEnrollment: false,
  capturesConsent: false,
  createsCarePlans: false,
  approvesCarePlans: false,
  opensMonthlyServicePeriods: false,
  tracksMonthlyActivity: false,
  tracksTimeThresholds: false,
  calculatesBillingReadiness: false,
  detectsDuplicateBillingRisk: false,
  startsTcmWorkflow: false,
  assignsRpmDevices: false,
  routesCareManagementTasks: false,
  performsPatientOutreach: false,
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

const careOpsTemplates = Object.freeze([
  Object.freeze({
    programLabel: 'AWV plus APCM readiness review',
    serviceMixLabel: 'AWV / APCM / quality-gap support',
    laneLabel: 'program_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    consentLabel: 'consent review blocked',
    carePlanLabel: 'draft care-plan source label',
    monthlyLabel: 'monthly period not opened',
    duplicateLabel: 'duplicate billing review label',
    escalationLabel: 'NP decision needed label'
  }),
  Object.freeze({
    programLabel: 'TCM continuity review',
    serviceMixLabel: 'TCM / records / follow-up timing',
    laneLabel: 'transition_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '54',
    consentLabel: 'source freshness review open',
    carePlanLabel: 'transition plan placeholder',
    monthlyLabel: 'TCM workflow not started',
    duplicateLabel: 'duplicate TCM review label',
    escalationLabel: 'care manager review needed'
  }),
  Object.freeze({
    programLabel: 'RPM readiness review',
    serviceMixLabel: 'RPM / chronic follow-up support',
    laneLabel: 'device_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '88',
    consentLabel: 'consent source label only',
    carePlanLabel: 'device fit source label',
    monthlyLabel: 'monthly activity tracking disabled',
    duplicateLabel: 'billing readiness not calculated',
    escalationLabel: 'device readiness review label'
  }),
  Object.freeze({
    programLabel: 'Urgent same-day care-plan boundary',
    serviceMixLabel: 'same-day / care-plan draft review',
    laneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '30',
    consentLabel: 'human review required',
    carePlanLabel: 'care-plan approval blocked',
    monthlyLabel: 'monthly period blocked',
    duplicateLabel: 'duplicate review unresolved',
    escalationLabel: 'NP owner review required'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'program', label: 'Program opportunity source', fieldName: 'programLabel', dueLabel: 'before huddle' }),
  Object.freeze({ itemKey: 'consent', label: 'Consent readiness', fieldName: 'consentLabel', dueLabel: 'human review only' }),
  Object.freeze({ itemKey: 'care-plan', label: 'Care-plan draft', fieldName: 'carePlanLabel', dueLabel: 'draft review only' }),
  Object.freeze({ itemKey: 'monthly', label: 'Monthly activity boundary', fieldName: 'monthlyLabel', dueLabel: 'not opened' }),
  Object.freeze({ itemKey: 'duplicate', label: 'Duplicate billing review', fieldName: 'duplicateLabel', dueLabel: 'no billing clearance' }),
  Object.freeze({ itemKey: 'source', label: 'Source confidence', fieldName: 'sourceLabel', dueLabel: 'metadata only' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  transition_review: 1,
  program_review: 2,
  enrollment_review: 3,
  device_review: 4,
  care_plan_review: 5,
  ready_for_review: 6
});

function buildCareOpsRows() {
  return m15SyntheticCareOpsScenario.contexts.map((context, index) => {
    const template = careOpsTemplates[index] ?? careOpsTemplates[0];
    return {
      careOpsKey: context.contextKey,
      visitLabel: context.sourceVisitLabel.replace('Synthetic Visit', 'Synthetic Patient'),
      timeLabel: index === 0 ? '08:00' : index === 1 ? '08:30' : index === 2 ? '09:00' : '09:30',
      ownerLabel: context.ownerLabel,
      maOwnerLabel: `MA Pod ${index + 1}`,
      npOwnerLabel: index === 0 ? 'NP Owner' : `Supervised NP ${index}`,
      dueWindowLabel: context.dueWindowLabel,
      opportunityLabel: context.opportunityLabel,
      blockerLabel: context.blockerLabel,
      sourceLabel: context.sourceLabel,
      auditRef: context.auditRef,
      ...template
    };
  });
}

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.careOpsKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.careOpsKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_review') return 'readiness_green';
  if (laneLabel === 'device_review') return 'readiness_green';
  if (laneLabel === 'program_review' || laneLabel === 'enrollment_review' || laneLabel === 'care_plan_review') return 'readiness_yellow';
  if (laneLabel === 'transition_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '88';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '54';
  if (readinessLabel === 'readiness_black') return '30';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    careOpsKey: row.careOpsKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.careOpsKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticCareOpsInitialState() {
  return {
    selectedCareOpsKey: m15SyntheticCareOpsScenario.contexts[0].contextKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    opportunityNotes: [],
    transitionNotes: [],
    enrollmentNotes: [],
    deviceNotes: [],
    carePlanNotes: [],
    actionLog: ['Synthetic CareOps module opened']
  };
}

export function syntheticCareOpsReducer(state, action) {
  if (action.type === 'select_careops_item') return { ...state, selectedCareOpsKey: action.careOpsKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_careops_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.careOpsKey]: action.laneLabel },
      actionLog: [`Set synthetic CareOps lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.careOpsKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} CareOps evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.careOpsKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.careOpsKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic CareOps owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_opportunity_note') {
    return {
      ...state,
      opportunityNotes: [{ noteKey: `m15-opportunity-note-${state.opportunityNotes.length + 1}`, careOpsKey: action.careOpsKey, label: action.label }, ...state.opportunityNotes],
      actionLog: ['Added synthetic opportunity review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_transition_note') {
    return {
      ...state,
      transitionNotes: [{ noteKey: `m15-transition-note-${state.transitionNotes.length + 1}`, careOpsKey: action.careOpsKey, label: action.label }, ...state.transitionNotes],
      actionLog: ['Added synthetic TCM continuity note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_enrollment_note') {
    return {
      ...state,
      enrollmentNotes: [{ noteKey: `m15-enrollment-note-${state.enrollmentNotes.length + 1}`, careOpsKey: action.careOpsKey, label: action.label }, ...state.enrollmentNotes],
      actionLog: ['Added synthetic enrollment boundary note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_device_note') {
    return {
      ...state,
      deviceNotes: [{ noteKey: `m15-device-note-${state.deviceNotes.length + 1}`, careOpsKey: action.careOpsKey, label: action.label }, ...state.deviceNotes],
      actionLog: ['Added synthetic RPM device-readiness note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_care_plan_note') {
    return {
      ...state,
      carePlanNotes: [{ noteKey: `m15-care-plan-note-${state.carePlanNotes.length + 1}`, careOpsKey: action.careOpsKey, label: action.label }, ...state.carePlanNotes],
      actionLog: ['Added synthetic care-plan draft note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticCareOpsView(state) {
  const allRows = buildCareOpsRows().map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveCareOpsScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_review', 'program_review', 'transition_review', 'enrollment_review', 'device_review', 'care_plan_review', 'human_decision_needed'];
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
  const selectedRow = allRows.find((row) => row.careOpsKey === state.selectedCareOpsKey) ?? allRows[0];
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
    opportunityNoteCount: state.opportunityNotes.length,
    transitionNoteCount: state.transitionNotes.length,
    enrollmentNoteCount: state.enrollmentNotes.length,
    deviceNoteCount: state.deviceNotes.length,
    carePlanNoteCount: state.carePlanNotes.length,
    openCareOpsRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticCareOpsStore() {
  const [state, dispatch] = useReducer(syntheticCareOpsReducer, undefined, buildSyntheticCareOpsInitialState);
  const view = useMemo(() => deriveSyntheticCareOpsView(state), [state]);
  return { state, view, dispatch };
}
