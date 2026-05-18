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

export const adminStudioShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  containsSecrets: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  performsValidation: false,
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
  persistsAuditLog: false,
  emitsEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  overridesInfectionControl: false,
  performsAiBehavior: false
});

export const adminStudioStaticBoundary = Object.freeze({
  moduleId: 'M00',
  sourceStatus: 'source-specified-static-admin-studio-shell',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  tenantCreationEnabled: false,
  siteCreationEnabled: false,
  serviceLineCreationEnabled: false,
  carePodCreationEnabled: false,
  featureFlagMutationEnabled: false,
  configurationPublishEnabled: false,
  policyApprovalEnabled: false,
  roleBundleMutationEnabled: false,
  environmentReadinessMutationEnabled: false,
  auditPersistenceEnabled: false,
  eventEmissionEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M00',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M00',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M00',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M00',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M00',
    'docs/generated/build-ledger.md'
  ])
});

export const adminStudioStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'validation-blocked',
  'feature-flag-disabled',
  'configuration-drift',
  'policy-approval-required',
  'environment-not-ready',
  'permission-denied',
  'error'
]);

export const adminStudioScreenIds = Object.freeze(['M00-S01', 'M00-S02', 'M00-S03', 'M00-S04', 'M00-S05']);

const componentNamesByArchetype = Object.freeze({
  authoring: Object.freeze([
    'AppShell',
    'ContextHeader',
    'Stepper',
    'ValidationPanel',
    'DiffViewer',
    'PublishApprovalPanel',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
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
    'DiffViewer',
    'DetailDrawer',
    'SourceProvenanceChip',
    'StopLogicBanner',
    'TelemetryBoundary'
  ]),
  'work-queue': Object.freeze([
    'AppShell',
    'ContextHeader',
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
  authoring: Object.freeze([
    'Left stepper listing tenant, site, service-line, care-pod, feature-flag, policy, configuration, and role-bundle setup sections as static metadata.',
    'Central authoring canvas with source-trace placeholders for required configuration fields and approval dependencies.',
    'Right validation panel with disabled validation, diff, rollback-note, and publish-approval placeholders.',
    'Version history and diff viewer placeholders for source-backed future policy/configuration comparisons.',
    'Disabled publish panel that cannot create tenants, publish profiles, approve policy versions, update role bundles, emit events, persist audit, or write back.'
  ]),
  'operational-screen': Object.freeze([
    'Context header with tenant, site, environment, module, source freshness, feature-flag state, policy state, and disabled-runtime status.',
    'Operational board showing tenant, site, service-line, care-pod, feature-flag, configuration-profile, policy-version, and role-bundle metadata as static source objects only.',
    'Detail drawer placeholder for source links, validation messages, ownership, review state, and future audit requirements.',
    'Disabled action panel for validate, approve, publish, enable flag, update bundle, and rollback controls.',
    'Safety banner showing configuration, policy, RBAC, audit, workflow, writeback, integration, and patient-facing behavior are disabled.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with selected configuration or policy artifact, source freshness, generated-contract version, and drift status placeholders.',
    'Read-only diff canvas for configuration profile, policy version, role bundle, feature flag, tenant, site, service line, and care pod metadata.',
    'Layer and filter controls for artifact type, source artifact, module, site, service line, and review state rendered as static selectors only.',
    'Evidence drawer with source provenance, related backlog IDs, related test refs, and future review requirements.',
    'Export, approve, publish, rollback, and writeback controls rendered disabled until explicit RBAC, audit, and safety tests exist.'
  ]),
  'work-queue': Object.freeze([
    'Filter bar for tenant, site, environment, owner, status, module, policy state, feature-flag state, source freshness, and review requirement.',
    'Queue board for environment readiness metadata with saved views, SLA placeholders, owner placeholders, and blocked-action indicators.',
    'Detail drawer with source evidence, configuration basis, future reviewer action, audit placeholder, and disabled commands.',
    'Bulk action toolbar rendered disabled until RBAC, ABAC, audit reason, validation, and approval behavior are implemented.',
    'Escalation panel for human-review ownership and due-time metadata only.'
  ])
});

const actionsByArchetype = Object.freeze({
  authoring: Object.freeze([
    'create tenant draft',
    'validate setup draft',
    'open configuration diff',
    'request policy approval',
    'publish approved profile',
    'save audit note'
  ]),
  'operational-screen': Object.freeze([
    'open source metadata',
    'validate configuration',
    'request admin review',
    'enable feature flag',
    'approve policy version',
    'save audit note'
  ]),
  'analysis-viewer': Object.freeze([
    'filter metadata',
    'open source diff',
    'compare policy version',
    'inspect role bundle',
    'request configuration review',
    'export permitted metadata'
  ]),
  'work-queue': Object.freeze([
    'claim readiness item',
    'assign owner',
    'request evidence',
    'escalate blocked environment',
    'mark readiness complete',
    'save audit note'
  ])
});

const adminStudioStateBehavior = Object.freeze({
  loading: 'Render skeletons for source-trace metadata only; do not show stale configuration, secrets, PHI, or runtime logs.',
  empty: 'Explain that no source-backed Admin Studio runtime metadata is available; keep all runtime actions disabled.',
  ready: 'Show static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.',
  'needs-review': 'Display required reviewer role, source artifact, reason, due time, and blocked runtime actions.',
  'human-review-required': 'Show future review placeholders and disabled approval controls without persisting audit, mutating configuration, or emitting events.',
  'validation-blocked': 'Show validation-blocked metadata without running validation or deciding configuration correctness.',
  'feature-flag-disabled': 'Show feature-flag disabled metadata without changing flags or enabling gated behavior.',
  'configuration-drift': 'Show configuration drift status as metadata only; do not generate, publish, rollback, or apply configuration.',
  'policy-approval-required': 'Show policy approval requirement metadata without approving, publishing, enforcing, or applying policy.',
  'environment-not-ready': 'Show environment readiness blockers as metadata only; do not mark readiness complete or trigger operational workflows.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no policy payload, secret, or runtime data.',
  error: 'Show recoverable error details and support guidance without revealing payload values, secrets, PHI, financial text, clinical text, or AI output.'
});

const adminStudioGuardrails = Object.freeze([
  'Do not create tenants, sites, service lines, care pods, feature flags, configuration profiles, policy versions, or role bundles from this shell.',
  'Do not enable or disable feature flags, publish configuration profiles, approve policy versions, update role bundles, mark environment readiness complete, persist audit records, or emit events from this shell.',
  'Do not call M00 OpenAPI endpoints, identity providers, cloud services, databases, audit services, workflow engines, event buses, EHR/PM systems, payer systems, SMS systems, RTLS systems, model gateways, or external integrations from this shell.',
  'Do not implement RBAC enforcement, ABAC decisions, tenant isolation decisions, approval decisions, writeback, telemetry emission, persistence, authorization behavior, or feature enablement in this static shell.',
  'Do not infer whether a configuration profile, policy version, feature flag, role bundle, tenant, site, service line, or care pod is clinically safe, billable, compliant, ready, or approved.',
  'Do not enable clinical, billing, coding, medical-necessity, order, denial, infection-control, patient-message, payer, EHR, PM, RTLS, AI, or governed-tool side effects.',
  'Future Admin Studio runtime work must define tenant isolation, RBAC/ABAC permissions, audit payload policy, approval requirements, rollback rules, feature-flag safety gates, policy-version semantics, and tests before implementation.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'sourceTrace',
  'configurationFilters',
  'configurationRows',
  'selectedConfigurationArtifact',
  'disabledActionContext',
  'reviewContext',
  'safetyBoundary'
]);

const dataRequirements = Object.freeze([
  'Admin Studio shell metadata is limited to Tenant, Site, ServiceLine, CarePod, FeatureFlag, ConfigurationProfile, PolicyVersion, and RoleBundle source entities.',
  'Future tenant, site, service-line, care-pod, feature-flag, configuration-profile, policy-version, and role-bundle behavior must show owner, scope, source, approval, rollback, tenant isolation, RBAC/ABAC, and audit context only when source-backed.',
  'Future feature flags must never enable Level 5/autopilot, clinical, billing, infection-control, AI, writeback, patient communication, or integration behavior without explicit source-backed approvals and disabled-by-default safety tests.',
  'Future policy and configuration publishing must define validation, diff, approval, rollback, audit, and failure handling before any runtime action exists.',
  'This shell does not call APIs, create tenants, create sites, create care pods, change feature flags, publish configuration, approve policies, update role bundles, persist audit records, emit events, route workflows, or write back.'
]);

const adminStudioScreens = screens
  .filter((screen) => adminStudioScreenIds.includes(screen.screenId))
  .sort((left, right) => adminStudioScreenIds.indexOf(left.screenId) - adminStudioScreenIds.indexOf(right.screenId));

const m00RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M00').map((route) => [route.screenId, route]));
const m00Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M00'));
const m00Events = Object.freeze(events.filter((event) => event.moduleId === 'M00'));
const m00Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M00' || /^aura\.m00_/u.test(table.name))
);
const m00RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M00'));
const m00Tests = Object.freeze(getTestsForModule('M00'));
const m00BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M00'));
const m00SyntheticScenarios = Object.freeze(getScenariosForModule('M00').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    adminStudioStateKeys.map((stateKey) =>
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
    moduleId: 'M00',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m00Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m00Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m00Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m00RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m00Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m00BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M00',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M00',
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M00',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M00',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M00',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m00RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M00',
    moduleName: getModule('M00')?.name,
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
      sourceStatus: 'source-specified-static-admin-studio-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: adminStudioStateBehavior,
      guardrails: adminStudioGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for a static source-trace shell and verify required layout zones and components appear.`,
        `Render ${route?.route} for permission-denied and policy-approval-required static states and verify no PHI, secrets, policy payloads, or runtime values appear.`,
        'Simulate validation-blocked, feature-flag-disabled, configuration-drift, and environment-not-ready states as metadata and verify tenant creation, feature-flag mutation, configuration publishing, policy approval, role-bundle updates, audit persistence, event emission, workflow routing, and writeback remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noTenantHandlers: true,
      noFeatureFlagHandlers: true,
      noPolicyApprovalHandlers: true,
      noRoleBundleHandlers: true,
      noConfigurationPublishHandlers: true,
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
    syntheticScenarioIds: m00SyntheticScenarios,
    staticBoundary: adminStudioStaticBoundary,
    safety: adminStudioShellSafety
  });
}

export const adminStudioScreenShells = Object.freeze(adminStudioScreens.map(toShell));
export const adminStudioShellsByScreenId = Object.freeze(
  Object.fromEntries(adminStudioScreenShells.map((shell) => [shell.screenId, shell]))
);
export const adminStudioShellsByRoute = Object.freeze(
  Object.fromEntries(adminStudioScreenShells.map((shell) => [shell.route, shell]))
);

export const adminStudioRuntimeRoutes = Object.freeze(
  adminStudioScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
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
      persistsAuditLog: false,
      emitsEvents: false,
      performsDatabaseAccess: false,
      performsWorkflowRouting: false,
      performsWriteback: false,
      callsExternalIntegrations: false,
      sendsPatientCommunications: false
    })
  )
);

export const adminStudioRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(adminStudioRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const adminStudioShellCatalog = Object.freeze({
  module: getModule('M00'),
  screens: adminStudioScreenShells,
  routes: Object.freeze(adminStudioScreenShells.map((shell) => shell.route)),
  operations: m00Operations,
  events: m00Events,
  databaseObjects: m00Tables,
  rbacGrants: m00RbacGrants,
  tests: m00Tests,
  backlogItems: m00BacklogItems,
  syntheticScenarioIds: m00SyntheticScenarios,
  staticBoundary: adminStudioStaticBoundary,
  safety: adminStudioShellSafety
});

export function getAdminStudioScreenShell(screenId) {
  return adminStudioShellsByScreenId[screenId];
}

export function getAdminStudioRouteShell(routePath) {
  return adminStudioShellsByRoute[routePath];
}

export function getAdminStudioRouteShellBySlug(screenSlug) {
  const runtimeRoute = adminStudioRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getAdminStudioRouteShell(runtimeRoute.route);
}

export function getAdminStudioShellsForState(stateKey) {
  if (!adminStudioStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(adminStudioScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderAdminStudioShell(screenId, options = {}) {
  const shell = getAdminStudioScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!adminStudioStateKeys.includes(stateKey)) return undefined;

  const routeItems = adminStudioScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M00" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M00 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M00 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static Admin Studio shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source-backed tenant isolation, RBAC/ABAC enforcement, audit persistence, validation, feature-flag safety gates, policy approval, rollback, and Admin Studio runtime tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateAdminStudioShellCatalog() {
  const missingScreens = adminStudioScreenIds.filter((screenId) => !adminStudioShellsByScreenId[screenId]);
  const missingRoutes = adminStudioScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = adminStudioScreenShells
    .filter((shell) => !adminStudioStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = adminStudioScreenShells
    .filter((shell) => !shell.actionSurface.allActionsDisabled)
    .map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      adminStudioShellSafety.productBehaviorImplemented === false &&
      adminStudioShellSafety.runtimeShellImplemented === true &&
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

export default adminStudioShellCatalog;
