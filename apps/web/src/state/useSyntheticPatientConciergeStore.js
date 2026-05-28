'use client';

import { useMemo, useReducer } from 'react';

export const syntheticPatientConciergeRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  sendsPatientMessages: false,
  processesPatientReplies: false,
  launchesSmsWebCampaigns: false,
  completesDigitalForms: false,
  sendsWaitUpdates: false,
  sendsFinancialMessages: false,
  callsPatientPortal: false,
  callsPaymentSystems: false,
  callsPayerSystems: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  productBehaviorImplemented: false
});

const conciergeRows = Object.freeze([
  Object.freeze({
    conciergeItemKey: 'concierge-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV readiness outreach review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Front Desk Lead',
    laneLabel: 'inbox_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    inboxLabel: 'unread synthetic reply label',
    campaignLabel: 'day-before prep draft label',
    formLabel: 'HRA form review label',
    waitLabel: 'arrival timing watch label',
    financialLabel: 'estimate language review label',
    preferenceLabel: 'SMS/web preference display label',
    barrierLabel: 'digital access barrier review label',
    sourceStatusLabel: 'source evidence linked',
    blockerLabel: 'reply needs staff review before visit',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    conciergeItemKey: 'concierge-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM forms and arrival review',
    podLabel: 'NP Pod 2',
    ownerLabel: 'Concierge Coordinator',
    laneLabel: 'forms_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '48',
    inboxLabel: 'no reply action label',
    campaignLabel: 'no campaign launch label',
    formLabel: 'digital form source stale label',
    waitLabel: 'wayfinding label ready',
    financialLabel: 'financial message blocked label',
    preferenceLabel: 'caregiver preference review label',
    barrierLabel: 'digital access support needed label',
    sourceStatusLabel: 'form-source-stale label',
    blockerLabel: 'form and access support review required',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    conciergeItemKey: 'concierge-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Telehealth prep review',
    podLabel: 'NP Pod 3',
    ownerLabel: 'Digital Access Guide',
    laneLabel: 'wait_time_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '91',
    inboxLabel: 'inbox clear label',
    campaignLabel: 'prep message draft reviewed label',
    formLabel: 'forms ready label',
    waitLabel: 'wait board label current',
    financialLabel: 'no financial action label',
    preferenceLabel: 'web preference ready label',
    barrierLabel: 'digital barrier clear label',
    sourceStatusLabel: 'source evidence current',
    blockerLabel: 'no active blocker label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    conciergeItemKey: 'concierge-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Financial-message safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'Financial Counselor',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '20',
    inboxLabel: 'sensitive reply held label',
    campaignLabel: 'campaign blocked label',
    formLabel: 'form completion blocked label',
    waitLabel: 'wait update blocked label',
    financialLabel: 'financial message human review required label',
    preferenceLabel: 'preference conflict review label',
    barrierLabel: 'digital barrier hard review label',
    sourceStatusLabel: 'no communication authority',
    blockerLabel: 'human privacy and financial-message review required',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'inbox', label: 'Inbox review', fieldName: 'inboxLabel', dueLabel: 'no reply processing' }),
  Object.freeze({ itemKey: 'campaign', label: 'Campaign draft', fieldName: 'campaignLabel', dueLabel: 'no campaign launch' }),
  Object.freeze({ itemKey: 'forms', label: 'Digital forms', fieldName: 'formLabel', dueLabel: 'no form completion' }),
  Object.freeze({ itemKey: 'wait', label: 'Wayfinding and wait', fieldName: 'waitLabel', dueLabel: 'no wait update sending' }),
  Object.freeze({ itemKey: 'financial', label: 'Financial message', fieldName: 'financialLabel', dueLabel: 'no financial message sending' }),
  Object.freeze({ itemKey: 'preference', label: 'Preference review', fieldName: 'preferenceLabel', dueLabel: 'no preference mutation' }),
  Object.freeze({ itemKey: 'barrier', label: 'Digital barrier', fieldName: 'barrierLabel', dueLabel: 'no barrier workflow route' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  financial_message_review: 1,
  forms_review: 2,
  inbox_review: 3,
  wait_time_review: 4,
  ready_for_concierge_review: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.conciergeItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.conciergeItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_concierge_review' || laneLabel === 'wait_time_review') return 'readiness_green';
  if (laneLabel === 'inbox_review') return 'readiness_yellow';
  if (laneLabel === 'forms_review' || laneLabel === 'financial_message_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '91';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '48';
  if (readinessLabel === 'readiness_black') return '20';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    conciergeItemKey: row.conciergeItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.conciergeItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticPatientConciergeInitialState() {
  return {
    selectedConciergeItemKey: conciergeRows[0].conciergeItemKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    inboxNotes: [],
    campaignNotes: [],
    formNotes: [],
    waitNotes: [],
    financialNotes: [],
    barrierNotes: [],
    actionLog: ['Synthetic Patient Concierge module opened']
  };
}

export function syntheticPatientConciergeReducer(state, action) {
  if (action.type === 'select_concierge_item') return { ...state, selectedConciergeItemKey: action.conciergeItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_concierge_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.conciergeItemKey]: action.laneLabel },
      actionLog: [`Moved ${action.conciergeItemKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.conciergeItemKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.conciergeItemKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.conciergeItemKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.conciergeItemKey}:${action.sectionKey}`;
    if (state.reviewedSections.includes(key)) return state;
    return { ...state, reviewedSections: [...state.reviewedSections, key], actionLog: [`Marked ${key} section reviewed locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_inbox_note') return { ...state, inboxNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.inboxNotes].slice(0, 4), actionLog: [`Added inbox note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_campaign_note') return { ...state, campaignNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.campaignNotes].slice(0, 4), actionLog: [`Added campaign note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_form_note') return { ...state, formNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.formNotes].slice(0, 4), actionLog: [`Added form note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_wait_note') return { ...state, waitNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.waitNotes].slice(0, 4), actionLog: [`Added wait note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_financial_note') return { ...state, financialNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.financialNotes].slice(0, 4), actionLog: [`Added financial note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_barrier_note') return { ...state, barrierNotes: [{ conciergeItemKey: action.conciergeItemKey, label: action.label }, ...state.barrierNotes].slice(0, 4), actionLog: [`Added barrier note locally for ${action.conciergeItemKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticPatientConciergeView(state) {
  const rows = conciergeRows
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

  const selectedRow = rows.find((row) => row.conciergeItemKey === state.selectedConciergeItemKey) ?? rows[0] ?? conciergeRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = conciergeRows.reduce(
    (counts, row) => {
      const lane = laneForRow(row, state.laneOverrides);
      const readiness = readinessForLane(lane, row.readinessLabel).replace('readiness_', '');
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
    totalItems: conciergeRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Front Desk Lead', 'Concierge Coordinator', 'Digital Access Guide', 'Financial Counselor'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticPatientConciergeStore() {
  const [state, dispatch] = useReducer(syntheticPatientConciergeReducer, undefined, buildSyntheticPatientConciergeInitialState);
  const view = useMemo(() => deriveSyntheticPatientConciergeView(state), [state]);
  return { state, dispatch, view };
}
