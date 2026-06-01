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
    caseLabel: 'Demo Copilot Work Item A',
    timeLabel: '08:00',
    moduleContextLabel: 'M07 PreVisit handoff support',
    agentLabel: 'Handoff Composer agent disabled',
    reviewTypeLabel: 'Draft-only handoff support review',
    ownerLabel: 'Medical Director',
    reviewerRoleLabel: 'Licensed reviewer required',
    laneLabel: 'draft_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '72',
    riskTierLabel: 'medium-risk draft support',
    promptLabel: 'handoff-summary prompt label',
    promptVersionLabel: 'prompt-v23-demo-01',
    promptStatusLabel: 'draft review only',
    sourceLabel: 'M07 source-link placeholder set',
    sourceFreshnessLabel: 'source freshness review needed',
    sourceCoverageLabel: 'three source groups mapped',
    modelLabel: 'model gateway unavailable',
    modelCardLabel: 'model card not active',
    toolLabel: 'handoff insert tool blocked',
    toolPolicyLabel: 'writeback and insert tools disabled',
    reviewLabel: 'human review required',
    safetyLabel: 'clinical and patient-facing use blocked',
    outputLabel: 'no generated text available',
    uncertaintyLabel: 'uncertainty label required before runtime',
    allowedWritebackLabel: 'no writeback allowed',
    blockedReasonLabel: 'model execution and EHR insert remain disabled',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-b',
    caseLabel: 'Demo Copilot Work Item B',
    timeLabel: '08:30',
    moduleContextLabel: 'M12 authorization packet support',
    agentLabel: 'Auth Packet agent disabled',
    reviewTypeLabel: 'Agent run inspector review',
    ownerLabel: 'Compliance Lead',
    reviewerRoleLabel: 'Compliance reviewer required',
    laneLabel: 'run_trace_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '41',
    riskTierLabel: 'high-risk payer draft support',
    promptLabel: 'auth-packet prompt label',
    promptVersionLabel: 'prompt-v23-demo-02',
    promptStatusLabel: 'prompt injection review needed',
    sourceLabel: 'payer policy source window missing',
    sourceFreshnessLabel: 'stale-source block active',
    sourceCoverageLabel: 'coverage incomplete',
    modelLabel: 'model card review needed',
    modelCardLabel: 'policy model card placeholder',
    toolLabel: 'packet assembly tool blocked',
    toolPolicyLabel: 'payer submission tools disabled',
    reviewLabel: 'review queue owner needed',
    safetyLabel: 'prompt injection guard placeholder',
    outputLabel: 'no generated output present',
    uncertaintyLabel: 'policy uncertainty unresolved',
    allowedWritebackLabel: 'no payer or EHR writeback',
    blockedReasonLabel: 'missing source and payer-call boundary',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-c',
    caseLabel: 'Demo Copilot Work Item C',
    timeLabel: '09:00',
    moduleContextLabel: 'M13 quality explanation support',
    agentLabel: 'Quality Explainer agent disabled',
    reviewTypeLabel: 'Prompt registry review',
    ownerLabel: 'AI Governance Reviewer',
    reviewerRoleLabel: 'AI governance reviewer',
    laneLabel: 'copilot_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '88',
    riskTierLabel: 'low-risk explanation draft',
    promptLabel: 'quality-explanation prompt label',
    promptVersionLabel: 'prompt-v23-demo-03',
    promptStatusLabel: 'registry display ready',
    sourceLabel: 'approved synthetic source library labels',
    sourceFreshnessLabel: 'freshness label ready',
    sourceCoverageLabel: 'source coverage label ready',
    modelLabel: 'model policy display ready',
    modelCardLabel: 'model card display ready',
    toolLabel: 'tool list disabled ready',
    toolPolicyLabel: 'read-only explanation tools only',
    reviewLabel: 'human review lane ready',
    safetyLabel: 'safety boundary ready',
    outputLabel: 'draft placeholder only',
    uncertaintyLabel: 'uncertainty visible',
    allowedWritebackLabel: 'no writeback allowed',
    blockedReasonLabel: 'runtime approval still required',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-d',
    caseLabel: 'Demo Copilot Work Item D',
    timeLabel: '09:30',
    moduleContextLabel: 'M10 medication summary support',
    agentLabel: 'Medication Summary agent disabled',
    reviewTypeLabel: 'Tool approval queue safety review',
    ownerLabel: 'Security Reviewer',
    reviewerRoleLabel: 'Security and licensed review required',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '15',
    riskTierLabel: 'critical medication-safety block',
    promptLabel: 'medication-summary prompt blocked',
    promptVersionLabel: 'prompt-v23-demo-04',
    promptStatusLabel: 'blocked pending safety review',
    sourceLabel: 'medication source retrieval blocked',
    sourceFreshnessLabel: 'freshness cannot be verified',
    sourceCoverageLabel: 'coverage blocked',
    modelLabel: 'model gateway blocked',
    modelCardLabel: 'model card unavailable',
    toolLabel: 'medication reconciliation tool blocked',
    toolPolicyLabel: 'clinical action tools disabled',
    reviewLabel: 'approval execution blocked',
    safetyLabel: 'unsafe automation blocked',
    outputLabel: 'no AI content generated',
    uncertaintyLabel: 'uncertainty unresolved',
    allowedWritebackLabel: 'no medication writeback allowed',
    blockedReasonLabel: 'clinical safety and tool execution remain blocked',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    copilotKey: 'copilot-context-e',
    caseLabel: 'Demo Copilot Work Item E',
    timeLabel: '10:00',
    moduleContextLabel: 'M18 patient-facing draft support',
    agentLabel: 'Patient Message agent disabled',
    reviewTypeLabel: 'RAG source viewer review',
    ownerLabel: 'Source Librarian',
    reviewerRoleLabel: 'Source librarian and compliance review',
    laneLabel: 'rag_source_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '69',
    riskTierLabel: 'patient-facing draft blocked',
    promptLabel: 'patient-message prompt disabled',
    promptVersionLabel: 'prompt-v23-demo-05',
    promptStatusLabel: 'patient communication blocked',
    sourceLabel: 'citation metadata display labels only',
    sourceFreshnessLabel: 'purpose and consent review needed',
    sourceCoverageLabel: 'source metadata only',
    modelLabel: 'model not called',
    modelCardLabel: 'patient-facing model policy inactive',
    toolLabel: 'source viewer tool disabled',
    toolPolicyLabel: 'patient messaging tools disabled',
    reviewLabel: 'source review required',
    safetyLabel: 'tenant-purpose-consent placeholder',
    outputLabel: 'source metadata only',
    uncertaintyLabel: 'patient-facing uncertainty unresolved',
    allowedWritebackLabel: 'no message send allowed',
    blockedReasonLabel: 'patient communication requires later approval',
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

export const syntheticCopilotRunTimeline = Object.freeze([
  Object.freeze({ eventLabel: 'ai.task.requested', statusLabel: 'display-only event label', timeLabel: 'T-04:00', detailLabel: 'Task request is represented as synthetic UI metadata only.' }),
  Object.freeze({ eventLabel: 'ai.context.built', statusLabel: 'blocked before runtime', timeLabel: 'T-03:58', detailLabel: 'Context build remains a trace placeholder; no source text is retrieved.' }),
  Object.freeze({ eventLabel: 'ai.review.required', statusLabel: 'human review required', timeLabel: 'T-03:55', detailLabel: 'Review requirement is visible before any output approval can exist.' }),
  Object.freeze({ eventLabel: 'ai.safety.blocked', statusLabel: 'safety block visible', timeLabel: 'T-03:50', detailLabel: 'Unsupported automation is blocked in the UI and in runtime flags.' })
]);

export const syntheticPromptRegistryRows = Object.freeze([
  Object.freeze({ promptKey: 'prompt-v23-demo-01', label: 'Handoff summary prompt', ownerLabel: 'Medical Director', riskLabel: 'medium', sourceRequirementLabel: 'M07 handoff source labels required', statusLabel: 'draft review only' }),
  Object.freeze({ promptKey: 'prompt-v23-demo-02', label: 'Authorization packet prompt', ownerLabel: 'Compliance Lead', riskLabel: 'high', sourceRequirementLabel: 'payer policy labels required', statusLabel: 'blocked pending policy review' }),
  Object.freeze({ promptKey: 'prompt-v23-demo-03', label: 'Quality explanation prompt', ownerLabel: 'AI Governance Reviewer', riskLabel: 'low', sourceRequirementLabel: 'quality measure labels required', statusLabel: 'display ready' }),
  Object.freeze({ promptKey: 'prompt-v23-demo-04', label: 'Medication summary prompt', ownerLabel: 'Security Reviewer', riskLabel: 'critical', sourceRequirementLabel: 'medication source labels required', statusLabel: 'blocked' })
]);

export const syntheticToolApprovalRows = Object.freeze([
  Object.freeze({ toolKey: 'tool-handoff-insert', label: 'Handoff insert tool', ownerLabel: 'Medical Director', riskLabel: 'medium', policyLabel: 'EHR insert disabled', decisionLabel: 'approval execution disabled' }),
  Object.freeze({ toolKey: 'tool-auth-packet-assemble', label: 'Auth packet assembly tool', ownerLabel: 'Compliance Lead', riskLabel: 'high', policyLabel: 'payer submission disabled', decisionLabel: 'human review required' }),
  Object.freeze({ toolKey: 'tool-med-rec-summary', label: 'Medication summary tool', ownerLabel: 'Security Reviewer', riskLabel: 'critical', policyLabel: 'clinical action disabled', decisionLabel: 'blocked' }),
  Object.freeze({ toolKey: 'tool-patient-message-draft', label: 'Patient message draft tool', ownerLabel: 'Source Librarian', riskLabel: 'high', policyLabel: 'patient messaging disabled', decisionLabel: 'blocked' })
]);

export const syntheticRagSourceRows = Object.freeze([
  Object.freeze({ sourceKey: 'source-m07-handoff', label: 'M07 handoff source labels', scopeLabel: 'tenant-purpose-role scoped', freshnessLabel: 'freshness review needed', consentLabel: 'consent placeholder only', displayLabel: 'metadata only' }),
  Object.freeze({ sourceKey: 'source-payer-policy', label: 'Payer policy source labels', scopeLabel: 'approved library required', freshnessLabel: 'stale-source block', consentLabel: 'not patient-specific', displayLabel: 'no source text displayed' }),
  Object.freeze({ sourceKey: 'source-quality-measure', label: 'Quality measure source labels', scopeLabel: 'measure library scoped', freshnessLabel: 'freshness label ready', consentLabel: 'not patient-specific', displayLabel: 'metadata only' }),
  Object.freeze({ sourceKey: 'source-patient-facing', label: 'Patient-facing source labels', scopeLabel: 'purpose and consent required', freshnessLabel: 'review needed', consentLabel: 'consent placeholder only', displayLabel: 'source text hidden' })
]);

export const syntheticCopilotLaneCards = Object.freeze([
  Object.freeze({ laneKey: 'draft-copilot', title: 'Draft Copilot workbench', countLabel: '5 work items', descriptionLabel: 'Shows draft support requests without generated content.' }),
  Object.freeze({ laneKey: 'run-inspector', title: 'Run trace inspector', countLabel: '4 trace labels', descriptionLabel: 'Shows synthetic checkpoint labels without agent execution.' }),
  Object.freeze({ laneKey: 'prompt-registry', title: 'Prompt registry', countLabel: '4 prompt labels', descriptionLabel: 'Shows prompt ownership and risk state without prompt execution.' }),
  Object.freeze({ laneKey: 'tool-approval', title: 'Tool approval queue', countLabel: '4 tool labels', descriptionLabel: 'Shows blocked tool requests without approval execution.' }),
  Object.freeze({ laneKey: 'rag-source', title: 'RAG source viewer', countLabel: '4 source labels', descriptionLabel: 'Shows source metadata without retrieval or source text.' })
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
    actionLog: state.actionLog,
    runTimeline: syntheticCopilotRunTimeline,
    promptRegistryRows: syntheticPromptRegistryRows,
    toolApprovalRows: syntheticToolApprovalRows,
    ragSourceRows: syntheticRagSourceRows,
    laneCards: syntheticCopilotLaneCards
  };
}

export function useSyntheticCopilotStore() {
  const [state, dispatch] = useReducer(syntheticCopilotReducer, undefined, buildSyntheticCopilotInitialState);
  const view = useMemo(() => deriveSyntheticCopilotView(state), [state]);
  return { state, dispatch, view };
}
