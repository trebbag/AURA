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

export const preVisitShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  nextRuntimeAdded: true,
  containsPhi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
  callsApi: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  performsWriteback: false,
  emitsEvents: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlRouting: false,
  performsSupervisionDecisioning: false
});

export const preVisitStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'integration-stale',
  'offline-degraded',
  'permission-denied',
  'error'
]);

export const preVisitScreenIds = Object.freeze(['M07-S01', 'M07-S02', 'M07-S03', 'M07-S04', 'M07-S05']);

const componentNamesByArchetype = Object.freeze({
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'MetricTile',
    'DetailDrawer',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ]),
  'work-queue': Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'WorkQueueBoard',
    'DetailDrawer',
    'ApprovalPanel',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ]),
  authoring: Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandPalette',
    'DetailDrawer',
    'ApprovalPanel',
    'CopilotSidecar',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'Timeline'
  ])
});

export const preVisitScreenDetailBlueprintsById = Object.freeze({
  'M07-S01': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S01',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#Screen-Pre-Visit-Command-Center'
    ]),
    requiredLayoutZones: Object.freeze([
      'Sticky context header with tenant, site, date/session, role, data freshness, and global critical alerts.',
      'Metric tile row summarizing volume, risk, SLA breach, unresolved blockers, and integration health.',
      'Main operational board with prioritized rows/cards and drill-down drawers.',
      'Right-side CopilotSidecar for explanation, draft huddle notes, or recommended next actions.',
      'Bottom audit/event stream showing last high-impact changes.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'Screen must load from an API projection optimized for the screen rather than querying raw tables directly.',
      'Projection must include last_refreshed_at, source_freshness, data_confidence, readiness_components, open_tasks, blocking_stops, and audit_ref.',
      'All patient identifiers must honor role, consent, tenant, and minimum-necessary policy before future operational data is displayed.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain whether no records exist, filters are too narrow, access is limited, or an integration has not returned data yet.',
      ready: 'Show permitted primary actions, filters, source links, and audit history only after current data freshness is known.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Show source, last refresh, affected actions, and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow only explicitly configured cached read-only or low-risk draft actions; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and access request route only when policy allows.',
      error: 'Show recoverable error details, retry, contact support, correlation ID, and preserve unsaved input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, or missing source links remain.'
    ]),
    primaryActions: Object.freeze([
      'open priority item',
      'acknowledge alert',
      'drill into metric',
      'assign owner',
      'create huddle item',
      'export permitted summary'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify required layout zones and components appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
    ])
  }),
  'M07-S02': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S02',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#4.17-Day-before-chart-scrub'
    ]),
    requiredLayoutZones: Object.freeze([
      'Filter bar with role, owner, status, priority, service line, visit type, payer, site, date, and readiness state.',
      'Queue board or data grid with saved views and SLA heat indicators.',
      'Task/detail drawer with evidence, source links, comments, attachments, and action history.',
      'Bulk action toolbar that appears only when selected items share the same permitted action.',
      'Escalation and handoff panel for assigning named owners and due times.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'Screen-specific rows, cards, or canvas nodes must be derived from PreVisitPlan, ChartScrub, HuddleItem, ReadinessLock, HandoffPacket, VisitPrepTask, and PreVisitDefect.',
      'Selected item detail must include source links, audit history, comments, permitted actions, and validation results.',
      'Day-before chart scrub output must preserve green, yellow, red, or black readiness labels as source-specified future metadata only until behavior is implemented.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain why no items exist and offer the safest next action, such as clear filters, create draft, or open configuration.',
      ready: 'Show all permitted primary actions, filters, source links, and audit history with current data freshness.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show the draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Keep locally known state visible with a clear stale timestamp and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow read-only cached views and queue low-risk user notes locally if configured; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and route to access request when policy allows.',
      error: 'Show recoverable error details, retry, contact support, and preserve unsaved user input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, or missing source links remain.'
    ]),
    primaryActions: Object.freeze([
      'claim task',
      'assign task',
      'change priority',
      'add note',
      'request evidence',
      'complete task',
      'escalate overdue item'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify filter, queue, detail drawer, bulk action, and escalation zones appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
    ])
  }),
  'M07-S03': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S03',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#4.18-Morning-huddle-and-flow-design'
    ]),
    requiredLayoutZones: Object.freeze([
      'Filter bar with role, owner, status, priority, service line, visit type, payer, site, date, and readiness state.',
      'Queue board or data grid with saved views and SLA heat indicators.',
      'Task/detail drawer with evidence, source links, comments, attachments, and action history.',
      'Bulk action toolbar that appears only when selected items share the same permitted action.',
      'Escalation and handoff panel for assigning named owners and due times.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'Huddle board rows must be screen-specific rows, cards, or canvas nodes derived from PreVisitPlan, ChartScrub, HuddleItem, ReadinessLock, HandoffPacket, VisitPrepTask, and PreVisitDefect.',
      'Morning huddle output must group exceptions by patient impact, time sensitivity, owner, and clinic-flow risk as source-specified future metadata only until behavior is implemented.',
      'Routine green visits must be summarized without wasting huddle time; this scaffold records that rule only and does not classify visits.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain why no items exist and offer the safest next action, such as clear filters, create draft, or open configuration.',
      ready: 'Show all permitted primary actions, filters, source links, and audit history with current data freshness.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show the draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Keep locally known state visible with a clear stale timestamp and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow read-only cached views and queue low-risk user notes locally if configured; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and route to access request when policy allows.',
      error: 'Show recoverable error details, retry, contact support, and preserve unsaved user input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, or missing source links remain.'
    ]),
    primaryActions: Object.freeze([
      'claim task',
      'assign task',
      'change priority',
      'add note',
      'request evidence',
      'complete task',
      'escalate overdue item'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify filter, queue, detail drawer, bulk action, and escalation zones appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
    ])
  }),
  'M07-S04': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S04',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#AURA-PreVisit-primary-workflows'
    ]),
    requiredLayoutZones: Object.freeze([
      'Sticky context header with tenant, site, date/session, role, data freshness, and global critical alerts.',
      'Metric tile row summarizing volume, risk, SLA breach, unresolved blockers, and integration health.',
      'Main operational board with prioritized rows/cards and drill-down drawers.',
      'Right-side CopilotSidecar for explanation, draft huddle notes, or recommended next actions.',
      'Bottom audit/event stream showing last high-impact changes.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'Readiness lock console rows must preserve current state, owner, next action, blockers, source evidence, audit trail, and available commands as future source-specified metadata.',
      'Day-before readiness lock classifies visits as green, yellow, red, or black and routes unresolved issues to named owners before the morning huddle; this scaffold records that rule only and does not classify or route visits.',
      'Readiness lock snapshots are source-specified for 24 hours before, huddle, check-in, rooming, NP entry, checkout, and claim readiness; this scaffold does not persist snapshots.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain why no items exist and offer the safest next action, such as clear filters, create draft, or open configuration.',
      ready: 'Show all permitted primary actions, filters, source links, and audit history with current data freshness.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show the draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Keep locally known state visible with a clear stale timestamp and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow read-only cached views and queue low-risk user notes locally if configured; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and route to access request when policy allows.',
      error: 'Show recoverable error details, retry, contact support, and preserve unsaved user input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, or missing source links remain.'
    ]),
    primaryActions: Object.freeze([
      'open priority item',
      'acknowledge alert',
      'drill into metric',
      'assign owner',
      'create huddle item',
      'export permitted summary'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify required layout zones and components appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk actions remain disabled.'
    ])
  }),
  'M07-S05': Object.freeze({
    sourceStatus: 'source-specified-static-detail',
    productBehaviorImplemented: false,
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M07-S05',
      'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md#NP-Handoff-Composer'
    ]),
    requiredLayoutZones: Object.freeze([
      'Left stepper or section rail listing configuration sections, validation state, draft/published status, and dependencies.',
      'Central authoring canvas with form controls, rule blocks, field mappings, templates, or content fragments.',
      'Right validation panel with errors, warnings, simulation results, and impact preview.',
      'Version history and diff viewer available before publish.',
      'Publish/submit action panel with approval requirements and rollback notes.'
    ]),
    viewModelFields: Object.freeze([
      'screenContext',
      'filters',
      'summaryMetrics',
      'items',
      'selectedItem',
      'approvalContext',
      'copilotContext'
    ]),
    dataRequirements: Object.freeze([
      'NP handoff builder must preserve a concise, source-linked, staff-verified briefing with patient agenda, safety flags, RCM caveats, clinical data, quality gaps, care-management opportunities, infection status, completed tasks, and NP decisions needed as future source-specified metadata only.',
      'The handoff must distinguish staff-completed preparation from NP-required clinical decisions and attestations; this scaffold records that rule only and does not produce clinical handoff content.',
      'handoff.ready must remain blocked in future behavior when critical source links, owner resolution, infection-control block, payer notice, or safety escalation remains unresolved without approved exception; this scaffold does not emit events.'
    ]),
    stateBehavior: Object.freeze({
      loading: 'Render skeletons for header, filters, primary content, and detail drawer; do not show stale PHI without a stale-data banner.',
      empty: 'Explain why no items exist and offer the safest next action, such as clear filters, create draft, or open configuration.',
      ready: 'Show all permitted primary actions, filters, source links, and audit history with current data freshness.',
      'needs-review': 'Display review banner, required reviewer role, reason, due time, and blocked actions until review completes.',
      'human-review-required': 'Show the draft action, evidence, impact, writeback target, and approval panel; disable finalization until approval.',
      'integration-stale': 'Keep locally known state visible with a clear stale timestamp and prevent high-risk writeback until refreshed or exception-approved.',
      'offline-degraded': 'Allow read-only cached views and queue low-risk user notes locally if configured; block irreversible actions.',
      'permission-denied': 'Show a non-PHI denial message, missing permission category, and route to access request when policy allows.',
      error: 'Show recoverable error details, retry, contact support, and preserve unsaved user input where safe.'
    }),
    guardrails: Object.freeze([
      'Do not allow mutation when required permission or ABAC context is missing.',
      'Require reason code for future save/send/approve actions affecting clinical, billing, infection-control, privacy, patient communication, or writeback.',
      'Show freshness, source system, and stale/conflict indicators for future integration data.',
      'Keep critical actions disabled until evidence, owner, due time, and review state are complete.',
      'Do not render NP-ready complete or publish handoff.ready while unresolved black-stop criteria, safety flags, infection-control blocks, payer notice blocks, missing source links, owner resolution gaps, or safety escalations remain without approved exception.',
      'AI handoff content must remain draft support with source links, confidence, and staff verification before any future handoff insertion or writeback.'
    ]),
    primaryActions: Object.freeze([
      'create draft',
      'save draft',
      'validate configuration',
      'simulate impact',
      'request approval',
      'publish approved version',
      'view diff'
    ]),
    uiTestCases: Object.freeze([
      'Render authorized static shell and verify stepper, authoring canvas, validation panel, diff viewer, and publish approval zones appear.',
      'Render permission-denied state and verify it contains no PHI.',
      'Simulate stale integration state as static shell metadata and verify high-risk publish actions remain disabled.'
    ])
  })
});

const m07Screens = screens
  .filter((screen) => preVisitScreenIds.includes(screen.screenId))
  .sort((left, right) => preVisitScreenIds.indexOf(left.screenId) - preVisitScreenIds.indexOf(right.screenId));

const m07RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M07').map((route) => [route.screenId, route]));
const m07Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M07'));
const m07Events = Object.freeze(events.filter((event) => event.moduleId === 'M07'));
const m07Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M07' || /^aura\.m07_/u.test(table.name))
);
const m07RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M07'));
const m07Tests = Object.freeze(getTestsForModule('M07'));
const m07BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M07'));
const m07SyntheticScenarios = Object.freeze(getScenariosForModule('M07').map((scenario) => scenario.scenarioId));

function shellStatesFor(screen) {
  return Object.freeze(
    preVisitStateKeys.map((stateKey) =>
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
    moduleId: 'M07',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m07Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m07Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m07Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m07RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m07Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m07BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Component_Registry_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m07RoutesByScreen.get(screen.screenId);

  return Object.freeze({
    moduleId: 'M07',
    moduleName: getModule('M07')?.name,
    screenId: screen.screenId,
    screenName: screen.screenName,
    route: route?.route,
    archetype: screen.archetype,
    primaryUsers: Object.freeze([...(screen.primaryUsers ?? [])]),
    layoutZones: Object.freeze([...(screen.layoutZones ?? [])]),
    componentNames: componentNamesByArchetype[screen.archetype] ?? Object.freeze(['AppShell', 'ContextHeader']),
    viewEntities: Object.freeze([...(screen.viewEntities ?? [])]),
    apiDependencies: Object.freeze([...(screen.apiDependencies ?? [])]),
    eventNames: Object.freeze([...(screen.eventNames ?? [])]),
    validationRules: Object.freeze([...(screen.validationRules ?? [])]),
    states: shellStatesFor(screen),
    detailBlueprint: preVisitScreenDetailBlueprintsById[screen.screenId],
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions: Object.freeze([...(screen.primaryActions ?? [])]),
      allActionsDisabled: true,
      noMutationHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      liveIntegrationReads: false,
      liveIntegrationWrites: false,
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
    syntheticScenarioIds: m07SyntheticScenarios,
    safety: preVisitShellSafety
  });
}

export const preVisitScreenShells = Object.freeze(m07Screens.map(toShell));
export const preVisitShellsByScreenId = Object.freeze(
  Object.fromEntries(preVisitScreenShells.map((shell) => [shell.screenId, shell]))
);
export const preVisitShellsByRoute = Object.freeze(
  Object.fromEntries(preVisitScreenShells.map((shell) => [shell.route, shell]))
);

export const preVisitRuntimeRoutes = Object.freeze(
  preVisitScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      emitsEvents: false,
      performsDatabaseAccess: false,
      performsWorkflowRouting: false,
      performsWriteback: false
    })
  )
);

export const preVisitRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(preVisitRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const preVisitShellCatalog = Object.freeze({
  module: getModule('M07'),
  screens: preVisitScreenShells,
  routes: Object.freeze(preVisitScreenShells.map((shell) => shell.route)),
  operations: m07Operations,
  events: m07Events,
  databaseObjects: m07Tables,
  rbacGrants: m07RbacGrants,
  tests: m07Tests,
  syntheticScenarioIds: m07SyntheticScenarios,
  safety: preVisitShellSafety
});

export function getPreVisitScreenShell(screenId) {
  return preVisitShellsByScreenId[screenId];
}

export function getPreVisitRouteShell(routePath) {
  return preVisitShellsByRoute[routePath];
}

export function getPreVisitRouteShellBySlug(screenSlug) {
  const runtimeRoute = preVisitRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getPreVisitRouteShell(runtimeRoute.route);
}

export function getPreVisitShellsForState(stateKey) {
  if (!preVisitStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(preVisitScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderPreVisitShell(screenId, options = {}) {
  const shell = getPreVisitScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!preVisitStateKeys.includes(stateKey)) return undefined;

  const stateLabel = stateKey.replaceAll('-', ' ');
  const routeItems = preVisitScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M07" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M07 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M07 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    `<p>${escapeHtml(stateLabel)} shell state. Product behavior is not implemented.</p>`,
    '<p>All actions are disabled until source-backed implementation, RBAC enforcement, audit logging, and healthcare-safety tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validatePreVisitShellCatalog() {
  const missingScreens = preVisitScreenIds.filter((screenId) => !preVisitShellsByScreenId[screenId]);
  const missingRoutes = preVisitScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = preVisitScreenShells
    .filter((shell) => !preVisitStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = preVisitScreenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      preVisitShellSafety.productBehaviorImplemented === false &&
      preVisitShellSafety.runtimeShellImplemented === true &&
      preVisitShellSafety.nextRuntimeAdded === true &&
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

export default preVisitShellCatalog;
