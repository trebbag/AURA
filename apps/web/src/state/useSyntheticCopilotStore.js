'use client';

import { useMemo, useReducer } from 'react';

export const syntheticCopilotRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  callsModelGateway: false,
  callsAzureOpenAi: false,
  performsRagRetrieval: false,
  executesPrompts: false,
  executesTools: false,
  runsAgents: false,
  generatesAiOutput: false,
  classifiesRisk: false,
  calculatesConfidence: false,
  performsSourceAttribution: false,
  approvesOutputs: false,
  rejectsOutputs: false,
  publishesPromptVersions: false,
  evaluatesModels: false,
  detectsHallucinations: false,
  detectsBiasOrDrift: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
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

const copilotRows = Object.freeze([
  Object.freeze({
    copilotKey: 'copilot-context-a',
    caseLabel: 'Synthetic Copilot Case A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Draft-only copilot panel review',
    ownerLabel: 'Medical Director',
    laneLabel: 'draft_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    promptLabel: 'prompt template display label',
    sourceLabel: 'source evidence placeholder label',
    modelLabel: 'model unavailable display label',
    toolLabel: 'tool execution blocked label',
    reviewLabel: 'human review required label',
    safetyLabel: 'safety gate display label',
    outputLabel: 'draft placeholder only label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-b',
    caseLabel: 'Synthetic Copilot Case B',
    timeLabel: '08:30',
    reviewTypeLabel: 'Agent run inspector review',
    ownerLabel: 'Compliance Lead',
    laneLabel: 'run_trace_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '41',
    promptLabel: 'prompt version review label',
    sourceLabel: 'source window missing label',
    modelLabel: 'model card review label',
    toolLabel: 'tool policy review label',
    reviewLabel: 'review queue owner needed label',
    safetyLabel: 'prompt injection guard placeholder label',
    outputLabel: 'no generated output label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-c',
    caseLabel: 'Synthetic Copilot Case C',
    timeLabel: '09:00',
    reviewTypeLabel: 'Prompt registry review',
    ownerLabel: 'AI Governance Reviewer',
    laneLabel: 'copilot_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '88',
    promptLabel: 'prompt registry ready label',
    sourceLabel: 'approved source library label',
    modelLabel: 'model policy display ready label',
    toolLabel: 'tool list disabled ready label',
    reviewLabel: 'human review lane ready label',
    safetyLabel: 'safety boundary ready label',
    outputLabel: 'draft-only output placeholder label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-d',
    caseLabel: 'Synthetic Copilot Case D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Tool approval queue safety review',
    ownerLabel: 'Security Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '15',
    promptLabel: 'prompt execution blocked label',
    sourceLabel: 'source retrieval blocked label',
    modelLabel: 'model gateway blocked label',
    toolLabel: 'tool approval execution blocked label',
    reviewLabel: 'approval execution blocked label',
    safetyLabel: 'unsafe automation blocked label',
    outputLabel: 'no AI output generated label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-e',
    caseLabel: 'Synthetic Copilot Case E',
    timeLabel: '10:00',
    reviewTypeLabel: 'RAG source viewer review',
    ownerLabel: 'Source Librarian',
    laneLabel: 'rag_source_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '69',
    promptLabel: 'retrieval prompt disabled label',
    sourceLabel: 'citation metadata display label',
    modelLabel: 'model not called label',
    toolLabel: 'source viewer tool disabled label',
    reviewLabel: 'source review required label',
    safetyLabel: 'tenant-purpose-consent placeholder label',
    outputLabel: 'source metadata only label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'prompt', label: 'Prompt template', fieldName: 'promptLabel', dueLabel: 'no prompt execution' }),
  Object.freeze({ itemKey: 'source', label: 'Source evidence', fieldName: 'sourceLabel', dueLabel: 'no RAG retrieval' }),
  Object.freeze({ itemKey: 'model', label: 'Model policy', fieldName: 'modelLabel', dueLabel: 'no model gateway call' }),
  Object.freeze({ itemKey: 'tool', label: 'Tool policy', fieldName: 'toolLabel', dueLabel: 'no tool execution' }),
  Object.freeze({ itemKey: 'review', label: 'Human review', fieldName: 'reviewLabel', dueLabel: 'no approval execution' }),
  Object.freeze({ itemKey: 'safety', label: 'Safety gate', fieldName: 'safetyLabel', dueLabel: 'no AI output generation' }),
  Object.freeze({ itemKey: 'output', label: 'Draft placeholder', fieldName: 'outputLabel', dueLabel: 'no generated content' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  run_trace_review: 1,
  source_review: 2,
  tool_review: 3,
  rag_source_review: 4,
  prompt_review: 5,
  draft_review: 6,
  copilot_ready: 7
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.copilotKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.copilotKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'copilot_ready') return 'readiness_green';
  if (laneLabel === 'draft_review' || laneLabel === 'rag_source_review' || laneLabel === 'prompt_review') return 'readiness_yellow';
  if (laneLabel === 'run_trace_review' || laneLabel === 'source_review' || laneLabel === 'tool_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '88';
  if (readinessLabel === 'readiness_yellow') return '72';
  if (readinessLabel === 'readiness_red') return '41';
  if (readinessLabel === 'readiness_black') return '15';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    copilotKey: row.copilotKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.copilotKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticCopilotInitialState() {
  return {
    selectedCopilotKey: copilotRows[0].copilotKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    promptNotes: [],
    sourceNotes: [],
    toolNotes: [],
    safetyNotes: [],
    reviewNotes: [],
    actionLog: ['Synthetic Copilot module opened']
  };
}

export function syntheticCopilotReducer(state, action) {
  if (action.type === 'select_copilot') return { ...state, selectedCopilotKey: action.copilotKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_copilot_lane') {
    return {
      ...state,
      laneOverrides: { ...state.laneOverrides, [action.copilotKey]: action.laneLabel },
      actionLog: [`Moved ${action.copilotKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'assign_owner') {
    return {
      ...state,
      ownerAssignments: { ...state.ownerAssignments, [action.copilotKey]: action.ownerLabel },
      actionLog: [`Assigned ${action.copilotKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8)
    };
  }
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.copilotKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_prompt_note') return { ...state, promptNotes: [{ copilotKey: action.copilotKey, label: action.label }, ...state.promptNotes].slice(0, 4), actionLog: [`Added prompt note locally for ${action.copilotKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_source_note') return { ...state, sourceNotes: [{ copilotKey: action.copilotKey, label: action.label }, ...state.sourceNotes].slice(0, 4), actionLog: [`Added source note locally for ${action.copilotKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_tool_note') return { ...state, toolNotes: [{ copilotKey: action.copilotKey, label: action.label }, ...state.toolNotes].slice(0, 4), actionLog: [`Added tool note locally for ${action.copilotKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_safety_note') return { ...state, safetyNotes: [{ copilotKey: action.copilotKey, label: action.label }, ...state.safetyNotes].slice(0, 4), actionLog: [`Added safety note locally for ${action.copilotKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_review_note') return { ...state, reviewNotes: [{ copilotKey: action.copilotKey, label: action.label }, ...state.reviewNotes].slice(0, 4), actionLog: [`Added review note locally for ${action.copilotKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticCopilotView(state) {
  const rows = copilotRows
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

  const selectedRow = rows.find((row) => row.copilotKey === state.selectedCopilotKey) ?? rows[0] ?? copilotRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = copilotRows.reduce(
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
    totalItems: copilotRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Medical Director', 'Compliance Lead', 'AI Governance Reviewer', 'Security Reviewer', 'Source Librarian', 'Human Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticCopilotStore() {
  const [state, dispatch] = useReducer(syntheticCopilotReducer, undefined, buildSyntheticCopilotInitialState);
  const view = useMemo(() => deriveSyntheticCopilotView(state), [state]);
  return { state, dispatch, view };
}
