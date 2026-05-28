'use client';

import { useMemo, useReducer } from 'react';

export const syntheticSupervisionRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsPayerSystems: false,
  callsCredentialingSystems: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsAuthentication: false,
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
  makesSupervisionDecisions: false,
  routesChartReview: false,
  completesChartReview: false,
  signsOffChartReview: false,
  updatesCredentialing: false,
  updatesPayerEnrollment: false,
  enforcesScopePolicy: false,
  makesLegalConclusions: false,
  productBehaviorImplemented: false
});

const supervisionRows = Object.freeze([
  Object.freeze({
    supervisionKey: 'supervision-packet-a',
    packetLabel: 'Synthetic Supervision Packet A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Supervision assignment board review',
    ownerLabel: 'Supervision Coordinator',
    laneLabel: 'assignment_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    npLabel: 'Owner NP',
    collaboratorLabel: 'Medical Director review label',
    chartReviewLabel: 'chart review routing blocked label',
    credentialingLabel: 'credentialing status display label',
    payerEnrollmentLabel: 'payer enrollment review label',
    scopePolicyLabel: 'scope policy display-only label',
    collaborationAgreementLabel: 'collaboration agreement review label',
    oversightLabel: 'medical director oversight label',
    supervisionWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    supervisionKey: 'supervision-packet-b',
    packetLabel: 'Synthetic Supervision Packet B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Chart review queue review',
    ownerLabel: 'Chart Review Coordinator',
    laneLabel: 'chart_review_queue',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    npLabel: 'Supervised NP 1',
    collaboratorLabel: 'collaborating physician review label',
    chartReviewLabel: 'chart review completion blocked label',
    credentialingLabel: 'credentialing dependency label',
    payerEnrollmentLabel: 'payer enrollment dependency label',
    scopePolicyLabel: 'scope policy dependency label',
    collaborationAgreementLabel: 'collaboration agreement dependency label',
    oversightLabel: 'medical director escalation label',
    supervisionWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    supervisionKey: 'supervision-packet-c',
    packetLabel: 'Synthetic Supervision Packet C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Medical director oversight console review',
    ownerLabel: 'Medical Director',
    laneLabel: 'medical_director_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    npLabel: 'Supervised NP 2',
    collaboratorLabel: 'medical director governance label',
    chartReviewLabel: 'oversight queue review label',
    credentialingLabel: 'credentialing review dependency label',
    payerEnrollmentLabel: 'payer enrollment review dependency label',
    scopePolicyLabel: 'scope policy human review label',
    collaborationAgreementLabel: 'agreement review display label',
    oversightLabel: 'signoff behavior blocked label',
    supervisionWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    supervisionKey: 'supervision-packet-d',
    packetLabel: 'Synthetic Supervision Packet D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Credentialing and payer enrollment tracker review',
    ownerLabel: 'Credentialing Coordinator',
    laneLabel: 'credentialing_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    npLabel: 'Supervised NP 3',
    collaboratorLabel: 'credentialing collaborator label',
    chartReviewLabel: 'chart review dependency label',
    credentialingLabel: 'credentialing mutation blocked label',
    payerEnrollmentLabel: 'payer enrollment mutation blocked label',
    scopePolicyLabel: 'scope policy dependency label',
    collaborationAgreementLabel: 'credentialing agreement label',
    oversightLabel: 'credentialing oversight label',
    supervisionWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    supervisionKey: 'supervision-packet-e',
    packetLabel: 'Synthetic Supervision Packet E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Scope policy matrix review',
    ownerLabel: 'Scope Policy Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    npLabel: 'Scope policy review group',
    collaboratorLabel: 'legal review blocked label',
    chartReviewLabel: 'chart review policy dependency label',
    credentialingLabel: 'credentialing policy dependency label',
    payerEnrollmentLabel: 'payer enrollment policy dependency label',
    scopePolicyLabel: 'scope policy enforcement blocked label',
    collaborationAgreementLabel: 'collaboration agreement human review label',
    oversightLabel: 'human legal and medical director review required label',
    supervisionWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    supervisionKey: 'supervision-packet-f',
    packetLabel: 'Synthetic Supervision Packet F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Supervision-ready review',
    ownerLabel: 'Supervision Reviewer',
    laneLabel: 'supervision_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    npLabel: 'Supervision review group',
    collaboratorLabel: 'collaborator review ready label',
    chartReviewLabel: 'chart review ready label',
    credentialingLabel: 'credentialing review ready label',
    payerEnrollmentLabel: 'payer enrollment review ready label',
    scopePolicyLabel: 'scope policy review ready label',
    collaborationAgreementLabel: 'agreement review ready label',
    oversightLabel: 'oversight review ready label',
    supervisionWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'np', label: 'NP supervision label', fieldName: 'npLabel', dueLabel: 'no supervision assignment' }),
  Object.freeze({ itemKey: 'collaborator', label: 'Collaborator', fieldName: 'collaboratorLabel', dueLabel: 'no collaborator routing' }),
  Object.freeze({ itemKey: 'chart-review', label: 'Chart review', fieldName: 'chartReviewLabel', dueLabel: 'no chart-review completion' }),
  Object.freeze({ itemKey: 'credentialing', label: 'Credentialing', fieldName: 'credentialingLabel', dueLabel: 'no credentialing mutation' }),
  Object.freeze({ itemKey: 'payer-enrollment', label: 'Payer enrollment', fieldName: 'payerEnrollmentLabel', dueLabel: 'no payer enrollment update' }),
  Object.freeze({ itemKey: 'scope-policy', label: 'Scope policy', fieldName: 'scopePolicyLabel', dueLabel: 'no scope-policy enforcement' }),
  Object.freeze({ itemKey: 'collaboration-agreement', label: 'Collaboration agreement', fieldName: 'collaborationAgreementLabel', dueLabel: 'no agreement publication' }),
  Object.freeze({ itemKey: 'oversight', label: 'Medical director oversight', fieldName: 'oversightLabel', dueLabel: 'no signoff behavior' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  chart_review_queue: 1,
  medical_director_review: 2,
  credentialing_review: 3,
  scope_policy_review: 4,
  assignment_review: 5,
  supervision_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.supervisionKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.supervisionKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'supervision_ready') return 'readiness_green';
  if (laneLabel === 'assignment_review' || laneLabel === 'credentialing_review' || laneLabel === 'scope_policy_review') return 'readiness_yellow';
  if (laneLabel === 'chart_review_queue' || laneLabel === 'medical_director_review') return 'readiness_red';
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
    supervisionKey: row.supervisionKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.supervisionKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticSupervisionInitialState() {
  return {
    selectedSupervisionKey: supervisionRows[0].supervisionKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    assignmentNotes: [],
    chartReviewNotes: [],
    credentialingNotes: [],
    scopePolicyNotes: [],
    oversightNotes: [],
    actionLog: ['Synthetic Supervision module opened']
  };
}

export function syntheticSupervisionReducer(state, action) {
  if (action.type === 'select_supervision') return { ...state, selectedSupervisionKey: action.supervisionKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_supervision_lane') return { ...state, laneOverrides: { ...state.laneOverrides, [action.supervisionKey]: action.laneLabel }, actionLog: [`Moved ${action.supervisionKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'assign_owner') return { ...state, ownerAssignments: { ...state.ownerAssignments, [action.supervisionKey]: action.ownerLabel }, actionLog: [`Assigned ${action.supervisionKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.supervisionKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_assignment_note') return { ...state, assignmentNotes: [{ supervisionKey: action.supervisionKey, label: action.label }, ...state.assignmentNotes].slice(0, 4), actionLog: [`Added assignment note locally for ${action.supervisionKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_chart_review_note') return { ...state, chartReviewNotes: [{ supervisionKey: action.supervisionKey, label: action.label }, ...state.chartReviewNotes].slice(0, 4), actionLog: [`Added chart-review note locally for ${action.supervisionKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_credentialing_note') return { ...state, credentialingNotes: [{ supervisionKey: action.supervisionKey, label: action.label }, ...state.credentialingNotes].slice(0, 4), actionLog: [`Added credentialing note locally for ${action.supervisionKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_scope_policy_note') return { ...state, scopePolicyNotes: [{ supervisionKey: action.supervisionKey, label: action.label }, ...state.scopePolicyNotes].slice(0, 4), actionLog: [`Added scope-policy note locally for ${action.supervisionKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_oversight_note') return { ...state, oversightNotes: [{ supervisionKey: action.supervisionKey, label: action.label }, ...state.oversightNotes].slice(0, 4), actionLog: [`Added oversight note locally for ${action.supervisionKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticSupervisionView(state) {
  const rows = supervisionRows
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

  const selectedRow = rows.find((row) => row.supervisionKey === state.selectedSupervisionKey) ?? rows[0] ?? supervisionRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = supervisionRows.reduce(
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
    totalItems: supervisionRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Supervision Coordinator', 'Chart Review Coordinator', 'Medical Director', 'Credentialing Coordinator', 'Scope Policy Reviewer', 'Supervision Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticSupervisionStore() {
  const [state, dispatch] = useReducer(syntheticSupervisionReducer, undefined, buildSyntheticSupervisionInitialState);
  const view = useMemo(() => deriveSyntheticSupervisionView(state), [state]);
  return { state, dispatch, view };
}
