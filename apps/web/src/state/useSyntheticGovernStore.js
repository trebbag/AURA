'use client';

import { useMemo, useReducer } from 'react';

export const syntheticGovernRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  executesModelGovernance: false,
  mutatesModelRegistry: false,
  evaluatesBiasDrift: false,
  generatesEvidencePacks: false,
  makesRegulatoryConclusions: false,
  logsAiIncidents: false,
  performsAiBehavior: false,
  evaluatesModels: false,
  callsModelGateway: false,
  callsExternalComplianceSystems: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  enforcesRbac: false,
  enforcesAbac: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  issuesFinalFinancialOrLegalConclusions: false,
  productBehaviorImplemented: false
});

const governRows = Object.freeze([
  Object.freeze({
    governKey: 'govern-context-a',
    modelLabel: 'Synthetic Model A',
    timeLabel: '08:00',
    reviewTypeLabel: 'AI governance console review',
    ownerLabel: 'AI Governance Reviewer',
    laneLabel: 'governance_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    modelCardLabel: 'model card display label',
    riskAssessmentLabel: 'risk assessment placeholder label',
    biasDriftLabel: 'bias drift review placeholder label',
    evidencePackLabel: 'evidence pack blocked label',
    regulatoryBoundaryLabel: 'regulatory boundary display label',
    incidentLabel: 'incident logging disabled label',
    reviewLabel: 'human governance review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    governKey: 'govern-context-b',
    modelLabel: 'Synthetic Model B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Model registry review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'registry_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    modelCardLabel: 'model registry mutation blocked label',
    riskAssessmentLabel: 'risk assessment needs owner label',
    biasDriftLabel: 'bias drift evaluation blocked label',
    evidencePackLabel: 'evidence pack generation blocked label',
    regulatoryBoundaryLabel: 'regulatory mapping needs review label',
    incidentLabel: 'AI incident log disabled label',
    reviewLabel: 'compliance review required label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    governKey: 'govern-context-c',
    modelLabel: 'Synthetic Model C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Bias drift monitor review',
    ownerLabel: 'Model Risk Reviewer',
    laneLabel: 'bias_drift_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '39',
    modelCardLabel: 'model card review label',
    riskAssessmentLabel: 'risk class review label',
    biasDriftLabel: 'bias drift signal display label',
    evidencePackLabel: 'evidence pack blocked label',
    regulatoryBoundaryLabel: 'regulatory boundary stale label',
    incidentLabel: 'safety incident placeholder label',
    reviewLabel: 'model risk review required label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    governKey: 'govern-context-d',
    modelLabel: 'Synthetic Model D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Human override audit review',
    ownerLabel: 'Medical Director',
    laneLabel: 'override_audit_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '71',
    modelCardLabel: 'model card source-linked label',
    riskAssessmentLabel: 'risk assessment display label',
    biasDriftLabel: 'bias drift display label',
    evidencePackLabel: 'audit evidence placeholder label',
    regulatoryBoundaryLabel: 'human override boundary label',
    incidentLabel: 'incident log display-only label',
    reviewLabel: 'human override review label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    governKey: 'govern-context-e',
    modelLabel: 'Synthetic Model E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Regulatory boundary board safety review',
    ownerLabel: 'Legal Compliance Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    modelCardLabel: 'model governance execution blocked label',
    riskAssessmentLabel: 'regulatory conclusion blocked label',
    biasDriftLabel: 'bias drift evaluation blocked label',
    evidencePackLabel: 'evidence publication blocked label',
    regulatoryBoundaryLabel: 'final conclusion blocked label',
    incidentLabel: 'AI incident logging blocked label',
    reviewLabel: 'legal compliance review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    governKey: 'govern-context-f',
    modelLabel: 'Synthetic Model F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Governance package ready review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'govern_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '89',
    modelCardLabel: 'model card ready label',
    riskAssessmentLabel: 'risk assessment ready label',
    biasDriftLabel: 'bias drift review ready label',
    evidencePackLabel: 'evidence metadata ready label',
    regulatoryBoundaryLabel: 'boundary metadata ready label',
    incidentLabel: 'no incident display label',
    reviewLabel: 'human review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'model-card', label: 'Model card', fieldName: 'modelCardLabel', dueLabel: 'no registry mutation' }),
  Object.freeze({ itemKey: 'risk-assessment', label: 'Risk assessment', fieldName: 'riskAssessmentLabel', dueLabel: 'no regulatory conclusion' }),
  Object.freeze({ itemKey: 'bias-drift', label: 'Bias/drift monitor', fieldName: 'biasDriftLabel', dueLabel: 'no bias or drift evaluation' }),
  Object.freeze({ itemKey: 'evidence-pack', label: 'Evidence pack', fieldName: 'evidencePackLabel', dueLabel: 'no evidence generation' }),
  Object.freeze({ itemKey: 'regulatory-boundary', label: 'Regulatory boundary', fieldName: 'regulatoryBoundaryLabel', dueLabel: 'no final conclusion' }),
  Object.freeze({ itemKey: 'incident', label: 'AI incident', fieldName: 'incidentLabel', dueLabel: 'no incident logging' }),
  Object.freeze({ itemKey: 'review', label: 'Human review', fieldName: 'reviewLabel', dueLabel: 'no approval execution' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  registry_review: 1,
  bias_drift_review: 2,
  override_audit_review: 3,
  boundary_review: 4,
  evidence_review: 5,
  governance_review: 6,
  govern_ready: 7
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.governKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.governKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'govern_ready') return 'readiness_green';
  if (laneLabel === 'governance_review' || laneLabel === 'override_audit_review' || laneLabel === 'evidence_review') return 'readiness_yellow';
  if (laneLabel === 'registry_review' || laneLabel === 'bias_drift_review' || laneLabel === 'boundary_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '89';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '42';
  if (readinessLabel === 'readiness_black') return '16';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    governKey: row.governKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.governKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticGovernInitialState() {
  return {
    selectedGovernKey: governRows[0].governKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    modelCardNotes: [],
    riskNotes: [],
    biasDriftNotes: [],
    evidenceNotes: [],
    boundaryNotes: [],
    incidentNotes: [],
    actionLog: ['Synthetic Govern module opened']
  };
}

export function syntheticGovernReducer(state, action) {
  if (action.type === 'select_govern') return { ...state, selectedGovernKey: action.governKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_govern_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.governKey]: action.laneLabel },
      actionLog: [`Moved ${action.governKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.governKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.governKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.governKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_model_card_note') return { ...state, modelCardNotes: [{ governKey: action.governKey, label: action.label }, ...state.modelCardNotes].slice(0, 4), actionLog: [`Added model card note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_risk_note') return { ...state, riskNotes: [{ governKey: action.governKey, label: action.label }, ...state.riskNotes].slice(0, 4), actionLog: [`Added risk note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_bias_drift_note') return { ...state, biasDriftNotes: [{ governKey: action.governKey, label: action.label }, ...state.biasDriftNotes].slice(0, 4), actionLog: [`Added bias drift note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_evidence_note') return { ...state, evidenceNotes: [{ governKey: action.governKey, label: action.label }, ...state.evidenceNotes].slice(0, 4), actionLog: [`Added evidence note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_boundary_note') return { ...state, boundaryNotes: [{ governKey: action.governKey, label: action.label }, ...state.boundaryNotes].slice(0, 4), actionLog: [`Added boundary note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_incident_note') return { ...state, incidentNotes: [{ governKey: action.governKey, label: action.label }, ...state.incidentNotes].slice(0, 4), actionLog: [`Added incident note locally for ${action.governKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticGovernView(state) {
  const rows = governRows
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

  const selectedRow = rows.find((row) => row.governKey === state.selectedGovernKey) ?? rows[0] ?? governRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = governRows.reduce(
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
    totalItems: governRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'AI Governance Reviewer', 'Compliance Lead', 'Model Risk Reviewer', 'Medical Director', 'Legal Compliance Reviewer', 'Governance Chair'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticGovernStore() {
  const [state, dispatch] = useReducer(syntheticGovernReducer, undefined, buildSyntheticGovernInitialState);
  const view = useMemo(() => deriveSyntheticGovernView(state), [state]);
  return { state, dispatch, view };
}
