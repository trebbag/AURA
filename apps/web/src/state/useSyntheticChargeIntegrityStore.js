'use client';

import { useMemo, useReducer } from 'react';

import { m21SyntheticChargeIntegrityScenario } from '../m21-synthetic-charge-integrity-slice.mjs';

export const syntheticChargeIntegrityRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  scoresClaimReadiness: false,
  createsChargeCandidates: false,
  createsDocumentationHolds: false,
  performsCodingReview: false,
  evaluatesRiskAdjustmentEvidence: false,
  logsDenialRootCause: false,
  submitsClaims: false,
  finalizesCodes: false,
  finalizesCharges: false,
  finalizesMedicalNecessity: false,
  finalizesRiskAdjustment: false,
  appliesCollectionsPressure: false,
  deniesCare: false,
  sendsPayerSubmissions: false,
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

const chargeTemplates = Object.freeze([
  Object.freeze({
    routeLaneLabel: 'prebill_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '71',
    reviewTypeLabel: 'ClaimGuard prebill review',
    candidateLabel: 'charge candidate not created',
    documentationLabel: 'documentation readiness label open',
    codingLabel: 'coding review not completed',
    medicalNecessityLabel: 'medical necessity not finalized',
    riskEvidenceLabel: 'risk evidence source label only',
    denialLearningLabel: 'denial learning not logged',
    payerSubmissionLabel: 'payer submission blocked'
  }),
  Object.freeze({
    routeLaneLabel: 'candidate_review',
    readinessLabel: 'readiness_green',
    scoreLabel: '86',
    reviewTypeLabel: 'charge candidate staff review',
    candidateLabel: 'candidate source label ready',
    documentationLabel: 'documentation source label present',
    codingLabel: 'human coding review required',
    medicalNecessityLabel: 'medical necessity review blocked',
    riskEvidenceLabel: 'risk evidence not evaluated',
    denialLearningLabel: 'denial pattern not automated',
    payerSubmissionLabel: 'PM writeback disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'risk_evidence_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '49',
    reviewTypeLabel: 'risk evidence review',
    candidateLabel: 'candidate label held',
    documentationLabel: 'source evidence review blocked',
    codingLabel: 'diagnosis and code finalization disabled',
    medicalNecessityLabel: 'medical necessity decision blocked',
    riskEvidenceLabel: 'risk adjustment finalization blocked',
    denialLearningLabel: 'denial learning context only',
    payerSubmissionLabel: 'payer export disabled'
  }),
  Object.freeze({
    routeLaneLabel: 'human_decision_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '28',
    reviewTypeLabel: 'denial learning human review',
    candidateLabel: 'candidate review stopped',
    documentationLabel: 'documentation hold creation blocked',
    codingLabel: 'coding review completion blocked',
    medicalNecessityLabel: 'medical necessity finalization blocked',
    riskEvidenceLabel: 'risk adjustment conclusion blocked',
    denialLearningLabel: 'root-cause logging blocked',
    payerSubmissionLabel: 'claim submission blocked'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'candidate', label: 'Charge candidate source', fieldName: 'candidateLabel', dueLabel: 'staff review only' }),
  Object.freeze({ itemKey: 'documentation', label: 'Documentation support', fieldName: 'documentationLabel', dueLabel: 'before prebill review' }),
  Object.freeze({ itemKey: 'coding', label: 'Coding review boundary', fieldName: 'codingLabel', dueLabel: 'human coding review' }),
  Object.freeze({ itemKey: 'medical-necessity', label: 'Medical necessity boundary', fieldName: 'medicalNecessityLabel', dueLabel: 'not finalized' }),
  Object.freeze({ itemKey: 'risk-evidence', label: 'Risk evidence boundary', fieldName: 'riskEvidenceLabel', dueLabel: 'no conclusion' }),
  Object.freeze({ itemKey: 'denial-learning', label: 'Denial learning boundary', fieldName: 'denialLearningLabel', dueLabel: 'no automation' })
]);

const laneRank = Object.freeze({
  human_decision_needed: 0,
  risk_evidence_review: 1,
  documentation_review: 2,
  prebill_review: 3,
  candidate_review: 4,
  denial_review: 5,
  ready_for_staff_review: 6
});

function buildChargeRows() {
  return m21SyntheticChargeIntegrityScenario.contexts.map((context, index) => {
    const template = chargeTemplates[index] ?? chargeTemplates[0];
    return {
      chargeItemKey: context.contextKey,
      visitLabel: context.sourceVisitLabel.replace('Synthetic Visit', 'Synthetic Patient'),
      timeLabel: index === 0 ? '08:00' : index === 1 ? '08:30' : index === 2 ? '09:00' : '09:30',
      dueWindowLabel: context.dueWindowLabel,
      ownerLabel: context.ownerLabel,
      billingOwnerLabel: index % 2 === 0 ? 'Revenue integrity specialist' : 'Billing lead',
      npOwnerLabel: index === 0 ? 'NP Owner' : `Supervised NP ${index}`,
      sourceLabel: context.sourceLabel,
      blockerLabel: context.blockerLabel,
      auditRef: context.auditRef,
      ...template
    };
  });
}

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.chargeItemKey] ?? row.routeLaneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.chargeItemKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'ready_for_staff_review' || laneLabel === 'candidate_review') return 'readiness_green';
  if (laneLabel === 'prebill_review' || laneLabel === 'documentation_review' || laneLabel === 'denial_review') return 'readiness_yellow';
  if (laneLabel === 'risk_evidence_review') return 'readiness_red';
  if (laneLabel === 'human_decision_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, baselineScore) {
  if (readinessLabel === 'readiness_green') return '86';
  if (readinessLabel === 'readiness_yellow') return '71';
  if (readinessLabel === 'readiness_red') return '49';
  if (readinessLabel === 'readiness_black') return '28';
  return baselineScore;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    chargeItemKey: row.chargeItemKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.chargeItemKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticChargeIntegrityInitialState() {
  return {
    selectedChargeItemKey: m21SyntheticChargeIntegrityScenario.contexts[0].contextKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    reviewedSections: [],
    prebillNotes: [],
    candidateNotes: [],
    documentationNotes: [],
    riskNotes: [],
    denialNotes: [],
    actionLog: ['Synthetic Charge Integrity module opened']
  };
}

export function syntheticChargeIntegrityReducer(state, action) {
  if (action.type === 'select_charge_item') return { ...state, selectedChargeItemKey: action.chargeItemKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_charge_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.chargeItemKey]: action.laneLabel },
      actionLog: [`Set synthetic Charge Integrity lane ${action.laneLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.chargeItemKey}:${action.itemKey}`;
    return {
      ...state,
      reviewedEvidence: [...new Set([...state.reviewedEvidence, key])],
      actionLog: [`Marked synthetic ${action.itemKey} Charge Integrity evidence reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'mark_section_reviewed') {
    const key = `${action.chargeItemKey}:${action.sectionKey}`;
    return {
      ...state,
      reviewedSections: [...new Set([...state.reviewedSections, key])],
      actionLog: [`Marked synthetic ${action.sectionKey} Charge Integrity section reviewed`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.chargeItemKey]: action.ownerLabel },
      actionLog: [`Assigned synthetic Charge Integrity owner ${action.ownerLabel}`, ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_prebill_note') {
    return {
      ...state,
      prebillNotes: [{ noteKey: `m21-prebill-note-${state.prebillNotes.length + 1}`, chargeItemKey: action.chargeItemKey, label: action.label }, ...state.prebillNotes],
      actionLog: ['Added synthetic prebill review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_candidate_note') {
    return {
      ...state,
      candidateNotes: [{ noteKey: `m21-candidate-note-${state.candidateNotes.length + 1}`, chargeItemKey: action.chargeItemKey, label: action.label }, ...state.candidateNotes],
      actionLog: ['Added synthetic charge candidate note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_documentation_note') {
    return {
      ...state,
      documentationNotes: [{ noteKey: `m21-documentation-note-${state.documentationNotes.length + 1}`, chargeItemKey: action.chargeItemKey, label: action.label }, ...state.documentationNotes],
      actionLog: ['Added synthetic documentation review note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_risk_note') {
    return {
      ...state,
      riskNotes: [{ noteKey: `m21-risk-note-${state.riskNotes.length + 1}`, chargeItemKey: action.chargeItemKey, label: action.label }, ...state.riskNotes],
      actionLog: ['Added synthetic risk evidence note', ...state.actionLog].slice(0, 6)
    };
  }
  if (action.type === 'add_denial_note') {
    return {
      ...state,
      denialNotes: [{ noteKey: `m21-denial-note-${state.denialNotes.length + 1}`, chargeItemKey: action.chargeItemKey, label: action.label }, ...state.denialNotes],
      actionLog: ['Added synthetic denial learning note', ...state.actionLog].slice(0, 6)
    };
  }
  return state;
}

export function deriveSyntheticChargeIntegrityView(state) {
  const allRows = buildChargeRows().map((row) => {
    const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
    const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
    return {
      ...row,
      effectiveLaneLabel,
      effectiveReadinessLabel,
      effectiveChargeScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel),
      effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments)
    };
  });
  const laneOptions = ['all', 'ready_for_staff_review', 'candidate_review', 'prebill_review', 'documentation_review', 'risk_evidence_review', 'denial_review', 'human_decision_needed'];
  const ownerOptions = ['all', ...new Set(allRows.map((row) => row.effectiveOwnerLabel))];
  const rows = allRows
    .filter((row) => {
      const laneMatches = state.laneFilter === 'all' || row.effectiveLaneLabel === state.laneFilter;
      const ownerMatches = state.ownerFilter === 'all' || row.effectiveOwnerLabel === state.ownerFilter;
      return laneMatches && ownerMatches;
    })
    .slice()
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'time') return left.timeLabel.localeCompare(right.timeLabel);
      return laneRank[left.effectiveLaneLabel] - laneRank[right.effectiveLaneLabel];
    });
  const selectedRow = allRows.find((row) => row.chargeItemKey === state.selectedChargeItemKey) ?? allRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessDistribution = ['readiness_green', 'readiness_yellow', 'readiness_red', 'readiness_black'].map((readinessLabel) => ({
    readinessLabel,
    count: allRows.filter((row) => row.effectiveReadinessLabel === readinessLabel).length
  }));
  const laneDistribution = laneOptions
    .filter((laneLabel) => laneLabel !== 'all')
    .map((laneLabel) => ({ laneLabel, count: allRows.filter((row) => row.effectiveLaneLabel === laneLabel).length }));

  return {
    allRows,
    rows,
    selectedRow,
    selectedEvidenceRows,
    laneOptions,
    ownerOptions,
    sortOptions: ['risk', 'owner', 'time'],
    readinessDistribution,
    laneDistribution,
    reviewedEvidenceCount: state.reviewedEvidence.length,
    reviewedSectionCount: state.reviewedSections.length,
    prebillNoteCount: state.prebillNotes.length,
    candidateNoteCount: state.candidateNotes.length,
    documentationNoteCount: state.documentationNotes.length,
    riskNoteCount: state.riskNotes.length,
    denialNoteCount: state.denialNotes.length,
    openChargeRiskCount: allRows.filter((row) => row.effectiveReadinessLabel === 'readiness_red' || row.effectiveReadinessLabel === 'readiness_black').length,
    actionLog: state.actionLog
  };
}

export function useSyntheticChargeIntegrityStore() {
  const [state, dispatch] = useReducer(syntheticChargeIntegrityReducer, undefined, buildSyntheticChargeIntegrityInitialState);
  const view = useMemo(() => deriveSyntheticChargeIntegrityView(state), [state]);
  return { state, view, dispatch };
}
