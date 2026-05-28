'use client';

import { useMemo, useReducer } from 'react';

export const syntheticVirtualCareRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  launchesTelehealth: false,
  completesVirtualRooming: false,
  ingestsRemoteReadings: false,
  assignsRemoteDevices: false,
  sendsPatientMessages: false,
  routesRemoteEscalations: false,
  startsVideoSessions: false,
  callsDevicePlatforms: false,
  changesVisitModality: false,
  opensCarePrograms: false,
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

const virtualCareRows = Object.freeze([
  Object.freeze({
    virtualCareItemKey: 'virtualcare-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'Telehealth readiness review',
    podLabel: 'NP Pod 1',
    ownerLabel: 'Virtual Care Coordinator',
    laneLabel: 'telehealth_queue_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    modalityLabel: 'virtual visit readiness label',
    telehealthLabel: 'precheck source review label',
    roomingLabel: 'virtual rooming checklist label',
    signalLabel: 'RPM signal display label',
    escalationLabel: 'remote escalation review label',
    deviceLabel: 'device onboarding evidence label',
    instructionLabel: 'patient instruction draft blocked label',
    sourceStatusLabel: 'source evidence linked',
    blockerLabel: 'precheck owner review before visit',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    virtualCareItemKey: 'virtualcare-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'RPM review readiness',
    podLabel: 'NP Pod 2',
    ownerLabel: 'RPM Coordinator',
    laneLabel: 'rpm_signal_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '46',
    modalityLabel: 'hybrid visit source stale label',
    telehealthLabel: 'telehealth launch blocked label',
    roomingLabel: 'virtual intake source stale label',
    signalLabel: 'remote reading source stale label',
    escalationLabel: 'escalation routing blocked label',
    deviceLabel: 'device assignment blocked label',
    instructionLabel: 'instruction message blocked label',
    sourceStatusLabel: 'remote-source-stale label',
    blockerLabel: 'remote signal and device review required',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    virtualCareItemKey: 'virtualcare-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Hybrid care readiness review',
    podLabel: 'NP Pod 3',
    ownerLabel: 'MA Pod 3',
    laneLabel: 'ready_for_virtual_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    modalityLabel: 'modality label ready',
    telehealthLabel: 'precheck label reviewed',
    roomingLabel: 'virtual rooming display ready',
    signalLabel: 'remote signal display current',
    escalationLabel: 'no escalation action label',
    deviceLabel: 'device evidence display ready',
    instructionLabel: 'instruction display held for staff',
    sourceStatusLabel: 'source evidence current',
    blockerLabel: 'no active blocker label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    virtualCareItemKey: 'virtualcare-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Remote escalation safety review',
    podLabel: 'NP Pod 4',
    ownerLabel: 'RN Care Manager',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '18',
    modalityLabel: 'modality change blocked label',
    telehealthLabel: 'video session launch blocked label',
    roomingLabel: 'virtual rooming completion blocked label',
    signalLabel: 'remote signal ingestion blocked label',
    escalationLabel: 'remote escalation human review required label',
    deviceLabel: 'device enrollment blocked label',
    instructionLabel: 'patient instruction blocked label',
    sourceStatusLabel: 'no remote-runtime authority',
    blockerLabel: 'human safety review required',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'modality', label: 'Hybrid modality', fieldName: 'modalityLabel', dueLabel: 'no modality change' }),
  Object.freeze({ itemKey: 'telehealth', label: 'Telehealth precheck', fieldName: 'telehealthLabel', dueLabel: 'no video launch' }),
  Object.freeze({ itemKey: 'rooming', label: 'Virtual rooming', fieldName: 'roomingLabel', dueLabel: 'no rooming completion' }),
  Object.freeze({ itemKey: 'signal', label: 'RPM/RTM signal', fieldName: 'signalLabel', dueLabel: 'no remote reading ingestion' }),
  Object.freeze({ itemKey: 'escalation', label: 'Remote escalation', fieldName: 'escalationLabel', dueLabel: 'no escalation routing' }),
  Object.freeze({ itemKey: 'device', label: 'Device onboarding', fieldName: 'deviceLabel', dueLabel: 'no device assignment' }),
  Object.freeze({ itemKey: 'instruction', label: 'Patient instruction', fieldName: 'instructionLabel', dueLabel: 'no patient message' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  rpm_signal_review: 1,
  telehealth_queue_review: 2,
  device_onboarding_review: 3,
  hybrid_care_review: 4,
  ready_for_virtual_review: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.virtualCareItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.virtualCareItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_virtual_review') return 'readiness_green';
  if (laneLabel === 'telehealth_queue_review' || laneLabel === 'device_onboarding_review' || laneLabel === 'hybrid_care_review') return 'readiness_yellow';
  if (laneLabel === 'rpm_signal_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '46';
  if (readinessLabel === 'readiness_black') return '18';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    virtualCareItemKey: row.virtualCareItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.virtualCareItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticVirtualCareInitialState() {
  return {
    selectedVirtualCareItemKey: virtualCareRows[0].virtualCareItemKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    telehealthNotes: [],
    roomingNotes: [],
    signalNotes: [],
    escalationNotes: [],
    deviceNotes: [],
    instructionNotes: [],
    actionLog: ['Synthetic VirtualCare module opened']
  };
}

export function syntheticVirtualCareReducer(state, action) {
  if (action.type === 'select_virtual_care_item') return { ...state, selectedVirtualCareItemKey: action.virtualCareItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_virtual_care_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.virtualCareItemKey]: action.laneLabel },
      actionLog: [`Moved ${action.virtualCareItemKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.virtualCareItemKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.virtualCareItemKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.virtualCareItemKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.virtualCareItemKey}:${action.sectionKey}`;
    if (state.reviewedSections.includes(key)) return state;
    return { ...state, reviewedSections: [...state.reviewedSections, key], actionLog: [`Marked ${key} section reviewed locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_telehealth_note') return { ...state, telehealthNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.telehealthNotes].slice(0, 4), actionLog: [`Added telehealth note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_rooming_note') return { ...state, roomingNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.roomingNotes].slice(0, 4), actionLog: [`Added virtual rooming note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_signal_note') return { ...state, signalNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.signalNotes].slice(0, 4), actionLog: [`Added remote signal note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_escalation_note') return { ...state, escalationNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.escalationNotes].slice(0, 4), actionLog: [`Added remote escalation note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_device_note') return { ...state, deviceNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.deviceNotes].slice(0, 4), actionLog: [`Added device note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_instruction_note') return { ...state, instructionNotes: [{ virtualCareItemKey: action.virtualCareItemKey, label: action.label }, ...state.instructionNotes].slice(0, 4), actionLog: [`Added instruction note locally for ${action.virtualCareItemKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticVirtualCareView(state) {
  const rows = virtualCareRows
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

  const selectedRow = rows.find((row) => row.virtualCareItemKey === state.selectedVirtualCareItemKey) ?? rows[0] ?? virtualCareRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = virtualCareRows.reduce(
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
    totalItems: virtualCareRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Virtual Care Coordinator', 'RPM Coordinator', 'MA Pod 3', 'RN Care Manager'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticVirtualCareStore() {
  const [state, dispatch] = useReducer(syntheticVirtualCareReducer, undefined, buildSyntheticVirtualCareInitialState);
  const view = useMemo(() => deriveSyntheticVirtualCareView(state), [state]);
  return { state, dispatch, view };
}
