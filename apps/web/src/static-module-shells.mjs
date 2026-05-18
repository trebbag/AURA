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
import { getScenariosForModule } from '../../../packages/test-fixtures/src/index.mjs';

const commonStateKeys = Object.freeze([
  'loading',
  'empty',
  'ready',
  'needs-review',
  'human-review-required',
  'validation-blocked',
  'source-stale',
  'future-runtime-blocked',
  'permission-denied',
  'error'
]);

const componentNamesByArchetype = Object.freeze({
  authoring: Object.freeze([
    'AppShell',
    'ContextHeader',
    'Stepper',
    'ValidationPanel',
    'DiffViewer',
    'PublishApprovalPanel',
    'SourceProvenanceChip',
    'StopLogicBanner'
  ]),
  'command-center': Object.freeze([
    'AppShell',
    'ContextHeader',
    'CommandCenterGrid',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'SourceProvenanceChip',
    'StopLogicBanner'
  ]),
  'operational-screen': Object.freeze([
    'AppShell',
    'ContextHeader',
    'WorkQueueBoard',
    'DetailDrawer',
    'ActionPanel',
    'AuditTrail',
    'SourceProvenanceChip',
    'StopLogicBanner'
  ]),
  'analysis-viewer': Object.freeze([
    'AppShell',
    'ContextHeader',
    'FilterBar',
    'SavedViewSelector',
    'DetailDrawer',
    'SourceProvenanceChip',
    'StopLogicBanner'
  ]),
  'focused-panel': Object.freeze([
    'AppShell',
    'ContextHeader',
    'DetailDrawer',
    'ActionPanel',
    'SourceProvenanceChip',
    'StopLogicBanner'
  ]),
  simulation: Object.freeze([
    'AppShell',
    'ContextHeader',
    'ScenarioPanel',
    'SimulationCanvas',
    'ValidationPanel',
    'SourceProvenanceChip',
    'StopLogicBanner'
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
    'StopLogicBanner'
  ])
});

const layoutZonesByArchetype = Object.freeze({
  authoring: Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Authoring canvas with source-backed fields rendered as metadata placeholders only.',
    'Validation panel with disabled future validation, approval, and publish actions.',
    'Evidence panel listing OpenAPI operation IDs, canonical events, RBAC rows, test references, and backlog IDs.',
    'Disabled action surface showing no API calls, persistence, event emission, workflow routing, writeback, or product behavior.'
  ]),
  'command-center': Object.freeze([
    'Source-trace command header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Command grid rendered from source-backed metadata labels only.',
    'Static queue or signal panel for future owner, status, escalation, and review labels.',
    'Evidence drawer listing operation IDs, events, RBAC rows, test references, and backlog IDs.',
    'Disabled command surface showing no API calls, persistence, event emission, workflow routing, writeback, external integration, or product behavior.'
  ]),
  'operational-screen': Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Operational metadata board for source-backed entities and future workflow states only.',
    'Detail drawer placeholder for source references, review requirement, and future audit evidence labels.',
    'Disabled action panel for future operational commands.',
    'Safety boundary banner showing all runtime side effects and product behavior remain disabled.'
  ]),
  'analysis-viewer': Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Read-only analysis canvas for source-backed metadata only.',
    'Static filter controls for future module, route, source, owner, and review-state labels.',
    'Evidence drawer listing operation IDs, events, RBAC rows, test references, and backlog IDs.',
    'Disabled export, workflow, writeback, integration, and governed-action controls.'
  ]),
  'focused-panel': Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Focused static panel for one source-backed workflow area.',
    'Evidence drawer listing source links and future review requirements.',
    'Disabled action panel for future commands.',
    'Safety boundary banner showing no side effects are enabled.'
  ]),
  simulation: Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Simulation canvas rendered as static planning metadata only.',
    'Scenario controls that do not calculate, optimize, persist, or route workflow state.',
    'Evidence panel listing source IDs and future test references.',
    'Disabled run, save, publish, workflow, integration, and writeback controls.'
  ]),
  'work-queue': Object.freeze([
    'Source-trace header with module, screen, route, generated contract version, and disabled-runtime status.',
    'Queue board rendered from source metadata labels only.',
    'Detail drawer placeholder for future owner, due-time, escalation, and audit evidence labels.',
    'Bulk action toolbar rendered disabled until future RBAC, audit, validation, and workflow rules exist.',
    'Safety boundary banner showing no API calls, persistence, events, routing, writeback, or product behavior.'
  ])
});

const actionsByArchetype = Object.freeze({
  authoring: Object.freeze(['open source draft', 'validate draft', 'request review', 'publish draft', 'save audit note']),
  'command-center': Object.freeze(['open command context', 'request review', 'approve intervention', 'publish update', 'save audit note']),
  'operational-screen': Object.freeze(['open source metadata', 'validate metadata', 'request review', 'apply decision', 'save audit note']),
  'analysis-viewer': Object.freeze(['filter metadata', 'inspect source evidence', 'compare source state', 'request review', 'export metadata']),
  'focused-panel': Object.freeze(['open source metadata', 'request review', 'apply update', 'save audit note']),
  simulation: Object.freeze(['run simulation', 'compare scenario', 'request review', 'publish template', 'save audit note']),
  'work-queue': Object.freeze(['claim item', 'assign owner', 'request evidence', 'escalate item', 'mark complete'])
});

function freezeArray(value) {
  return Object.freeze([...(value ?? [])]);
}

function freezeObject(value) {
  return Object.freeze({ ...value });
}

function stateBehaviorFor(moduleLabel) {
  return Object.freeze({
    loading: `Render ${moduleLabel} source-trace skeletons only; do not fetch runtime data or show stale payload values.`,
    empty: `Show that no source-backed ${moduleLabel} static metadata is available and keep all actions disabled.`,
    ready: `Show ${moduleLabel} static source metadata, source references, disabled controls, and explicit non-runtime boundary messaging.`,
    'needs-review': 'Display future reviewer role, source artifact, reason label, and blocked runtime actions.',
    'human-review-required': 'Show future review placeholders and disabled approval controls without persisting audit or emitting events.',
    'validation-blocked': 'Show validation-blocked metadata without running validation or deciding correctness.',
    'source-stale': 'Show source-stale metadata without refreshing integrations, calling APIs, or mutating records.',
    'future-runtime-blocked': 'Show activation prerequisites for future runtime work without enabling handlers, clients, events, audit, workflow, or writeback.',
    'permission-denied': 'Show a non-PHI denial label and missing permission category without evaluating authorization.',
    error: 'Show recoverable error labels without revealing payload values, secrets, PHI, financial text, clinical text, coordinates, or AI output.'
  });
}

function createSafety(config) {
  const disabledSpecificFlags = Object.fromEntries(config.disabledSafetyFlags.map((flag) => [flag, false]));

  return freezeObject({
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
    performsAiBehavior: false,
    ...disabledSpecificFlags
  });
}

function createStateEntries(stateKeys) {
  return Object.freeze(
    stateKeys.map((stateKey) =>
      Object.freeze({
        stateKey,
        requiredBySpec: true,
        shellOnly: true,
        productBehaviorImplemented: false
      })
    )
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function createStaticModuleShellContract(config) {
  const stateKeys = freezeArray(config.stateKeys ?? commonStateKeys);
  const module = getModule(config.moduleId);
  const moduleName = module?.name ?? module?.moduleName ?? config.moduleLabel;
  const safety = createSafety(config);
  const sourceArtifacts = freezeArray(config.sourceArtifacts);
  const staticBoundary = freezeObject({
    moduleId: config.moduleId,
    sourceStatus: config.sourceStatus,
    syntheticDataOnly: true,
    productBehaviorImplemented: false,
    routeImplementationEnabled: true,
    apiCallsEnabled: false,
    eventEmissionEnabled: false,
    auditPersistenceEnabled: false,
    rbacEnforcementEnabled: false,
    workflowRoutingEnabled: false,
    databaseAccessEnabled: false,
    writebackEnabled: false,
    productRuntimeEnabled: false,
    sourceArtifacts
  });
  const screenIds = freezeArray(config.screenIds);
  const moduleScreens = Object.freeze(
    screens
      .filter((screen) => screenIds.includes(screen.screenId))
      .sort((left, right) => screenIds.indexOf(left.screenId) - screenIds.indexOf(right.screenId))
  );
  const routesByScreen = new Map(routes.filter((route) => route.moduleId === config.moduleId).map((route) => [route.screenId, route]));
  const moduleOperations = Object.freeze(operations.filter((operation) => operation.moduleId === config.moduleId));
  const moduleEvents = Object.freeze(events.filter((event) => event.moduleId === config.moduleId));
  const moduleTables = Object.freeze(
    databaseObjects.tables.filter((table) => table.moduleId === config.moduleId || config.tableNamePattern.test(table.name))
  );
  const moduleRbacGrants = Object.freeze(rbacGrants.filter((grant) => grant.moduleId === config.moduleId));
  const moduleTests = Object.freeze(getTestsForModule(config.moduleId));
  const moduleBacklogItems = Object.freeze(backlogItems.filter((item) => item.moduleId === config.moduleId));
  const syntheticScenarioIds = Object.freeze(getScenariosForModule(config.moduleId).map((scenario) => scenario.scenarioId));
  const stateBehavior = stateBehaviorFor(config.moduleLabel);
  const guardrails = freezeArray(config.guardrails);
  const dataRequirements = freezeArray(config.dataRequirements);

  function sourceTraceFor(screen, route) {
    return freezeObject({
      moduleId: config.moduleId,
      screenId: screen.screenId,
      route: route?.route,
      operationIds: Object.freeze(moduleOperations.map((operation) => operation.operationId)),
      eventNames: Object.freeze(moduleEvents.map((event) => event.eventName)),
      databaseObjects: Object.freeze(moduleTables.map((table) => table.name)),
      rbacRoles: Object.freeze(moduleRbacGrants.map((grant) => grant.role)),
      testRefs: Object.freeze(moduleTests.map((testRef) => testRef.testRef)),
      backlogIds: Object.freeze(moduleBacklogItems.map((item) => item.backlogId)),
      sourceArtifacts
    });
  }

  function toShell(screen) {
    const route = routesByScreen.get(screen.screenId);
    const primaryActions = actionsByArchetype[screen.archetype] ?? Object.freeze([]);
    const requiredLayoutZones = layoutZonesByArchetype[screen.archetype] ?? Object.freeze([]);
    const componentNames = componentNamesByArchetype[screen.archetype] ?? Object.freeze(['AppShell', 'ContextHeader']);
    const sourceTrace = sourceTraceFor(screen, route);

    return freezeObject({
      moduleId: config.moduleId,
      moduleName,
      screenId: screen.screenId,
      screenName: screen.screenName,
      route: route?.route,
      archetype: screen.archetype,
      primaryUsers: freezeArray(screen.primaryUsers),
      requiredLayoutZones,
      componentNames,
      viewEntities: freezeArray(screen.viewEntities),
      apiDependencies: freezeArray(screen.apiDependencies),
      eventNames: freezeArray(screen.eventNames),
      validationRules: freezeArray(screen.validationRules),
      states: createStateEntries(stateKeys),
      detailBlueprint: freezeObject({
        sourceStatus: config.sourceStatus,
        productBehaviorImplemented: false,
        sourceArtifacts,
        requiredLayoutZones,
        viewModelFields: freezeArray([
          'screenContext',
          'sourceTrace',
          'staticNavigationMetadata',
          'disabledActionContext',
          'reviewContext',
          'safetyBoundary'
        ]),
        dataRequirements,
        stateBehavior,
        guardrails,
        primaryActions,
        uiTestCases: freezeArray([
          `Render ${route?.route} as a static source-detail shell and verify module, screen, route, and source IDs appear.`,
          `Render ${route?.route} for permission-denied and future-runtime-blocked static states without PHI, secrets, payload values, clinical text, billing text, AI output, coordinates, or external IDs.`,
          `Verify API calls, event emission, RBAC enforcement, audit persistence, database access, workflow routing, writeback, external integrations, patient communication, and product behavior remain disabled for ${screen.screenId}.`
        ])
      }),
      acceptanceCriteria: freezeArray(screen.acceptanceCriteria),
      actionSurface: freezeObject({
        primaryActions,
        allActionsDisabled: true,
        noMutationHandlers: true,
        noRuntimeHandlers: true,
        noApiHandlers: true,
        noApiClients: true,
        noEventHandlers: true,
        noAuditPersistenceHandlers: true,
        noRbacEnforcementHandlers: true,
        noWorkflowRoutingHandlers: true,
        noWritebackHandlers: true,
        highRiskActionsRequireFutureHumanApproval: true,
        noRuntimeTelemetryEmission: true
      }),
      dataPolicy: freezeObject({
        displaysSyntheticFixtureOnly: true,
        displaysPhi: false,
        displaysSecrets: false,
        displaysPayloadValues: false,
        displaysClinicalText: false,
        displaysBillingText: false,
        displaysAiOutput: false,
        displaysCoordinates: false,
        displaysExternalIds: false,
        liveIntegrationReads: false,
        liveIntegrationWrites: false,
        masksSensitiveListDataByDefault: true,
        staleIntegrationBannerRequired: true,
        sourceEvidenceRequiredBeforeFutureOperationalData: true
      }),
      accessibilityShell: freezeObject({
        landmarksRequired: Object.freeze(['main', 'navigation']),
        keyboardNavigationRequired: true,
        screenReaderLabelsRequired: true,
        colorIndependentStatusRequired: true,
        reducedMotionRequired: true
      }),
      sourceTrace,
      syntheticScenarioIds,
      staticBoundary,
      safety
    });
  }

  const screenShells = Object.freeze(moduleScreens.map(toShell));
  const shellsByScreenId = Object.freeze(Object.fromEntries(screenShells.map((shell) => [shell.screenId, shell])));
  const shellsByRoute = Object.freeze(Object.fromEntries(screenShells.map((shell) => [shell.route, shell])));
  const runtimeRoutes = Object.freeze(
    screenShells.map((shell) =>
      freezeObject({
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        screenName: shell.screenName,
        route: shell.route,
        screenSlug: shell.route.split('/').at(-1),
        productBehaviorImplemented: false,
        actionsEnabled: false,
        callsApi: false,
        persistsAuditLog: false,
        emitsEvents: false,
        performsDatabaseAccess: false,
        performsWorkflowRouting: false,
        performsWriteback: false,
        callsExternalIntegrations: false,
        sendsPatientCommunications: false,
        performsAuthorization: false,
        enforcesRbac: false,
        enforcesAbac: false,
        performsClinicalDecisioning: false,
        performsBillingCodingOrClaimActions: false,
        determinesMedicalNecessity: false,
        placesOrders: false,
        deniesCare: false,
        overridesInfectionControl: false,
        performsAiBehavior: false,
        ...Object.fromEntries(config.disabledSafetyFlags.map((flag) => [flag, false]))
      })
    )
  );
  const runtimeRoutesBySlug = Object.freeze(Object.fromEntries(runtimeRoutes.map((runtimeRoute) => [runtimeRoute.screenSlug, runtimeRoute])));
  const shellCatalog = freezeObject({
    module,
    screens: screenShells,
    routes: Object.freeze(screenShells.map((shell) => shell.route)),
    operations: moduleOperations,
    events: moduleEvents,
    databaseObjects: moduleTables,
    rbacGrants: moduleRbacGrants,
    tests: moduleTests,
    backlogItems: moduleBacklogItems,
    syntheticScenarioIds,
    staticBoundary,
    safety
  });

  function getScreenShell(screenId) {
    return shellsByScreenId[screenId];
  }

  function getRouteShell(routePath) {
    return shellsByRoute[routePath];
  }

  function getRouteShellBySlug(screenSlug) {
    const runtimeRoute = runtimeRoutesBySlug[screenSlug];
    if (!runtimeRoute) return undefined;
    return getRouteShell(runtimeRoute.route);
  }

  function getShellsForState(stateKey) {
    if (!stateKeys.includes(stateKey)) return Object.freeze([]);
    return Object.freeze(screenShells.filter((shell) => shell.states.some((state) => state.stateKey === stateKey)));
  }

  function renderShell(screenId, options = {}) {
    const shell = getScreenShell(screenId);
    if (!shell) return undefined;

    const stateKey = options.stateKey ?? 'ready';
    if (!stateKeys.includes(stateKey)) return undefined;

    const routeItems = screenShells
      .map((routeShell) => `<a href="${escapeHtml(routeShell.route)}" data-screen-id="${escapeHtml(routeShell.screenId)}">${escapeHtml(routeShell.screenName)}</a>`)
      .join('');
    const stateItems = shell.states.map((state) => `<li data-state="${escapeHtml(state.stateKey)}">${escapeHtml(state.stateKey)}</li>`).join('');
    const sourceItems = shell.sourceTrace.testRefs
      .slice(0, 4)
      .map((testRef) => `<li>${escapeHtml(testRef)}</li>`)
      .join('');

    return [
      `<main role="main" aria-label="${escapeHtml(shell.screenName)} shell" data-module-id="${escapeHtml(config.moduleId)}" data-screen-id="${escapeHtml(shell.screenId)}" data-route="${escapeHtml(shell.route)}" data-state="${escapeHtml(stateKey)}">`,
      `<nav aria-label="${escapeHtml(config.moduleId)} screen shells">${routeItems}</nav>`,
      `<section aria-labelledby="${escapeHtml(shell.screenId)}-title">`,
      `<p class="dev-trace">Module ${escapeHtml(config.moduleId)} / Screen ${escapeHtml(shell.screenId)} / Route ${escapeHtml(shell.route)}</p>`,
      `<h1 id="${escapeHtml(shell.screenId)}-title">${escapeHtml(shell.screenName)}</h1>`,
      `<p>Static ${escapeHtml(config.moduleLabel)} shell. Product behavior is not implemented.</p>`,
      `<p>${escapeHtml(config.disabledBehaviorSummary)}</p>`,
      `<ul aria-label="Required shell states">${stateItems}</ul>`,
      `<ul aria-label="Traceable test references">${sourceItems}</ul>`,
      '</section>',
      '</main>'
    ].join('');
  }

  function validateShellCatalog() {
    const missingScreens = screenIds.filter((screenId) => !shellsByScreenId[screenId]);
    const missingRoutes = screenShells.filter((shell) => !shell.route).map((shell) => shell.screenId);
    const shellsMissingStates = screenShells
      .filter((shell) => !stateKeys.every((stateKey) => shell.states.some((state) => state.stateKey === stateKey && state.requiredBySpec)))
      .map((shell) => shell.screenId);
    const shellsWithEnabledActions = screenShells.filter((shell) => !shell.actionSurface.allActionsDisabled).map((shell) => shell.screenId);
    const runtimeRoutesWithEnabledActions = runtimeRoutes
      .filter((runtimeRoute) => runtimeRoute.actionsEnabled !== false || runtimeRoute.productBehaviorImplemented !== false)
      .map((runtimeRoute) => runtimeRoute.route);

    return freezeObject({
      ok:
        contracts.sourceHealth.generatedSpecGaps === 0 &&
        contracts.safety.productBehaviorImplemented === false &&
        safety.productBehaviorImplemented === false &&
        screenShells.length === screenIds.length &&
        runtimeRoutes.length === screenIds.length &&
        moduleOperations.length > 0 &&
        moduleEvents.length > 0 &&
        moduleRbacGrants.length === config.expectedRbacGrantCount &&
        moduleTests.length === config.expectedTestCount &&
        missingScreens.length === 0 &&
        missingRoutes.length === 0 &&
        shellsMissingStates.length === 0 &&
        shellsWithEnabledActions.length === 0 &&
        runtimeRoutesWithEnabledActions.length === 0,
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented,
      missingScreens: Object.freeze(missingScreens),
      missingRoutes: Object.freeze(missingRoutes),
      shellsMissingStates: Object.freeze(shellsMissingStates),
      shellsWithEnabledActions: Object.freeze(shellsWithEnabledActions),
      runtimeRoutesWithEnabledActions: Object.freeze(runtimeRoutesWithEnabledActions),
      expectedRbacGrantCount: config.expectedRbacGrantCount,
      rbacGrantCount: moduleRbacGrants.length,
      expectedTestCount: config.expectedTestCount,
      testCount: moduleTests.length,
      routeStabilityKey: runtimeRoutes.map((runtimeRoute) => runtimeRoute.route).join('|')
    });
  }

  return Object.freeze({
    safety,
    staticBoundary,
    stateKeys,
    screenShells,
    shellsByScreenId,
    shellsByRoute,
    runtimeRoutes,
    runtimeRoutesBySlug,
    shellCatalog,
    getScreenShell,
    getRouteShell,
    getRouteShellBySlug,
    getShellsForState,
    renderShell,
    validateShellCatalog
  });
}
