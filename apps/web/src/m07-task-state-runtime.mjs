import { m07SyntheticPreVisitScenario } from './m07-synthetic-previsit-slice.mjs';

export const M07_SYNTHETIC_TASK_STATE_STORAGE_KEY = 'aura:m07:synthetic-task-state:v1';

export const m07SyntheticTaskStateRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  browserLocalPersistenceImplemented: true,
  persistsSyntheticTaskState: true,
  storageMedium: 'browser_local_storage',
  storesPhi: false,
  storesPatientLikeIdentifiers: false,
  storesClinicalText: false,
  storesBillingText: false,
  callsApi: false,
  startsServer: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false
});

export const m07TaskStatePersistenceDecisionPacket = Object.freeze({
  specGapId: 'SPEC_GAP-0990',
  moduleId: 'M07',
  title: 'M07 synthetic operational task-state persistence',
  selectedOption: 'browser_local_synthetic_task_state_only',
  persistenceBoundary: 'localStorage stores recognized synthetic task keys and review-state labels only',
  storageKey: M07_SYNTHETIC_TASK_STATE_STORAGE_KEY,
  allowedStateLabels: Object.freeze(['open', 'locally_reviewed']),
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m07_visit_prep_task',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#task.events',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M07',
    'apps/web/src/m07-synthetic-previsit-slice.mjs',
    'apps/web/app/m07-operational-slice-client.js'
  ]),
  allowedFields: Object.freeze(['taskKey', 'stateLabel', 'reviewed', 'updatedAtLabel', 'reviewerRoleLabel']),
  blockedBehaviors: Object.freeze([
    'database_persistence',
    'api_request',
    'auth_rbac_enforcement',
    'audit_persistence',
    'event_emission',
    'workflow_routing',
    'ehr_pm_writeback',
    'patient_messaging',
    'clinical_decisioning',
    'billing_coding_claim_actions',
    'infection_control_automation',
    'ai_execution'
  ]),
  safety: m07SyntheticTaskStateRuntimeSafety
});

const allowedTaskKeys = new Set(m07SyntheticPreVisitScenario.tasks.map((task) => task.taskKey));

function safeTaskState(task, override = {}) {
  return Object.freeze({
    taskKey: task.taskKey,
    stateLabel: override.stateLabel === 'locally_reviewed' ? 'locally_reviewed' : 'open',
    reviewed: override.stateLabel === 'locally_reviewed' || override.reviewed === true,
    updatedAtLabel: override.updatedAtLabel === 'local_demo_review_marker' ? 'local_demo_review_marker' : 'not_persisted',
    reviewerRoleLabel: override.reviewerRoleLabel === 'synthetic_staff_reviewer' ? 'synthetic_staff_reviewer' : 'none'
  });
}

export function buildInitialM07SyntheticTaskState() {
  return Object.freeze({
    version: 1,
    moduleId: 'M07',
    scopeLabel: 'synthetic_previsit_task_state',
    storageMedium: 'browser_local_storage',
    auditRef: 'not_persisted',
    taskStates: Object.freeze(m07SyntheticPreVisitScenario.tasks.map((task) => safeTaskState(task)))
  });
}

export function sanitizeM07SyntheticTaskState(candidate) {
  const base = buildInitialM07SyntheticTaskState();
  if (!candidate || typeof candidate !== 'object' || !Array.isArray(candidate.taskStates)) return base;

  const candidateByKey = new Map();
  for (const item of candidate.taskStates) {
    if (!item || typeof item !== 'object') continue;
    if (typeof item.taskKey !== 'string' || !allowedTaskKeys.has(item.taskKey)) continue;
    candidateByKey.set(item.taskKey, item);
  }

  return Object.freeze({
    ...base,
    taskStates: Object.freeze(
      m07SyntheticPreVisitScenario.tasks.map((task) => {
        const candidateState = candidateByKey.get(task.taskKey);
        return safeTaskState(task, candidateState);
      })
    )
  });
}

export function markM07SyntheticTaskReviewed(currentState, taskKey) {
  const state = sanitizeM07SyntheticTaskState(currentState);
  if (!allowedTaskKeys.has(taskKey)) return state;

  return Object.freeze({
    ...state,
    taskStates: Object.freeze(
      state.taskStates.map((taskState) =>
        taskState.taskKey === taskKey
          ? safeTaskState(taskState, {
              stateLabel: 'locally_reviewed',
              reviewed: true,
              updatedAtLabel: 'local_demo_review_marker',
              reviewerRoleLabel: 'synthetic_staff_reviewer'
            })
          : taskState
      )
    )
  });
}

export function resetM07SyntheticTaskState() {
  return buildInitialM07SyntheticTaskState();
}

export function serializeM07SyntheticTaskState(state) {
  return JSON.stringify(sanitizeM07SyntheticTaskState(state));
}

export function buildM07SyntheticTaskStateRuntimeReport() {
  const initialState = buildInitialM07SyntheticTaskState();
  const reviewedState = markM07SyntheticTaskReviewed(initialState, m07SyntheticPreVisitScenario.tasks[0].taskKey);
  const serialized = serializeM07SyntheticTaskState(reviewedState);
  const forbiddenSubstrings = ['Synthetic Patient', 'MRN', 'DOB', 'member', 'claim', 'diagnosis', 'medication', 'billing', 'clinicalText', 'secret', 'token'];
  const forbiddenMatches = forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()));

  return Object.freeze({
    specGapId: m07TaskStatePersistenceDecisionPacket.specGapId,
    moduleId: 'M07',
    storageKey: M07_SYNTHETIC_TASK_STATE_STORAGE_KEY,
    taskCount: initialState.taskStates.length,
    recognizedTaskKeyCount: allowedTaskKeys.size,
    reviewedTaskCountAfterMark: reviewedState.taskStates.filter((taskState) => taskState.reviewed).length,
    unknownTaskKeysIgnored: markM07SyntheticTaskReviewed(initialState, 'unknown-task-key').taskStates.every((taskState) => taskState.reviewed === false),
    serializedFieldPolicy: m07TaskStatePersistenceDecisionPacket.allowedFields,
    forbiddenMatches: Object.freeze(forbiddenMatches),
    safety: m07SyntheticTaskStateRuntimeSafety
  });
}

export function validateM07SyntheticTaskStateRuntime() {
  const report = buildM07SyntheticTaskStateRuntimeReport();
  const errors = [];

  if (report.specGapId !== 'SPEC_GAP-0990') errors.push('M07 task-state runtime must be authorized by SPEC_GAP-0990');
  if (report.taskCount !== m07SyntheticPreVisitScenario.tasks.length) errors.push('Task-state runtime must cover the M07 synthetic task inventory');
  if (report.reviewedTaskCountAfterMark !== 1) errors.push('Mark reviewed must update exactly one recognized synthetic task');
  if (report.unknownTaskKeysIgnored !== true) errors.push('Unknown task keys must be ignored safely');
  if (report.forbiddenMatches.length !== 0) errors.push(`Serialized task state contains forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticTaskStateRuntimeSafety)) {
    if (key === 'syntheticDataOnly' || key === 'browserLocalPersistenceImplemented' || key === 'persistsSyntheticTaskState') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'storageMedium') {
      if (value !== 'browser_local_storage') errors.push('storageMedium must remain browser_local_storage');
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
