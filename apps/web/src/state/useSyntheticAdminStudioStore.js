'use client';

import { useMemo, useReducer } from 'react';

export const syntheticAdminStudioRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  createsTenants: false,
  createsSites: false,
  createsServiceLines: false,
  createsCarePods: false,
  changesFeatureFlags: false,
  publishesConfigurationProfiles: false,
  approvesPolicyVersions: false,
  updatesRoleBundles: false,
  enablesAutopilotFeatures: false,
  changesEnvironmentReadiness: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  enforcesRbac: false,
  enforcesAbac: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false
});

const adminRows = Object.freeze([
  Object.freeze({
    adminKey: 'admin-artifact-a',
    artifactLabel: 'Synthetic Admin Artifact A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Tenant setup wizard review',
    ownerLabel: 'Implementation Lead',
    laneLabel: 'tenant_setup_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '73',
    tenantLabel: 'reference tenant label',
    siteLabel: 'Reference Site 01',
    serviceLineLabel: 'primary care service-line draft',
    carePodLabel: 'four NP pods display label',
    featureFlagLabel: 'feature flag display-only matrix',
    configurationLabel: 'configuration profile draft label',
    policyLabel: 'policy version approval blocked label',
    roleBundleLabel: 'role bundle review label',
    environmentLabel: 'environment readiness not mutated',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    adminKey: 'admin-artifact-b',
    artifactLabel: 'Synthetic Admin Artifact B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Feature flag matrix review',
    ownerLabel: 'IT Admin',
    laneLabel: 'feature_flag_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '44',
    tenantLabel: 'tenant isolation label only',
    siteLabel: 'site profile display-only',
    serviceLineLabel: 'service-line readiness pending',
    carePodLabel: 'care pod labels not created',
    featureFlagLabel: 'feature flag mutation blocked label',
    configurationLabel: 'configuration profile compare label',
    policyLabel: 'policy dependency review label',
    roleBundleLabel: 'role bundle permission mapping label',
    environmentLabel: 'environment readiness pending label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    adminKey: 'admin-artifact-c',
    artifactLabel: 'Synthetic Admin Artifact C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Rule-pack publish flow review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'rule_pack_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    tenantLabel: 'reference tenant review label',
    siteLabel: 'site governance dependency label',
    serviceLineLabel: 'service-line policy dependency label',
    carePodLabel: 'care pod source mapping label',
    featureFlagLabel: 'feature flag publish gate blocked label',
    configurationLabel: 'rule pack publish blocked label',
    policyLabel: 'policy version approval blocked label',
    roleBundleLabel: 'role bundle approval dependency label',
    environmentLabel: 'environment readiness blocked label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    adminKey: 'admin-artifact-d',
    artifactLabel: 'Synthetic Admin Artifact D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Configuration diff review',
    ownerLabel: 'Platform Admin',
    laneLabel: 'config_diff_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    tenantLabel: 'tenant diff display label',
    siteLabel: 'site diff display label',
    serviceLineLabel: 'service-line diff display label',
    carePodLabel: 'care pod diff display label',
    featureFlagLabel: 'feature flag delta display label',
    configurationLabel: 'configuration diff review label',
    policyLabel: 'policy diff review label',
    roleBundleLabel: 'role bundle diff review label',
    environmentLabel: 'environment diff review label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    adminKey: 'admin-artifact-e',
    artifactLabel: 'Synthetic Admin Artifact E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Environment readiness board review',
    ownerLabel: 'Ops Director',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '18',
    tenantLabel: 'tenant readiness human review label',
    siteLabel: 'site readiness human review label',
    serviceLineLabel: 'service-line readiness human review label',
    carePodLabel: 'care pod readiness human review label',
    featureFlagLabel: 'feature flag environment hold label',
    configurationLabel: 'configuration profile human review label',
    policyLabel: 'policy approval required label',
    roleBundleLabel: 'role bundle review required label',
    environmentLabel: 'environment readiness mutation blocked label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    adminKey: 'admin-artifact-f',
    artifactLabel: 'Synthetic Admin Artifact F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Admin package ready review',
    ownerLabel: 'Admin Reviewer',
    laneLabel: 'admin_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '91',
    tenantLabel: 'tenant review ready label',
    siteLabel: 'site review ready label',
    serviceLineLabel: 'service-line review ready label',
    carePodLabel: 'care pod review ready label',
    featureFlagLabel: 'feature flag review ready label',
    configurationLabel: 'configuration profile review ready label',
    policyLabel: 'policy version review ready label',
    roleBundleLabel: 'role bundle review ready label',
    environmentLabel: 'environment readiness review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'tenant', label: 'Tenant label', fieldName: 'tenantLabel', dueLabel: 'no tenant creation' }),
  Object.freeze({ itemKey: 'site', label: 'Site label', fieldName: 'siteLabel', dueLabel: 'no site creation' }),
  Object.freeze({ itemKey: 'service-line', label: 'Service-line label', fieldName: 'serviceLineLabel', dueLabel: 'no service-line creation' }),
  Object.freeze({ itemKey: 'care-pod', label: 'Care pod label', fieldName: 'carePodLabel', dueLabel: 'no care pod creation' }),
  Object.freeze({ itemKey: 'feature-flag', label: 'Feature flag', fieldName: 'featureFlagLabel', dueLabel: 'no feature flag mutation' }),
  Object.freeze({ itemKey: 'configuration', label: 'Configuration profile', fieldName: 'configurationLabel', dueLabel: 'no configuration publishing' }),
  Object.freeze({ itemKey: 'policy', label: 'Policy version', fieldName: 'policyLabel', dueLabel: 'no policy approval' }),
  Object.freeze({ itemKey: 'role-bundle', label: 'Role bundle', fieldName: 'roleBundleLabel', dueLabel: 'no role bundle mutation' }),
  Object.freeze({ itemKey: 'environment', label: 'Environment readiness', fieldName: 'environmentLabel', dueLabel: 'no environment readiness mutation' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  feature_flag_review: 1,
  rule_pack_review: 2,
  config_diff_review: 3,
  environment_readiness_review: 4,
  tenant_setup_review: 5,
  admin_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.adminKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.adminKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'admin_ready') return 'readiness_green';
  if (laneLabel === 'tenant_setup_review' || laneLabel === 'environment_readiness_review' || laneLabel === 'config_diff_review') return 'readiness_yellow';
  if (laneLabel === 'feature_flag_review' || laneLabel === 'rule_pack_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '91';
  if (readinessLabel === 'readiness_yellow') return '73';
  if (readinessLabel === 'readiness_red') return '44';
  if (readinessLabel === 'readiness_black') return '18';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    adminKey: row.adminKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.adminKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticAdminStudioInitialState() {
  return {
    selectedAdminKey: adminRows[0].adminKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    tenantNotes: [],
    featureFlagNotes: [],
    configurationNotes: [],
    policyNotes: [],
    roleBundleNotes: [],
    environmentNotes: [],
    actionLog: ['Synthetic Admin Studio module opened']
  };
}

export function syntheticAdminStudioReducer(state, action) {
  if (action.type === 'select_admin') return { ...state, selectedAdminKey: action.adminKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_admin_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.adminKey]: action.laneLabel },
      actionLog: [`Moved ${action.adminKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.adminKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.adminKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.adminKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_tenant_note') return { ...state, tenantNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.tenantNotes].slice(0, 4), actionLog: [`Added tenant note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_feature_flag_note') return { ...state, featureFlagNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.featureFlagNotes].slice(0, 4), actionLog: [`Added feature flag note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_configuration_note') return { ...state, configurationNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.configurationNotes].slice(0, 4), actionLog: [`Added configuration note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_policy_note') return { ...state, policyNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.policyNotes].slice(0, 4), actionLog: [`Added policy note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_role_bundle_note') return { ...state, roleBundleNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.roleBundleNotes].slice(0, 4), actionLog: [`Added role bundle note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_environment_note') return { ...state, environmentNotes: [{ adminKey: action.adminKey, label: action.label }, ...state.environmentNotes].slice(0, 4), actionLog: [`Added environment note locally for ${action.adminKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticAdminStudioView(state) {
  const rows = adminRows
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

  const selectedRow = rows.find((row) => row.adminKey === state.selectedAdminKey) ?? rows[0] ?? adminRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = adminRows.reduce(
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
    totalItems: adminRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Platform Admin', 'Implementation Lead', 'Compliance Lead', 'IT Admin', 'Ops Director', 'Admin Reviewer', 'Governance Chair'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticAdminStudioStore() {
  const [state, dispatch] = useReducer(syntheticAdminStudioReducer, undefined, buildSyntheticAdminStudioInitialState);
  const view = useMemo(() => deriveSyntheticAdminStudioView(state), [state]);
  return { state, dispatch, view };
}
