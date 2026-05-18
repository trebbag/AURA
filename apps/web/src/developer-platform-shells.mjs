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

export const developerPlatformShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
  callsApi: false,
  createsApiKeys: false,
  storesSecrets: false,
  exposesSecrets: false,
  createsDeveloperSandboxes: false,
  generatesFixturePatients: false,
  seedsSandboxData: false,
  generatesSdks: false,
  runsSdkBuilds: false,
  executesCodexTasks: false,
  persistsCodexRuns: false,
  registersSchemas: false,
  publishesContractArtifacts: false,
  replaysEvents: false,
  migratesEvents: false,
  createsEventReplayJobs: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false
});

export const developerPlatformStaticBoundary = Object.freeze({
  moduleId: 'M34',
  sourceStatus: 'source-specified-static-developer-platform-shell',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  apiKeyManagementEnabled: false,
  sandboxCreationEnabled: false,
  fixtureSeedingEnabled: false,
  sdkBuildEnabled: false,
  schemaRegistryMutationEnabled: false,
  contractPublicationEnabled: false,
  eventReplayEnabled: false,
  codexTaskExecutionEnabled: false,
  auditPersistenceEnabled: false,
  eventEmissionEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M34',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M34',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M34',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M34',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M34',
    'docs/generated/build-ledger.md'
  ])
});

export const developerPlatformStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'secret-redacted',
  'sandbox-disabled',
  'schema-conflict',
  'contract-drift',
  'replay-disabled',
  'permission-denied',
  'error'
]);

export const developerPlatformScreenIds = Object.freeze(['M34-S01', 'M34-S02', 'M34-S03', 'M34-S04', 'M34-S05']);

const componentNamesByArchetype = Object.freeze({
  'operational-screen': Object.freeze([
    'AppShell',
    'ContextHeader',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'DetailDrawer',
    'SourceProvenanceChip',
    'DiffViewer',
    'TelemetryBoundary'
  ]),
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'MetricTile',
    'FilterBar',
    'SavedViewSelector',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  'operational-screen': Object.freeze([
    'Context header with tenant, environment, module, source freshness, safety boundary, and disabled-runtime status.',
    'Source-trace panel for module, screen, route, OpenAPI operation, event, database object, backlog, and generated-contract metadata.',
    'Operational metadata board showing developer sandbox, fixture patient, schema registry entry, contract artifact, SDK build, event replay job, and Codex task run references as static source objects only.',
    'Detail drawer placeholder for source links, validation messages, ownership, review state, and future audit requirements.',
    'Disabled action panel that cannot create sandboxes, generate fixtures, mint API keys, publish contracts, replay events, execute Codex tasks, or write back.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with selected SDK or contract family, source freshness, generated-contract version, and drift status placeholders.',
    'Read-only explorer canvas for OpenAPI operation IDs, event names, database object names, route paths, screen IDs, and generated contract exports.',
    'Layer and filter controls for module, artifact type, source artifact, schema version, and build status rendered as static selectors only.',
    'Evidence drawer with source provenance, contract metadata, related backlog IDs, and future review requirements.',
    'Export, generate, publish, and run controls rendered disabled until explicit runtime behavior, RBAC, audit, and safety tests exist.'
  ]),
  'command-center': Object.freeze([
    'Sticky context header with tenant, environment, branch/worktree, source freshness, generated gap status, and disabled-runtime status.',
    'Metric tile row for source counts, build harness state, contract drift, sandbox availability, schema status, and event replay state as static metadata only.',
    'Build or environment board showing API key, sandbox, SDK build, contract artifact, schema registry, event replay, and Codex task run rows without handlers.',
    'Right-side detail panel with source evidence, review owner, blocked actions, and future audit requirements.',
    'Bottom source-control and safety stream showing generated-contract and build-ledger references without executing any task.'
  ])
});

const actionsByArchetype = Object.freeze({
  'operational-screen': Object.freeze([
    'open source metadata',
    'validate contract draft',
    'request developer review',
    'open disabled sandbox context',
    'open disabled fixture context',
    'save audit note'
  ]),
  'analysis-viewer': Object.freeze([
    'filter metadata',
    'open operation source',
    'compare contract artifact',
    'inspect schema version',
    'request contract review',
    'export permitted metadata'
  ]),
  'command-center': Object.freeze([
    'open build context',
    'inspect generated gaps',
    'inspect contract drift',
    'request environment review',
    'open disabled API-key context',
    'open disabled replay context'
  ])
});

const developerPlatformStateBehavior = Object.freeze({
  loading: 'Render skeletons for source-trace metadata only; do not show secrets, PHI, runtime logs, or stale environment data.',
  empty: 'Explain that no source-backed developer-platform runtime metadata is available; keep all runtime actions disabled.',
  ready: 'Show static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.',
  'needs-review': 'Display required reviewer role, source artifact, reason, due time, and blocked runtime actions.',
  'human-review-required': 'Show future review placeholders and disabled approval controls without persisting audit or triggering tasks.',
  'secret-redacted': 'Show only secret presence and configuration field paths; never render token values, key fragments, credentials, or connection strings.',
  'sandbox-disabled': 'Show sandbox source metadata and disabled creation/seeding controls.',
  'schema-conflict': 'Show field-path and artifact-level conflict metadata only; do not infer or mutate schema behavior.',
  'contract-drift': 'Show generated-contract drift status as metadata only; do not generate, publish, or apply contract artifacts.',
  'replay-disabled': 'Show event replay is unavailable and block replay, migration, dead-letter, route, or audit side effects.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no developer secret or runtime payload content.',
  error: 'Show recoverable error details and support guidance without revealing payload values, secrets, PHI, coordinates, financial text, or AI output.'
});

const developerPlatformGuardrails = Object.freeze([
  'Do not create, rotate, display, store, or validate real API keys, secrets, credentials, connection strings, private keys, or tokens from this shell.',
  'Do not create developer sandboxes, seed sandbox data, generate fixture patients, run SDK builds, execute Codex tasks, register schemas, publish contracts, replay events, migrate events, persist audit records, or emit events from this shell.',
  'Do not call M34 OpenAPI endpoints, external integrations, developer portals, package registries, CI systems, cloud services, event buses, databases, audit services, or workflow engines from this shell.',
  'Do not use fixture-patient metadata to create patient-like identifiers, PHI, clinical facts, billing facts, RTLS coordinates, authorization numbers, financial text, patient communications, or AI output.',
  'Do not infer schema compatibility, approve contract drift, route invalid events, create dead-letter records, write replay jobs, or make migration decisions without explicit source-of-truth rules.',
  'Do not implement RBAC enforcement, ABAC decisions, approval decisions, writeback, telemetry emission, persistence, or authorization behavior in this static shell.',
  'Do not enable clinical, billing, coding, medical-necessity, order, denial, infection-control, patient-message, payer, EHR, PM, RTLS, AI, or governed-tool side effects.',
  'Future developer-platform runtime work must define storage boundaries, RBAC permissions, audit payload policy, secret redaction, schema compatibility rules, event replay policy, test references, and human approval requirements before implementation.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'sourceTrace',
  'artifactFilters',
  'artifactRows',
  'selectedArtifact',
  'disabledActionContext',
  'reviewContext',
  'safetyBoundary'
]);

const dataRequirements = Object.freeze([
  'Developer Platform shell metadata is limited to DeveloperSandbox, FixturePatient, SchemaRegistryEntry, ContractArtifact, SdkBuild, EventReplayJob, and CodexTaskRun source entities.',
  'Future API key and environment behavior must show secret field paths, redaction status, owner, rotation policy, scope, and audit context only when source-backed; secret values must never render.',
  'Future sandbox and fixture behavior must remain synthetic-only, deterministic, source-linked, non-PHI, and disabled until explicit seeding rules and tests exist.',
  'Future SDK, schema registry, contract artifact, event replay, and Codex task-run behavior must define source validation, RBAC, approval, audit, rollback, and failure handling before any runtime action exists.',
  'This shell does not call APIs, generate SDKs, seed fixtures, create API keys, create sandboxes, register schemas, publish contracts, replay events, persist audit records, emit events, execute Codex tasks, or write back.'
]);

const developerPlatformScreens = screens
  .filter((screen) => developerPlatformScreenIds.includes(screen.screenId))
  .sort((left, right) => developerPlatformScreenIds.indexOf(left.screenId) - developerPlatformScreenIds.indexOf(right.screenId));

const m34RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M34').map((route) => [route.screenId, route]));
const m34Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M34'));
const m34Events = Object.freeze(events.filter((event) => event.moduleId === 'M34'));
const m34Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M34' || /^aura\.m34_/u.test(table.name))
);
const m34RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M34'));
const m34Tests = Object.freeze(getTestsForModule('M34'));
const m34BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M34'));
const m34SyntheticScenarios = Object.freeze(getScenariosForModule('M34').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    developerPlatformStateKeys.map((stateKey) =>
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
    moduleId: 'M34',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m34Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m34Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m34Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m34RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m34Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m34BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M34',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M34',
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M34',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M34',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M34',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m34RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M34',
    moduleName: getModule('M34')?.name,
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
      sourceStatus: 'source-specified-static-developer-platform-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: developerPlatformStateBehavior,
      guardrails: developerPlatformGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for a static source-trace shell and verify required layout zones and components appear.`,
        `Render ${route?.route} for permission-denied and secret-redacted static states and verify no PHI, secrets, key fragments, or payload values appear.`,
        'Simulate sandbox-disabled, schema-conflict, contract-drift, and replay-disabled states as metadata and verify API calls, fixture seeding, SDK builds, schema mutations, contract publication, event replay, Codex task execution, audit persistence, and event emission remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noSecretHandlers: true,
      noSandboxHandlers: true,
      noFixtureHandlers: true,
      noSdkBuildHandlers: true,
      noEventReplayHandlers: true,
      noCodexTaskHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      displaysSecrets: false,
      displaysPayloadValues: false,
      liveIntegrationReads: false,
      liveIntegrationWrites: false,
      masksSensitiveListDataByDefault: true,
      staleIntegrationBannerRequired: true,
      sourceEvidenceRequiredBeforeFutureOperationalData: true
    }),
    accessibilityShell: Object.freeze({
      landmarksRequired: Object.freeze(['main', 'navigation']),
      keyboardNavigationRequired: true,
      screenReaderLabelsRequired: true,
      colorIndependentStatusRequired: true,
      reducedMotionRequired: true
    }),
    sourceTrace: sourceTraceFor(screen, route),
    syntheticScenarioIds: m34SyntheticScenarios,
    staticBoundary: developerPlatformStaticBoundary,
    safety: developerPlatformShellSafety
  });
}

export const developerPlatformScreenShells = Object.freeze(developerPlatformScreens.map(toShell));
export const developerPlatformShellsByScreenId = Object.freeze(
  Object.fromEntries(developerPlatformScreenShells.map((shell) => [shell.screenId, shell]))
);
export const developerPlatformShellsByRoute = Object.freeze(
  Object.fromEntries(developerPlatformScreenShells.map((shell) => [shell.route, shell]))
);

export const developerPlatformRuntimeRoutes = Object.freeze(
  developerPlatformScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      createsApiKeys: false,
      storesSecrets: false,
      exposesSecrets: false,
      createsDeveloperSandboxes: false,
      generatesFixturePatients: false,
      seedsSandboxData: false,
      generatesSdks: false,
      runsSdkBuilds: false,
      executesCodexTasks: false,
      persistsCodexRuns: false,
      registersSchemas: false,
      publishesContractArtifacts: false,
      replaysEvents: false,
      migratesEvents: false,
      createsEventReplayJobs: false,
      performsDatabaseAccess: false,
      persistsAuditLog: false,
      emitsEvents: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      callsExternalIntegrations: false,
      sendsPatientCommunications: false
    })
  )
);

export const developerPlatformRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(developerPlatformRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const developerPlatformShellCatalog = Object.freeze({
  module: getModule('M34'),
  screens: developerPlatformScreenShells,
  routes: Object.freeze(developerPlatformScreenShells.map((shell) => shell.route)),
  operations: m34Operations,
  events: m34Events,
  databaseObjects: m34Tables,
  rbacGrants: m34RbacGrants,
  tests: m34Tests,
  backlogItems: m34BacklogItems,
  syntheticScenarioIds: m34SyntheticScenarios,
  staticBoundary: developerPlatformStaticBoundary,
  safety: developerPlatformShellSafety
});

export function getDeveloperPlatformScreenShell(screenId) {
  return developerPlatformShellsByScreenId[screenId];
}

export function getDeveloperPlatformRouteShell(routePath) {
  return developerPlatformShellsByRoute[routePath];
}

export function getDeveloperPlatformRouteShellBySlug(screenSlug) {
  const runtimeRoute = developerPlatformRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getDeveloperPlatformRouteShell(runtimeRoute.route);
}

export function getDeveloperPlatformShellsForState(stateKey) {
  if (!developerPlatformStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(developerPlatformScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderDeveloperPlatformShell(screenId, options = {}) {
  const shell = getDeveloperPlatformScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!developerPlatformStateKeys.includes(stateKey)) return undefined;

  const routeItems = developerPlatformScreenShells
    .map(
      (routeShell) =>
        `<a href="${escapeHtml(routeShell.route)}" data-screen-id="${escapeHtml(routeShell.screenId)}">${escapeHtml(routeShell.screenName)}</a>`
    )
    .join('');
  const stateItems = shell.states
    .map((state) => `<li data-state="${escapeHtml(state.stateKey)}">${escapeHtml(state.stateKey)}</li>`)
    .join('');
  const sourceItems = shell.sourceTrace.backlogIds
    .slice(0, 4)
    .map((backlogId) => `<li>${escapeHtml(backlogId)}</li>`)
    .join('');

  return [
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M34" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M34 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M34 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static Developer Platform shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source-backed secret handling, RBAC enforcement, audit persistence, sandbox policy, schema compatibility, event replay policy, and developer-platform runtime tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable backlog references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateDeveloperPlatformShellCatalog() {
  const missingScreens = developerPlatformScreenIds.filter((screenId) => !developerPlatformShellsByScreenId[screenId]);
  const missingRoutes = developerPlatformScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = developerPlatformScreenShells
    .filter((shell) => !developerPlatformStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = developerPlatformScreenShells
    .filter((shell) => !shell.actionSurface.allActionsDisabled)
    .map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      developerPlatformShellSafety.productBehaviorImplemented === false &&
      developerPlatformShellSafety.runtimeShellImplemented === true &&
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

export default developerPlatformShellCatalog;
