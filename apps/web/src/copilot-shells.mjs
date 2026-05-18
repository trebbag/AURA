import {
  backlogItems,
  contracts,
  databaseObjects,
  events,
  getModule,
  getTestsForModule,
  operations,
  rbacGrants,
  routes,
  screens
} from '../../../packages/contracts/src/index.mjs';
import {
  getScenariosForModule,
  syntheticFixtureSafety
} from '../../../packages/test-fixtures/src/index.mjs';

export const copilotShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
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
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  emitsEvents: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  approvesOutputs: false,
  rejectsOutputs: false,
  publishesPromptVersions: false,
  evaluatesModels: false,
  detectsHallucinations: false,
  detectsBiasOrDrift: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  deniesCare: false,
  placesOrders: false,
  overridesInfectionControl: false,
  issuesFinalFinancialOrLegalConclusions: false
});

export const copilotDraftOnlyBoundary = Object.freeze({
  moduleId: 'M23',
  sourceStatus: 'source-specified-static-draft-only-boundary',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  modelCallsEnabled: false,
  ragRetrievalEnabled: false,
  promptExecutionEnabled: false,
  toolExecutionEnabled: false,
  approvalExecutionEnabled: false,
  writebackEnabled: false,
  auditPersistenceEnabled: false,
  eventEmissionEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M23',
    'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M23',
    'docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json',
    'docs/generated/build-ledger.md'
  ])
});

export const copilotStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'source-missing',
  'low-confidence',
  'model-unavailable',
  'permission-denied',
  'error'
]);

export const copilotScreenIds = Object.freeze(['M23-S01', 'M23-S02', 'M23-S03', 'M23-S04', 'M23-S05']);

const componentNamesByArchetype = Object.freeze({
  'focused-panel': Object.freeze([
    'AppShell',
    'ContextHeader',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline',
    'MetricTile'
  ]),
  'operational-screen': Object.freeze([
    'AppShell',
    'ContextHeader',
    'Timeline',
    'WorkQueueBoard',
    'DetailDrawer',
    'ApprovalPanel',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'MetricTile'
  ]),
  'work-queue': Object.freeze([
    'AppShell',
    'ContextHeader',
    'WorkQueueBoard',
    'DetailDrawer',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ]),
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'DetailDrawer',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline',
    'MetricTile'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'focused-panel': Object.freeze([
    'Compact context header with tenant, site, role, module, model availability, and data freshness.',
    'Draft-only Copilot panel with source-link, confidence, uncertainty, reviewer, and allowed-writeback placeholders.',
    'Source provenance area for evidence links, evidence window, model/run metadata, prompt version, and tool version.',
    'Human-review panel showing required reviewer role, reason, blocked actions, and audit requirements.',
    'Disabled action footer for draft, send, insert, approve, reject, and writeback controls.'
  ]),
  'operational-screen': Object.freeze([
    'Run context header with agent, prompt, model, tool policy, risk class, source freshness, and reviewer state.',
    'Timeline of requested, generated, review-required, approved, rejected, evaluation, and exception checkpoints as static metadata.',
    'Evidence and trace drawer for sources, prompt version, tool version, model card, confidence, and uncertainty.',
    'Safety gate panel for unsupported source, stale source, prompt injection, low confidence, and high-risk output states.',
    'Disabled approval and escalation panel that does not execute tools, persist audit, emit events, or write back.'
  ]),
  'work-queue': Object.freeze([
    'Filter bar for role, owner, risk level, review requirement, source state, confidence, prompt version, and model state.',
    'Queue board for prompt or tool-review metadata with saved views and SLA placeholders.',
    'Detail drawer with required source evidence, policy basis, reviewer action, audit trail placeholder, and blocked commands.',
    'Bulk action toolbar rendered disabled until RBAC, audit reason, source attribution, and approval behavior are implemented.',
    'Escalation panel for human-review ownership and due-time metadata only.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with corpus, source library, tenant scope, purpose, consent, freshness, and approved-knowledge indicators.',
    'Source viewer canvas for citation/source metadata only.',
    'Layer/filter controls for source type, freshness, role permission, purpose, confidence, and approved knowledge library.',
    'Evidence drawer with source provenance, retrieval guardrail metadata, related outputs, and review status.',
    'Export/share controls rendered disabled under PHI, role, and source-policy restrictions.'
  ])
});

const actionsByArchetype = Object.freeze({
  'focused-panel': Object.freeze([
    'ask source-grounded question',
    'draft output',
    'request human review',
    'insert approved draft',
    'reject draft',
    'save audit note'
  ]),
  'operational-screen': Object.freeze([
    'open run trace',
    'inspect prompt version',
    'inspect tool policy',
    'open model card',
    'request review',
    'save audit note'
  ]),
  'work-queue': Object.freeze([
    'claim review',
    'assign reviewer',
    'request source evidence',
    'approve tool request',
    'reject tool request',
    'escalate unsafe output'
  ]),
  'analysis-viewer': Object.freeze([
    'filter sources',
    'open citation',
    'compare source windows',
    'flag stale source',
    'request corpus review',
    'export permitted evidence'
  ])
});

const copilotStateBehavior = Object.freeze({
  loading: 'Render shell skeletons only; do not show stale AI output or retrieved source text.',
  empty: 'Explain that no source-backed draft or review item is available; keep prompt execution and retrieval controls disabled.',
  ready: 'Show static metadata, source placeholders, disabled actions, and explicit draft-only boundary messaging.',
  'needs-review': 'Display required reviewer role, reason, source requirement, confidence requirement, and blocked actions.',
  'human-review-required': 'Show the draft placeholder, source requirement, reviewer action placeholder, allowed-writeback placeholder, and disabled approval controls.',
  'source-missing': 'Show missing-source state and fail-safe no-recommendation messaging.',
  'low-confidence': 'Show low-confidence state and route-to-review placeholder without generating or writing output.',
  'model-unavailable': 'Show degraded no-model state and block model calls, prompt execution, tool execution, and RAG retrieval.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no AI output content.',
  error: 'Show recoverable error details, retry placeholder, support guidance, and no generated output.'
});

const copilotGuardrails = Object.freeze([
  'Do not call Azure OpenAI, a model gateway, vector/search service, knowledge graph, Rules Studio, Govern, audit service, or module copilots from this shell.',
  'Do not run agents, execute prompts, execute tools, retrieve RAG sources, generate AI output, calculate confidence, classify risk, approve outputs, persist audit logs, emit events, or write back from this shell.',
  'Never allow AI to independently diagnose, code, bill, determine medical necessity, deny care, place orders, override infection-control policy, or issue final financial/legal conclusions.',
  'AI outputs for clinical, financial, coding, legal, infection-control, quality, or patient-facing contexts must remain source-linked, confidence-scored, uncertainty-labeled, human-reviewed drafts in future implementation.',
  'Future retrieval guardrails must restrict sources by tenant, patient, role, purpose, consent, freshness, and approved knowledge library before any source text is shown.',
  'Future prompt and model changes require explicit versioning, model cards, evaluation, review state, and audit trail before production use.',
  'Unsupported, stale, missing-source, prompt-injection, hallucinated-source, medication-conflict, or low-confidence conditions must fail safely to no recommendation or draft-only output.',
  'Do not send patient messages, insert text into the EHR/PM, create orders, create charge/coding artifacts, finalize claims, or trigger workflow actions from this shell.',
  'Do not treat generated or synthetic AI metadata as ground truth, clinical evidence, billing evidence, or an approved operational decision.',
  'M23 event behavior remains disabled after `SPEC_GAP-0037` resolution until a controlled build task implements canonical event behavior with explicit tests.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'filters',
  'riskClassification',
  'sourceAttribution',
  'confidenceMetadata',
  'modelRunMetadata',
  'promptVersion',
  'toolPolicy',
  'reviewContext',
  'auditContext'
]);

const dataRequirements = Object.freeze([
  'Copilot shell metadata is limited to AiAgent, PromptTemplate, RagCorpus, ToolCall, AiOutput, HumanReview, ModelEvaluation, and AiAuditLog source entities.',
  'Future AI output must show source links, confidence, model/prompt/tool version, evidence window, uncertainty label, reviewer action, risk class, allowed tools, allowed writeback target, retention, and audit scope only when source-backed.',
  'Future RAG retrieval must be tenant-scoped, role-filtered, purpose-limited, consent-aware, freshness-aware, and restricted to approved knowledge libraries.',
  'Future tool execution must be policy-gated, permission-checked, human-reviewable, auditable, and unable to finalize clinical, billing, coding, infection-control, legal, or financial decisions.',
  'This shell does not call models, retrieve sources, execute prompts, execute tools, generate outputs, persist audit records, emit events, send messages, or write back to EHR/PM systems.'
]);

const copilotScreens = screens
  .filter((screen) => copilotScreenIds.includes(screen.screenId))
  .sort((left, right) => copilotScreenIds.indexOf(left.screenId) - copilotScreenIds.indexOf(right.screenId));

const m23RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M23').map((route) => [route.screenId, route]));
const m23Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M23'));
const m23Events = Object.freeze(events.filter((event) => event.moduleId === 'M23'));
const m23Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M23' || /^aura\.m23_/u.test(table.name))
);
const m23RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M23'));
const m23Tests = Object.freeze(getTestsForModule('M23'));
const m23BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M23'));
const m23SyntheticScenarios = Object.freeze(getScenariosForModule('M23').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    copilotStateKeys.map((stateKey) =>
      Object.freeze({
        stateKey,
        requiredBySpec: true,
        shellOnly: true,
        productBehaviorImplemented: false
      })
    )
  );
}

function sourceTraceFor(screen, route) {
  return Object.freeze({
    moduleId: 'M23',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m23Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m23Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m23Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m23RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m23Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m23BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M23',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#M23',
      'docs/specs/v6_1/AURA_ClinicOS_AI_Agent_Registry_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m23RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M23',
    moduleName: getModule('M23')?.name,
    screenId: screen.screenId,
    screenName: screen.screenName,
    route: route?.route,
    archetype: screen.archetype,
    primaryUsers: Object.freeze([...(screen.primaryUsers ?? [])]),
    requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
    componentNames: componentNamesByArchetype[screen.archetype] ?? Object.freeze(['AppShell', 'ContextHeader']),
    viewEntities: Object.freeze([...(screen.viewEntities ?? [])]),
    apiDependencies: Object.freeze([...(screen.apiDependencies ?? [])]),
    eventNames: Object.freeze([...(screen.eventNames ?? [])]),
    validationRules: Object.freeze([...(screen.validationRules ?? [])]),
    states: shellStatesFor(),
    detailBlueprint: Object.freeze({
      sourceStatus: 'source-specified-static-draft-only-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: copilotStateBehavior,
      guardrails: copilotGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for an authorized static shell and verify all required layout zones and components appear.`,
        `Render ${route?.route} for an unauthorized static shell and verify permission-denied state contains no AI output or PHI.`,
        'Simulate source-missing, low-confidence, model-unavailable, and human-review-required static states and verify prompt execution, RAG retrieval, tool execution, writeback, audit persistence, and event emission remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noPromptHandlers: true,
      noToolHandlers: true,
      noModelHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      liveIntegrationReads: false,
      liveIntegrationWrites: false,
      masksSensitiveListDataByDefault: true,
      staleIntegrationBannerRequired: true,
      sourceEvidenceRequiredBeforeFutureOperationalData: true,
      aiOutputsRequireFutureHumanReview: true
    }),
    accessibilityShell: Object.freeze({
      landmarksRequired: Object.freeze(['main', 'navigation']),
      keyboardNavigationRequired: true,
      screenReaderLabelsRequired: true,
      colorIndependentStatusRequired: true,
      reducedMotionRequired: true
    }),
    sourceTrace: sourceTraceFor(screen, route),
    syntheticScenarioIds: m23SyntheticScenarios,
    draftOnlyBoundary: copilotDraftOnlyBoundary,
    safety: copilotShellSafety
  });
}

export const copilotScreenShells = Object.freeze(copilotScreens.map(toShell));
export const copilotShellsByScreenId = Object.freeze(
  Object.fromEntries(copilotScreenShells.map((shell) => [shell.screenId, shell]))
);
export const copilotShellsByRoute = Object.freeze(
  Object.fromEntries(copilotScreenShells.map((shell) => [shell.route, shell]))
);

export const copilotRuntimeRoutes = Object.freeze(
  copilotScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      callsModelGateway: false,
      callsAzureOpenAi: false,
      performsRagRetrieval: false,
      executesPrompts: false,
      executesTools: false,
      runsAgents: false,
      generatesAiOutput: false,
      persistsAuditLog: false,
      emitsEvents: false,
      performsDatabaseAccess: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      sendsPatientCommunications: false,
      approvesOutputs: false,
      rejectsOutputs: false,
      evaluatesModels: false,
      performsClinicalDecisioning: false,
      performsBillingCodingOrClaimActions: false,
      determinesMedicalNecessity: false,
      deniesCare: false,
      placesOrders: false,
      overridesInfectionControl: false,
      issuesFinalFinancialOrLegalConclusions: false
    })
  )
);

export const copilotRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(copilotRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const copilotShellCatalog = Object.freeze({
  module: getModule('M23'),
  screens: copilotScreenShells,
  routes: Object.freeze(copilotScreenShells.map((shell) => shell.route)),
  operations: m23Operations,
  events: m23Events,
  databaseObjects: m23Tables,
  rbacGrants: m23RbacGrants,
  tests: m23Tests,
  syntheticScenarioIds: m23SyntheticScenarios,
  draftOnlyBoundary: copilotDraftOnlyBoundary,
  safety: copilotShellSafety
});

export function getCopilotScreenShell(screenId) {
  return copilotShellsByScreenId[screenId];
}

export function getCopilotRouteShell(routePath) {
  return copilotShellsByRoute[routePath];
}

export function getCopilotRouteShellBySlug(screenSlug) {
  const runtimeRoute = copilotRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getCopilotRouteShell(runtimeRoute.route);
}

export function getCopilotShellsForState(stateKey) {
  if (!copilotStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(copilotScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderCopilotShell(screenId, options = {}) {
  const shell = getCopilotScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!copilotStateKeys.includes(stateKey)) return undefined;

  const routeItems = copilotScreenShells
    .map(
      (routeShell) =>
        `<a href="${escapeHtml(routeShell.route)}" data-screen-id="${escapeHtml(routeShell.screenId)}">${escapeHtml(routeShell.screenName)}</a>`
    )
    .join('');
  const stateItems = shell.states
    .map((state) => `<li data-state="${escapeHtml(state.stateKey)}">${escapeHtml(state.stateKey)}</li>`)
    .join('');
  const sourceItems = shell.sourceTrace.testRefs
    .slice(0, 4)
    .map((testRef) => `<li>${escapeHtml(testRef)}</li>`)
    .join('');

  return [
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M23" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M23 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M23 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static draft-only Copilot shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source attribution, human review, RBAC, audit persistence, safety evaluation, and explicit AI behavior tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateCopilotShellCatalog() {
  const missingScreens = copilotScreenIds.filter((screenId) => !copilotShellsByScreenId[screenId]);
  const missingRoutes = copilotScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = copilotScreenShells
    .filter((shell) => !copilotStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = copilotScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      copilotShellSafety.productBehaviorImplemented === false &&
      copilotShellSafety.runtimeShellImplemented === true &&
      missingScreens.length === 0 &&
      missingRoutes.length === 0 &&
      shellsMissingStates.length === 0 &&
      shellsWithEnabledActions.length === 0,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    missingScreens: Object.freeze(missingScreens),
    missingRoutes: Object.freeze(missingRoutes),
    shellsMissingStates: Object.freeze(shellsMissingStates),
    shellsWithEnabledActions: Object.freeze(shellsWithEnabledActions)
  });
}

export default copilotShellCatalog;
