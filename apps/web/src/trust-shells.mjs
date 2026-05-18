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

export const trustShellSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  runtimeAppImplemented: true,
  runtimeShellImplemented: true,
  containsPhi: false,
  containsSecrets: false,
  performsAuthentication: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  evaluatesAttributePolicies: false,
  evaluatesConsent: false,
  grantsCaregiverAccess: false,
  opensBreakGlass: false,
  closesBreakGlass: false,
  logsAuditEvents: false,
  persistsAuditLog: false,
  performsValidation: false,
  callsApi: false,
  callsEntra: false,
  mapsEntraGroups: false,
  createsUsers: false,
  createsRoles: false,
  createsPermissions: false,
  updatesRoles: false,
  updatesPermissions: false,
  createsConsentArtifacts: false,
  updatesConsentArtifacts: false,
  createsCaregiverAccess: false,
  updatesCaregiverAccess: false,
  createsBreakGlassEvents: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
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

export const trustStaticBoundary = Object.freeze({
  moduleId: 'M01',
  sourceStatus: 'source-specified-static-trust-shell',
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  authenticationEnabled: false,
  authorizationEnabled: false,
  rbacEvaluationEnabled: false,
  abacEvaluationEnabled: false,
  consentEvaluationEnabled: false,
  entraGroupMappingEnabled: false,
  accessReviewMutationEnabled: false,
  breakGlassEnabled: false,
  auditPersistenceEnabled: false,
  eventEmissionEnabled: false,
  sourceArtifacts: Object.freeze([
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M01',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M01',
    'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M01',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M01',
    'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M01',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M01',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M01',
    'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
    'docs/generated/build-ledger.md'
  ])
});

export const trustStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'identity-unverified',
  'entra-mapping-disabled',
  'access-review-required',
  'consent-redacted',
  'break-glass-disabled',
  'audit-readonly',
  'permission-denied',
  'error'
]);

export const trustScreenIds = Object.freeze(['M01-S01', 'M01-S02', 'M01-S03', 'M01-S04', 'M01-S05']);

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
  authoring: Object.freeze([
    'Left stepper listing user, role, permission, attribute-policy, consent, caregiver-access, break-glass, and audit sections as static metadata.',
    'Central authoring canvas with source-trace placeholders for role and permission structure only.',
    'Right validation panel with disabled validation, ABAC preview, consent impact, break-glass impact, and audit evidence placeholders.',
    'Read-only diff viewer for future role, permission, and attribute-policy comparisons.',
    'Disabled publish panel that cannot create users, update roles, evaluate access, approve permissions, persist audit, emit events, or call Entra.'
  ]),
  'analysis-viewer': Object.freeze([
    'Context header with tenant, site, role, module, source freshness, consent state, identity-provider state, and disabled-runtime status.',
    'Read-only analysis canvas for Entra group, role, permission, consent artifact, caregiver-access, break-glass, and audit metadata.',
    'Layer and filter controls for source artifact, module, role, policy, consent state, and review state rendered as static selectors only.',
    'Evidence drawer with source provenance, related backlog IDs, related test refs, and future review requirements.',
    'Export, approve, sync, map, revoke, and writeback controls rendered disabled until explicit RBAC, ABAC, consent, audit, and safety tests exist.'
  ]),
  'work-queue': Object.freeze([
    'Filter bar for tenant, site, role, owner, status, module, access-review state, consent state, source freshness, and review requirement.',
    'Queue board for access-review metadata with saved views, SLA placeholders, owner placeholders, and blocked-action indicators.',
    'Detail drawer with source evidence, permission basis, future reviewer action, audit placeholder, and disabled commands.',
    'Bulk action toolbar rendered disabled until RBAC, ABAC, audit reason, validation, consent, and approval behavior are implemented.',
    'Escalation panel for human-review ownership and due-time metadata only.'
  ]),
  'command-center': Object.freeze([
    'Sticky context header with tenant, site, role, identity-provider state, consent state, generated gap status, and disabled-runtime status.',
    'Metric tile row for access-review counts, denied-access metadata, break-glass placeholders, consent review status, and audit evidence status as static metadata only.',
    'Break-glass board showing future emergency-access, reviewer, reason, source, expiry, and audit fields without handlers.',
    'Right-side detail panel with source evidence, review owner, blocked actions, and future audit requirements.',
    'Bottom safety stream showing source references and disabled identity, access, audit, event, and workflow side effects.'
  ])
});

const actionsByArchetype = Object.freeze({
  authoring: Object.freeze([
    'create role draft',
    'validate permission draft',
    'preview attribute policy',
    'request access review',
    'publish approved role',
    'save audit note'
  ]),
  'analysis-viewer': Object.freeze([
    'filter metadata',
    'open source evidence',
    'compare Entra group mapping',
    'inspect consent artifact',
    'request privacy review',
    'export permitted metadata'
  ]),
  'work-queue': Object.freeze([
    'claim access review',
    'assign reviewer',
    'request evidence',
    'escalate access issue',
    'mark review complete',
    'save audit note'
  ]),
  'command-center': Object.freeze([
    'open break-glass context',
    'request emergency review',
    'inspect denied access',
    'inspect audit evidence',
    'escalate privacy issue',
    'save audit note'
  ])
});

const trustStateBehavior = Object.freeze({
  loading: 'Render skeletons for source-trace metadata only; do not show identity payloads, consent payloads, audit payloads, secrets, PHI, or runtime logs.',
  empty: 'Explain that no source-backed Trust runtime metadata is available; keep all runtime actions disabled.',
  ready: 'Show static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.',
  'needs-review': 'Display required reviewer role, source artifact, reason, due time, and blocked runtime actions.',
  'human-review-required': 'Show future review placeholders and disabled approval controls without evaluating access, persisting audit, or triggering tasks.',
  'identity-unverified': 'Show identity verification is not implemented and display only field-path or source-artifact metadata.',
  'entra-mapping-disabled': 'Show Entra mapping is unavailable without reading groups, syncing users, mapping roles, or calling identity providers.',
  'access-review-required': 'Show access-review requirement metadata without granting, revoking, denying, approving, or routing access.',
  'consent-redacted': 'Show consent artifact presence and source paths only; never render patient identifiers, authorization numbers, clinical text, or consent payload values.',
  'break-glass-disabled': 'Show break-glass workflow is disabled and cannot open, close, approve, route, persist, or audit emergency access.',
  'audit-readonly': 'Show audit evidence placeholders only; do not create, update, persist, project, or export audit records.',
  'permission-denied': 'Show a non-PHI denial message, missing permission category, and no identity, consent, audit, policy, or runtime payload content.',
  error: 'Show recoverable error details and support guidance without revealing payload values, secrets, PHI, financial text, clinical text, or AI output.'
});

const trustGuardrails = Object.freeze([
  'Do not authenticate users, authorize users, evaluate RBAC, evaluate ABAC, evaluate consent, grant caregiver access, open break-glass, close break-glass, persist audit, emit events, or call Entra from this shell.',
  'Do not create or update users, roles, permissions, attribute policies, consent artifacts, caregiver access, break-glass events, or audit logs from this shell.',
  'Do not call M01 OpenAPI endpoints, identity providers, Entra, SAML/OIDC services, cloud services, databases, audit services, workflow engines, event buses, EHR/PM systems, payer systems, SMS systems, RTLS systems, model gateways, or external integrations from this shell.',
  'Do not infer whether a role, permission, attribute policy, consent artifact, caregiver access record, break-glass event, denied access event, or audit event is valid, clinically appropriate, compliant, approved, or complete.',
  'Do not display identity payload values, consent payload values, audit payload values, policy payload values, secrets, credentials, PHI, clinical text, financial text, authorization numbers, AI output, or patient communications.',
  'Do not enable clinical, billing, coding, medical-necessity, order, denial, infection-control, patient-message, payer, EHR, PM, RTLS, AI, or governed-tool side effects.',
  'Future Trust runtime work must define tenant isolation, RBAC/ABAC semantics, consent evaluation rules, break-glass approval/audit rules, denied-action audit behavior, privacy payload policy, and tests before implementation.'
]);

const viewModelFields = Object.freeze([
  'screenContext',
  'sourceTrace',
  'trustFilters',
  'trustRows',
  'selectedTrustArtifact',
  'disabledActionContext',
  'reviewContext',
  'safetyBoundary'
]);

const dataRequirements = Object.freeze([
  'Trust shell metadata is limited to User, Role, Permission, AttributePolicy, ConsentArtifact, CaregiverAccess, BreakGlassEvent, and AuditLog source entities.',
  'Future identity and access behavior must show tenant, role, site, data scope, source, approval, consent, privacy, RBAC/ABAC, and audit context only when source-backed.',
  'Future RBAC/ABAC behavior must define denied-action audit behavior, role/permission precedence, attribute-policy evaluation, consent interaction, break-glass override rules, and tests before any runtime evaluator exists.',
  'Future consent, caregiver-access, and break-glass behavior must define payload redaction, human review, expiry, revocation, audit, and failure handling before any runtime action exists.',
  'This shell does not call APIs, authenticate users, authorize users, map Entra groups, evaluate RBAC/ABAC, evaluate consent, grant caregiver access, open break-glass, persist audit records, emit events, route workflows, or write back.'
]);

const trustScreens = screens
  .filter((screen) => trustScreenIds.includes(screen.screenId))
  .sort((left, right) => trustScreenIds.indexOf(left.screenId) - trustScreenIds.indexOf(right.screenId));

const m01RoutesByScreen = new Map(routes.filter((route) => route.moduleId === 'M01').map((route) => [route.screenId, route]));
const m01Operations = Object.freeze(operations.filter((operation) => operation.moduleId === 'M01'));
const m01Events = Object.freeze(events.filter((event) => event.moduleId === 'M01'));
const m01Tables = Object.freeze(
  databaseObjects.tables.filter((table) => table.moduleId === 'M01' || /^aura\.m01_/u.test(table.name))
);
const m01RbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === 'M01'));
const m01Tests = Object.freeze(getTestsForModule('M01'));
const m01BacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === 'M01'));
const m01SyntheticScenarios = Object.freeze(getScenariosForModule('M01').map((scenario) => scenario.scenarioId));

function shellStatesFor() {
  return Object.freeze(
    trustStateKeys.map((stateKey) =>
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
    moduleId: 'M01',
    screenId: screen.screenId,
    route: route?.route,
    operationIds: Object.freeze(m01Operations.map((operation) => operation.operationId)),
    eventNames: Object.freeze(m01Events.map((event) => event.eventName)),
    databaseObjects: Object.freeze(m01Tables.map((table) => table.name)),
    rbacRoles: Object.freeze(m01RbacGrants.map((grant) => grant.role)),
    testRefs: Object.freeze(m01Tests.map((testRef) => testRef.testRef)),
    backlogIds: Object.freeze(m01BacklogItems.map((item) => item.backlogId)),
    sourceArtifacts: Object.freeze([
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Front_End_Elements_Extreme_Detail_Specification_v6_1.md#M01',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json#M01',
      'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml#M01',
      'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#M01',
      'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json#M01',
      'docs/specs/v6_1/AURA_ClinicOS_RBAC_Matrix_v6_1.csv',
      'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
      'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json'
    ])
  });
}

function toShell(screen) {
  const route = m01RoutesByScreen.get(screen.screenId);
  const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);

  return Object.freeze({
    moduleId: 'M01',
    moduleName: getModule('M01')?.name,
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
      sourceStatus: 'source-specified-static-trust-shell',
      productBehaviorImplemented: false,
      sourceArtifacts: sourceTraceFor(screen, route).sourceArtifacts,
      requiredLayoutZones: layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]),
      viewModelFields,
      dataRequirements,
      stateBehavior: trustStateBehavior,
      guardrails: trustGuardrails,
      primaryActions,
      uiTestCases: Object.freeze([
        `Render ${route?.route} for a static source-trace shell and verify required layout zones and components appear.`,
        `Render ${route?.route} for permission-denied, consent-redacted, break-glass-disabled, and audit-readonly states and verify no PHI, secrets, identity payloads, consent payloads, audit payloads, or runtime values appear.`,
        'Simulate identity-unverified, entra-mapping-disabled, access-review-required, and human-review-required states as metadata and verify authentication, authorization, RBAC/ABAC evaluation, consent evaluation, break-glass, audit persistence, event emission, workflow routing, and writeback remain disabled.'
      ])
    }),
    acceptanceCriteria: Object.freeze([...(screen.acceptanceCriteria ?? [])]),
    actionSurface: Object.freeze({
      primaryActions,
      allActionsDisabled: true,
      noMutationHandlers: true,
      noAuthenticationHandlers: true,
      noAuthorizationHandlers: true,
      noRbacEvaluationHandlers: true,
      noAbacEvaluationHandlers: true,
      noConsentEvaluationHandlers: true,
      noEntraHandlers: true,
      noBreakGlassHandlers: true,
      noAuditPersistenceHandlers: true,
      highRiskActionsRequireFutureHumanApproval: true,
      noRuntimeTelemetryEmission: true
    }),
    dataPolicy: Object.freeze({
      displaysSyntheticFixtureOnly: true,
      displaysPhi: false,
      displaysSecrets: false,
      displaysPayloadValues: false,
      displaysIdentityPayloadValues: false,
      displaysConsentPayloadValues: false,
      displaysAuditPayloadValues: false,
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
    syntheticScenarioIds: m01SyntheticScenarios,
    staticBoundary: trustStaticBoundary,
    safety: trustShellSafety
  });
}

export const trustScreenShells = Object.freeze(trustScreens.map(toShell));
export const trustShellsByScreenId = Object.freeze(
  Object.fromEntries(trustScreenShells.map((shell) => [shell.screenId, shell]))
);
export const trustShellsByRoute = Object.freeze(
  Object.fromEntries(trustScreenShells.map((shell) => [shell.route, shell]))
);

export const trustRuntimeRoutes = Object.freeze(
  trustScreenShells.map((shell) =>
    Object.freeze({
      moduleId: shell.moduleId,
      screenId: shell.screenId,
      screenName: shell.screenName,
      route: shell.route,
      screenSlug: shell.route.split('/').at(-1),
      productBehaviorImplemented: false,
      actionsEnabled: false,
      callsApi: false,
      callsEntra: false,
      performsAuthentication: false,
      performsAuthorization: false,
      enforcesRbac: false,
      enforcesAbac: false,
      evaluatesAttributePolicies: false,
      evaluatesConsent: false,
      grantsCaregiverAccess: false,
      opensBreakGlass: false,
      closesBreakGlass: false,
      logsAuditEvents: false,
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

export const trustRuntimeRoutesBySlug = Object.freeze(
  Object.fromEntries(trustRuntimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute]))
);

export const trustShellCatalog = Object.freeze({
  module: getModule('M01'),
  screens: trustScreenShells,
  routes: Object.freeze(trustScreenShells.map((shell) => shell.route)),
  operations: m01Operations,
  events: m01Events,
  databaseObjects: m01Tables,
  rbacGrants: m01RbacGrants,
  tests: m01Tests,
  backlogItems: m01BacklogItems,
  syntheticScenarioIds: m01SyntheticScenarios,
  staticBoundary: trustStaticBoundary,
  safety: trustShellSafety
});

export function getTrustScreenShell(screenId) {
  return trustShellsByScreenId[screenId];
}

export function getTrustRouteShell(routePath) {
  return trustShellsByRoute[routePath];
}

export function getTrustRouteShellBySlug(screenSlug) {
  const runtimeRoute = trustRuntimeRoutesBySlug[screenSlug];
  if (!runtimeRoute) return undefined;
  return getTrustRouteShell(runtimeRoute.route);
}

export function getTrustShellsForState(stateKey) {
  if (!trustStateKeys.includes(stateKey)) return Object.freeze([]);
  return Object.freeze(trustScreenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderTrustShell(screenId, options = {}) {
  const shell = getTrustScreenShell(screenId);
  if (!shell) return undefined;

  const stateKey = options.stateKey ?? 'ready';
  if (!trustStateKeys.includes(stateKey)) return undefined;

  const routeItems = trustScreenShells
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
    `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="M01" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
    `<nav aria-label="M01 screen shells">${routeItems}</nav>`,
    `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
    `<p class="dev-trace">Module M01 / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
    `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
    '<p>Static Trust shell. Product behavior is not implemented.</p>',
    '<p>All actions are disabled until source-backed identity, RBAC/ABAC, consent, break-glass, denied-action audit, privacy payload, persistence, and runtime tests are added.</p>',
    `<ul aria-label="Required shell states">${stateItems}</ul>`,
    `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
    '</section>',
    '</main>'
  ].join('');
}

export function validateTrustShellCatalog() {
  const missingScreens = trustScreenIds.filter((screenId) => !trustShellsByScreenId[screenId]);
  const missingRoutes = trustScreenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
  const shellsMissingStates = trustScreenShells
    .filter((shell) => !trustStateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
    .map((shell) => shell.screenId);
  const shellsWithEnabledActions = trustScreenShells
    .filter((shell) => !shell.actionSurface.allActionsDisabled)
    .map((shell) => shell.screenId);

  return Object.freeze({
    ok:
      contracts.sourceHealth.generatedSpecGaps === 0 &&
      syntheticFixtureSafety.productBehaviorImplemented === false &&
      trustShellSafety.productBehaviorImplemented === false &&
      trustShellSafety.runtimeShellImplemented === true &&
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

export default trustShellCatalog;
