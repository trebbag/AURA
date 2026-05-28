'use client';

import { useMemo, useReducer } from 'react';

import { m07SyntheticPreVisitHandoffPreview } from '../m07-synthetic-previsit-slice.mjs';
import { m16SyntheticRoomingWorkbench } from '../m16-m17-synthetic-workflows.mjs';

export const syntheticRoomingRuntimeSafety = Object.freeze({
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
  verifiesTelehealthIdentity: false,
  recordsVitals: false,
  performsScreening: false,
  performsStandingOrders: false,
  performsRoomingCompletion: false,
  performsRedFlagTriage: false,
  finalizesHandoff: false,
  performsAiExecution: false,
  productBehaviorImplemented: false
});

const roomingVisitDetails = Object.freeze([
  Object.freeze({
    visitKey: 'synthetic-visit-a',
    displayLabel: 'Synthetic Patient A',
    roomingLane: 'yellow',
    roomLabel: 'Room 01 draft assignment',
    arrivalLabel: '08:00 rooming window',
    intakeStatusLabel: 'intake_packet_ready_for_review',
    vitalsStatusLabel: 'vitals_placeholder_not_recorded',
    screeningStatusLabel: 'screening_packet_staff_review',
    telehealthStatusLabel: 'onsite_visit_no_telehealth_check',
    standingOrderStatusLabel: 'standing_order_review_disabled',
    roomingCaveatLabel: 'vaccine_rooming_caveat_human_review',
    sourceStatusLabel: 'M07 handoff source labels present',
    dueLabel: 'Before NP enters',
    flowRiskLabel: 'minor rooming delay risk',
    npDecisionLabel: 'NP review before final handoff',
    infectionLabel: 'standard rooming precautions label',
    ownerOverrideLabel: 'MA Pod 1'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-b',
    displayLabel: 'Synthetic Patient B',
    roomingLane: 'red',
    roomLabel: 'Room 02 draft assignment',
    arrivalLabel: '08:40 rooming window',
    intakeStatusLabel: 'transition_intake_review_needed',
    vitalsStatusLabel: 'repeat_measurement_protocol_label',
    screeningStatusLabel: 'screening_source_gap_label',
    telehealthStatusLabel: 'onsite_visit_no_telehealth_check',
    standingOrderStatusLabel: 'standing_order_not_evaluated',
    roomingCaveatLabel: 'records_gap_may_delay_rooming',
    sourceStatusLabel: 'M07 handoff has unresolved blocker labels',
    dueLabel: 'Before rooming completion',
    flowRiskLabel: 'rooming delay risk',
    npDecisionLabel: 'NP decision needed label',
    infectionLabel: 'respiratory review label only',
    ownerOverrideLabel: 'MA Pod 2'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-c',
    displayLabel: 'Synthetic Patient C',
    roomingLane: 'green',
    roomLabel: 'Room 03 draft assignment',
    arrivalLabel: '10:00 rooming window',
    intakeStatusLabel: 'intake_packet_ready_for_review',
    vitalsStatusLabel: 'vitals_placeholder_not_recorded',
    screeningStatusLabel: 'screening_packet_ready',
    telehealthStatusLabel: 'onsite_visit_no_telehealth_check',
    standingOrderStatusLabel: 'standing_order_review_disabled',
    roomingCaveatLabel: 'standard rooming caveat',
    sourceStatusLabel: 'M07 handoff ready for staff review',
    dueLabel: 'Before NP enters',
    flowRiskLabel: 'on time rooming',
    npDecisionLabel: 'NP source review only',
    infectionLabel: 'standard rooming precautions label',
    ownerOverrideLabel: 'MA Pod 3'
  }),
  Object.freeze({
    visitKey: 'synthetic-visit-d',
    displayLabel: 'Synthetic Patient D',
    roomingLane: 'black',
    roomLabel: 'Telehealth draft slot',
    arrivalLabel: '13:30 virtual rooming window',
    intakeStatusLabel: 'same_day_intake_incomplete',
    vitalsStatusLabel: 'home_reading_label_not_interpreted',
    screeningStatusLabel: 'urgent_screening_review_required',
    telehealthStatusLabel: 'telehealth_identity_future_check_disabled',
    standingOrderStatusLabel: 'standing_order_blocked',
    roomingCaveatLabel: 'telehealth safety caveat human review',
    sourceStatusLabel: 'M07 handoff blocked by safety review',
    dueLabel: 'Before virtual rooming',
    flowRiskLabel: 'hard stop before rooming',
    npDecisionLabel: 'collaborating review status label',
    infectionLabel: 'human review before rooming release',
    ownerOverrideLabel: 'MA Pod 4'
  })
]);

const roomingItems = Object.freeze([
  Object.freeze({ itemKey: 'intake', label: 'Intake readiness', ownerLabel: 'MA owner', dueLabel: 'Before rooming', domainLabel: 'Intake' }),
  Object.freeze({ itemKey: 'vitals', label: 'Vitals placeholder review', ownerLabel: 'MA owner', dueLabel: 'During rooming', domainLabel: 'Vitals' }),
  Object.freeze({ itemKey: 'screening', label: 'Screening readiness', ownerLabel: 'MA owner', dueLabel: 'Before NP enters', domainLabel: 'Screening' }),
  Object.freeze({ itemKey: 'telehealth', label: 'Telehealth pre-rooming label', ownerLabel: 'MA owner', dueLabel: 'Before virtual rooming', domainLabel: 'Telehealth' }),
  Object.freeze({ itemKey: 'standing_order', label: 'Standing-order safety boundary', ownerLabel: 'MA owner', dueLabel: 'Human review only', domainLabel: 'Orders' }),
  Object.freeze({ itemKey: 'handoff', label: 'Final NP handoff readiness', ownerLabel: 'MA owner', dueLabel: 'Before NP enters', domainLabel: 'Handoff' })
]);

function baseVisitRows() {
  return m16SyntheticRoomingWorkbench.visitRows.map((visit) => {
    const detail = roomingVisitDetails.find((item) => item.visitKey === visit.visitKey) ?? roomingVisitDetails[0];
    return Object.freeze({
      ...visit,
      ...detail,
      auditRef: m07SyntheticPreVisitHandoffPreview.auditRef
    });
  });
}

export function buildSyntheticRoomingInitialState() {
  return {
    selectedVisitKey: m16SyntheticRoomingWorkbench.visitRows[0].visitKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'rooming',
    drawerOpen: true,
    roomingLaneOverrides: {},
    reviewedItems: [],
    verifiedSections: [],
    ownerAssignments: {},
    caveats: baseVisitRows()
      .filter((visit) => visit.roomingLane !== 'green')
      .map((visit, index) => ({
        caveatKey: `rooming-caveat-${index + 1}`,
        visitKey: visit.visitKey,
        label: visit.roomingCaveatLabel,
        ownerLabel: visit.ownerLabel,
        discussed: false,
        planLabel: 'human review before completion'
      })),
    handoffNotes: [],
    actionLog: ['Synthetic Rooming module opened']
  };
}

function laneForVisit(visit, overrides = {}) {
  return overrides[visit.visitKey] ?? visit.roomingLane;
}

function assignedOwnerForVisit(visit, ownerAssignments = {}) {
  return ownerAssignments[visit.visitKey] ?? visit.ownerOverrideLabel ?? visit.ownerLabel;
}

export function syntheticRoomingReducer(state, action) {
  if (action.type === 'select_visit') return { ...state, selectedVisitKey: action.visitKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_rooming_lane') {
    return {
      ...state,
      roomingLaneOverrides: { ...state.roomingLaneOverrides, [action.visitKey]: action.lane },
      actionLog: [`Set synthetic rooming lane ${action.lane}`, ...state.actionLog].slice(0, 6)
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
      caveats: state.caveats.map((item) => (item.visitKey === action.visitKey ? { ...item, ownerLabel: action.ownerLabel } : item)),
      actionLog: [`Assigned synthetic rooming owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_caveat') {
    const caveat = {
      caveatKey: `local-rooming-caveat-${state.caveats.length + 1}`,
      visitKey: action.visitKey,
      label: 'Local synthetic rooming caveat',
      ownerLabel: 'MA Pod 1',
      discussed: false,
      planLabel: 'local review only'
    };
    return {
      ...state,
      caveats: [caveat, ...state.caveats],
      actionLog: ['Added synthetic rooming caveat', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_caveat_discussed') {
    return {
      ...state,
      caveats: state.caveats.map((item) => (item.caveatKey === action.caveatKey ? { ...item, discussed: true } : item)),
      actionLog: ['Marked synthetic rooming caveat discussed', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_handoff_note') {
    return {
      ...state,
      handoffNotes: [{ noteKey: `rooming-handoff-note-${state.handoffNotes.length + 1}`, visitKey: action.visitKey, label: action.label }, ...state.handoffNotes],
      actionLog: ['Added synthetic rooming handoff note', ...state.actionLog].slice(0, 6)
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

function roomingValueForItem(visit, itemKey) {
  if (itemKey === 'intake') return visit.intakeStatusLabel;
  if (itemKey === 'vitals') return visit.vitalsStatusLabel;
  if (itemKey === 'screening') return visit.screeningStatusLabel;
  if (itemKey === 'telehealth') return visit.telehealthStatusLabel;
  if (itemKey === 'standing_order') return visit.standingOrderStatusLabel;
  return visit.handoffStatus;
}

function buildRoomingRows(visit, state) {
  return roomingItems.map((item) => ({
    ...item,
    visitKey: visit.visitKey,
    reviewed: state.reviewedItems.includes(`${visit.visitKey}:${item.itemKey}`),
    ownerLabel: assignedOwnerForVisit(visit, state.ownerAssignments),
    valueLabel: roomingValueForItem(visit, item.itemKey)
  }));
}

export function deriveRoomingProductView(state) {
  const allVisits = baseVisitRows();
  const ownerOptions = ['all', ...new Set(allVisits.map((visit) => assignedOwnerForVisit(visit, state.ownerAssignments)))];
  const visits = allVisits
    .map((visit) => ({
      ...visit,
      effectiveLane: laneForVisit(visit, state.roomingLaneOverrides),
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
        const order = { black: 0, red: 1, yellow: 2, green: 3 };
        return order[left.effectiveLane] - order[right.effectiveLane];
      }
      if (state.sortMode === 'caveats') return Number(right.roomingLane !== 'green') - Number(left.roomingLane !== 'green');
      return left.arrivalLabel.localeCompare(right.arrivalLabel);
    });
  const selectedBaseVisit = allVisits.find((visit) => visit.visitKey === state.selectedVisitKey) ?? allVisits[0];
  const selectedVisit = {
    ...selectedBaseVisit,
    effectiveLane: laneForVisit(selectedBaseVisit, state.roomingLaneOverrides),
    effectiveOwnerLabel: assignedOwnerForVisit(selectedBaseVisit, state.ownerAssignments)
  };
  const selectedLane = laneForVisit(selectedVisit, state.roomingLaneOverrides);
  const selectedRoomingRows = buildRoomingRows(selectedVisit, state);
  const laneDistribution = ['green', 'yellow', 'red', 'black'].map((color) => ({
    color,
    count: allVisits.filter((visit) => laneForVisit(visit, state.roomingLaneOverrides) === color).length
  }));

  return {
    workbench: m16SyntheticRoomingWorkbench,
    allVisits,
    visits,
    selectedVisit,
    selectedLane,
    selectedRoomingRows,
    ownerOptions,
    laneOptions: ['all', 'green', 'yellow', 'red', 'black'],
    sortOptions: ['rooming', 'risk', 'caveats'],
    laneDistribution,
    caveats: state.caveats,
    selectedCaveats: state.caveats.filter((item) => item.visitKey === selectedVisit.visitKey),
    handoffNotes: state.handoffNotes.filter((item) => item.visitKey === selectedVisit.visitKey),
    openCaveatCount: state.caveats.filter((item) => !item.discussed).length,
    reviewedItemCount: state.reviewedItems.length,
    verifiedSectionCount: state.verifiedSections.length,
    telehealthReviewCount: allVisits.filter((visit) => visit.telehealthStatusLabel.includes('telehealth')).length,
    standingOrderBlockedCount: allVisits.filter((visit) => visit.standingOrderStatusLabel.includes('blocked') || visit.standingOrderStatusLabel.includes('disabled')).length,
    actionLog: state.actionLog
  };
}

export function useSyntheticRoomingStore() {
  const [state, dispatch] = useReducer(syntheticRoomingReducer, undefined, buildSyntheticRoomingInitialState);
  const view = useMemo(() => deriveRoomingProductView(state), [state]);
  return { state, view, dispatch };
}
