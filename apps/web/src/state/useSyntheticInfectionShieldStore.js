'use client';

import { useMemo, useReducer } from 'react';

import { m14SyntheticInfectionShieldScenario } from '../m14-synthetic-infectionshield-slice.mjs';

export const syntheticInfectionShieldRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  readsLiveRtls: false,
  screensInfectionRisk: false,
  determinesDirectRooming: false,
  convertsVisitToTelehealth: false,
  assignsRooms: false,
  releasesRooms: false,
  createsCleaningTasks: false,
  verifiesRoomCleanState: false,
  startsContactTimeTimers: false,
  completesContactTime: false,
  confirmsPpeReadiness: false,
  updatesPpeInventory: false,
  recordsEquipmentCleaning: false,
  performsExposureReconstruction: false,
  calculatesExposureWindows: false,
  publishesExposureFindings: false,
  usesStaffLocationAnalytics: false,
  sendsPatientArrivalInstructions: false,
  overridesInfectionControlPolicy: false,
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

const safetyTemplates = Object.freeze([
  Object.freeze({
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV readiness visit',
    laneLabel: 'room_safety_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    roomLabel: 'Room 1 synthetic readiness',
    ppeLabel: 'standard PPE review label',
    cleaningLabel: 'contact-time evidence pending',
    exposureLabel: 'no exposure conclusion rendered',
    equipmentLabel: 'shared device source link pending',
    infectionCaveatLabel: 'respiratory caveat label / no screening',
    sourceStatusLabel: 'room clean-state metadata only'
  }),
  Object.freeze({
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM readiness visit',
    laneLabel: 'ready_for_safety_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '88',
    roomLabel: 'Room 2 synthetic readiness',
    ppeLabel: 'role PPE label ready for review',
    cleaningLabel: 'clean-state source label present',
    exposureLabel: 'exposure review not indicated label',
    equipmentLabel: 'dedicated device clean label',
    infectionCaveatLabel: 'direct-rooming label reviewed / no routing',
    sourceStatusLabel: 'source evidence linked'
  }),
  Object.freeze({
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'RPM review visit',
    laneLabel: 'ppe_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '46',
    roomLabel: 'Room 3 synthetic readiness',
    ppeLabel: 'PPE exception review required',
    cleaningLabel: 'turnover label open',
    exposureLabel: 'source freshness review required',
    equipmentLabel: 'RPM device clean-state label pending',
    infectionCaveatLabel: 'PPE requirement review required',
    sourceStatusLabel: 'inventory status label only'
  }),
  Object.freeze({
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day visit',
    laneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '22',
    roomLabel: 'Room 4 blocked for human review',
    ppeLabel: 'enhanced PPE label unresolved',
    cleaningLabel: 'contact-time label unresolved',
    exposureLabel: 'exposure policy review required',
    equipmentLabel: 'equipment release blocked',
    infectionCaveatLabel: 'hard stop / infection-control human review',
    sourceStatusLabel: 'no release authority'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'room', label: 'Room safety', fieldName: 'roomLabel', dueLabel: 'before room use' }),
  Object.freeze({ itemKey: 'ppe', label: 'PPE readiness', fieldName: 'ppeLabel', dueLabel: 'before staff huddle' }),
  Object.freeze({ itemKey: 'cleaning', label: 'Cleaning status', fieldName: 'cleaningLabel', dueLabel: 'before seating' }),
  Object.freeze({ itemKey: 'exposure', label: 'Exposure review', fieldName: 'exposureLabel', dueLabel: 'human review only' }),
  Object.freeze({ itemKey: 'equipment', label: 'Equipment readiness', fieldName: 'equipmentLabel', dueLabel: 'before rooming' }),
  Object.freeze({ itemKey: 'source', label: 'Source status', fieldName: 'sourceStatusLabel', dueLabel: 'metadata only' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  ppe_review: 1,
  cleaning_review: 2,
  room_safety_review: 3,
  equipment_review: 4,
  ready_for_safety_review: 5
});

function buildSafetyRows() {
  return m14SyntheticInfectionShieldScenario.safetyContexts.map((context, index) => ({
    safetyItemKey: context.contextKey,
    siteLabel: context.siteLabel,
    zoneLabel: context.zoneLabel,
    dueWindowLabel: context.dueWindowLabel,
    ownerLabel: context.ownerLabel,
    blockerLabel: context.blockerLabel,
    sourceLabel: context.sourceLabel,
    evidenceLabel: context.evidenceLabel,
    auditRef: context.auditRef,
    ...safetyTemplates[index]
  }));
}

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.safetyItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.safetyItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_safety_review') return 'readiness_green';
  if (laneLabel === 'room_safety_review' || laneLabel === 'equipment_review') return 'readiness_yellow';
  if (laneLabel === 'ppe_review' || laneLabel === 'cleaning_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '88';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '46';
  if (readinessLabel === 'readiness_black') return '22';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    safetyItemKey: row.safetyItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.safetyItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticInfectionShieldInitialState() {
  return {
    selectedSafetyItemKey: m14SyntheticInfectionShieldScenario.safetyContexts[0].contextKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    roomNotes: [],
    ppeNotes: [],
    cleaningNotes: [],
    exposureNotes: [],
    equipmentNotes: [],
    actionLog: ['Synthetic InfectionShield module opened']
  };
}

export function syntheticInfectionShieldReducer(state, action) {
  if (action.type === 'select_safety_item') return { ...state, selectedSafetyItemKey: action.safetyItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_safety_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.safetyItemKey]: action.laneLabel },
      actionLog: [`Set synthetic InfectionShield lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.safetyItemKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} InfectionShield evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.safetyItemKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} InfectionShield section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.safetyItemKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic InfectionShield owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_room_note') {
    return {
      ...state,
      roomNotes: [{ noteKey: `m14-room-note-${state.roomNotes.length + 1}`, safetyItemKey: action.safetyItemKey, label: action.label }, ...state.roomNotes],
      actionLog: ['Added synthetic room safety note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_ppe_note') {
    return {
      ...state,
      ppeNotes: [{ noteKey: `m14-ppe-note-${state.ppeNotes.length + 1}`, safetyItemKey: action.safetyItemKey, label: action.label }, ...state.ppeNotes],
      actionLog: ['Added synthetic PPE review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_cleaning_note') {
    return {
      ...state,
      cleaningNotes: [{ noteKey: `m14-cleaning-note-${state.cleaningNotes.length + 1}`, safetyItemKey: action.safetyItemKey, label: action.label }, ...state.cleaningNotes],
      actionLog: ['Added synthetic cleaning review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_exposure_note') {
    return {
      ...state,
      exposureNotes: [{ noteKey: `m14-exposure-note-${state.exposureNotes.length + 1}`, safetyItemKey: action.safetyItemKey, label: action.label }, ...state.exposureNotes],
      actionLog: ['Added synthetic exposure review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_equipment_note') {
    return {
      ...state,
      equipmentNotes: [{ noteKey: `m14-equipment-note-${state.equipmentNotes.length + 1}`, safetyItemKey: action.safetyItemKey, label: action.label }, ...state.equipmentNotes],
      actionLog: ['Added synthetic equipment review note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticInfectionShieldView(state) {
  const allRows = buildSafetyRows().map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments),
      effectiveReadinessLabel,
      effectiveSafetyScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel)
    };
  });

  let rows = allRows;
  if (state.laneFilter !== 'all') rows = rows.filter((row) => row.effectiveLaneLabel === state.laneFilter);
  if (state.ownerFilter !== 'all') rows = rows.filter((row) => row.effectiveOwnerLabel === state.ownerFilter);
  if (state.sortMode === 'owner') rows = [...rows].sort((left, right) => left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel));
  else if (state.sortMode === 'time') rows = [...rows].sort((left, right) => left.timeLabel.localeCompare(right.timeLabel));
  else rows = [...rows].sort((left, right) => (laneRank[left.effectiveLaneLabel] ?? 9) - (laneRank[right.effectiveLaneLabel] ?? 9));

  const selectedRow = allRows.find((row) => row.safetyItemKey === state.selectedSafetyItemKey) ?? allRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allRows.filter((row) => row.effectiveReadinessLabel === readinessLabel).length
  }));
  const laneDistribution = [...new Set(allRows.map((row) => row.effectiveLaneLabel))].map((laneLabel) => ({
    laneLabel,
    count: allRows.filter((row) => row.effectiveLaneLabel === laneLabel).length
  }));

  return {
    allRows,
    rows,
    selectedRow,
    selectedEvidenceRows,
    readinessDistribution,
    laneDistribution,
    laneOptions: ['all', ...new Set(allRows.map((row) => row.effectiveLaneLabel))],
    ownerOptions: ['all', ...new Set(allRows.map((row) => row.effectiveOwnerLabel))],
    sortOptions: ['risk', 'owner', 'time'],
    openSafetyRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    reviewedEvidenceCount: state.reviewedEvidence.length,
    noteCount: state.roomNotes.length + state.ppeNotes.length + state.cleaningNotes.length + state.exposureNotes.length + state.equipmentNotes.length,
    actionLog: state.actionLog
  };
}

export function useSyntheticInfectionShieldStore() {
  const [state, dispatch] = useReducer(syntheticInfectionShieldReducer, undefined, buildSyntheticInfectionShieldInitialState);
  const view = useMemo(() => deriveSyntheticInfectionShieldView(state), [state]);
  return { state, view, dispatch };
}
