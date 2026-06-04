import { createServer as createNodeHttpServer } from 'node:http';

import {
  buildM04SyntheticWorkflowDatabaseRepositoryReport,
  handleM04SyntheticWorkflowDatabaseRequest,
  m04SyntheticWorkflowDatabaseRepositoryPolicy,
  m04SyntheticWorkflowDatabaseRepositorySafety,
  resetM04SyntheticWorkflowDatabaseRepository,
  validateM04SyntheticWorkflowDatabaseRepository
} from '../../../packages/workflows/src/index.mjs';

const allowedHosts = Object.freeze(['127.0.0.1', 'localhost', '::1']);
const defaultHost = '127.0.0.1';
const maxBodyBytes = 2048;
const routePath = '/__aura/dev/m04/synthetic-workflow-db';
const allowedMethods = Object.freeze(['GET', 'POST', 'DELETE']);
const allowedActions = m04SyntheticWorkflowDatabaseRepositoryPolicy.allowedActions;
const allowedRequestLabels = m04SyntheticWorkflowDatabaseRepositoryPolicy.allowedRequestLabels;
const allowedRequestLabelSet = new Set(allowedRequestLabels);
const securityHeaders = Object.freeze({
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
});

export const m04DevSyntheticWorkflowDatabaseListenerSafety = Object.freeze({
  syntheticDataOnly: true,
  devOnlyWorkflowDatabaseListenerImplemented: true,
  processLocalSyntheticDatabaseHarnessExposedWhenExplicitlyStarted: true,
  usesSyntheticDatabaseHarness: true,
  startsServerOnImport: false,
  autoStartsServer: false,
  canStartDevOnlyServerWhenExplicitlyCalled: true,
  bindsOnlyLocalhost: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  performsHttpRequests: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  authorizesActions: false,
  deniesRealActions: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  liveDatabaseConnectionConfigured: false,
  externalDatabaseAccess: false,
  databaseClientConfigured: false,
  performsDatabaseAccess: false,
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  advancesWorkflowFromEvents: false,
  startsWorker: false,
  registersQueueRunner: false,
  registersScheduler: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false,
  productionBehaviorImplemented: false
});

export const m04DevSyntheticWorkflowDatabaseRouteDescriptor = Object.freeze({
  specGapId: 'SPEC_GAP-1164',
  moduleId: 'M04',
  routeId: 'm04_dev_synthetic_workflow_database',
  path: routePath,
  methods: allowedMethods,
  routeFamily: 'M04_SYNTHETIC_WORKFLOW_DB_DEV_ONLY',
  registeredOnImport: false,
  registeredWhenDevListenerExplicitlyStarted: true,
  productionRoute: false,
  cloudRoute: false,
  usesProcessLocalSyntheticStore: true,
  usesSyntheticDatabaseHarness: true,
  sourceSqlObjects: m04SyntheticWorkflowDatabaseRepositoryPolicy.sourceSqlObjects,
  responseEnvelopeFields: m04SyntheticWorkflowDatabaseRepositoryPolicy.canonicalEnvelopeFields,
  productBehaviorImplemented: false
});

export const m04DevSyntheticWorkflowDatabaseListenerPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1164',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_only_m04_synthetic_workflow_database_listener',
  listenerName: 'AURA dev-only M04 synthetic workflow database-harness listener',
  runtimeBoundary:
    'explicitly started localhost-only listener for M04 synthetic workflow/task database harness; process-local only and not production persistence or workflow routing',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'packages/workflows/src/index.mjs',
    'docs/spec-gaps/SPEC_GAP-1161-m04-workflow-db-schema-decision.md',
    'docs/spec-gaps/SPEC_GAP-1162-m04-workflow-sql-migration-decision.md',
    'docs/spec-gaps/SPEC_GAP-1163-m04-workflow-db-adapter-preview.md',
    'docs/spec-gaps/SPEC_GAP-1164-m04-dev-route-workflow-db-backed-pilot.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_assignment',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task_outcome'
  ]),
  allowedHosts,
  defaultHost,
  portPolicy: 'caller_selected_or_ephemeral',
  routeDescriptor: m04DevSyntheticWorkflowDatabaseRouteDescriptor,
  allowedRequestLabels,
  allowedActions,
  maxBodyBytes,
  securityHeaders,
  implementationAuthorizedBySpecGap: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  ...m04DevSyntheticWorkflowDatabaseListenerSafety
});

function jsonTypeLabel(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function devWorkflowDatabaseHttpError(
  code,
  fieldPath,
  expected,
  receivedValue,
  guidance = 'use M04 synthetic workflow database-harness labels only'
) {
  return Object.freeze({
    code,
    fieldPath,
    expected,
    receivedJsonType: jsonTypeLabel(receivedValue),
    guidance,
    rawValueEchoed: false
  });
}

function normalizeHost(host = defaultHost) {
  return allowedHosts.includes(host) ? host : defaultHost;
}

function normalizePort(port = 0) {
  return Number.isInteger(port) && port >= 0 && port <= 65535 ? port : 0;
}

function buildErrorEnvelope({ errors }) {
  return Object.freeze({
    requestId: 'request_label_not_provided',
    tenantId: 'synthetic_tenant_reference_site',
    data: null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'M04_SYNTHETIC_WORKFLOW_DB_DEV_ONLY',
        message: 'M04 synthetic workflow database-harness listener is dev-only and process-local'
      }),
      Object.freeze({
        code: 'M04_SYNTHETIC_WORKFLOW_DB_NO_WORKERS',
        message: 'Workflow workers, queue runners, schedulers, routing, and event advancement remain disabled'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: 'synthetic_workflow_reviewer'
    })
  });
}

function normalizeDevWorkflowDatabaseRequest(requestMetadata = {}) {
  const errors = [];
  const method = typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method';
  const path = typeof requestMetadata.path === 'string' ? requestMetadata.path : 'unknown_path';
  const body = requestMetadata.body && typeof requestMetadata.body === 'object' && !Array.isArray(requestMetadata.body) ? requestMetadata.body : {};

  if (path !== routePath) {
    errors.push(
      devWorkflowDatabaseHttpError(
        'M04_DEV_WORKFLOW_DB_ROUTE_NOT_FOUND',
        '$.path',
        routePath,
        requestMetadata.path,
        'unknown route paths are not echoed'
      )
    );
  }

  if (!allowedMethods.includes(method)) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_METHOD_NOT_ALLOWED', '$.method', allowedMethods.join('|'), requestMetadata.method));
  }

  if (requestMetadata.hasQuery === true) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_QUERY_NOT_ACCEPTED', '$.query', 'omit query strings', true));
  }

  if ((method === 'GET' || method === 'DELETE') && requestMetadata.hasBody === true) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_BODY_NOT_ACCEPTED', '$.body', 'omit bodies for GET and DELETE', true));
  }

  if (method === 'POST' && requestMetadata.bodyParseError) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_JSON_BODY_INVALID', '$.body', 'JSON object with allowed synthetic labels', true));
  }

  if (method === 'POST' && requestMetadata.bodyTooLarge === true) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_BODY_TOO_LARGE', '$.body', `<=${maxBodyBytes} bytes`, true));
  }

  if (method === 'POST' && requestMetadata.hasBody !== true) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_BODY_REQUIRED', '$.body', 'JSON object with action label', false));
  }

  if (method === 'POST' && requestMetadata.hasBody === true && (typeof requestMetadata.body !== 'object' || Array.isArray(requestMetadata.body))) {
    errors.push(devWorkflowDatabaseHttpError('M04_DEV_WORKFLOW_DB_BODY_OBJECT_REQUIRED', '$.body', 'JSON object', requestMetadata.body));
  }

  for (const key of Object.keys(body)) {
    if (!allowedRequestLabelSet.has(key)) {
      errors.push(
        devWorkflowDatabaseHttpError(
          'M04_DEV_WORKFLOW_DB_UNSUPPORTED_FIELD',
          '$.body',
          allowedRequestLabels.join('|'),
          key,
          'unsupported field names are not echoed'
        )
      );
    }
  }

  const action =
    method === 'GET'
      ? 'read_workflow_snapshot'
      : method === 'DELETE'
        ? 'reset_synthetic_workflows'
        : typeof body.action === 'string'
          ? body.action
          : 'read_workflow_snapshot';

  return Object.freeze({
    errors: Object.freeze(errors),
    request: Object.freeze({
      action,
      workflowKey: body.workflowKey,
      workflowRunKey: body.workflowRunKey,
      taskKey: body.taskKey,
      ownerRoleLabel: body.ownerRoleLabel,
      outcomeLabel: body.outcomeLabel,
      idempotencyKey: body.idempotencyKey,
      requestId: body.requestId,
      tenantLabel: body.tenantLabel,
      actorRoleLabel: body.actorRoleLabel,
      clientStateVersion: body.clientStateVersion
    })
  });
}

export function buildM04DevSyntheticWorkflowDatabaseHttpResponse(requestMetadata = {}) {
  const normalized = normalizeDevWorkflowDatabaseRequest(requestMetadata);

  if (normalized.errors.length > 0) {
    const statusCode = normalized.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_DB_ROUTE_NOT_FOUND')
      ? 404
      : normalized.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_DB_METHOD_NOT_ALLOWED')
        ? 405
        : 400;

    return Object.freeze({
      specGapId: m04DevSyntheticWorkflowDatabaseListenerPolicy.specGapId,
      ok: false,
      statusCode,
      headers: securityHeaders,
      routeId: m04DevSyntheticWorkflowDatabaseRouteDescriptor.routeId,
      method: allowedMethods.includes(typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : '') ? requestMetadata.method : 'unknown_method',
      path: requestMetadata.path === routePath ? routePath : 'unknown_path',
      actionLabel: 'unsupported_or_rejected_action',
      envelope: buildErrorEnvelope({ errors: normalized.errors }),
      rawInputEchoed: false,
      ...m04DevSyntheticWorkflowDatabaseListenerSafety
    });
  }

  const handlerEnvelope = handleM04SyntheticWorkflowDatabaseRequest(normalized.request);
  const ok = handlerEnvelope.errors.length === 0;

  return Object.freeze({
    specGapId: m04DevSyntheticWorkflowDatabaseListenerPolicy.specGapId,
    ok,
    statusCode: ok ? 200 : 400,
    headers: securityHeaders,
    routeId: m04DevSyntheticWorkflowDatabaseRouteDescriptor.routeId,
    method: requestMetadata.method,
    path: routePath,
    actionLabel: ok ? normalized.request.action : 'unsupported_or_rejected_action',
    envelope: handlerEnvelope,
    rawInputEchoed: false,
    ...m04DevSyntheticWorkflowDatabaseListenerSafety
  });
}

async function readRequestBody(request) {
  let bodyText = '';
  let bodyTooLarge = false;

  for await (const chunk of request) {
    bodyText += chunk;
    if (Buffer.byteLength(bodyText) > maxBodyBytes) {
      bodyTooLarge = true;
      break;
    }
  }

  if (bodyTooLarge) return Object.freeze({ bodyTooLarge: true, bodyParseError: false, body: undefined, hasBody: true });
  if (bodyText.length === 0) return Object.freeze({ bodyTooLarge: false, bodyParseError: false, body: undefined, hasBody: false });

  try {
    const body = JSON.parse(bodyText);
    return Object.freeze({ bodyTooLarge: false, bodyParseError: false, body, hasBody: true });
  } catch {
    return Object.freeze({ bodyTooLarge: false, bodyParseError: true, body: undefined, hasBody: true });
  }
}

function sendJsonResponse(response, httpResponse) {
  const body = JSON.stringify(httpResponse.envelope);
  response.writeHead(httpResponse.statusCode, {
    ...securityHeaders,
    'content-length': Buffer.byteLength(body)
  });
  response.end(body);
}

export function createM04DevSyntheticWorkflowDatabaseListener(options = {}) {
  const host = normalizeHost(options.host);
  const requestedPort = normalizePort(options.port);
  let server;
  let listeningUrl = null;

  async function start() {
    if (server?.listening && listeningUrl) {
      return Object.freeze({
        ok: true,
        alreadyStarted: true,
        url: listeningUrl,
        host,
        port: server.address().port,
        routeCount: 1,
        ...m04DevSyntheticWorkflowDatabaseListenerSafety
      });
    }

    server = createNodeHttpServer(async (request, response) => {
      const requestUrl = new URL(request.url ?? '/', `http://${host}`);
      const bodyResult = request.method === 'POST' ? await readRequestBody(request) : Object.freeze({ hasBody: false });
      const httpResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
        method: request.method,
        path: requestUrl.pathname,
        hasQuery: requestUrl.search.length > 0,
        hasBody: bodyResult.hasBody,
        body: bodyResult.body,
        bodyParseError: bodyResult.bodyParseError,
        bodyTooLarge: bodyResult.bodyTooLarge
      });
      sendJsonResponse(response, httpResponse);
    });

    await new Promise((resolve, reject) => {
      server.once('error', reject);
      server.listen(requestedPort, host, () => {
        server.off('error', reject);
        resolve();
      });
    });

    const address = server.address();
    listeningUrl = `http://${host}:${address.port}`;

    return Object.freeze({
      ok: true,
      alreadyStarted: false,
      url: listeningUrl,
      host,
      port: address.port,
      routeCount: 1,
      ...m04DevSyntheticWorkflowDatabaseListenerSafety
    });
  }

  async function close() {
    if (!server || !server.listening) return Object.freeze({ ok: true, alreadyClosed: true });

    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
    listeningUrl = null;

    return Object.freeze({ ok: true, alreadyClosed: false });
  }

  return Object.freeze({
    specGapId: m04DevSyntheticWorkflowDatabaseListenerPolicy.specGapId,
    host,
    requestedPort,
    routeCount: 1,
    startsServerOnImport: false,
    start,
    close,
    get url() {
      return listeningUrl;
    },
    ...m04DevSyntheticWorkflowDatabaseListenerSafety
  });
}

export function buildM04DevSyntheticWorkflowDatabaseListenerReport() {
  resetM04SyntheticWorkflowDatabaseRepository();
  const readResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({ method: 'GET', path: routePath });
  const startResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'start_synthetic_workflow_preview',
      workflowKey: 'm04.previsit-readiness-preview',
      workflowRunKey: 'm04-dev-db-run-previsit',
      idempotencyKey: 'm04-dev-db-start-previsit',
      actorRoleLabel: 'M04 workflow reviewer',
      tenantLabel: 'synthetic_tenant_reference_site',
      requestId: 'dev-workflow-db-start'
    })
  });
  const repeatedStartResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'start_synthetic_workflow_preview',
      workflowKey: 'm04.previsit-readiness-preview',
      workflowRunKey: 'm04-dev-db-run-previsit',
      idempotencyKey: 'm04-dev-db-start-previsit'
    })
  });
  const assignResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'assign_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      ownerRoleLabel: 'MA Pod 2',
      idempotencyKey: 'm04-dev-db-assign-records',
      requestId: 'dev-workflow-db-assign'
    })
  });
  const completeResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'complete_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      outcomeLabel: 'staff_ready_for_human_review',
      idempotencyKey: 'm04-dev-db-complete-records',
      requestId: 'dev-workflow-db-complete'
    })
  });
  const repeatedCompleteResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'complete_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      outcomeLabel: 'staff_ready_for_human_review',
      idempotencyKey: 'm04-dev-db-complete-records'
    })
  });
  const unknownTaskResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'complete_synthetic_task',
      taskKey: 'patient Jane Doe MRN 123'
    })
  });
  const unsupportedActionResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'route_real_workflow',
      taskKey: 'm04-task-previsit-records-ready'
    })
  });
  const unsupportedFieldResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'read_workflow_snapshot', patientName: 'Jane Doe' })
  });
  const unknownRouteResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({ method: 'GET', path: '/patient/Jane-Doe/MRN-123' });
  const unsupportedMethodResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({ method: 'PATCH', path: routePath });
  const queryResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({ method: 'GET', path: routePath, hasQuery: true });
  const resetResponse = buildM04DevSyntheticWorkflowDatabaseHttpResponse({ method: 'DELETE', path: routePath });
  const baseRepositoryReport = buildM04SyntheticWorkflowDatabaseRepositoryReport();
  const unsafeSerialized = JSON.stringify({
    unknownTaskEnvelope: unknownTaskResponse.envelope,
    unsupportedActionEnvelope: unsupportedActionResponse.envelope,
    unsupportedFieldEnvelope: unsupportedFieldResponse.envelope,
    unknownRouteEnvelope: unknownRouteResponse.envelope
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'patientName',
    'route_real_workflow',
    'send_patient_message',
    'diagnosis',
    'billing text',
    'claim id',
    'secret',
    'token'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m04DevSyntheticWorkflowDatabaseListenerPolicy,
    routeDescriptor: m04DevSyntheticWorkflowDatabaseRouteDescriptor,
    baseRepositoryValidation: validateM04SyntheticWorkflowDatabaseRepository(),
    baseRepositoryReport,
    routeCount: 1,
    readResponse,
    startResponse,
    repeatedStartResponse,
    assignResponse,
    completeResponse,
    repeatedCompleteResponse,
    resetResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    unsupportedFieldResponse,
    unknownRouteResponse,
    unsupportedMethodResponse,
    queryResponse,
    workflowRunRowCountAfterRepeat: repeatedStartResponse.envelope.data?.workflowRunRowCount ?? 0,
    outcomeRowCountAfterRepeat: repeatedCompleteResponse.envelope.data?.outcomeRowCount ?? 0,
    idempotencyRecordCountAfterRepeat: repeatedCompleteResponse.envelope.data?.idempotencyRecordCount ?? 0,
    resetCompletedTaskCount: resetResponse.envelope.data?.completedTaskCount ?? 0,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))
    ),
    startsServerOnImport: false,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    safety: m04DevSyntheticWorkflowDatabaseListenerSafety
  });
}

export function validateM04DevSyntheticWorkflowDatabaseListener() {
  const report = buildM04DevSyntheticWorkflowDatabaseListenerReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 dev workflow database listener policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1164') errors.push('M04 dev workflow database listener must cite SPEC_GAP-1164');
  if (report.baseRepositoryValidation.ok !== true) errors.push('base M04 synthetic workflow database repository validation must pass');
  if (report.routeCount !== 1) errors.push('M04 dev workflow database listener must expose exactly one dev-only route');
  if (report.readResponse.statusCode !== 200) errors.push('GET read_workflow_snapshot must return 200');
  if (report.startResponse.statusCode !== 200) errors.push('POST start_synthetic_workflow_preview must return 200');
  if (report.repeatedStartResponse.statusCode !== 200) errors.push('repeated workflow preview start must return 200');
  if (report.workflowRunRowCountAfterRepeat !== 1) errors.push('workflow preview start must remain idempotent');
  if (report.assignResponse.statusCode !== 200) errors.push('POST assign_synthetic_task must return 200');
  if (report.completeResponse.statusCode !== 200) errors.push('POST complete_synthetic_task must return 200');
  if (report.repeatedCompleteResponse.statusCode !== 200) errors.push('repeated task completion must return 200');
  if (report.outcomeRowCountAfterRepeat !== 1) errors.push('task completion must remain idempotent');
  if (report.idempotencyRecordCountAfterRepeat !== 3) errors.push('idempotency records must cover start, assign, and complete once');
  if (report.resetResponse.statusCode !== 200) errors.push('DELETE reset_synthetic_workflows must return 200');
  if (report.resetCompletedTaskCount !== 0) errors.push('reset must clear completed task state');
  if (report.unknownTaskResponse.statusCode !== 400) errors.push('unknown task keys must return 400');
  if (report.unsupportedActionResponse.statusCode !== 400) errors.push('unsupported actions must return 400');
  if (report.unsupportedFieldResponse.statusCode !== 400) errors.push('unsupported body fields must return 400');
  if (report.unknownRouteResponse.statusCode !== 404) errors.push('unknown routes must return 404');
  if (report.unsupportedMethodResponse.statusCode !== 405) errors.push('unsupported methods must return 405');
  if (report.queryResponse.statusCode !== 400) errors.push('query strings must remain rejected');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 dev workflow DB listener echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.startsServerOnImport !== false) errors.push('M04 dev workflow DB listener must not start on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('M04 dev workflow DB listener must expose no routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('M04 dev workflow DB listener must expose no production routes');
  if (report.completeResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.completeResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');

  for (const [key, value] of Object.entries(m04DevSyntheticWorkflowDatabaseListenerSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'devOnlyWorkflowDatabaseListenerImplemented' ||
      key === 'processLocalSyntheticDatabaseHarnessExposedWhenExplicitlyStarted' ||
      key === 'usesSyntheticDatabaseHarness' ||
      key === 'canStartDevOnlyServerWhenExplicitlyCalled' ||
      key === 'bindsOnlyLocalhost'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  for (const [key, value] of Object.entries(m04SyntheticWorkflowDatabaseRepositorySafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'databaseBackedSyntheticPersistenceImplemented' ||
      key === 'usesSyntheticDatabaseHarness' ||
      key === 'sourceSqlObjectsMapped' ||
      key === 'deterministicSeedImplemented' ||
      key === 'deterministicResetImplemented' ||
      key === 'idempotencyImplemented' ||
      key === 'rollbackProbeImplemented'
    ) {
      if (value !== true) errors.push(`base repository ${key} must remain true`);
    } else if (value !== false) {
      errors.push(`base repository ${key} must remain false`);
    }
  }

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
