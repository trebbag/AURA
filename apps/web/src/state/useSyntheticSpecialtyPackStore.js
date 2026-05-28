'use client';

import { useMemo, useReducer } from 'react';

export const syntheticSpecialtyPackRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsPayerSystems: false,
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
  installsSpecialtyPacks: false,
  enablesSpecialtyPacks: false,
  createsSpecialtyWorkflows: false,
  executesSpecialtyFixtures: false,
  activatesRuleBundles: false,
  deploysSpecialtyPacks: false,
  productBehaviorImplemented: false
});

const specialtyPackRows = Object.freeze([
  Object.freeze({
    specialtyKey: 'specialty-package-a',
    packageLabel: 'Synthetic Specialty Package A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Specialty pack catalog review',
    ownerLabel: 'Specialty Lead',
    laneLabel: 'specialty_catalog_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    specialtyPackLabel: 'specialty pack catalog display label',
    workflowLabel: 'specialty workflow creation blocked label',
    uiPackLabel: 'UI pack preview display label',
    metricLabel: 'specialty metric mapping display label',
    rcmMappingLabel: 'RCM mapping blocked label',
    ruleBundleLabel: 'rule bundle activation blocked label',
    fixtureLabel: 'fixture execution blocked label',
    configurationLabel: 'specialty configuration display label',
    deploymentLabel: 'deployment simulation blocked label',
    versionLabel: 'specialty pack version display label',
    smeReviewLabel: 'SME review required label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    specialtyKey: 'specialty-package-b',
    packageLabel: 'Synthetic Specialty Package B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Specialty workflow composer review',
    ownerLabel: 'Workflow Reviewer',
    laneLabel: 'workflow_composer_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    specialtyPackLabel: 'workflow pack source label',
    workflowLabel: 'workflow composition execution blocked label',
    uiPackLabel: 'workflow UI dependency label',
    metricLabel: 'workflow metric dependency label',
    rcmMappingLabel: 'workflow RCM mapping dependency label',
    ruleBundleLabel: 'workflow rule bundle blocked label',
    fixtureLabel: 'workflow fixture blocked label',
    configurationLabel: 'workflow configuration review label',
    deploymentLabel: 'workflow deployment blocked label',
    versionLabel: 'workflow version review label',
    smeReviewLabel: 'SME workflow review label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    specialtyKey: 'specialty-package-c',
    packageLabel: 'Synthetic Specialty Package C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Specialty UI pack previewer review',
    ownerLabel: 'UI Pack Reviewer',
    laneLabel: 'ui_pack_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    specialtyPackLabel: 'UI pack source label',
    workflowLabel: 'UI workflow dependency label',
    uiPackLabel: 'UI pack publishing blocked label',
    metricLabel: 'UI metric dependency label',
    rcmMappingLabel: 'UI RCM mapping dependency label',
    ruleBundleLabel: 'UI rule bundle dependency label',
    fixtureLabel: 'UI fixture preview blocked label',
    configurationLabel: 'UI configuration review label',
    deploymentLabel: 'UI deployment blocked label',
    versionLabel: 'UI pack version review label',
    smeReviewLabel: 'UX and SME review label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    specialtyKey: 'specialty-package-d',
    packageLabel: 'Synthetic Specialty Package D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Specialty metric and RCM mapper review',
    ownerLabel: 'RCM Mapper',
    laneLabel: 'metric_rcm_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    specialtyPackLabel: 'metric mapper pack label',
    workflowLabel: 'metric workflow dependency label',
    uiPackLabel: 'metric UI dependency label',
    metricLabel: 'metric mapping review label',
    rcmMappingLabel: 'RCM mapping review label',
    ruleBundleLabel: 'metric rule bundle dependency label',
    fixtureLabel: 'metric fixture blocked label',
    configurationLabel: 'metric configuration review label',
    deploymentLabel: 'metric deployment blocked label',
    versionLabel: 'metric pack version label',
    smeReviewLabel: 'RCM SME review label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    specialtyKey: 'specialty-package-e',
    packageLabel: 'Synthetic Specialty Package E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Specialty deployment simulator review',
    ownerLabel: 'Deployment Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    specialtyPackLabel: 'deployment pack human review label',
    workflowLabel: 'deployment workflow blocked label',
    uiPackLabel: 'deployment UI pack blocked label',
    metricLabel: 'deployment metric review label',
    rcmMappingLabel: 'deployment RCM mapping review label',
    ruleBundleLabel: 'rule bundle activation blocked label',
    fixtureLabel: 'deployment fixture execution blocked label',
    configurationLabel: 'deployment configuration human review label',
    deploymentLabel: 'specialty deployment blocked label',
    versionLabel: 'deployment version human review label',
    smeReviewLabel: 'human safety and SME review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    specialtyKey: 'specialty-package-f',
    packageLabel: 'Synthetic Specialty Package F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Specialty ready review',
    ownerLabel: 'Specialty Reviewer',
    laneLabel: 'specialty_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    specialtyPackLabel: 'specialty pack review ready label',
    workflowLabel: 'workflow review ready label',
    uiPackLabel: 'UI pack review ready label',
    metricLabel: 'metric review ready label',
    rcmMappingLabel: 'RCM mapping review ready label',
    ruleBundleLabel: 'rule bundle review ready label',
    fixtureLabel: 'fixture review ready label',
    configurationLabel: 'configuration review ready label',
    deploymentLabel: 'deployment review ready label',
    versionLabel: 'version review ready label',
    smeReviewLabel: 'SME review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'specialty-pack', label: 'Specialty pack', fieldName: 'specialtyPackLabel', dueLabel: 'no pack install' }),
  Object.freeze({ itemKey: 'workflow', label: 'Workflow', fieldName: 'workflowLabel', dueLabel: 'no workflow creation' }),
  Object.freeze({ itemKey: 'ui-pack', label: 'UI pack', fieldName: 'uiPackLabel', dueLabel: 'no UI pack publishing' }),
  Object.freeze({ itemKey: 'metric', label: 'Metric', fieldName: 'metricLabel', dueLabel: 'no metric persistence' }),
  Object.freeze({ itemKey: 'rcm-mapping', label: 'RCM mapping', fieldName: 'rcmMappingLabel', dueLabel: 'no billing behavior' }),
  Object.freeze({ itemKey: 'rule-bundle', label: 'Rule bundle', fieldName: 'ruleBundleLabel', dueLabel: 'no rule activation' }),
  Object.freeze({ itemKey: 'fixture', label: 'Fixture', fieldName: 'fixtureLabel', dueLabel: 'no fixture execution' }),
  Object.freeze({ itemKey: 'configuration', label: 'Configuration', fieldName: 'configurationLabel', dueLabel: 'no configuration mutation' }),
  Object.freeze({ itemKey: 'deployment', label: 'Deployment', fieldName: 'deploymentLabel', dueLabel: 'no deployment execution' }),
  Object.freeze({ itemKey: 'version', label: 'Version', fieldName: 'versionLabel', dueLabel: 'no version publishing' }),
  Object.freeze({ itemKey: 'sme-review', label: 'SME review', fieldName: 'smeReviewLabel', dueLabel: 'no approval execution' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  workflow_composer_review: 1,
  ui_pack_review: 2,
  metric_rcm_review: 3,
  deployment_simulation_review: 4,
  specialty_catalog_review: 5,
  specialty_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.specialtyKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.specialtyKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'specialty_ready') return 'readiness_green';
  if (laneLabel === 'specialty_catalog_review' || laneLabel === 'metric_rcm_review' || laneLabel === 'deployment_simulation_review') return 'readiness_yellow';
  if (laneLabel === 'workflow_composer_review' || laneLabel === 'ui_pack_review') return 'readiness_red';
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
    specialtyKey: row.specialtyKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.specialtyKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticSpecialtyPackInitialState() {
  return {
    selectedSpecialtyKey: specialtyPackRows[0].specialtyKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    packNotes: [],
    workflowNotes: [],
    uiPackNotes: [],
    metricNotes: [],
    rcmNotes: [],
    deploymentNotes: [],
    actionLog: ['Synthetic Specialty Pack module opened']
  };
}

export function syntheticSpecialtyPackReducer(state, action) {
  if (action.type === 'select_specialty') return { ...state, selectedSpecialtyKey: action.specialtyKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_specialty_lane') return { ...state, laneOverrides: { ...state.laneOverrides, [action.specialtyKey]: action.laneLabel }, actionLog: [`Moved ${action.specialtyKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'assign_owner') return { ...state, ownerAssignments: { ...state.ownerAssignments, [action.specialtyKey]: action.ownerLabel }, actionLog: [`Assigned ${action.specialtyKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.specialtyKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_pack_note') return { ...state, packNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.packNotes].slice(0, 4), actionLog: [`Added pack note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_workflow_note') return { ...state, workflowNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.workflowNotes].slice(0, 4), actionLog: [`Added workflow note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_ui_pack_note') return { ...state, uiPackNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.uiPackNotes].slice(0, 4), actionLog: [`Added UI-pack note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_metric_note') return { ...state, metricNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.metricNotes].slice(0, 4), actionLog: [`Added metric note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_rcm_note') return { ...state, rcmNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.rcmNotes].slice(0, 4), actionLog: [`Added RCM note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_deployment_note') return { ...state, deploymentNotes: [{ specialtyKey: action.specialtyKey, label: action.label }, ...state.deploymentNotes].slice(0, 4), actionLog: [`Added deployment note locally for ${action.specialtyKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticSpecialtyPackView(state) {
  const rows = specialtyPackRows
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

  const selectedRow = rows.find((row) => row.specialtyKey === state.selectedSpecialtyKey) ?? rows[0] ?? specialtyPackRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = specialtyPackRows.reduce(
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
    totalItems: specialtyPackRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Specialty Lead', 'Workflow Reviewer', 'UI Pack Reviewer', 'RCM Mapper', 'Deployment Reviewer', 'Specialty Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticSpecialtyPackStore() {
  const [state, dispatch] = useReducer(syntheticSpecialtyPackReducer, undefined, buildSyntheticSpecialtyPackInitialState);
  const view = useMemo(() => deriveSyntheticSpecialtyPackView(state), [state]);
  return { state, dispatch, view };
}
