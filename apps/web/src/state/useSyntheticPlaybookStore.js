'use client';

import { useMemo, useReducer } from 'react';

export const syntheticPlaybookRuntimeSafety = Object.freeze({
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
  executesPlaybooks: false,
  marksServiceReady: false,
  advancesServiceState: false,
  completesChecklists: false,
  calculatesBillingReadiness: false,
  createsServiceOpportunities: false,
  productBehaviorImplemented: false
});

const playbookRows = Object.freeze([
  Object.freeze({
    playbookKey: 'playbook-package-a',
    packageLabel: 'Synthetic Playbook Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Primary care service playbook home review',
    ownerLabel: 'Service Playbook Lead',
    laneLabel: 'service_playbook_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    serviceLineLabel: 'primary care service-line label',
    visitTypeLabel: 'AWV / IPPE / chronic follow-up service mix',
    checklistLabel: 'checklist completion blocked label',
    serviceStateLabel: 'service state transition blocked label',
    opportunityLabel: 'service opportunity creation blocked label',
    guardrailLabel: 'service guardrail display label',
    billingReadinessLabel: 'billing readiness calculation blocked label',
    clinicalReadinessLabel: 'clinical readiness finalization blocked label',
    payerRuleLabel: 'payer rule display-only label',
    versionLabel: 'draft playbook version label',
    humanReviewLabel: 'human review required label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    playbookKey: 'playbook-package-b',
    packageLabel: 'Synthetic Playbook Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'AWV/IPPE playbook builder review',
    ownerLabel: 'AWV Reviewer',
    laneLabel: 'awv_ippe_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    serviceLineLabel: 'annual wellness workflow label',
    visitTypeLabel: 'AWV and IPPE readiness label',
    checklistLabel: 'HRA checklist display label',
    serviceStateLabel: 'AWV service state blocked label',
    opportunityLabel: 'wellness opportunity display label',
    guardrailLabel: 'preventive service guardrail label',
    billingReadinessLabel: 'AWV billing readiness blocked label',
    clinicalReadinessLabel: 'AWV clinical readiness review label',
    payerRuleLabel: 'MA payer rule review label',
    versionLabel: 'AWV draft version label',
    humanReviewLabel: 'medical director review label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    playbookKey: 'playbook-package-c',
    packageLabel: 'Synthetic Playbook Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'TCM playbook command view review',
    ownerLabel: 'TCM Reviewer',
    laneLabel: 'tcm_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    serviceLineLabel: 'post-discharge service label',
    visitTypeLabel: 'TCM command workflow label',
    checklistLabel: 'TCM checklist completion blocked label',
    serviceStateLabel: 'TCM service state blocked label',
    opportunityLabel: 'TCM opportunity creation blocked label',
    guardrailLabel: 'TCM timing guardrail label',
    billingReadinessLabel: 'TCM billing readiness blocked label',
    clinicalReadinessLabel: 'TCM clinical review label',
    payerRuleLabel: 'TCM payer rule display label',
    versionLabel: 'TCM playbook version label',
    humanReviewLabel: 'human review before service readiness label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    playbookKey: 'playbook-package-d',
    packageLabel: 'Synthetic Playbook Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Chronic disease follow-up playbook review',
    ownerLabel: 'Chronic Care Reviewer',
    laneLabel: 'chronic_followup_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    serviceLineLabel: 'chronic care follow-up label',
    visitTypeLabel: 'chronic follow-up and RPM review label',
    checklistLabel: 'chronic checklist display label',
    serviceStateLabel: 'chronic service state blocked label',
    opportunityLabel: 'care-management opportunity display label',
    guardrailLabel: 'chronic service guardrail label',
    billingReadinessLabel: 'chronic billing readiness blocked label',
    clinicalReadinessLabel: 'chronic clinical readiness review label',
    payerRuleLabel: 'value-based payer label',
    versionLabel: 'chronic playbook version label',
    humanReviewLabel: 'NP review required label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    playbookKey: 'playbook-package-e',
    packageLabel: 'Synthetic Playbook Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Procedure vaccine lab service guardrail board review',
    ownerLabel: 'Guardrail Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    serviceLineLabel: 'procedure vaccine lab service label',
    visitTypeLabel: 'procedure / vaccine / lab readiness label',
    checklistLabel: 'guardrail checklist blocked label',
    serviceStateLabel: 'service state transition blocked label',
    opportunityLabel: 'service opportunity blocked label',
    guardrailLabel: 'human safety guardrail required label',
    billingReadinessLabel: 'billing readiness calculation blocked label',
    clinicalReadinessLabel: 'clinical readiness finalization blocked label',
    payerRuleLabel: 'payer rule human review label',
    versionLabel: 'guardrail version review label',
    humanReviewLabel: 'human review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    playbookKey: 'playbook-package-f',
    packageLabel: 'Synthetic Playbook Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Service playbook ready review',
    ownerLabel: 'Playbook Reviewer',
    laneLabel: 'playbook_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    serviceLineLabel: 'service-line review ready label',
    visitTypeLabel: 'service mix ready label',
    checklistLabel: 'checklist review ready label',
    serviceStateLabel: 'service state review ready label',
    opportunityLabel: 'opportunity review ready label',
    guardrailLabel: 'guardrail review ready label',
    billingReadinessLabel: 'billing readiness review ready label',
    clinicalReadinessLabel: 'clinical readiness review ready label',
    payerRuleLabel: 'payer rule review ready label',
    versionLabel: 'version review ready label',
    humanReviewLabel: 'human review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'service-line', label: 'Service line', fieldName: 'serviceLineLabel', dueLabel: 'no service-line mutation' }),
  Object.freeze({ itemKey: 'visit-type', label: 'Visit type', fieldName: 'visitTypeLabel', dueLabel: 'no service classification' }),
  Object.freeze({ itemKey: 'checklist', label: 'Checklist', fieldName: 'checklistLabel', dueLabel: 'no checklist completion' }),
  Object.freeze({ itemKey: 'service-state', label: 'Service state', fieldName: 'serviceStateLabel', dueLabel: 'no state transition' }),
  Object.freeze({ itemKey: 'opportunity', label: 'Opportunity', fieldName: 'opportunityLabel', dueLabel: 'no opportunity creation' }),
  Object.freeze({ itemKey: 'guardrail', label: 'Guardrail', fieldName: 'guardrailLabel', dueLabel: 'no guardrail execution' }),
  Object.freeze({ itemKey: 'billing-readiness', label: 'Billing readiness', fieldName: 'billingReadinessLabel', dueLabel: 'no billing calculation' }),
  Object.freeze({ itemKey: 'clinical-readiness', label: 'Clinical readiness', fieldName: 'clinicalReadinessLabel', dueLabel: 'no clinical finalization' }),
  Object.freeze({ itemKey: 'payer-rule', label: 'Payer rule', fieldName: 'payerRuleLabel', dueLabel: 'no payer evaluation' }),
  Object.freeze({ itemKey: 'version', label: 'Version', fieldName: 'versionLabel', dueLabel: 'no version publishing' }),
  Object.freeze({ itemKey: 'human-review', label: 'Human review', fieldName: 'humanReviewLabel', dueLabel: 'no approval execution' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  awv_ippe_review: 1,
  tcm_review: 2,
  chronic_followup_review: 3,
  service_guardrail_review: 4,
  service_playbook_review: 5,
  playbook_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.playbookKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.playbookKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'playbook_ready') return 'readiness_green';
  if (laneLabel === 'service_playbook_review' || laneLabel === 'chronic_followup_review' || laneLabel === 'service_guardrail_review') return 'readiness_yellow';
  if (laneLabel === 'awv_ippe_review' || laneLabel === 'tcm_review') return 'readiness_red';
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
    playbookKey: row.playbookKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.playbookKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticPlaybookInitialState() {
  return {
    selectedPlaybookKey: playbookRows[0].playbookKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    serviceLineNotes: [],
    checklistNotes: [],
    guardrailNotes: [],
    billingNotes: [],
    clinicalNotes: [],
    versionNotes: [],
    actionLog: ['Synthetic Playbook module opened']
  };
}

export function syntheticPlaybookReducer(state, action) {
  if (action.type === 'select_playbook') return { ...state, selectedPlaybookKey: action.playbookKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_playbook_lane') return { ...state, laneOverrides: { ...state.laneOverrides, [action.playbookKey]: action.laneLabel }, actionLog: [`Moved ${action.playbookKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'assign_owner') return { ...state, ownerAssignments: { ...state.ownerAssignments, [action.playbookKey]: action.ownerLabel }, actionLog: [`Assigned ${action.playbookKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.playbookKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_service_line_note') return { ...state, serviceLineNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.serviceLineNotes].slice(0, 4), actionLog: [`Added service-line note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_checklist_note') return { ...state, checklistNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.checklistNotes].slice(0, 4), actionLog: [`Added checklist note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_guardrail_note') return { ...state, guardrailNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.guardrailNotes].slice(0, 4), actionLog: [`Added guardrail note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_billing_note') return { ...state, billingNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.billingNotes].slice(0, 4), actionLog: [`Added billing-readiness note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_clinical_note') return { ...state, clinicalNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.clinicalNotes].slice(0, 4), actionLog: [`Added clinical-readiness note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_version_note') return { ...state, versionNotes: [{ playbookKey: action.playbookKey, label: action.label }, ...state.versionNotes].slice(0, 4), actionLog: [`Added version note locally for ${action.playbookKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticPlaybookView(state) {
  const rows = playbookRows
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

  const selectedRow = rows.find((row) => row.playbookKey === state.selectedPlaybookKey) ?? rows[0] ?? playbookRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = playbookRows.reduce(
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
    totalItems: playbookRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Service Playbook Lead', 'AWV Reviewer', 'TCM Reviewer', 'Chronic Care Reviewer', 'Guardrail Reviewer', 'Playbook Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticPlaybookStore() {
  const [state, dispatch] = useReducer(syntheticPlaybookReducer, undefined, buildSyntheticPlaybookInitialState);
  const view = useMemo(() => deriveSyntheticPlaybookView(state), [state]);
  return { state, dispatch, view };
}
