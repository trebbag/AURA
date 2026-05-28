'use client';

import { useMemo, useReducer } from 'react';

export const syntheticAssetOpsRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  performsRtlsIngestion: false,
  callsInventorySystem: false,
  callsAzureIotHub: false,
  readsEdgeGateway: false,
  assignsAssets: false,
  updatesAssetAssignments: false,
  updatesRoomCapability: false,
  releasesRooms: false,
  routesEvsTurnover: false,
  updatesCleaningStatus: false,
  startsCleaningTimers: false,
  confirmsEquipmentClean: false,
  createsMaintenanceTasks: false,
  updatesParLevels: false,
  updatesInventoryLevels: false,
  recordsEquipmentUse: false,
  createsChargeEvidence: false,
  publishesAssetEvents: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientMessages: false,
  callsPayerSystems: false,
  executesAi: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  releasesInfectionControlRooms: false,
  productBehaviorImplemented: false
});

const assetRows = Object.freeze([
  Object.freeze({
    assetItemKey: 'assetops-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'AWV readiness visit',
    podLabel: 'NP Pod 1',
    ownerLabel: 'MA Pod 1',
    zoneLabel: 'North room bank',
    laneLabel: 'supply_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    roomLabel: 'Room capability review label',
    equipmentLabel: 'ECG cart availability label',
    supplyLabel: 'AWV packet and vaccine supply review label',
    cleaningLabel: 'cleaning source linked label',
    maintenanceLabel: 'calibration review label',
    inventoryLabel: 'par level near threshold label',
    turnoverLabel: 'EVS readiness label / no routing',
    chargeEvidenceLabel: 'charge evidence candidate display only',
    sourceStatusLabel: 'source_metadata_only',
    blockerLabel: 'supply par review pending',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    assetItemKey: 'assetops-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'TCM readiness visit',
    podLabel: 'NP Pod 2',
    ownerLabel: 'EVS Lead',
    zoneLabel: 'Turnover zone label',
    laneLabel: 'ready_for_asset_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '88',
    roomLabel: 'room ready label / no release',
    equipmentLabel: 'rooming equipment nearby label',
    supplyLabel: 'supply set ready label',
    cleaningLabel: 'cleaning evidence linked label',
    maintenanceLabel: 'maintenance clear label',
    inventoryLabel: 'inventory source current label',
    turnoverLabel: 'turnover review complete label',
    chargeEvidenceLabel: 'no charge evidence action',
    sourceStatusLabel: 'source evidence linked',
    blockerLabel: 'no active blocker label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    assetItemKey: 'assetops-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'RPM setup visit',
    podLabel: 'NP Pod 3',
    ownerLabel: 'Inventory Manager',
    zoneLabel: 'Supply alcove label',
    laneLabel: 'inventory_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '46',
    roomLabel: 'room capability mismatch label',
    equipmentLabel: 'RPM kit availability review required',
    supplyLabel: 'device supply below par label',
    cleaningLabel: 'clean state unknown label',
    maintenanceLabel: 'battery and calibration review label',
    inventoryLabel: 'low supply label / no inventory mutation',
    turnoverLabel: 'room blocked by source conflict label',
    chargeEvidenceLabel: 'human review required before evidence use',
    sourceStatusLabel: 'inventory-stale label',
    blockerLabel: 'inventory and clean-state source conflict',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    assetItemKey: 'assetops-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Urgent same-day visit',
    podLabel: 'NP Pod 4',
    ownerLabel: 'Operations Manager',
    zoneLabel: 'Procedure room label',
    laneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '22',
    roomLabel: 'room maintenance hard stop label',
    equipmentLabel: 'dirty equipment hard stop label',
    supplyLabel: 'expired supply review label',
    cleaningLabel: 'cleaning verification blocked label',
    maintenanceLabel: 'maintenance block label',
    inventoryLabel: 'inventory source unavailable label',
    turnoverLabel: 'EVS handoff blocked label',
    chargeEvidenceLabel: 'charge evidence blocked label',
    sourceStatusLabel: 'no runtime authority',
    blockerLabel: 'maintenance block and expired supply review',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'room', label: 'Room readiness', fieldName: 'roomLabel', dueLabel: 'no room release' }),
  Object.freeze({ itemKey: 'equipment', label: 'Equipment availability', fieldName: 'equipmentLabel', dueLabel: 'no asset assignment' }),
  Object.freeze({ itemKey: 'supply', label: 'Supply readiness', fieldName: 'supplyLabel', dueLabel: 'no par update' }),
  Object.freeze({ itemKey: 'cleaning', label: 'Cleaning status', fieldName: 'cleaningLabel', dueLabel: 'no cleaning verification' }),
  Object.freeze({ itemKey: 'maintenance', label: 'Maintenance state', fieldName: 'maintenanceLabel', dueLabel: 'no maintenance task' }),
  Object.freeze({ itemKey: 'inventory', label: 'Inventory event', fieldName: 'inventoryLabel', dueLabel: 'no inventory write' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  inventory_review: 1,
  supply_review: 2,
  cleaning_review: 3,
  equipment_review: 4,
  ready_for_asset_review: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.assetItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.assetItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_asset_review') return 'readiness_green';
  if (laneLabel === 'supply_review' || laneLabel === 'cleaning_review' || laneLabel === 'equipment_review') return 'readiness_yellow';
  if (laneLabel === 'inventory_review') return 'readiness_red';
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
    assetItemKey: row.assetItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.assetItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticAssetOpsInitialState() {
  return {
    selectedAssetItemKey: assetRows[0].assetItemKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    roomNotes: [],
    equipmentNotes: [],
    supplyNotes: [],
    cleaningNotes: [],
    maintenanceNotes: [],
    inventoryNotes: [],
    actionLog: ['Synthetic AssetOps module opened']
  };
}

export function syntheticAssetOpsReducer(state, action) {
  if (action.type === 'select_asset_item') return { ...state, selectedAssetItemKey: action.assetItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_asset_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.assetItemKey]: action.laneLabel },
      actionLog: [`Moved ${action.assetItemKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.assetItemKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.assetItemKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.assetItemKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return {
      ...state,
      reviewedEvidence: [...state.reviewedEvidence, key],
      actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.assetItemKey}:${action.sectionKey}`;
    if (state.reviewedSections.includes(key)) return state;
    return {
      ...state,
      reviewedSections: [...state.reviewedSections, key],
      actionLog: [`Marked ${key} section reviewed locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'add_room_note') return { ...state, roomNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.roomNotes].slice(0, 4), actionLog: [`Added room note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_equipment_note') return { ...state, equipmentNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.equipmentNotes].slice(0, 4), actionLog: [`Added equipment note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_supply_note') return { ...state, supplyNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.supplyNotes].slice(0, 4), actionLog: [`Added supply note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_cleaning_note') return { ...state, cleaningNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.cleaningNotes].slice(0, 4), actionLog: [`Added cleaning note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_maintenance_note') return { ...state, maintenanceNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.maintenanceNotes].slice(0, 4), actionLog: [`Added maintenance note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_inventory_note') return { ...state, inventoryNotes: [{ assetItemKey: action.assetItemKey, label: action.label }, ...state.inventoryNotes].slice(0, 4), actionLog: [`Added inventory note locally for ${action.assetItemKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticAssetOpsView(state) {
  const rows = assetRows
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

  const selectedRow = rows.find((row) => row.assetItemKey === state.selectedAssetItemKey) ?? rows[0] ?? assetRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = assetRows.reduce(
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
    laneOptions: Object.freeze(['all', 'ready_for_asset_review', 'equipment_review', 'cleaning_review', 'supply_review', 'inventory_review', 'human_decision_needed']),
    ownerOptions: Object.freeze(['all', 'MA Pod 1', 'EVS Lead', 'Inventory Manager', 'Operations Manager']),
    sortOptions: Object.freeze(['risk', 'owner', 'time']),
    stageCards: Object.freeze([
      Object.freeze({ label: 'Stage 1', title: 'Room and asset command', detail: 'Review room capability and equipment readiness without assigning assets.' }),
      Object.freeze({ label: 'Stage 2', title: 'Supply and par readiness', detail: 'Surface low-stock and expiration labels without updating inventory.' }),
      Object.freeze({ label: 'Stage 3', title: 'EVS and cleaning review', detail: 'Review turnover and clean-state labels without routing EVS or releasing rooms.' }),
      Object.freeze({ label: 'Stage 4', title: 'Maintenance and timeline review', detail: 'Inspect maintenance and inventory event labels without creating tasks or events.' })
    ]),
    stateCoverage: Object.freeze([
      Object.freeze({ state: 'loading', label: 'Show skeleton room, asset, and supply cards while synthetic review context loads.' }),
      Object.freeze({ state: 'empty', label: 'Show all clear with no asset operations to review; no runtime inventory pull occurs.' }),
      Object.freeze({ state: 'ready', label: 'Show local synthetic room, equipment, supply, cleaning, maintenance, and inventory labels.' }),
      Object.freeze({ state: 'degraded', label: 'Show source stale labels and force human review; no room release or inventory update.' }),
      Object.freeze({ state: 'permission-denied', label: 'Show non-PHI denial message; missing permission returns display-only role label.' }),
      Object.freeze({ state: 'error', label: 'Show recoverable source-label error; no asset assignment, EVS route, or writeback occurs.' })
    ])
  };
}

export function useSyntheticAssetOpsStore() {
  const [state, dispatch] = useReducer(syntheticAssetOpsReducer, undefined, buildSyntheticAssetOpsInitialState);
  const view = useMemo(() => deriveSyntheticAssetOpsView(state), [state]);
  return { state, dispatch, view };
}
