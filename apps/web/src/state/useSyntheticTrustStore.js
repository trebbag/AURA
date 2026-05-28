'use client';

import { useMemo, useReducer } from 'react';

export const syntheticTrustRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  callsEntra: false,
  performsAuthentication: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  evaluatesRbac: false,
  evaluatesAbac: false,
  evaluatesAttributePolicies: false,
  evaluatesConsent: false,
  grantsCaregiverAccess: false,
  opensBreakGlass: false,
  closesBreakGlass: false,
  logsAuditEvents: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  createsUsers: false,
  createsRoles: false,
  createsPermissions: false,
  updatesRoles: false,
  updatesPermissions: false,
  createsConsentArtifacts: false,
  updatesConsentArtifacts: false,
  createsCaregiverAccess: false,
  createsBreakGlassEvents: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false
});

const trustRows = Object.freeze([
  Object.freeze({
    trustKey: 'trust-context-a',
    contextLabel: 'Synthetic Trust Context A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Role builder review',
    ownerLabel: 'Security Reviewer',
    laneLabel: 'role_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    roleLabel: 'role draft display label',
    permissionLabel: 'permission set display label',
    entraMappingLabel: 'Entra mapping display-only label',
    attributePolicyLabel: 'attribute policy review label',
    accessReviewLabel: 'access review queue label',
    consentLabel: 'consent artifact presence label',
    caregiverAccessLabel: 'caregiver access grant blocked label',
    breakGlassLabel: 'break-glass disabled label',
    auditLabel: 'audit event display-only label',
    reviewLabel: 'human Trust review label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    trustKey: 'trust-context-b',
    contextLabel: 'Synthetic Trust Context B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Entra group mapping review',
    ownerLabel: 'Identity Admin',
    laneLabel: 'entra_mapping_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '43',
    roleLabel: 'role mapping review label',
    permissionLabel: 'permission mapping review label',
    entraMappingLabel: 'Entra calls blocked label',
    attributePolicyLabel: 'attribute policy dependency label',
    accessReviewLabel: 'access review mapping label',
    consentLabel: 'consent evaluation blocked label',
    caregiverAccessLabel: 'caregiver-access grants blocked label',
    breakGlassLabel: 'break-glass session blocked label',
    auditLabel: 'audit persistence blocked label',
    reviewLabel: 'identity review required label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    trustKey: 'trust-context-c',
    contextLabel: 'Synthetic Trust Context C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Access review queue review',
    ownerLabel: 'Privacy Officer',
    laneLabel: 'access_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '39',
    roleLabel: 'role access review label',
    permissionLabel: 'permission access review label',
    entraMappingLabel: 'Entra mapping source label',
    attributePolicyLabel: 'attribute policy evaluation blocked label',
    accessReviewLabel: 'denied access review display label',
    consentLabel: 'consent-redacted display label',
    caregiverAccessLabel: 'caregiver access review label',
    breakGlassLabel: 'break-glass disabled label',
    auditLabel: 'denied-action audit blocked label',
    reviewLabel: 'privacy review required label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    trustKey: 'trust-context-d',
    contextLabel: 'Synthetic Trust Context D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Break-glass console review',
    ownerLabel: 'Medical Director',
    laneLabel: 'break_glass_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '69',
    roleLabel: 'break-glass role display label',
    permissionLabel: 'emergency permission display label',
    entraMappingLabel: 'identity source display label',
    attributePolicyLabel: 'attribute policy display label',
    accessReviewLabel: 'access review source label',
    consentLabel: 'consent boundary display label',
    caregiverAccessLabel: 'caregiver access disabled label',
    breakGlassLabel: 'break-glass opening or closing blocked label',
    auditLabel: 'break-glass audit not persisted label',
    reviewLabel: 'medical director review label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    trustKey: 'trust-context-e',
    contextLabel: 'Synthetic Trust Context E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Consent ROI viewer review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '17',
    roleLabel: 'role validity not inferred label',
    permissionLabel: 'permission validity not inferred label',
    entraMappingLabel: 'Entra mapping human review label',
    attributePolicyLabel: 'attribute policy approval blocked label',
    accessReviewLabel: 'access denied event display label',
    consentLabel: 'consent evaluation blocked label',
    caregiverAccessLabel: 'caregiver access human review label',
    breakGlassLabel: 'break-glass approval blocked label',
    auditLabel: 'audit event logging blocked label',
    reviewLabel: 'compliance review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    trustKey: 'trust-context-f',
    contextLabel: 'Synthetic Trust Context F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Trust package ready review',
    ownerLabel: 'Trust Reviewer',
    laneLabel: 'trust_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    roleLabel: 'role review ready label',
    permissionLabel: 'permission review ready label',
    entraMappingLabel: 'Entra mapping review ready label',
    attributePolicyLabel: 'attribute policy review ready label',
    accessReviewLabel: 'access review ready label',
    consentLabel: 'consent artifact review ready label',
    caregiverAccessLabel: 'caregiver access review ready label',
    breakGlassLabel: 'break-glass review ready label',
    auditLabel: 'audit metadata review ready label',
    reviewLabel: 'human Trust review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'role', label: 'Role', fieldName: 'roleLabel', dueLabel: 'no role creation or update' }),
  Object.freeze({ itemKey: 'permission', label: 'Permission', fieldName: 'permissionLabel', dueLabel: 'no permission creation or update' }),
  Object.freeze({ itemKey: 'entra-mapping', label: 'Entra mapping', fieldName: 'entraMappingLabel', dueLabel: 'no Entra calls' }),
  Object.freeze({ itemKey: 'attribute-policy', label: 'Attribute policy', fieldName: 'attributePolicyLabel', dueLabel: 'no ABAC evaluation' }),
  Object.freeze({ itemKey: 'access-review', label: 'Access review', fieldName: 'accessReviewLabel', dueLabel: 'no authorization decision' }),
  Object.freeze({ itemKey: 'consent', label: 'Consent artifact', fieldName: 'consentLabel', dueLabel: 'no consent evaluation' }),
  Object.freeze({ itemKey: 'caregiver-access', label: 'Caregiver access', fieldName: 'caregiverAccessLabel', dueLabel: 'no caregiver-access grants' }),
  Object.freeze({ itemKey: 'break-glass', label: 'Break-glass', fieldName: 'breakGlassLabel', dueLabel: 'no break-glass opening or closing' }),
  Object.freeze({ itemKey: 'audit', label: 'Audit metadata', fieldName: 'auditLabel', dueLabel: 'no audit persistence' }),
  Object.freeze({ itemKey: 'review', label: 'Human review', fieldName: 'reviewLabel', dueLabel: 'no approval execution' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  entra_mapping_review: 1,
  access_review: 2,
  break_glass_review: 3,
  consent_roi_review: 4,
  role_review: 5,
  trust_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.trustKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.trustKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'trust_ready') return 'readiness_green';
  if (laneLabel === 'role_review' || laneLabel === 'break_glass_review' || laneLabel === 'consent_roi_review') return 'readiness_yellow';
  if (laneLabel === 'entra_mapping_review' || laneLabel === 'access_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '43';
  if (readinessLabel === 'readiness_black') return '17';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    trustKey: row.trustKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.trustKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticTrustInitialState() {
  return {
    selectedTrustKey: trustRows[0].trustKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    roleNotes: [],
    entraNotes: [],
    accessReviewNotes: [],
    consentNotes: [],
    breakGlassNotes: [],
    privacyNotes: [],
    actionLog: ['Synthetic Trust module opened']
  };
}

export function syntheticTrustReducer(state, action) {
  if (action.type === 'select_trust') return { ...state, selectedTrustKey: action.trustKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_trust_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.trustKey]: action.laneLabel },
      actionLog: [`Moved ${action.trustKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.trustKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.trustKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.trustKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_role_note') return { ...state, roleNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.roleNotes].slice(0, 4), actionLog: [`Added role note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_entra_note') return { ...state, entraNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.entraNotes].slice(0, 4), actionLog: [`Added Entra note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_access_review_note') return { ...state, accessReviewNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.accessReviewNotes].slice(0, 4), actionLog: [`Added access review note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_consent_note') return { ...state, consentNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.consentNotes].slice(0, 4), actionLog: [`Added consent note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_break_glass_note') return { ...state, breakGlassNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.breakGlassNotes].slice(0, 4), actionLog: [`Added break-glass note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_privacy_note') return { ...state, privacyNotes: [{ trustKey: action.trustKey, label: action.label }, ...state.privacyNotes].slice(0, 4), actionLog: [`Added privacy note locally for ${action.trustKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticTrustView(state) {
  const rows = trustRows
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

  const selectedRow = rows.find((row) => row.trustKey === state.selectedTrustKey) ?? rows[0] ?? trustRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = trustRows.reduce(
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
    totalItems: trustRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Security Reviewer', 'Identity Admin', 'Privacy Officer', 'Medical Director', 'Compliance Lead', 'Trust Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticTrustStore() {
  const [state, dispatch] = useReducer(syntheticTrustReducer, undefined, buildSyntheticTrustInitialState);
  const view = useMemo(() => deriveSyntheticTrustView(state), [state]);
  return { state, dispatch, view };
}
