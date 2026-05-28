'use client';

import { useMemo, useReducer } from 'react';

export const syntheticFlowRtlsRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  performsRtlsIngestion: false,
  callsVendorRtlsAdapter: false,
  callsAzureIotHub: false,
  readsEdgeGateway: false,
  buffersEdgeEvents: false,
  replaysEvents: false,
  normalizesLocationPings: false,
  computesSemanticLocation: false,
  computesRoomState: false,
  computesAssetState: false,
  computesDwellIntervals: false,
  computesFlowSignals: false,
  publishesLocationEvents: false,
  simulatesLocationEvents: false,
  performsLiveRtlsReads: false,
  performsPatientTracking: false,
  performsIndividualStaffLookup: false,
  performsStaffProductivityScoring: false,
  exposesUnnecessaryPhi: false,
  assignsRooms: false,
  performsOptimizerRoomAssignment: false,
  overridesInfectionShield: false,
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
  productBehaviorImplemented: false
});

const flowRows = Object.freeze([
  Object.freeze({
    flowItemKey: 'flow-rtls-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV readiness visit',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Flow Captain',
    zoneLabel: 'Front zone label',
    laneLabel: 'confidence_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    mapLabel: 'clinic map label / no live map values',
    anchorHealthLabel: 'anchor freshness review label',
    confidenceLabel: 'confidence source label only',
    assetLabel: 'asset proximity label / no live search',
    roomStateLabel: 'room-state label / no computation',
    dwellLabel: 'dwell threshold label / no calculation',
    flowSignalLabel: 'flow signal label / no inference',
    sourceStatusLabel: 'source_metadata_only',
    blockerLabel: 'semantic-location computation blocked',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    flowItemKey: 'flow-rtls-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM readiness visit',
    podLabel: 'NP Pod 2',
    ownerLabel: 'MA Lead',
    zoneLabel: 'Rooming zone label',
    laneLabel: 'ready_for_map_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '86',
    mapLabel: 'map layer stable label',
    anchorHealthLabel: 'anchor metadata linked',
    confidenceLabel: 'confidence review complete label',
    assetLabel: 'equipment nearby label',
    roomStateLabel: 'room availability label / no assignment',
    dwellLabel: 'dwell review label only',
    flowSignalLabel: 'flow signal source label',
    sourceStatusLabel: 'source evidence linked',
    blockerLabel: 'no active blocker label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    flowItemKey: 'flow-rtls-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'RPM review visit',
    podLabel: 'NP Pod 3',
    ownerLabel: 'Operations Manager',
    zoneLabel: 'Equipment zone label',
    laneLabel: 'asset_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '44',
    mapLabel: 'map layer source review required',
    anchorHealthLabel: 'anchor stale label',
    confidenceLabel: 'confidence mismatch label',
    assetLabel: 'equipment proximity review required',
    roomStateLabel: 'room-state source stale label',
    dwellLabel: 'dwell interval review label',
    flowSignalLabel: 'flow signal stale label',
    sourceStatusLabel: 'integration-stale label',
    blockerLabel: 'asset-state computation blocked',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    flowItemKey: 'flow-rtls-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day visit',
    podLabel: 'NP Pod 4',
    ownerLabel: 'RTLS Administrator',
    zoneLabel: 'Simulation zone label',
    laneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '20',
    mapLabel: 'map review hard stop label',
    anchorHealthLabel: 'anchor health hard stop label',
    confidenceLabel: 'confidence below review threshold label',
    assetLabel: 'asset source unresolved label',
    roomStateLabel: 'room assignment blocked label',
    dwellLabel: 'dwell calculation blocked label',
    flowSignalLabel: 'mock adapter disabled label',
    sourceStatusLabel: 'no runtime authority',
    blockerLabel: 'RTLS simulation and event replay blocked',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'map', label: 'Map layer', fieldName: 'mapLabel', dueLabel: 'review only' }),
  Object.freeze({ itemKey: 'anchor', label: 'Anchor health', fieldName: 'anchorHealthLabel', dueLabel: 'no device read' }),
  Object.freeze({ itemKey: 'confidence', label: 'Location confidence', fieldName: 'confidenceLabel', dueLabel: 'no computation' }),
  Object.freeze({ itemKey: 'asset', label: 'Asset proximity', fieldName: 'assetLabel', dueLabel: 'no equipment search' }),
  Object.freeze({ itemKey: 'room', label: 'Room state', fieldName: 'roomStateLabel', dueLabel: 'no assignment' }),
  Object.freeze({ itemKey: 'simulation', label: 'Simulation boundary', fieldName: 'flowSignalLabel', dueLabel: 'mock adapter disabled' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  asset_review: 1,
  confidence_review: 2,
  anchor_review: 3,
  map_review: 4,
  ready_for_map_review: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.flowItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.flowItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_map_review') return 'readiness_green';
  if (laneLabel === 'confidence_review' || laneLabel === 'anchor_review' || laneLabel === 'map_review') return 'readiness_yellow';
  if (laneLabel === 'asset_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '86';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '44';
  if (readinessLabel === 'readiness_black') return '20';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    flowItemKey: row.flowItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.flowItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticFlowRtlsInitialState() {
  return {
    selectedFlowItemKey: flowRows[0].flowItemKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    mapNotes: [],
    anchorNotes: [],
    confidenceNotes: [],
    assetNotes: [],
    simulationNotes: [],
    actionLog: ['Synthetic Flow RTLS module opened']
  };
}

export function syntheticFlowRtlsReducer(state, action) {
  if (action.type === 'select_flow_item') return { ...state, selectedFlowItemKey: action.flowItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_flow_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.flowItemKey]: action.laneLabel },
      actionLog: [`Set synthetic Flow RTLS lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.flowItemKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} Flow RTLS evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.flowItemKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} Flow RTLS section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.flowItemKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic Flow RTLS owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_map_note') {
    return { ...state, mapNotes: [{ noteKey: `m02-map-note-${state.mapNotes.length + 1}`, flowItemKey: action.flowItemKey, label: action.label }, ...state.mapNotes], actionLog: ['Added synthetic map review note', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'add_anchor_note') {
    return { ...state, anchorNotes: [{ noteKey: `m02-anchor-note-${state.anchorNotes.length + 1}`, flowItemKey: action.flowItemKey, label: action.label }, ...state.anchorNotes], actionLog: ['Added synthetic anchor health note', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'add_confidence_note') {
    return { ...state, confidenceNotes: [{ noteKey: `m02-confidence-note-${state.confidenceNotes.length + 1}`, flowItemKey: action.flowItemKey, label: action.label }, ...state.confidenceNotes], actionLog: ['Added synthetic confidence review note', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'add_asset_note') {
    return { ...state, assetNotes: [{ noteKey: `m02-asset-note-${state.assetNotes.length + 1}`, flowItemKey: action.flowItemKey, label: action.label }, ...state.assetNotes], actionLog: ['Added synthetic asset proximity note', ...state.actionLog].slice(0, 6) };
  }
  if (action.type === 'add_simulation_note') {
    return { ...state, simulationNotes: [{ noteKey: `m02-simulation-note-${state.simulationNotes.length + 1}`, flowItemKey: action.flowItemKey, label: action.label }, ...state.simulationNotes], actionLog: ['Added synthetic simulation boundary note', ...state.actionLog].slice(0, 6) };
  }
  return state;
}

export function deriveSyntheticFlowRtlsView(state) {
  const allRows = flowRows.map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments),
      effectiveReadinessLabel,
      effectiveFlowScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel)
    };
  });

  let rows = allRows;
  if (state.laneFilter !== 'all') rows = rows.filter((row) => row.effectiveLaneLabel === state.laneFilter);
  if (state.ownerFilter !== 'all') rows = rows.filter((row) => row.effectiveOwnerLabel === state.ownerFilter);
  if (state.sortMode === 'owner') rows = [...rows].sort((left, right) => left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel));
  else if (state.sortMode === 'time') rows = [...rows].sort((left, right) => left.timeLabel.localeCompare(right.timeLabel));
  else rows = [...rows].sort((left, right) => (laneRank[left.effectiveLaneLabel] ?? 9) - (laneRank[right.effectiveLaneLabel] ?? 9));

  const selectedRow = allRows.find((row) => row.flowItemKey === state.selectedFlowItemKey) ?? allRows[0];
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
    openFlowRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    reviewedEvidenceCount: state.reviewedEvidence.length,
    noteCount: state.mapNotes.length + state.anchorNotes.length + state.confidenceNotes.length + state.assetNotes.length + state.simulationNotes.length,
    actionLog: state.actionLog
  };
}

export function useSyntheticFlowRtlsStore() {
  const [state, dispatch] = useReducer(syntheticFlowRtlsReducer, undefined, buildSyntheticFlowRtlsInitialState);
  const view = useMemo(() => deriveSyntheticFlowRtlsView(state), [state]);
  return { state, view, dispatch };
}
