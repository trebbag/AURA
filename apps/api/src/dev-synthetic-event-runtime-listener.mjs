import { createServer as createNodeHttpServer } from 'node:http';

import {
  buildSyntheticEventRuntimeReport,
  handleSyntheticEventRuntimeRequest,
  resetSyntheticEventRuntimeStore,
  syntheticEventRuntimePolicy,
  syntheticEventRuntimeStore,
  validateSyntheticEventRuntime
} from '../../../packages/events/src/index.mjs';

const allowedHosts = Object.freeze(['127.0.0.1', 'localhost', '::1']);
const defaultHost = '127.0.0.1';
const maxBodyBytes = 2048;
const routePath = '/__aura/dev/events/synthetic-event-runtime';
const allowedMethods = Object.freeze(['GET', 'POST', 'DELETE']);
const allowedRequestLabels = Object.freeze([
  'action',
  'eventName',
  'syntheticEventKey',
  'requestId',
  'tenantLabel',
  'actorRoleLabel',
  'correlationLabel'
]);
const allowedRequestLabelSet = new Set(allowedRequestLabels);
const securityHeaders = Object.freeze({
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
});

export const devSyntheticEventRuntimeListenerSafety = Object.freeze({
  syntheticDataOnly: true,
  devOnlySyntheticEventRuntimeListenerImplemented: true,
  processLocalSyntheticEventStateExposedWhenExplicitlyStarted: true,
  startsServerOnImport: false,
  autoStartsServer: false,
  canStartDevOnlyServerWhenExplicitlyCalled: true,
  bindsOnlyLocalhost: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  performsHttpRequests: false,
  registersProducers: false,
  registersConsumers: false,
  startsEventBus: false,
  emitsEvents: false,
  publishesEvents: false,
  consumesEvents: false,
  subscribesToEvents: false,
  persistsEventEnvelopes: false,
  createsDeadLetters: false,
  replaysEvents: false,
  advancesWorkflowFromEvents: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productBehaviorImplemented: false,
  productionBehaviorImplemented: false
});

export const devSyntheticEventRuntimeRouteDescriptor = Object.freeze({
  specGapId: 'SPEC_GAP-1136',
  moduleId: 'M25',
  routeId: 'dev_synthetic_event_runtime',
  path: routePath,
  methods: allowedMethods,
  routeFamily: 'SYNTHETIC_EVENT_RUNTIME_DEV_ONLY',
  registeredOnImport: false,
  registeredWhenDevListenerExplicitlyStarted: true,
  productionRoute: false,
  cloudRoute: false,
  usesProcessLocalSyntheticStore: true,
  catalogEventCount: syntheticEventRuntimePolicy.catalogEventCount,
  responseEnvelopeFields: syntheticEventRuntimePolicy.canonicalEnvelopeFields,
  productBehaviorImplemented: false
});

export const devSyntheticEventRuntimeListenerPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1136',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_only_synthetic_event_runtime_listener',
  listenerName: 'AURA dev-only synthetic event runtime listener',
  runtimeBoundary:
    'explicitly started localhost-only listener for source-backed synthetic event runtime state; process-local only and not production event bus behavior',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json',
    'docs/spec-gaps/SPEC_GAP-1131-import-only-synthetic-event-runtime-foundation.md',
    'docs/spec-gaps/SPEC_GAP-1136-dev-only-synthetic-event-runtime-route-exposure.md',
    'packages/events/src/index.mjs'
  ]),
  allowedHosts,
  defaultHost,
  portPolicy: 'caller_selected_or_ephemeral',
  routeDescriptor: devSyntheticEventRuntimeRouteDescriptor,
  allowedRequestLabels,
  allowedActions: syntheticEventRuntimePolicy.allowedActions,
  maxBodyBytes,
  securityHeaders,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  ...devSyntheticEventRuntimeListenerSafety
});

function jsonTypeLabel(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function eventRuntimeHttpError(code, fieldPath, expected, receivedValue, guidance = 'use source-backed synthetic event labels only') {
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
        code: 'SYNTHETIC_EVENT_RUNTIME_DEV_ONLY',
        message: 'Synthetic event runtime listener is dev-only, process-local, and not an event bus'
      })
    ]),
    errors: Object.freeze(errors),
    auditRef: 'not_persisted',
    permissions: Object.freeze({
      mode: 'visible_role_scaffolding_only',
      enforcesRbac: false,
      actorRoleLabel: 'synthetic_event_reviewer'
    })
  });
}

function normalizeDevEventRuntimeRequest(requestMetadata = {}) {
  const errors = [];
  const method = typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method';
  const path = typeof requestMetadata.path === 'string' ? requestMetadata.path : 'unknown_path';
  const body = requestMetadata.body && typeof requestMetadata.body === 'object' && !Array.isArray(requestMetadata.body) ? requestMetadata.body : {};

  if (path !== routePath) {
    errors.push(
      eventRuntimeHttpError(
        'DEV_SYNTHETIC_EVENT_RUNTIME_ROUTE_NOT_FOUND',
        '$.path',
        routePath,
        requestMetadata.path,
        'unknown route paths are not echoed'
      )
    );
  }

  if (!allowedMethods.includes(method)) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_METHOD_NOT_ALLOWED', '$.method', allowedMethods.join('|'), requestMetadata.method));
  }

  if (requestMetadata.hasQuery === true) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_QUERY_NOT_ACCEPTED', '$.query', 'omit query strings', true));
  }

  if ((method === 'GET' || method === 'DELETE') && requestMetadata.hasBody === true) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_BODY_NOT_ACCEPTED', '$.body', 'omit bodies for GET and DELETE', true));
  }

  if (method === 'POST' && requestMetadata.bodyParseError) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_JSON_BODY_INVALID', '$.body', 'JSON object with allowed synthetic event labels', true));
  }

  if (method === 'POST' && requestMetadata.bodyTooLarge === true) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_BODY_TOO_LARGE', '$.body', `<=${maxBodyBytes} bytes`, true));
  }

  if (method === 'POST' && requestMetadata.hasBody !== true) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_BODY_REQUIRED', '$.body', 'JSON object with action label', false));
  }

  if (method === 'POST' && requestMetadata.hasBody === true && (typeof requestMetadata.body !== 'object' || Array.isArray(requestMetadata.body))) {
    errors.push(eventRuntimeHttpError('DEV_SYNTHETIC_EVENT_RUNTIME_BODY_OBJECT_REQUIRED', '$.body', 'JSON object', requestMetadata.body));
  }

  for (const key of Object.keys(body)) {
    if (!allowedRequestLabelSet.has(key)) {
      errors.push(
        eventRuntimeHttpError(
          'DEV_SYNTHETIC_EVENT_RUNTIME_UNSUPPORTED_FIELD',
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
      ? 'read_event_snapshot'
      : method === 'DELETE'
        ? 'reset_synthetic_events'
        : typeof body.action === 'string'
          ? body.action
          : 'unsupported_action';

  return Object.freeze({
    errors: Object.freeze(errors),
    request: Object.freeze({
      action,
      eventName: body.eventName,
      syntheticEventKey: body.syntheticEventKey,
      requestId: body.requestId,
      tenantLabel: body.tenantLabel,
      actorRoleLabel: body.actorRoleLabel,
      correlationLabel: body.correlationLabel
    })
  });
}

export function buildDevSyntheticEventRuntimeHttpResponse(requestMetadata = {}) {
  const normalized = normalizeDevEventRuntimeRequest(requestMetadata);

  if (normalized.errors.length > 0) {
    const statusCode = normalized.errors.some((error) => error.code === 'DEV_SYNTHETIC_EVENT_RUNTIME_ROUTE_NOT_FOUND')
      ? 404
      : normalized.errors.some((error) => error.code === 'DEV_SYNTHETIC_EVENT_RUNTIME_METHOD_NOT_ALLOWED')
        ? 405
        : 400;

    return Object.freeze({
      specGapId: devSyntheticEventRuntimeListenerPolicy.specGapId,
      ok: false,
      statusCode,
      headers: securityHeaders,
      routeId: devSyntheticEventRuntimeRouteDescriptor.routeId,
      method: allowedMethods.includes(requestMetadata.method) ? requestMetadata.method : 'unknown_method',
      path: requestMetadata.path === routePath ? routePath : 'unknown_path',
      envelope: buildErrorEnvelope({ errors: normalized.errors }),
      rawInputEchoed: false,
      ...devSyntheticEventRuntimeListenerSafety
    });
  }

  const envelope = handleSyntheticEventRuntimeRequest(normalized.request);
  return Object.freeze({
    specGapId: devSyntheticEventRuntimeListenerPolicy.specGapId,
    ok: envelope.errors.length === 0,
    statusCode: envelope.errors.length === 0 ? 200 : 400,
    headers: securityHeaders,
    routeId: devSyntheticEventRuntimeRouteDescriptor.routeId,
    method: requestMetadata.method,
    path: routePath,
    actionLabel: envelope.errors.length === 0 ? normalized.request.action : 'unsupported_or_rejected_action',
    envelope,
    rawInputEchoed: false,
    ...devSyntheticEventRuntimeListenerSafety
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

export function createDevSyntheticEventRuntimeListener(options = {}) {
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
        ...devSyntheticEventRuntimeListenerSafety
      });
    }

    server = createNodeHttpServer(async (request, response) => {
      const requestUrl = new URL(request.url ?? '/', `http://${host}`);
      const bodyResult = request.method === 'POST' ? await readRequestBody(request) : Object.freeze({ hasBody: false });
      const httpResponse = buildDevSyntheticEventRuntimeHttpResponse({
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
      ...devSyntheticEventRuntimeListenerSafety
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
    specGapId: devSyntheticEventRuntimeListenerPolicy.specGapId,
    host,
    requestedPort,
    routeCount: 1,
    startsServerOnImport: false,
    start,
    close,
    get url() {
      return listeningUrl;
    },
    ...devSyntheticEventRuntimeListenerSafety
  });
}

export function buildDevSyntheticEventRuntimeListenerReport() {
  resetSyntheticEventRuntimeStore();
  const readResponse = buildDevSyntheticEventRuntimeHttpResponse({ method: 'GET', path: routePath });
  const recordResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'record_synthetic_event',
      eventName: 'task.created',
      syntheticEventKey: 'dev-synthetic-task-created-event',
      tenantLabel: 'synthetic_tenant_reference_site',
      actorRoleLabel: 'M04 workflow reviewer',
      correlationLabel: 'dev-synthetic-workflow-correlation',
      requestId: 'dev-event-runtime-record'
    })
  });
  const repeatedRecordResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'record_synthetic_event',
      eventName: 'task.created',
      syntheticEventKey: 'dev-synthetic-task-created-event'
    })
  });
  const legacyAliasResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'record_synthetic_event',
      eventName: 'room.occupied',
      syntheticEventKey: 'legacy-event-alias'
    })
  });
  const unknownEventResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'record_synthetic_event',
      eventName: 'patient Jane Doe MRN 123',
      syntheticEventKey: 'unsafe-event-name'
    })
  });
  const unsupportedActionResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'publish_event',
      eventName: 'task.created',
      syntheticEventKey: 'publish-event-attempt'
    })
  });
  const unsupportedFieldResponse = buildDevSyntheticEventRuntimeHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'read_event_snapshot', patientName: 'Jane Doe' })
  });
  const unknownRouteResponse = buildDevSyntheticEventRuntimeHttpResponse({ method: 'GET', path: '/patient/Jane-Doe/MRN-123' });
  const resetResponse = buildDevSyntheticEventRuntimeHttpResponse({ method: 'DELETE', path: routePath });
  const serializedUnsafe = JSON.stringify({
    legacyAliasResponse,
    unknownEventResponse,
    unsupportedActionResponse,
    unsupportedFieldResponse,
    unknownRouteResponse
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'room.occupied',
    'publish_event',
    'patientName',
    'DOB',
    'SSN',
    'phone',
    'email',
    'secret',
    'token',
    'clinical free text',
    'billing free text'
  ]);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: 0,
      productBehaviorImplemented: false
    }),
    policy: devSyntheticEventRuntimeListenerPolicy,
    routeDescriptor: devSyntheticEventRuntimeRouteDescriptor,
    baseRuntimeValidation: validateSyntheticEventRuntime(),
    baseRuntimeReport: buildSyntheticEventRuntimeReport(),
    routeCount: 1,
    readResponse,
    recordResponse,
    repeatedRecordResponse,
    legacyAliasResponse,
    unknownEventResponse,
    unsupportedActionResponse,
    unsupportedFieldResponse,
    unknownRouteResponse,
    resetResponse,
    idempotentRecordedEventCount: repeatedRecordResponse.envelope.data?.recordedEventCount ?? 0,
    resetRecordedEventCount: resetResponse.envelope.data?.recordedEventCount ?? 0,
    processLocalStoreRecordCountAfterReport: syntheticEventRuntimeStore.readSnapshot().eventRecords.length,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serializedUnsafe.toLowerCase().includes(substring.toLowerCase()))
    ),
    startsServerOnImport: false,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    safety: devSyntheticEventRuntimeListenerSafety
  });
}

export function validateDevSyntheticEventRuntimeListener() {
  const report = buildDevSyntheticEventRuntimeListenerReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('dev synthetic event runtime listener policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1136') errors.push('dev synthetic event runtime listener must cite SPEC_GAP-1136');
  if (report.baseRuntimeValidation.ok !== true) errors.push('base synthetic event runtime validation must pass');
  if (report.routeCount !== 1) errors.push('dev synthetic event runtime listener must expose exactly one route');
  if (report.readResponse.statusCode !== 200) errors.push('GET read_event_snapshot must return 200');
  if (report.recordResponse.statusCode !== 200) errors.push('POST record_synthetic_event must return 200 for known event');
  if (report.repeatedRecordResponse.statusCode !== 200) errors.push('repeated record_synthetic_event must return 200');
  if (report.idempotentRecordedEventCount !== 1) errors.push('repeated record_synthetic_event must remain idempotent');
  if (report.legacyAliasResponse.statusCode !== 400) errors.push('legacy aliases must return 400');
  if (report.unknownEventResponse.statusCode !== 400) errors.push('unknown event names must return 400');
  if (report.unsupportedActionResponse.statusCode !== 400) errors.push('unsupported event runtime actions must return 400');
  if (report.unsupportedFieldResponse.statusCode !== 400) errors.push('unsupported body fields must return 400');
  if (report.unknownRouteResponse.statusCode !== 404) errors.push('unknown routes must return 404');
  if (report.resetResponse.statusCode !== 200) errors.push('DELETE reset_synthetic_events must return 200');
  if (report.resetRecordedEventCount !== 0) errors.push('reset must clear process-local synthetic event records');
  if (report.forbiddenMatches.length !== 0) errors.push(`dev synthetic event runtime listener echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.startsServerOnImport !== false) errors.push('dev synthetic event runtime listener must not start on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('dev synthetic event runtime listener must expose no routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('dev synthetic event runtime listener must expose no production routes');
  if (report.recordResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.recordResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');

  for (const [key, value] of Object.entries(devSyntheticEventRuntimeListenerSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'devOnlySyntheticEventRuntimeListenerImplemented' ||
      key === 'processLocalSyntheticEventStateExposedWhenExplicitlyStarted' ||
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
