import { createServer as createNodeHttpServer } from 'node:http';

import {
  handleM07SyntheticTaskStateRequest,
  m07SyntheticTaskStateRuntimePolicy,
  m07SyntheticTaskStateRuntimeSafety,
  resetM07SyntheticTaskStateStore,
  validateM07SyntheticTaskStateRuntime
} from './m07-synthetic-task-state-runtime.mjs';

const allowedHosts = Object.freeze(['127.0.0.1', 'localhost', '::1']);
const defaultHost = '127.0.0.1';
const maxBodyBytes = 2048;
const routePath = '/__aura/dev/m07/synthetic-task-state';
const allowedMethods = Object.freeze(['GET', 'POST', 'DELETE']);
const allowedRequestLabels = Object.freeze([
  'taskKey',
  'action',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'clientStateVersion'
]);
const allowedRequestLabelSet = new Set(allowedRequestLabels);
const securityHeaders = Object.freeze({
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
});

export const m07DevSyntheticTaskStateListenerSafety = Object.freeze({
  syntheticDataOnly: true,
  devOnlyTaskStateListenerImplemented: true,
  processLocalSyntheticTaskStateExposedWhenExplicitlyStarted: true,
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
  productBehaviorImplemented: false,
  productionBehaviorImplemented: false
});

export const m07DevSyntheticTaskStateRouteDescriptor = Object.freeze({
  specGapRange: Object.freeze(['SPEC_GAP-1031', 'SPEC_GAP-1070']),
  moduleId: 'M07',
  routeId: 'm07_dev_synthetic_task_state',
  path: routePath,
  methods: allowedMethods,
  routeFamily: 'M07_SYNTHETIC_TASK_STATE_DEV_ONLY',
  registeredOnImport: false,
  registeredWhenDevListenerExplicitlyStarted: true,
  productionRoute: false,
  cloudRoute: false,
  usesProcessLocalSyntheticStore: true,
  responseEnvelopeFields: m07SyntheticTaskStateRuntimePolicy.canonicalEnvelopeFields,
  productBehaviorImplemented: false
});

export const m07DevSyntheticTaskStateListenerPolicy = Object.freeze({
  specGapRange: Object.freeze(['SPEC_GAP-1031', 'SPEC_GAP-1070']),
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_only_m07_synthetic_task_state_listener',
  listenerName: 'AURA dev-only M07 synthetic task-state listener',
  runtimeBoundary:
    'explicitly started localhost-only listener for M07 synthetic task state; process-local only and not production exposure',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'apps/api/src/m07-synthetic-task-state-runtime.mjs',
    'apps/web/src/m07-task-state-runtime.mjs',
    'apps/web/src/m07-synthetic-previsit-slice.mjs',
    'docs/spec-gaps/SPEC_GAP-0991-m07-task-state-runtime-source-lock.md',
    'docs/spec-gaps/SPEC_GAP-1031-m07-dev-task-state-listener-source-lock.md'
  ]),
  allowedHosts,
  defaultHost,
  portPolicy: 'caller_selected_or_ephemeral',
  routeDescriptor: m07DevSyntheticTaskStateRouteDescriptor,
  allowedRequestLabels,
  allowedActions: m07SyntheticTaskStateRuntimePolicy.allowedActions,
  maxBodyBytes,
  securityHeaders,
  implementationAuthorizedBySpecGap: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  ...m07DevSyntheticTaskStateListenerSafety
});

function jsonTypeLabel(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function devTaskStateHttpError(code, fieldPath, expected, receivedValue, guidance = 'use M07 synthetic task-state labels only') {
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

function buildErrorEnvelope({ requestId = 'request_label_not_provided', tenantId = 'synthetic_tenant_reference_site', errors }) {
  return Object.freeze({
    requestId,
    tenantId,
    data: null,
    warnings: Object.freeze([
      Object.freeze({
        code: 'M07_TASK_STATE_DEV_ONLY',
        message: 'M07 synthetic task-state listener is dev-only and process-local'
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

function normalizeDevTaskStateRequest(requestMetadata = {}) {
  const errors = [];
  const method = typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method';
  const path = typeof requestMetadata.path === 'string' ? requestMetadata.path : 'unknown_path';
  const body = requestMetadata.body && typeof requestMetadata.body === 'object' && !Array.isArray(requestMetadata.body) ? requestMetadata.body : {};

  if (path !== routePath) {
    errors.push(
      devTaskStateHttpError(
        'M07_DEV_TASK_STATE_ROUTE_NOT_FOUND',
        '$.path',
        routePath,
        requestMetadata.path,
        'unknown route paths are not echoed'
      )
    );
  }

  if (!allowedMethods.includes(method)) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_METHOD_NOT_ALLOWED', '$.method', allowedMethods.join('|'), requestMetadata.method));
  }

  if (requestMetadata.hasQuery === true) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_QUERY_NOT_ACCEPTED', '$.query', 'omit query strings', true));
  }

  if ((method === 'GET' || method === 'DELETE') && requestMetadata.hasBody === true) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_BODY_NOT_ACCEPTED', '$.body', 'omit bodies for GET and DELETE', true));
  }

  if (method === 'POST' && requestMetadata.bodyParseError) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_JSON_BODY_INVALID', '$.body', 'JSON object with allowed synthetic labels', true));
  }

  if (method === 'POST' && requestMetadata.bodyTooLarge === true) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_BODY_TOO_LARGE', '$.body', `<=${maxBodyBytes} bytes`, true));
  }

  if (method === 'POST' && requestMetadata.hasBody !== true) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_BODY_REQUIRED', '$.body', 'JSON object with action label', false));
  }

  if (method === 'POST' && requestMetadata.hasBody === true && (typeof requestMetadata.body !== 'object' || Array.isArray(requestMetadata.body))) {
    errors.push(devTaskStateHttpError('M07_DEV_TASK_STATE_BODY_OBJECT_REQUIRED', '$.body', 'JSON object', requestMetadata.body));
  }

  for (const key of Object.keys(body)) {
    if (!allowedRequestLabelSet.has(key)) {
      errors.push(
        devTaskStateHttpError(
          'M07_DEV_TASK_STATE_UNSUPPORTED_FIELD',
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

  return Object.freeze({
    errors: Object.freeze(errors),
    request: Object.freeze({
      action,
      taskKey: body.taskKey,
      requestId: body.requestId,
      tenantLabel: body.tenantLabel,
      actorRoleLabel: body.actorRoleLabel,
      clientStateVersion: body.clientStateVersion
    })
  });
}

export function buildM07DevSyntheticTaskStateHttpResponse(requestMetadata = {}) {
  const normalized = normalizeDevTaskStateRequest(requestMetadata);

  if (normalized.errors.length > 0) {
    const statusCode = normalized.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_ROUTE_NOT_FOUND')
      ? 404
      : normalized.errors.some((error) => error.code === 'M07_DEV_TASK_STATE_METHOD_NOT_ALLOWED')
        ? 405
        : 400;

    return Object.freeze({
      specGapRange: m07DevSyntheticTaskStateListenerPolicy.specGapRange,
      ok: false,
      statusCode,
      headers: securityHeaders,
      routeId: m07DevSyntheticTaskStateRouteDescriptor.routeId,
      method: allowedMethods.includes(requestMetadata.method) ? requestMetadata.method : 'unknown_method',
      path: requestMetadata.path === routePath ? routePath : 'unknown_path',
      envelope: buildErrorEnvelope({ errors: normalized.errors }),
      rawInputEchoed: false,
      ...m07DevSyntheticTaskStateListenerSafety
    });
  }

  const handlerResponse = handleM07SyntheticTaskStateRequest(normalized.request);
  return Object.freeze({
    specGapRange: m07DevSyntheticTaskStateListenerPolicy.specGapRange,
    ok: handlerResponse.ok,
    statusCode: handlerResponse.ok ? 200 : 400,
    headers: securityHeaders,
    routeId: m07DevSyntheticTaskStateRouteDescriptor.routeId,
    method: requestMetadata.method,
    path: routePath,
    actionLabel: handlerResponse.actionLabel,
    recognizedTaskKey: handlerResponse.recognizedTaskKey,
    envelope: handlerResponse.envelope,
    rawInputEchoed: false,
    ...m07DevSyntheticTaskStateListenerSafety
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

export function createM07DevSyntheticTaskStateListener(options = {}) {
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
        ...m07DevSyntheticTaskStateListenerSafety
      });
    }

    server = createNodeHttpServer(async (request, response) => {
      const requestUrl = new URL(request.url ?? '/', `http://${host}`);
      const bodyResult = request.method === 'POST' ? await readRequestBody(request) : Object.freeze({ hasBody: false });
      const httpResponse = buildM07DevSyntheticTaskStateHttpResponse({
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
      ...m07DevSyntheticTaskStateListenerSafety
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
    specGapRange: m07DevSyntheticTaskStateListenerPolicy.specGapRange,
    host,
    requestedPort,
    routeCount: 1,
    startsServerOnImport: false,
    start,
    close,
    get url() {
      return listeningUrl;
    },
    ...m07DevSyntheticTaskStateListenerSafety
  });
}

export function buildM07DevSyntheticTaskStateListenerReport() {
  resetM07SyntheticTaskStateStore();
  const readResponse = buildM07DevSyntheticTaskStateHttpResponse({ method: 'GET', path: routePath });
  const markResponse = buildM07DevSyntheticTaskStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      requestId: 'dev-task-state-request'
    })
  });
  const repeatedMarkResponse = buildM07DevSyntheticTaskStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'mark_reviewed',
      taskKey: 'synthetic-task-a',
      actorRoleLabel: 'MA Pod 1',
      tenantLabel: 'Reference Site 01',
      requestId: 'dev-task-state-request-repeat'
    })
  });
  const resetResponse = buildM07DevSyntheticTaskStateHttpResponse({ method: 'DELETE', path: routePath });
  const unknownTaskResponse = buildM07DevSyntheticTaskStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'mark_reviewed',
      taskKey: 'patient Jane Doe MRN 123',
      requestId: 'unsafe input'
    })
  });
  const unsupportedActionResponse = buildM07DevSyntheticTaskStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'send_patient_message',
      taskKey: 'synthetic-task-a'
    })
  });
  const unknownRouteResponse = buildM07DevSyntheticTaskStateHttpResponse({ method: 'GET', path: '/patient/Jane-Doe/MRN-123' });
  const unsupportedFieldResponse = buildM07DevSyntheticTaskStateHttpResponse({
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

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: m07DevSyntheticTaskStateListenerPolicy,
    routeDescriptor: m07DevSyntheticTaskStateRouteDescriptor,
    baseRuntimeValidation: validateM07SyntheticTaskStateRuntime(),
    routeCount: 1,
    readResponse,
    markResponse,
    repeatedMarkResponse,
    resetResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    unknownRouteResponse,
    unsupportedFieldResponse,
    idempotentReviewedCount:
      repeatedMarkResponse.envelope.data?.taskStates.filter(
        (taskState) => taskState.reviewed && taskState.taskKey === 'synthetic-task-a'
      ).length ?? 0,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))
    ),
    startsServerOnImport: false,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    safety: m07DevSyntheticTaskStateListenerSafety
  });
}

export function validateM07DevSyntheticTaskStateListener() {
  const report = buildM07DevSyntheticTaskStateListenerReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M07 dev task-state listener policy must be resolved');
  if (report.policy.specGapRange[0] !== 'SPEC_GAP-1031') errors.push('M07 dev task-state listener must start at SPEC_GAP-1031');
  if (report.policy.specGapRange.at(-1) !== 'SPEC_GAP-1070') errors.push('M07 dev task-state listener must end at SPEC_GAP-1070');
  if (report.baseRuntimeValidation.ok !== true) errors.push('base M07 process-local runtime validation must pass');
  if (report.routeCount !== 1) errors.push('M07 dev task-state listener must expose exactly one dev-only route');
  if (report.readResponse.statusCode !== 200) errors.push('GET read_snapshot must return 200');
  if (report.markResponse.statusCode !== 200) errors.push('POST mark_reviewed must return 200 for recognized task');
  if (report.repeatedMarkResponse.statusCode !== 200) errors.push('repeated mark_reviewed must return 200');
  if (report.idempotentReviewedCount !== 1) errors.push('repeated mark_reviewed must remain idempotent');
  if (report.resetResponse.statusCode !== 200) errors.push('DELETE reset_synthetic_state must return 200');
  if (report.unknownTaskResponse.statusCode !== 400) errors.push('unknown task keys must return 400');
  if (report.unsupportedActionResponse.statusCode !== 400) errors.push('unsupported actions must return 400');
  if (report.unknownRouteResponse.statusCode !== 404) errors.push('unknown routes must return 404');
  if (report.unsupportedFieldResponse.statusCode !== 400) errors.push('unsupported body fields must return 400');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 dev task-state listener echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.startsServerOnImport !== false) errors.push('M07 dev task-state listener must not start on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('M07 dev task-state listener must expose no routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('M07 dev task-state listener must expose no production routes');
  if (report.markResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.markResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');

  for (const [key, value] of Object.entries(m07DevSyntheticTaskStateListenerSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'devOnlyTaskStateListenerImplemented' ||
      key === 'processLocalSyntheticTaskStateExposedWhenExplicitlyStarted' ||
      key === 'canStartDevOnlyServerWhenExplicitlyCalled' ||
      key === 'bindsOnlyLocalhost'
    ) {
      if (value !== true) errors.push(`${key} must remain true`);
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
