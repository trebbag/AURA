import { createServer as createNodeHttpServer } from 'node:http';

import {
  handleM07SyntheticTaskStateDatabaseRequest,
  m07SyntheticTaskStateDatabaseRepositoryPolicy,
  resetM07SyntheticTaskStateDatabaseRepository,
  validateM07SyntheticTaskStateDatabaseRepository
} from './m07-synthetic-task-state-db-repository.mjs';
import { validateM07SyntheticTaskStateDatabaseAdapter } from './m07-synthetic-task-state-db-adapter.mjs';

const routePath = '/__aura/dev/m07/synthetic-task-state-db';
const allowedHosts = Object.freeze(['127.0.0.1', 'localhost', '::1']);
const defaultHost = '127.0.0.1';
const maxBodyBytes = 2048;
const allowedMethods = Object.freeze(['GET', 'POST', 'DELETE']);
const allowedRequestLabels = Object.freeze([
  'taskKey',
  'action',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'idempotencyKey',
  'clientStateVersion'
]);
const allowedRequestLabelSet = new Set(allowedRequestLabels);
const securityHeaders = Object.freeze({
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
});

function deepFreeze(value) {
  if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
  Object.freeze(value);
  for (const child of Object.values(value)) deepFreeze(child);
  return value;
}

function jsonTypeLabel(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function normalizeHost(host = defaultHost) {
  return allowedHosts.includes(host) ? host : defaultHost;
}

function normalizePort(port = 0) {
  return Number.isInteger(port) && port >= 0 && port <= 65535 ? port : 0;
}

function devDbRouteError(code, fieldPath, expected, receivedValue, guidance = 'use M07 synthetic task-state database labels only') {
  return Object.freeze({
    code,
    fieldPath,
    expected,
    receivedJsonType: jsonTypeLabel(receivedValue),
    guidance,
    rawValueEchoed: false
  });
}

function buildErrorEnvelope(errors) {
  return Object.freeze({
    requestId: 'request_label_not_provided',
    tenantId: 'synthetic_tenant_reference_site',
    data: null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'M07_TASK_STATE_DB_DEV_ONLY',
        message: 'M07 synthetic task-state database route is dev-only, localhost-only, and process-local'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: 'synthetic_staff_reviewer'
    })
  });
}

export const m07DevSyntheticTaskStateDatabaseListenerSafety = Object.freeze({
  syntheticDataOnly: true,
  devOnlyTaskStateDatabaseListenerImplemented: true,
  processLocalSyntheticDatabaseHarnessExposedWhenExplicitlyStarted: true,
  usesSyntheticDatabaseHarness: true,
  startsServerOnImport: false,
  autoStartsServer: false,
  canStartDevOnlyServerWhenExplicitlyCalled: true,
  bindsOnlyLocalhost: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  performsHttpRequests: false,
  liveDatabaseConnectionConfigured: false,
  databaseClientConfigured: false,
  externalDatabaseAccess: false,
  sqlMigrationAdded: false,
  sqlStatementExecuted: false,
  persistsAuditRecords: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m07DevSyntheticTaskStateDatabaseRouteDescriptor = Object.freeze({
  specGapIds: Object.freeze(['SPEC_GAP-1137', 'SPEC_GAP-1138']),
  moduleId: 'M07',
  routeId: 'm07_dev_synthetic_task_state_db',
  path: routePath,
  methods: allowedMethods,
  routeFamily: 'M07_SYNTHETIC_TASK_STATE_DB_DEV_ONLY',
  registeredOnImport: false,
  registeredWhenDevListenerExplicitlyStarted: true,
  productionRoute: false,
  cloudRoute: false,
  usesProcessLocalSyntheticDatabaseHarness: true,
  sourceSqlObject: 'aura.m07_visit_prep_task',
  responseEnvelopeFields: m07SyntheticTaskStateDatabaseRepositoryPolicy.canonicalEnvelopeFields,
  productBehaviorImplemented: false
});

export const m07DevSyntheticTaskStateDatabaseListenerPolicy = Object.freeze({
  specGapIds: Object.freeze(['SPEC_GAP-1137', 'SPEC_GAP-1138']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_only_m07_synthetic_task_state_database_listener',
  listenerName: 'AURA dev-only M07 synthetic task-state database listener',
  runtimeBoundary:
    'explicit-start localhost-only route over the M07 process-local synthetic database harness; not public API, not production, and not a live database',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/spec-gaps/SPEC_GAP-1137-m07-dev-task-state-api-route-decision.md',
    'docs/spec-gaps/SPEC_GAP-1138-m07-dev-task-state-api-route-implementation.md',
    'apps/api/src/m07-synthetic-task-state-db-repository.mjs'
  ]),
  allowedHosts,
  defaultHost,
  portPolicy: 'caller_selected_or_ephemeral',
  routeDescriptor: m07DevSyntheticTaskStateDatabaseRouteDescriptor,
  allowedRequestLabels,
  allowedActions: m07SyntheticTaskStateDatabaseRepositoryPolicy.allowedActions,
  maxBodyBytes,
  securityHeaders,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  ...m07DevSyntheticTaskStateDatabaseListenerSafety
});

function normalizeDevDbRequest(requestMetadata = {}) {
  const errors = [];
  const method = typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method';
  const path = typeof requestMetadata.path === 'string' ? requestMetadata.path : 'unknown_path';
  const body = requestMetadata.body && typeof requestMetadata.body === 'object' && !Array.isArray(requestMetadata.body) ? requestMetadata.body : {};

  if (path !== routePath) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_ROUTE_NOT_FOUND', '$.path', routePath, requestMetadata.path, 'unknown route paths are not echoed'));
  }

  if (!allowedMethods.includes(method)) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_METHOD_NOT_ALLOWED', '$.method', allowedMethods.join('|'), requestMetadata.method));
  }

  if (requestMetadata.hasQuery === true) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_QUERY_NOT_ACCEPTED', '$.query', 'omit query strings', true));
  }

  if ((method === 'GET' || method === 'DELETE') && requestMetadata.hasBody === true) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_BODY_NOT_ACCEPTED', '$.body', 'omit bodies for GET and DELETE', true));
  }

  if (method === 'POST' && requestMetadata.bodyParseError) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_JSON_BODY_INVALID', '$.body', 'JSON object with allowed synthetic labels', true));
  }

  if (method === 'POST' && requestMetadata.bodyTooLarge === true) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_BODY_TOO_LARGE', '$.body', `<=${maxBodyBytes} bytes`, true));
  }

  if (method === 'POST' && requestMetadata.hasBody !== true) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_BODY_REQUIRED', '$.body', 'JSON object with action label', false));
  }

  if (method === 'POST' && requestMetadata.hasBody === true && (typeof requestMetadata.body !== 'object' || Array.isArray(requestMetadata.body))) {
    errors.push(devDbRouteError('M07_DEV_TASK_STATE_DB_BODY_OBJECT_REQUIRED', '$.body', 'JSON object', requestMetadata.body));
  }

  for (const key of Object.keys(body)) {
    if (!allowedRequestLabelSet.has(key)) {
      errors.push(
        devDbRouteError(
          'M07_DEV_TASK_STATE_DB_UNSUPPORTED_FIELD',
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
      ? 'read_snapshot'
      : method === 'DELETE'
        ? 'reset_synthetic_state'
        : typeof body.action === 'string'
          ? body.action
          : 'unsupported_action';

  return deepFreeze({
    errors,
    request: {
      action,
      taskKey: body.taskKey,
      requestId: body.requestId,
      tenantLabel: body.tenantLabel,
      actorRoleLabel: body.actorRoleLabel,
      idempotencyKey: body.idempotencyKey,
      clientStateVersion: body.clientStateVersion
    }
  });
}

export function buildM07DevSyntheticTaskStateDatabaseHttpResponse(requestMetadata = {}) {
  const normalized = normalizeDevDbRequest(requestMetadata);

  if (normalized.errors.length > 0) {
    const statusCode = normalized.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_DB_ROUTE_NOT_FOUND')
      ? 404
      : normalized.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_DB_METHOD_NOT_ALLOWED')
        ? 405
        : 400;

    return deepFreeze({
      specGapIds: m07DevSyntheticTaskStateDatabaseListenerPolicy.specGapIds,
      ok: false,
      statusCode,
      headers: securityHeaders,
      routeId: m07DevSyntheticTaskStateDatabaseRouteDescriptor.routeId,
      method: allowedMethods.includes(requestMetadata.method) ? requestMetadata.method : 'unknown_method',
      path: requestMetadata.path === routePath ? routePath : 'unknown_path',
      envelope: buildErrorEnvelope(normalized.errors),
      rawInputEchoed: false,
      ...m07DevSyntheticTaskStateDatabaseListenerSafety
    });
  }

  const handlerResponse = handleM07SyntheticTaskStateDatabaseRequest(normalized.request);
  return deepFreeze({
    specGapIds: m07DevSyntheticTaskStateDatabaseListenerPolicy.specGapIds,
    ok: handlerResponse.ok,
    statusCode: handlerResponse.ok ? 200 : 400,
    headers: securityHeaders,
    routeId: m07DevSyntheticTaskStateDatabaseRouteDescriptor.routeId,
    method: typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method',
    path: routePath,
    actionLabel: handlerResponse.actionLabel,
    sourceSqlObject: handlerResponse.sourceSqlObject,
    envelope: handlerResponse.envelope,
    rawInputEchoed: false,
    ...m07DevSyntheticTaskStateDatabaseListenerSafety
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
    return Object.freeze({ bodyTooLarge: false, bodyParseError: false, body: JSON.parse(bodyText), hasBody: true });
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

export function createM07DevSyntheticTaskStateDatabaseListener(options = {}) {
  const host = normalizeHost(options.host);
  const requestedPort = normalizePort(options.port);
  let server;
  let listeningUrl = null;

  async function start() {
    if (server?.listening && listeningUrl) {
      return deepFreeze({
        ok: true,
        alreadyStarted: true,
        url: listeningUrl,
        host,
        port: server.address().port,
        routeCount: 1,
        ...m07DevSyntheticTaskStateDatabaseListenerSafety
      });
    }

    server = createNodeHttpServer(async (request, response) => {
      const requestUrl = new URL(request.url ?? '/', `http://${host}`);
      const bodyResult = request.method === 'POST' ? await readRequestBody(request) : Object.freeze({ hasBody: false });
      const httpResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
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
    return deepFreeze({
      ok: true,
      alreadyStarted: false,
      url: listeningUrl,
      host,
      port: address.port,
      routeCount: 1,
      ...m07DevSyntheticTaskStateDatabaseListenerSafety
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

  return deepFreeze({
    specGapIds: m07DevSyntheticTaskStateDatabaseListenerPolicy.specGapIds,
    host,
    requestedPort,
    routeCount: 1,
    startsServerOnImport: false,
    start,
    close,
    get url() {
      return listeningUrl;
    },
    ...m07DevSyntheticTaskStateDatabaseListenerSafety
  });
}

export function buildM07DevSyntheticTaskStateDatabaseListenerReport() {
  resetM07SyntheticTaskStateDatabaseRepository();
  const readResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({ method: 'GET', path: routePath });
  const markResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      idempotencyKey: 'dev-db-task-a-review',
      requestId: 'dev-db-task-state-request'
    })
  });
  const repeatedMarkResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      idempotencyKey: 'dev-db-task-a-review',
      requestId: 'dev-db-task-state-request-repeat'
    })
  });
  const resetResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({ method: 'DELETE', path: routePath });
  const unknownTaskResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'mark_reviewed', taskKey: 'patient Jane Doe MRN 123', requestId: 'unsafe input' })
  });
  const unsupportedActionResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'send_patient_message', taskKey: 'synthetic-task-a' })
  });
  const unknownRouteResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({ method: 'GET', path: '/patient/Jane-Doe/MRN-123' });
  const unsupportedFieldResponse = buildM07DevSyntheticTaskStateDatabaseHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'read_snapshot', patientName: 'Jane Doe' })
  });
  const unsafeSerialized = JSON.stringify({
    unknownTaskEnvelope: unknownTaskResponse.envelope,
    unsupportedActionEnvelope: unsupportedActionResponse.envelope,
    unknownRouteEnvelope: unknownRouteResponse.envelope,
    unsupportedFieldEnvelope: unsupportedFieldResponse.envelope
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'patientName',
    'send_patient_message',
    'diagnosis',
    'billing',
    'claim',
    'secret',
    'token'
  ]);

  return deepFreeze({
    sourceHealth: {
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    },
    policy: m07DevSyntheticTaskStateDatabaseListenerPolicy,
    routeDescriptor: m07DevSyntheticTaskStateDatabaseRouteDescriptor,
    repositoryValidation: validateM07SyntheticTaskStateDatabaseRepository(),
    adapterValidation: validateM07SyntheticTaskStateDatabaseAdapter(),
    routeCount: 1,
    readResponse,
    markResponse,
    repeatedMarkResponse,
    resetResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    unknownRouteResponse,
    unsupportedFieldResponse,
    reviewedRowCountAfterRepeat: repeatedMarkResponse.envelope.data?.reviewedRowCount ?? 0,
    idempotencyRecordCountAfterRepeat: repeatedMarkResponse.envelope.data?.idempotencyRecordCount ?? 0,
    forbiddenMatches: forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase())),
    startsServerOnImport: false,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    safety: m07DevSyntheticTaskStateDatabaseListenerSafety
  });
}

export function validateM07DevSyntheticTaskStateDatabaseListener() {
  const report = buildM07DevSyntheticTaskStateDatabaseListenerReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 dev DB task-state listener policy must be resolved');
  if (!report.policy.specGapIds.includes('SPEC_GAP-1137')) errors.push('M07 dev DB listener must cite SPEC_GAP-1137');
  if (!report.policy.specGapIds.includes('SPEC_GAP-1138')) errors.push('M07 dev DB listener must cite SPEC_GAP-1138');
  if (report.repositoryValidation.ok !== true) errors.push('M07 synthetic database repository validation must pass');
  if (report.adapterValidation.ok !== true) errors.push('M07 synthetic database adapter validation must pass');
  if (report.routeCount !== 1) errors.push('M07 dev DB listener must expose exactly one route when explicitly started');
  if (report.readResponse.statusCode !== 200) errors.push('GET read_snapshot must return 200');
  if (report.markResponse.statusCode !== 200) errors.push('POST mark_reviewed must return 200');
  if (report.repeatedMarkResponse.statusCode !== 200) errors.push('repeated mark_reviewed must return 200');
  if (report.reviewedRowCountAfterRepeat !== 1) errors.push('repeated mark_reviewed must keep one reviewed row');
  if (report.idempotencyRecordCountAfterRepeat !== 1) errors.push('repeated mark_reviewed must keep one idempotency record');
  if (report.resetResponse.statusCode !== 200) errors.push('DELETE reset_synthetic_state must return 200');
  if (report.unknownTaskResponse.statusCode !== 400) errors.push('unknown task keys must return 400');
  if (report.unsupportedActionResponse.statusCode !== 400) errors.push('unsupported actions must return 400');
  if (report.unknownRouteResponse.statusCode !== 404) errors.push('unknown routes must return 404');
  if (report.unsupportedFieldResponse.statusCode !== 400) errors.push('unsupported fields must return 400');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 dev DB listener echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.startsServerOnImport !== false) errors.push('M07 dev DB listener must not start on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('M07 dev DB listener must expose no active routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('M07 dev DB listener must expose no production routes');
  if (report.markResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.markResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain scaffolding only');

  for (const [key, value] of Object.entries(m07DevSyntheticTaskStateDatabaseListenerSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'devOnlyTaskStateDatabaseListenerImplemented' ||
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

  return deepFreeze({
    ok: errors.length === 0,
    errors,
    report
  });
}
