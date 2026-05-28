'use client';

import { useMemo, useReducer } from 'react';

export const syntheticDataRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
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
  accessesDatabases: false,
  runsDataQualityJobs: false,
  mutatesKnowledgeGraph: false,
  updatesSearchIndexes: false,
  executesRetentionPolicies: false,
  loadsWarehouses: false,
  queriesWarehouses: false,
  queriesVectorStores: false,
  mutatesLineageRecords: false,
  productBehaviorImplemented: false
});

const dataRows = Object.freeze([
  Object.freeze({
    dataKey: 'data-package-a',
    packageLabel: 'Synthetic Data Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Data Cloud console review',
    ownerLabel: 'Data Platform Lead',
    laneLabel: 'data_cloud_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    canonicalEntityLabel: 'canonical entity display label',
    graphNodeLabel: 'graph node display label',
    graphEdgeLabel: 'graph edge mutation blocked label',
    eventEnvelopeLabel: 'event envelope display-only label',
    lineageLabel: 'lineage record display label',
    retentionPolicyLabel: 'retention execution blocked label',
    searchIndexLabel: 'search index update blocked label',
    vectorLabel: 'vector indexing blocked label',
    warehouseLabel: 'warehouse load blocked label',
    qualityIssueLabel: 'data quality issue review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    dataKey: 'data-package-b',
    packageLabel: 'Synthetic Data Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Knowledge graph explorer review',
    ownerLabel: 'Knowledge Graph Reviewer',
    laneLabel: 'graph_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    canonicalEntityLabel: 'entity source review label',
    graphNodeLabel: 'graph node review label',
    graphEdgeLabel: 'graph edge creation blocked label',
    eventEnvelopeLabel: 'event envelope dependency label',
    lineageLabel: 'lineage dependency label',
    retentionPolicyLabel: 'retention dependency label',
    searchIndexLabel: 'search dependency label',
    vectorLabel: 'vector dependency label',
    warehouseLabel: 'warehouse dependency label',
    qualityIssueLabel: 'graph quality review label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    dataKey: 'data-package-c',
    packageLabel: 'Synthetic Data Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Search/vector admin review',
    ownerLabel: 'Search Platform Reviewer',
    laneLabel: 'search_vector_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    canonicalEntityLabel: 'entity projection display label',
    graphNodeLabel: 'graph source display label',
    graphEdgeLabel: 'graph edge display label',
    eventEnvelopeLabel: 'event envelope display label',
    lineageLabel: 'lineage display label',
    retentionPolicyLabel: 'retention policy display label',
    searchIndexLabel: 'search index update blocked label',
    vectorLabel: 'vector store query blocked label',
    warehouseLabel: 'warehouse load not active label',
    qualityIssueLabel: 'index quality review label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    dataKey: 'data-package-d',
    packageLabel: 'Synthetic Data Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Retention policy board review',
    ownerLabel: 'Retention Reviewer',
    laneLabel: 'retention_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    canonicalEntityLabel: 'entity retention label',
    graphNodeLabel: 'graph retention label',
    graphEdgeLabel: 'graph edge retention label',
    eventEnvelopeLabel: 'event envelope retention label',
    lineageLabel: 'lineage retention label',
    retentionPolicyLabel: 'retention policy execution blocked label',
    searchIndexLabel: 'search retention dependency label',
    vectorLabel: 'vector retention dependency label',
    warehouseLabel: 'warehouse retention dependency label',
    qualityIssueLabel: 'retention quality review label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    dataKey: 'data-package-e',
    packageLabel: 'Synthetic Data Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Data quality monitor review',
    ownerLabel: 'Data Quality Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    canonicalEntityLabel: 'canonical quality human review label',
    graphNodeLabel: 'graph quality human review label',
    graphEdgeLabel: 'graph mutation blocked label',
    eventEnvelopeLabel: 'event envelope review label',
    lineageLabel: 'lineage mutation blocked label',
    retentionPolicyLabel: 'retention execution blocked label',
    searchIndexLabel: 'search indexing blocked label',
    vectorLabel: 'vector indexing blocked label',
    warehouseLabel: 'warehouse load blocked label',
    qualityIssueLabel: 'data quality job blocked label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    dataKey: 'data-package-f',
    packageLabel: 'Synthetic Data Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Data package ready review',
    ownerLabel: 'Data Reviewer',
    laneLabel: 'data_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    canonicalEntityLabel: 'canonical entity ready label',
    graphNodeLabel: 'graph node ready label',
    graphEdgeLabel: 'graph edge review ready label',
    eventEnvelopeLabel: 'event envelope ready label',
    lineageLabel: 'lineage review ready label',
    retentionPolicyLabel: 'retention policy review ready label',
    searchIndexLabel: 'search index review ready label',
    vectorLabel: 'vector metadata review ready label',
    warehouseLabel: 'warehouse metadata review ready label',
    qualityIssueLabel: 'data quality review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'entity', label: 'Canonical entity', fieldName: 'canonicalEntityLabel', dueLabel: 'no database query' }),
  Object.freeze({ itemKey: 'graph-node', label: 'Graph node', fieldName: 'graphNodeLabel', dueLabel: 'no graph mutation' }),
  Object.freeze({ itemKey: 'graph-edge', label: 'Graph edge', fieldName: 'graphEdgeLabel', dueLabel: 'no edge creation' }),
  Object.freeze({ itemKey: 'event-envelope', label: 'Event envelope', fieldName: 'eventEnvelopeLabel', dueLabel: 'no event consumption' }),
  Object.freeze({ itemKey: 'lineage', label: 'Lineage', fieldName: 'lineageLabel', dueLabel: 'no lineage mutation' }),
  Object.freeze({ itemKey: 'retention', label: 'Retention', fieldName: 'retentionPolicyLabel', dueLabel: 'no retention execution' }),
  Object.freeze({ itemKey: 'search-index', label: 'Search index', fieldName: 'searchIndexLabel', dueLabel: 'no index update' }),
  Object.freeze({ itemKey: 'vector', label: 'Vector metadata', fieldName: 'vectorLabel', dueLabel: 'no vector query' }),
  Object.freeze({ itemKey: 'warehouse', label: 'Warehouse', fieldName: 'warehouseLabel', dueLabel: 'no warehouse load' }),
  Object.freeze({ itemKey: 'quality', label: 'Data quality', fieldName: 'qualityIssueLabel', dueLabel: 'no quality job' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  graph_review: 1,
  search_vector_review: 2,
  retention_review: 3,
  quality_review: 4,
  data_cloud_review: 5,
  data_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.dataKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.dataKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'data_ready') return 'readiness_green';
  if (laneLabel === 'data_cloud_review' || laneLabel === 'retention_review' || laneLabel === 'quality_review') return 'readiness_yellow';
  if (laneLabel === 'graph_review' || laneLabel === 'search_vector_review') return 'readiness_red';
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
    dataKey: row.dataKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.dataKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticDataInitialState() {
  return {
    selectedDataKey: dataRows[0].dataKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    entityNotes: [],
    graphNotes: [],
    searchNotes: [],
    retentionNotes: [],
    lineageNotes: [],
    qualityNotes: [],
    actionLog: ['Synthetic Data module opened']
  };
}

export function syntheticDataReducer(state, action) {
  if (action.type === 'select_data') return { ...state, selectedDataKey: action.dataKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_data_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.dataKey]: action.laneLabel },
      actionLog: [`Moved ${action.dataKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.dataKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.dataKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.dataKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_entity_note') return { ...state, entityNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.entityNotes].slice(0, 4), actionLog: [`Added entity note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_graph_note') return { ...state, graphNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.graphNotes].slice(0, 4), actionLog: [`Added graph note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_search_note') return { ...state, searchNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.searchNotes].slice(0, 4), actionLog: [`Added search note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_retention_note') return { ...state, retentionNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.retentionNotes].slice(0, 4), actionLog: [`Added retention note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_lineage_note') return { ...state, lineageNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.lineageNotes].slice(0, 4), actionLog: [`Added lineage note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_quality_note') return { ...state, qualityNotes: [{ dataKey: action.dataKey, label: action.label }, ...state.qualityNotes].slice(0, 4), actionLog: [`Added quality note locally for ${action.dataKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticDataView(state) {
  const rows = dataRows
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

  const selectedRow = rows.find((row) => row.dataKey === state.selectedDataKey) ?? rows[0] ?? dataRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = dataRows.reduce(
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
    totalItems: dataRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Data Platform Lead', 'Knowledge Graph Reviewer', 'Search Platform Reviewer', 'Retention Reviewer', 'Data Quality Reviewer', 'Data Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticDataStore() {
  const [state, dispatch] = useReducer(syntheticDataReducer, undefined, buildSyntheticDataInitialState);
  const view = useMemo(() => deriveSyntheticDataView(state), [state]);
  return { state, dispatch, view };
}
