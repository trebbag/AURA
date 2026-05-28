'use client';

import { useMemo, useReducer } from 'react';

import { m07SyntheticPreVisitHandoffPreview } from '../m07-synthetic-previsit-slice.mjs';
import { m17SyntheticNpCockpitReadOnlyWorkbench } from '../m16-m17-synthetic-workflows.mjs';

export const syntheticNpCockpitRuntimeSafety = Object.freeze({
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
  callsIdentitySystems: false,
  collectsPayment: false,
  executesAi: false,
  performsClinicalDecisionSupport: false,
  acknowledgesPrompts: false,
  completesEncounterSupport: false,
  routesSupervisionReview: false,
  completesChartReview: false,
  performsMedicalDirectorReview: false,
  createsOrders: false,
  finalizesDiagnosis: false,
  finalizesCoding: false,
  finalizesCharges: false,
  submitsClaims: false,
  finalizesMedicalNecessity: false,
  productBehaviorImplemented: false
});

const cockpitVisitDetails = Object.freeze([
  Object.freeze({
    visitKey: 'synthetic-visit-a',
    displayLabel: 'Synthetic Patient A',
    agendaLane: 'ready',
    timeLabel: '08:30 NP slot',
    visitPurposeLabel: 'AWV plus preventive review label',
    npOwnerLabel: 'Owner NP',
    supervisionStatusLabel: 'autonomous_owner_np_no_collaborating_review',
    readinessLabel: 'yellow readiness review',
    handoffStatusLabel: 'M07/M16 staff prep ready for NP review',
    sourceStatusLabel: 'source labels present',
    safetyFlagLabel: 'standard safety review label',
    revenueCaveatLabel: 'estimate reviewed label only',
    qualityContextLabel: 'quality_gap_ready_for_np_discussion_label',
    medicationContextLabel: 'medication_reconciliation_review_label',
    infectionContextLabel: 'standard rooming precautions label',
    careManagementLabel: 'care_management_opportunity_label',
    decisionNeedLabel: 'NP decision needed for agenda confirmation',
    missingSourceLabel: 'no missing source label',
    dueLabel: 'Before NP enters'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-b',
    displayLabel: 'Synthetic Patient B',
    agendaLane: 'needs_review',
    timeLabel: '09:00 NP slot',
    visitPurposeLabel: 'TCM transition review label',
    npOwnerLabel: 'Supervised NP 1',
    supervisionStatusLabel: 'collaborating_physician_chart_review_required',
    readinessLabel: 'red readiness review',
    handoffStatusLabel: 'handoff has unresolved blocker labels',
    sourceStatusLabel: 'records_source_gap_label',
    safetyFlagLabel: 'transition safety review label',
    revenueCaveatLabel: 'authorization follow-up label only',
    qualityContextLabel: 'quality_gap_context_requires_np_review',
    medicationContextLabel: 'medication_source_gap_label',
    infectionContextLabel: 'respiratory review label only',
    careManagementLabel: 'transition_support_opportunity_label',
    decisionNeedLabel: 'NP decision needed for transition agenda',
    missingSourceLabel: 'outside record source label missing',
    dueLabel: 'Before NP review'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-c',
    displayLabel: 'Synthetic Patient C',
    agendaLane: 'ready',
    timeLabel: '10:30 NP slot',
    visitPurposeLabel: 'RPM review and chronic follow-up label',
    npOwnerLabel: 'Supervised NP 2',
    supervisionStatusLabel: 'collaborating_review_status_current',
    readinessLabel: 'green readiness review',
    handoffStatusLabel: 'staff prep ready label',
    sourceStatusLabel: 'source labels complete',
    safetyFlagLabel: 'standard safety review label',
    revenueCaveatLabel: 'patient responsibility label reviewed',
    qualityContextLabel: 'quality context ready label',
    medicationContextLabel: 'medication review ready label',
    infectionContextLabel: 'standard rooming precautions label',
    careManagementLabel: 'rpm_review_opportunity_label',
    decisionNeedLabel: 'NP source review only',
    missingSourceLabel: 'no missing source label',
    dueLabel: 'Before encounter support'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-d',
    displayLabel: 'Synthetic Patient D',
    agendaLane: 'hard_stop',
    timeLabel: '13:30 NP slot',
    visitPurposeLabel: 'urgent same-day telehealth label',
    npOwnerLabel: 'Supervised NP 3',
    supervisionStatusLabel: 'collaborating_physician_review_needed',
    readinessLabel: 'black readiness review',
    handoffStatusLabel: 'hard stop handoff label',
    sourceStatusLabel: 'safety source review required',
    safetyFlagLabel: 'same-day safety review label',
    revenueCaveatLabel: 'no billing finalization label',
    qualityContextLabel: 'quality context deferred label',
    medicationContextLabel: 'medication issue review label',
    infectionContextLabel: 'human review before room release label',
    careManagementLabel: 'care_management_deferred_label',
    decisionNeedLabel: 'NP decision needed before proceeding',
    missingSourceLabel: 'telehealth source label incomplete',
    dueLabel: 'Before NP action'
  })
]);

const sourceReviewItems = Object.freeze([
  Object.freeze({ itemKey: 'handoff', label: 'Source-linked handoff review', domainLabel: 'Handoff', dueLabel: 'Before NP enters' }),
  Object.freeze({ itemKey: 'agenda', label: 'Agenda and visit purpose review', domainLabel: 'Agenda', dueLabel: 'At encounter start' }),
  Object.freeze({ itemKey: 'decision', label: 'Decision-needed label review', domainLabel: 'Decision', dueLabel: 'Human review only' }),
  Object.freeze({ itemKey: 'quality', label: 'Quality context label review', domainLabel: 'Quality', dueLabel: 'Before discussion' }),
  Object.freeze({ itemKey: 'revenue', label: 'Revenue caveat label review', domainLabel: 'Revenue', dueLabel: 'Before checkout' }),
  Object.freeze({ itemKey: 'supervision', label: 'Supervision status label review', domainLabel: 'Supervision', dueLabel: 'Before chart-review queue use' })
]);

function baseVisitRows() {
  return m17SyntheticNpCockpitReadOnlyWorkbench.visitRows.map((visit) => {
    const detail = cockpitVisitDetails.find((item) => item.visitKey === visit.visitKey) ?? cockpitVisitDetails[0];
    return Object.freeze({
      ...visit,
      ...detail,
      auditRef: m07SyntheticPreVisitHandoffPreview.auditRef
    });
  });
}

export function buildSyntheticNpCockpitInitialState() {
  return {
    selectedVisitKey: m17SyntheticNpCockpitReadOnlyWorkbench.visitRows[0].visitKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'time',
    drawerOpen: true,
    agendaLaneOverrides: {},
    reviewedItems: [],
    verifiedSections: [],
    ownerAssignments: {},
    decisionItems: baseVisitRows()
      .filter((visit) => visit.agendaLane !== 'ready')
      .map((visit, index) => ({
        decisionKey: `np-decision-${index + 1}`,
        visitKey: visit.visitKey,
        label: visit.decisionNeedLabel,
        ownerLabel: visit.npOwnerLabel,
        discussed: false,
        planLabel: 'NP human review required'
      })),
    handoffNotes: [],
    actionLog: ['Synthetic NP Cockpit module opened']
  };
}

function agendaLaneForVisit(visit, overrides = {}) {
  return overrides[visit.visitKey] ?? visit.agendaLane;
}

function assignedOwnerForVisit(visit, ownerAssignments = {}) {
  return ownerAssignments[visit.visitKey] ?? visit.npOwnerLabel;
}

export function syntheticNpCockpitReducer(state, action) {
  if (action.type === 'select_visit') return { ...state, selectedVisitKey: action.visitKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_agenda_lane') {
    return {
      ...state,
      agendaLaneOverrides: { ...state.agendaLaneOverrides, [action.visitKey]: action.lane },
      actionLog: [`Set synthetic NP agenda lane ${action.lane}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_item_reviewed') {
    const key = `${action.visitKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedItems: [...new Set([...state.reviewedItems, key])],
      actionLog: [`Marked synthetic ${action.itemKey} reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.visitKey]: action.ownerLabel },
      decisionItems: state.decisionItems.map((item) => (item.visitKey === action.visitKey ? { ...item, ownerLabel: action.ownerLabel } : item)),
      actionLog: [`Assigned synthetic NP owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_decision_item') {
    const item = {
      decisionKey: `local-np-decision-${state.decisionItems.length + 1}`,
      visitKey: action.visitKey,
      label: 'Local synthetic NP decision-needed item',
      ownerLabel: 'NP Owner',
      discussed: false,
      planLabel: 'local review only'
    };
    return {
      ...state,
      decisionItems: [item, ...state.decisionItems],
      actionLog: ['Added synthetic NP decision-needed item', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_decision_discussed') {
    return {
      ...state,
      decisionItems: state.decisionItems.map((item) => (item.decisionKey === action.decisionKey ? { ...item, discussed: true } : item)),
      actionLog: ['Marked synthetic NP decision item discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_handoff_note') {
    return {
      ...state,
      handoffNotes: [{ noteKey: `np-handoff-note-${state.handoffNotes.length + 1}`, visitKey: action.visitKey, label: action.label }, ...state.handoffNotes],
      actionLog: ['Added synthetic NP handoff note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_verified') {
    const key = `${action.visitKey}:${action.sectionKey}`;
    return {
      ...state,
      verifiedSections: [...new Set([...state.verifiedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} staff-verified`, ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

function sourceValueForItem(visit, itemKey) {
  if (itemKey === 'handoff') return visit.handoffStatusLabel;
  if (itemKey === 'agenda') return visit.visitPurposeLabel;
  if (itemKey === 'decision') return visit.decisionNeedLabel;
  if (itemKey === 'quality') return visit.qualityContextLabel;
  if (itemKey === 'revenue') return visit.revenueCaveatLabel;
  return visit.supervisionStatusLabel;
}

function buildSourceRows(visit, state) {
  return sourceReviewItems.map((item) => ({
    ...item,
    visitKey: visit.visitKey,
    reviewed: state.reviewedItems.includes(`${visit.visitKey}:${item.itemKey}`),
    ownerLabel: assignedOwnerForVisit(visit, state.ownerAssignments),
    valueLabel: sourceValueForItem(visit, item.itemKey)
  }));
}

export function deriveNpCockpitProductView(state) {
  const allVisits = baseVisitRows();
  const ownerOptions = ['all', ...new Set(allVisits.map((visit) => assignedOwnerForVisit(visit, state.ownerAssignments)))];
  const visits = allVisits
    .map((visit) => ({
      ...visit,
      effectiveLane: agendaLaneForVisit(visit, state.agendaLaneOverrides),
      effectiveOwnerLabel: assignedOwnerForVisit(visit, state.ownerAssignments)
    }))
    .filter((visit) => {
      const laneMatches = state.laneFilter === 'all' || state.laneFilter === visit.effectiveLane;
      const ownerMatches = state.ownerFilter === 'all' || state.ownerFilter === visit.effectiveOwnerLabel;
      return laneMatches && ownerMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'risk') {
        const order = { hard_stop: 0, needs_review: 1, ready: 2 };
        return order[left.effectiveLane] - order[right.effectiveLane];
      }
      if (state.sortMode === 'supervision') return left.supervisionStatusLabel.localeCompare(right.supervisionStatusLabel);
      return left.timeLabel.localeCompare(right.timeLabel);
    });
  const selectedBaseVisit = allVisits.find((visit) => visit.visitKey === state.selectedVisitKey) ?? allVisits[0];
  const selectedVisit = {
    ...selectedBaseVisit,
    effectiveLane: agendaLaneForVisit(selectedBaseVisit, state.agendaLaneOverrides),
    effectiveOwnerLabel: assignedOwnerForVisit(selectedBaseVisit, state.ownerAssignments)
  };
  const selectedSourceRows = buildSourceRows(selectedVisit, state);
  const laneDistribution = ['ready', 'needs_review', 'hard_stop'].map((lane) => ({
    lane,
    count: allVisits.filter((visit) => agendaLaneForVisit(visit, state.agendaLaneOverrides) === lane).length
  }));

  return {
    workbench: m17SyntheticNpCockpitReadOnlyWorkbench,
    allVisits,
    visits,
    selectedVisit,
    selectedSourceRows,
    ownerOptions,
    laneOptions: ['all', 'ready', 'needs_review', 'hard_stop'],
    sortOptions: ['time', 'risk', 'supervision'],
    laneDistribution,
    decisionItems: state.decisionItems,
    selectedDecisionItems: state.decisionItems.filter((item) => item.visitKey === selectedVisit.visitKey),
    handoffNotes: state.handoffNotes.filter((item) => item.visitKey === selectedVisit.visitKey),
    openDecisionCount: state.decisionItems.filter((item) => !item.discussed).length,
    reviewedItemCount: state.reviewedItems.length,
    verifiedSectionCount: state.verifiedSections.length,
    supervisionReviewCount: allVisits.filter((visit) => visit.supervisionStatusLabel.includes('collaborating')).length,
    hardStopCount: allVisits.filter((visit) => agendaLaneForVisit(visit, state.agendaLaneOverrides) === 'hard_stop').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticNpCockpitStore() {
  const [state, dispatch] = useReducer(syntheticNpCockpitReducer, undefined, buildSyntheticNpCockpitInitialState);
  const view = useMemo(() => deriveNpCockpitProductView(state), [state]);
  return { state, view, dispatch };
}
