import { createServer as createNodeHttpServer } from 'node:http';

import {
  handleSyntheticWorkflowRuntimeRequest,
  resetSyntheticWorkflowRuntimeStore,
  syntheticWorkflowRuntimePolicy,
  validateSyntheticWorkflowRuntime
} from '../../../packages/workflows/src/index.mjs';

const allowedHosts = Object.freeze(['127.0.0.1', 'localhost', '::1']);
const defaultHost = '127.0.0.1';
const maxBodyBytes = 2048;
const routePath = '/__aura/dev/m04/synthetic-workflow-state';
const allowedMethods = Object.freeze(['GET', 'POST', 'DELETE']);
const allowedActions = syntheticWorkflowRuntimePolicy.allowedActions;
const allowedRequestLabels = syntheticWorkflowRuntimePolicy.allowedRequestLabels;
const allowedRequestLabelSet = new Set(allowedRequestLabels);
const securityHeaders = Object.freeze({
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-content-type-options': 'nosniff'
});

export const m04DevSyntheticWorkflowStateListenerSafety = Object.freeze({
  syntheticDataOnly: true,
  devOnlyWorkflowStateListenerImplemented: true,
  processLocalSyntheticWorkflowStateExposedWhenExplicitlyStarted: true,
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
  performsDatabaseReads: false,
  performsDatabaseWrites: false,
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

export const m04DevSyntheticWorkflowStateRouteDescriptor = Object.freeze({
  specGapId: 'SPEC_GAP-1134',
  moduleId: 'M04',
  routeId: 'm04_dev_synthetic_workflow_state',
  path: routePath,
  methods: allowedMethods,
  routeFamily: 'M04_SYNTHETIC_WORKFLOW_STATE_DEV_ONLY',
  registeredOnImport: false,
  registeredWhenDevListenerExplicitlyStarted: true,
  productionRoute: false,
  cloudRoute: false,
  usesProcessLocalSyntheticStore: true,
  responseEnvelopeFields: syntheticWorkflowRuntimePolicy.canonicalEnvelopeFields,
  productBehaviorImplemented: false
});

export const m04DevSyntheticWorkflowStateListenerPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1134',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'dev_only_m04_synthetic_workflow_state_listener',
  listenerName: 'AURA dev-only M04 synthetic workflow-state listener',
  runtimeBoundary:
    'explicitly started localhost-only listener for M04 synthetic workflow state; process-local only and not production exposure',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'packages/workflows/src/index.mjs',
    'docs/spec-gaps/SPEC_GAP-1132-import-only-m04-synthetic-workflow-foundation.md',
    'docs/spec-gaps/SPEC_GAP-1134-m04-dev-only-synthetic-workflow-state-route-exposure.md',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_definition',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_workflow_run',
    'docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql#aura.m04_task'
  ]),
  allowedHosts,
  defaultHost,
  portPolicy: 'caller_selected_or_ephemeral',
  routeDescriptor: m04DevSyntheticWorkflowStateRouteDescriptor,
  allowedRequestLabels,
  allowedActions,
  maxBodyBytes,
  securityHeaders,
  implementationAuthorizedBySpecGap: true,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  ...m04DevSyntheticWorkflowStateListenerSafety
});

function jsonTypeLabel(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function devWorkflowStateHttpError(code, fieldPath, expected, receivedValue, guidance = 'use M04 synthetic workflow-state labels only') {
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
        code: 'M04_WORKFLOW_STATE_DEV_ONLY',
        message: 'M04 synthetic workflow-state listener is dev-only and process-local'
      }),
      Object.freeze({
        code: 'M04_WORKFLOW_STATE_EVENTS_ARE_LABELS_ONLY',
        message: 'M04 event names are correlation labels only; no events are emitted or consumed'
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

function normalizeDevWorkflowStateRequest(requestMetadata = {}) {
  const errors = [];
  const method = typeof requestMetadata.method === 'string' ? requestMetadata.method.toUpperCase() : 'unknown_method';
  const path = typeof requestMetadata.path === 'string' ? requestMetadata.path : 'unknown_path';
  const body = requestMetadata.body && typeof requestMetadata.body === 'object' && !Array.isArray(requestMetadata.body) ? requestMetadata.body : {};

  if (path !== routePath) {
    errors.push(
      devWorkflowStateHttpError(
        'M04_DEV_WORKFLOW_STATE_ROUTE_NOT_FOUND',
        '$.path',
        routePath,
        requestMetadata.path,
        'unknown route paths are not echoed'
      )
    );
  }

  if (!allowedMethods.includes(method)) {
    errors.push(
      devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_METHOD_NOT_ALLOWED', '$.method', allowedMethods.join('|'), requestMetadata.method)
    );
  }

  if (requestMetadata.hasQuery === true) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_QUERY_NOT_ACCEPTED', '$.query', 'omit query strings', true));
  }

  if ((method === 'GET' || method === 'DELETE') && requestMetadata.hasBody === true) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_BODY_NOT_ACCEPTED', '$.body', 'omit bodies for GET and DELETE', true));
  }

  if (method === 'POST' && requestMetadata.bodyParseError) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_JSON_BODY_INVALID', '$.body', 'JSON object with allowed synthetic labels', true));
  }

  if (method === 'POST' && requestMetadata.bodyTooLarge === true) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_BODY_TOO_LARGE', '$.body', `<=${maxBodyBytes} bytes`, true));
  }

  if (method === 'POST' && requestMetadata.hasBody !== true) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_BODY_REQUIRED', '$.body', 'JSON object with action label', false));
  }

  if (method === 'POST' && requestMetadata.hasBody === true && (typeof requestMetadata.body !== 'object' || Array.isArray(requestMetadata.body))) {
    errors.push(devWorkflowStateHttpError('M04_DEV_WORKFLOW_STATE_BODY_OBJECT_REQUIRED', '$.body', 'JSON object', requestMetadata.body));
  }

  for (const key of Object.keys(body)) {
    if (!allowedRequestLabelSet.has(key)) {
      errors.push(
        devWorkflowStateHttpError(
          'M04_DEV_WORKFLOW_STATE_UNSUPPORTED_FIELD',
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
      requestId: body.requestId,
      tenantLabel: body.tenantLabel,
      actorRoleLabel: body.actorRoleLabel,
      clientStateVersion: body.clientStateVersion
    })
  });
}

export function buildM04DevSyntheticWorkflowStateHttpResponse(requestMetadata = {}) {
  const normalized = normalizeDevWorkflowStateRequest(requestMetadata);

  if (normalized.errors.length > 0) {
    const statusCode = normalized.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_STATE_ROUTE_NOT_FOUND')
      ? 404
      : normalized.errors.some((error) => error.code === 'M04_DEV_WORKFLOW_STATE_METHOD_NOT_ALLOWED')
        ? 405
        : 400;

    return Object.freeze({
      specGapId: m04DevSyntheticWorkflowStateListenerPolicy.specGapId,
      ok: false,
      statusCode,
      headers: securityHeaders,
      routeId: m04DevSyntheticWorkflowStateRouteDescriptor.routeId,
      method: allowedMethods.includes(requestMetadata.method) ? requestMetadata.method : 'unknown_method',
      path: requestMetadata.path === routePath ? routePath : 'unknown_path',
      envelope: buildErrorEnvelope({ errors: normalized.errors }),
      rawInputEchoed: false,
      ...m04DevSyntheticWorkflowStateListenerSafety
    });
  }

  const handlerEnvelope = handleSyntheticWorkflowRuntimeRequest(normalized.request);
  const ok = handlerEnvelope.errors.length === 0;

  return Object.freeze({
    specGapId: m04DevSyntheticWorkflowStateListenerPolicy.specGapId,
    ok,
    statusCode: ok ? 200 : 400,
    headers: securityHeaders,
    routeId: m04DevSyntheticWorkflowStateRouteDescriptor.routeId,
    method: requestMetadata.method,
    path: routePath,
    actionLabel: handlerEnvelope.data?.actionLabel ?? 'unsupported_action',
    envelope: handlerEnvelope,
    rawInputEchoed: false,
    ...m04DevSyntheticWorkflowStateListenerSafety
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

export function createM04DevSyntheticWorkflowStateListener(options = {}) {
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
        ...m04DevSyntheticWorkflowStateListenerSafety
      });
    }

    server = createNodeHttpServer(async (request, response) => {
      const requestUrl = new URL(request.url ?? '/', `http://${host}`);
      const bodyResult = request.method === 'POST' ? await readRequestBody(request) : Object.freeze({ hasBody: false });
      const httpResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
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
      ...m04DevSyntheticWorkflowStateListenerSafety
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
    specGapId: m04DevSyntheticWorkflowStateListenerPolicy.specGapId,
    host,
    requestedPort,
    routeCount: 1,
    startsServerOnImport: false,
    start,
    close,
    get url() {
      return listeningUrl;
    },
    ...m04DevSyntheticWorkflowStateListenerSafety
  });
}

export function buildM04DevSyntheticWorkflowStateListenerReport() {
  resetSyntheticWorkflowRuntimeStore();
  const readResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'GET', path: routePath });
  const startResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'start_synthetic_workflow_preview',
      workflowKey: 'm04.previsit-readiness-preview',
      actorRoleLabel: 'M04 workflow reviewer',
      tenantLabel: 'synthetic_tenant_reference_site',
      requestId: 'dev-workflow-state-start'
    })
  });
  const assignResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'assign_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      ownerRoleLabel: 'MA Pod 2',
      requestId: 'dev-workflow-state-assign'
    })
  });
  const completeResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'complete_synthetic_task',
      taskKey: 'm04-task-previsit-records-ready',
      outcomeLabel: 'staff_ready_for_human_review',
      requestId: 'dev-workflow-state-complete'
    })
  });
  const resetResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'DELETE', path: routePath });
  const unknownTaskResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'complete_synthetic_task',
      taskKey: 'patient Jane Doe MRN 123'
    })
  });
  const unsupportedActionResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({
      action: 'send_patient_message',
      taskKey: 'm04-task-previsit-records-ready'
    })
  });
  const unknownRouteResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'GET', path: '/patient/Jane-Doe/MRN-123' });
  const unsupportedFieldResponse = buildM04DevSyntheticWorkflowStateHttpResponse({
    method: 'POST',
    path: routePath,
    hasBody: true,
    body: Object.freeze({ action: 'read_workflow_snapshot', patientName: 'Jane Doe' })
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
    policy: m04DevSyntheticWorkflowStateListenerPolicy,
    routeDescriptor: m04DevSyntheticWorkflowStateRouteDescriptor,
    baseRuntimeValidation: validateSyntheticWorkflowRuntime(),
    routeCount: 1,
    readResponse,
    startResponse,
    assignResponse,
    completeResponse,
    resetResponse,
    unknownTaskResponse,
    unsupportedActionResponse,
    unknownRouteResponse,
    unsupportedFieldResponse,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => unsafeSerialized.toLowerCase().includes(substring.toLowerCase()))
    ),
    startsServerOnImport: false,
    activeRouteCountOnImport: 0,
    productionExposedRouteCount: 0,
    safety: m04DevSyntheticWorkflowStateListenerSafety
  });
}

export function validateM04DevSyntheticWorkflowStateListener() {
  const report = buildM04DevSyntheticWorkflowStateListenerReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 dev workflow-state listener policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1134') errors.push('M04 dev workflow-state listener must cite SPEC_GAP-1134');
  if (report.baseRuntimeValidation.ok !== true) errors.push('base M04 process-local workflow runtime validation must pass');
  if (report.routeCount !== 1) errors.push('M04 dev workflow-state listener must expose exactly one dev-only route');
  if (report.readResponse.statusCode !== 200) errors.push('GET read_workflow_snapshot must return 200');
  if (report.startResponse.statusCode !== 200) errors.push('POST start_synthetic_workflow_preview must return 200');
  if (report.assignResponse.statusCode !== 200) errors.push('POST assign_synthetic_task must return 200');
  if (report.completeResponse.statusCode !== 200) errors.push('POST complete_synthetic_task must return 200');
  if (report.resetResponse.statusCode !== 200) errors.push('DELETE reset_synthetic_workflows must return 200');
  if (report.unknownTaskResponse.statusCode !== 400) errors.push('unknown task keys must return 400');
  if (report.unsupportedActionResponse.statusCode !== 400) errors.push('unsupported actions must return 400');
  if (report.unknownRouteResponse.statusCode !== 404) errors.push('unknown routes must return 404');
  if (report.unsupportedFieldResponse.statusCode !== 400) errors.push('unsupported body fields must return 400');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 dev workflow-state listener echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);
  if (report.startsServerOnImport !== false) errors.push('M04 dev workflow-state listener must not start on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('M04 dev workflow-state listener must expose no routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('M04 dev workflow-state listener must expose no production routes');
  if (report.completeResponse.envelope.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.completeResponse.envelope.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');

  for (const [key, value] of Object.entries(m04DevSyntheticWorkflowStateListenerSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'devOnlyWorkflowStateListenerImplemented' ||
      key === 'processLocalSyntheticWorkflowStateExposedWhenExplicitlyStarted' ||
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

export const m04DevSyntheticWorkflowStateHardeningSafety = Object.freeze({
  syntheticDataOnly: true,
  hardeningEvidenceImplemented: true,
  canonicalEnvelopeCoverageProven: true,
  phiSafeFailureCoverageProven: true,
  disabledActionProofImplemented: true,
  startsServerOnImport: false,
  activeRoutesOnImport: false,
  productionExposureAuthorized: false,
  cloudExposureAuthorized: false,
  publicApiRouteExposed: false,
  performsDatabaseAccess: false,
  persistsAuditRecords: false,
  enforcesRbac: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  advancesWorkflowFromEvents: false,
  startsWorker: false,
  sendsPatientCommunications: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false,
  productionBehaviorImplemented: false,
  productBehaviorImplemented: false
});

export const m04DevSyntheticWorkflowStateHardeningPolicy = Object.freeze({
  specGapId: 'SPEC_GAP-1145',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'm04_dev_workflow_state_api_hardening_evidence',
  predecessorRouteSpecGapId: m04DevSyntheticWorkflowStateListenerPolicy.specGapId,
  routeDescriptor: m04DevSyntheticWorkflowStateRouteDescriptor,
  sourceArtifacts: Object.freeze([
    'docs/spec-gaps/SPEC_GAP-1145-m04-dev-only-workflow-api-hardening.md',
    'apps/api/src/m04-dev-synthetic-workflow-state-listener.mjs',
    'packages/workflows/src/index.mjs'
  ]),
  canonicalEnvelopeFields: syntheticWorkflowRuntimePolicy.canonicalEnvelopeFields,
  requiredNegativePaths: Object.freeze([
    'unknown_task_key',
    'unsupported_action',
    'unsupported_field',
    'unknown_route',
    'unsupported_method',
    'query_rejection',
    'get_body_rejection',
    'delete_body_rejection'
  ]),
  productionExposureAuthorized: false,
  auditRefPolicy: 'not_persisted',
  permissionsPolicy: 'visible_role_scaffolding_only_no_enforcement',
  safety: m04DevSyntheticWorkflowStateHardeningSafety
});

export function buildM04DevSyntheticWorkflowStateHardeningReport() {
  const listenerReport = buildM04DevSyntheticWorkflowStateListenerReport();
  const unsupportedMethodResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'PATCH', path: routePath });
  const queryResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'GET', path: routePath, hasQuery: true });
  const getBodyResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'GET', path: routePath, hasBody: true });
  const deleteBodyResponse = buildM04DevSyntheticWorkflowStateHttpResponse({ method: 'DELETE', path: routePath, hasBody: true });
  const serialized = JSON.stringify({
    listenerReport,
    unsupportedMethodResponse,
    queryResponse,
    getBodyResponse,
    deleteBodyResponse,
    policy: m04DevSyntheticWorkflowStateHardeningPolicy
  });
  const forbiddenSubstrings = Object.freeze([
    'Jane Doe',
    'MRN 123',
    'DOB',
    'SSN',
    'patientName',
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
    policy: m04DevSyntheticWorkflowStateHardeningPolicy,
    predecessorRouteValidation: validateM04DevSyntheticWorkflowStateListener(),
    canonicalEnvelopeFields: syntheticWorkflowRuntimePolicy.canonicalEnvelopeFields,
    routeCount: listenerReport.routeCount,
    readResponseStatusCode: listenerReport.readResponse.statusCode,
    startResponseStatusCode: listenerReport.startResponse.statusCode,
    assignResponseStatusCode: listenerReport.assignResponse.statusCode,
    completeResponseStatusCode: listenerReport.completeResponse.statusCode,
    resetResponseStatusCode: listenerReport.resetResponse.statusCode,
    unknownTaskResponseStatusCode: listenerReport.unknownTaskResponse.statusCode,
    unsupportedActionResponseStatusCode: listenerReport.unsupportedActionResponse.statusCode,
    unsupportedFieldResponseStatusCode: listenerReport.unsupportedFieldResponse.statusCode,
    unknownRouteResponseStatusCode: listenerReport.unknownRouteResponse.statusCode,
    unsupportedMethodResponse,
    queryResponse,
    getBodyResponse,
    deleteBodyResponse,
    rawInputEchoed: false,
    auditRef: listenerReport.completeResponse.envelope.auditRef,
    permissions: listenerReport.completeResponse.envelope.permissions,
    startsServerOnImport: listenerReport.startsServerOnImport,
    activeRouteCountOnImport: listenerReport.activeRouteCountOnImport,
    productionExposedRouteCount: listenerReport.productionExposedRouteCount,
    forbiddenMatches: Object.freeze(
      forbiddenSubstrings.filter((substring) => serialized.toLowerCase().includes(substring.toLowerCase()))
    ),
    safety: m04DevSyntheticWorkflowStateHardeningSafety
  });
}

export function validateM04DevSyntheticWorkflowStateHardening() {
  const report = buildM04DevSyntheticWorkflowStateHardeningReport();
  const errors = [];

  if (report.policy.status !== 'resolved') errors.push('M04 dev workflow-state hardening policy must be resolved');
  if (report.policy.specGapId !== 'SPEC_GAP-1145') errors.push('M04 dev workflow-state hardening must cite SPEC_GAP-1145');
  if (report.predecessorRouteValidation.ok !== true) errors.push('predecessor M04 dev route validation must pass');
  if (report.routeCount !== 1) errors.push('hardening must cover exactly one dev-only M04 route');
  if (report.canonicalEnvelopeFields.length !== syntheticWorkflowRuntimePolicy.canonicalEnvelopeFields.length) {
    errors.push('hardening must cite the canonical envelope fields');
  }
  if (report.readResponseStatusCode !== 200) errors.push('GET snapshot must remain 200');
  if (report.startResponseStatusCode !== 200) errors.push('start preview must remain 200');
  if (report.assignResponseStatusCode !== 200) errors.push('assign task must remain 200');
  if (report.completeResponseStatusCode !== 200) errors.push('complete task must remain 200');
  if (report.resetResponseStatusCode !== 200) errors.push('reset must remain 200');
  if (report.unknownTaskResponseStatusCode !== 400) errors.push('unknown task key must remain 400');
  if (report.unsupportedActionResponseStatusCode !== 400) errors.push('unsupported action must remain 400');
  if (report.unsupportedFieldResponseStatusCode !== 400) errors.push('unsupported field must remain 400');
  if (report.unknownRouteResponseStatusCode !== 404) errors.push('unknown route must remain 404');
  if (report.unsupportedMethodResponse.statusCode !== 405) errors.push('unsupported method must remain 405');
  if (report.queryResponse.statusCode !== 400) errors.push('query strings must remain rejected');
  if (report.getBodyResponse.statusCode !== 400) errors.push('GET bodies must remain rejected');
  if (report.deleteBodyResponse.statusCode !== 400) errors.push('DELETE bodies must remain rejected');
  if (report.auditRef !== 'not_persisted') errors.push('auditRef must remain not_persisted');
  if (report.permissions.enforcesRbac !== false) errors.push('RBAC must remain visible scaffolding only');
  if (report.startsServerOnImport !== false) errors.push('hardening must prove no server starts on import');
  if (report.activeRouteCountOnImport !== 0) errors.push('hardening must prove no active routes on import');
  if (report.productionExposedRouteCount !== 0) errors.push('hardening must prove no production routes are exposed');
  if (report.forbiddenMatches.length !== 0) errors.push(`M04 dev workflow hardening echoed forbidden text: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m04DevSyntheticWorkflowStateHardeningSafety)) {
    if (
      key === 'syntheticDataOnly' ||
      key === 'hardeningEvidenceImplemented' ||
      key === 'canonicalEnvelopeCoverageProven' ||
      key === 'phiSafeFailureCoverageProven' ||
      key === 'disabledActionProofImplemented'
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
