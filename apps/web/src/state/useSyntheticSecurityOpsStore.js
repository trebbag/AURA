'use client';

import { useMemo, useReducer } from 'react';

export const syntheticSecurityOpsRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  callsSiem: false,
  callsAzureMonitor: false,
  callsKeyVault: false,
  callsIdentitySystems: false,
  readsEntraLogs: false,
  createsIncidents: false,
  updatesIncidents: false,
  activatesDowntime: false,
  endsDowntime: false,
  runsBackups: false,
  runsRestores: false,
  executesRecoveryDrills: false,
  routesVulnerabilities: false,
  rotatesSecrets: false,
  exportsAuditEvidence: false,
  opensSupportTickets: false,
  mutatesSecurityPolicy: false,
  deploysInfrastructure: false,
  publishesSecurityEvents: false,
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
  overridesDowntimeSafety: false,
  productBehaviorImplemented: false
});

const securityRows = Object.freeze([
  Object.freeze({
    securityItemKey: 'securityops-context-a',
    patientLabel: 'Synthetic Patient A',
    timeLabel: '08:00',
    visitTypeLabel: 'Clinic-day resilience review',
    podLabel: 'Reference Site 01',
    ownerLabel: 'Security Lead',
    laneLabel: 'incident_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '76',
    systemHealthLabel: 'system health source label',
    incidentLabel: 'incident triage review label',
    downtimeLabel: 'downtime playbook ready label',
    backupLabel: 'backup status review label',
    restoreLabel: 'restore test evidence label',
    vulnerabilityLabel: 'vulnerability aging review label',
    secretLabel: 'secret rotation review label',
    auditExportLabel: 'audit export evidence display only',
    sourceStatusLabel: 'source_metadata_only',
    blockerLabel: 'incident owner confirmation pending',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    securityItemKey: 'securityops-context-b',
    patientLabel: 'Synthetic Patient B',
    timeLabel: '08:30',
    visitTypeLabel: 'Downtime readiness review',
    podLabel: 'Reference Site 01',
    ownerLabel: 'Continuity Lead',
    laneLabel: 'ready_for_resilience_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    systemHealthLabel: 'monitoring label current',
    incidentLabel: 'no incident action label',
    downtimeLabel: 'manual mode checklist linked',
    backupLabel: 'backup evidence current label',
    restoreLabel: 'restore test current label',
    vulnerabilityLabel: 'vulnerability queue clear label',
    secretLabel: 'secret rotation calendar label',
    auditExportLabel: 'audit evidence linked label',
    sourceStatusLabel: 'source evidence linked',
    blockerLabel: 'no active blocker label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    securityItemKey: 'securityops-context-c',
    patientLabel: 'Synthetic Patient C',
    timeLabel: '09:00',
    visitTypeLabel: 'Vulnerability response review',
    podLabel: 'Reference Site 01',
    ownerLabel: 'Compliance Reviewer',
    laneLabel: 'vulnerability_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    systemHealthLabel: 'alert latency source stale label',
    incidentLabel: 'incident evidence needs review',
    downtimeLabel: 'payer API outage playbook label',
    backupLabel: 'backup status requires review',
    restoreLabel: 'restore evidence stale label',
    vulnerabilityLabel: 'vulnerability aging hard review label',
    secretLabel: 'secret rotation source review label',
    auditExportLabel: 'audit export source gap label',
    sourceStatusLabel: 'security-source-stale label',
    blockerLabel: 'vulnerability and restore evidence review',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    securityItemKey: 'securityops-context-d',
    patientLabel: 'Synthetic Patient D',
    timeLabel: '09:30',
    visitTypeLabel: 'Recovery drill review',
    podLabel: 'Reference Site 01',
    ownerLabel: 'Operations Commander',
    laneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '18',
    systemHealthLabel: 'regional failover review blocked',
    incidentLabel: 'incident escalation hard stop label',
    downtimeLabel: 'downtime activation blocked label',
    backupLabel: 'backup execution blocked label',
    restoreLabel: 'restore execution blocked label',
    vulnerabilityLabel: 'vulnerability routing blocked label',
    secretLabel: 'secret rotation blocked label',
    auditExportLabel: 'audit export blocked label',
    sourceStatusLabel: 'no runtime authority',
    blockerLabel: 'human commander review required',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'system', label: 'System health', fieldName: 'systemHealthLabel', dueLabel: 'no monitor call' }),
  Object.freeze({ itemKey: 'incident', label: 'Incident response', fieldName: 'incidentLabel', dueLabel: 'no incident creation' }),
  Object.freeze({ itemKey: 'downtime', label: 'Downtime mode', fieldName: 'downtimeLabel', dueLabel: 'no downtime activation' }),
  Object.freeze({ itemKey: 'backup', label: 'Backup status', fieldName: 'backupLabel', dueLabel: 'no backup run' }),
  Object.freeze({ itemKey: 'restore', label: 'Restore test', fieldName: 'restoreLabel', dueLabel: 'no restore execution' }),
  Object.freeze({ itemKey: 'vulnerability', label: 'Vulnerability review', fieldName: 'vulnerabilityLabel', dueLabel: 'no vulnerability route' }),
  Object.freeze({ itemKey: 'secret', label: 'Secret rotation', fieldName: 'secretLabel', dueLabel: 'no secret rotation' }),
  Object.freeze({ itemKey: 'audit', label: 'Audit evidence', fieldName: 'auditExportLabel', dueLabel: 'no audit export' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  vulnerability_review: 1,
  downtime_review: 2,
  incident_review: 3,
  continuity_review: 4,
  ready_for_resilience_review: 5
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.securityItemKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.securityItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_resilience_review') return 'readiness_green';
  if (laneLabel === 'incident_review' || laneLabel === 'continuity_review' || laneLabel === 'downtime_review') return 'readiness_yellow';
  if (laneLabel === 'vulnerability_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '76';
  if (readinessLabel === 'readiness_red') return '42';
  if (readinessLabel === 'readiness_black') return '18';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    securityItemKey: row.securityItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.securityItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticSecurityOpsInitialState() {
  return {
    selectedSecurityItemKey: securityRows[0].securityItemKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    incidentNotes: [],
    downtimeNotes: [],
    runbookNotes: [],
    recoveryNotes: [],
    vulnerabilityNotes: [],
    auditNotes: [],
    actionLog: ['Synthetic Security Operations module opened']
  };
}

export function syntheticSecurityOpsReducer(state, action) {
  if (action.type === 'select_security_item') return { ...state, selectedSecurityItemKey: action.securityItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_security_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.securityItemKey]: action.laneLabel },
      actionLog: [`Moved ${action.securityItemKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.securityItemKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.securityItemKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.securityItemKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.securityItemKey}:${action.sectionKey}`;
    if (state.reviewedSections.includes(key)) return state;
    return { ...state, reviewedSections: [...state.reviewedSections, key], actionLog: [`Marked ${key} section reviewed locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_incident_note') return { ...state, incidentNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.incidentNotes].slice(0, 4), actionLog: [`Added incident note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_downtime_note') return { ...state, downtimeNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.downtimeNotes].slice(0, 4), actionLog: [`Added downtime note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_runbook_note') return { ...state, runbookNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.runbookNotes].slice(0, 4), actionLog: [`Added runbook note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_recovery_note') return { ...state, recoveryNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.recoveryNotes].slice(0, 4), actionLog: [`Added recovery note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_vulnerability_note') return { ...state, vulnerabilityNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.vulnerabilityNotes].slice(0, 4), actionLog: [`Added vulnerability note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_audit_note') return { ...state, auditNotes: [{ securityItemKey: action.securityItemKey, label: action.label }, ...state.auditNotes].slice(0, 4), actionLog: [`Added audit note locally for ${action.securityItemKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticSecurityOpsView(state) {
  const rows = securityRows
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

  const selectedRow = rows.find((row) => row.securityItemKey === state.selectedSecurityItemKey) ?? rows[0] ?? securityRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = securityRows.reduce(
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
    laneOptions: Object.freeze(['all', 'ready_for_resilience_review', 'continuity_review', 'incident_review', 'downtime_review', 'vulnerability_review', 'human_decision_needed']),
    ownerOptions: Object.freeze(['all', 'Security Lead', 'Continuity Lead', 'Compliance Reviewer', 'Operations Commander']),
    sortOptions: Object.freeze(['risk', 'owner', 'time']),
    stageCards: Object.freeze([
      Object.freeze({ label: 'Stage 1', title: 'Security operations review', detail: 'Review system health, incident, and monitoring labels without creating incidents.' }),
      Object.freeze({ label: 'Stage 2', title: 'Downtime and continuity review', detail: 'Surface downtime playbook labels without activating downtime or messaging patients.' }),
      Object.freeze({ label: 'Stage 3', title: 'Backup and restore evidence', detail: 'Inspect backup and restore-test labels without running jobs or restoring systems.' }),
      Object.freeze({ label: 'Stage 4', title: 'Vulnerability and audit evidence', detail: 'Review vulnerability, secret, and audit labels without routing work or exporting evidence.' })
    ]),
    stateCoverage: Object.freeze([
      Object.freeze({ state: 'loading', label: 'Show skeleton security, downtime, backup, and vulnerability cards while synthetic review context loads.' }),
      Object.freeze({ state: 'empty', label: 'Show no active resilience reviews; no SIEM, monitor, or Key Vault calls occur.' }),
      Object.freeze({ state: 'ready', label: 'Show local synthetic incident, downtime, backup, restore, vulnerability, secret, and audit labels.' }),
      Object.freeze({ state: 'degraded', label: 'Show source stale labels and force human review; no downtime or security operation is executed.' }),
      Object.freeze({ state: 'permission-denied', label: 'Show non-PHI denial message; missing permission returns display-only role label.' }),
      Object.freeze({ state: 'error', label: 'Show recoverable source-label error; no incident, recovery, backup, restore, or secret action occurs.' })
    ])
  };
}

export function useSyntheticSecurityOpsStore() {
  const [state, dispatch] = useReducer(syntheticSecurityOpsReducer, undefined, buildSyntheticSecurityOpsInitialState);
  const view = useMemo(() => deriveSyntheticSecurityOpsView(state), [state]);
  return { state, dispatch, view };
}
