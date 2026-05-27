import {
  getRemainingModuleVerticalSliceScenario,
  remainingModuleVerticalSliceScenarios
} from './remaining-module-vertical-slices.mjs';

export const remainingModuleM07DepthSpecGaps = Object.freeze({
  M00: 'SPEC_GAP-0970',
  M01: 'SPEC_GAP-0971',
  M02: 'SPEC_GAP-0972',
  M18: 'SPEC_GAP-0973',
  M20: 'SPEC_GAP-0974',
  M22: 'SPEC_GAP-0975',
  M23: 'SPEC_GAP-0976',
  M24: 'SPEC_GAP-0977',
  M25: 'SPEC_GAP-0978',
  M26: 'SPEC_GAP-0979',
  M27: 'SPEC_GAP-0980',
  M28: 'SPEC_GAP-0981',
  M29: 'SPEC_GAP-0982',
  M30: 'SPEC_GAP-0983',
  M31: 'SPEC_GAP-0984',
  M32: 'SPEC_GAP-0985',
  M33: 'SPEC_GAP-0986',
  M34: 'SPEC_GAP-0987',
  M35: 'SPEC_GAP-0988'
});

export const remainingModuleM07DepthBatches = Object.freeze([
  Object.freeze({ batchId: 'platform-governance', moduleIds: Object.freeze(['M00', 'M01', 'M34', 'M35']) }),
  Object.freeze({ batchId: 'physical-digital-operations', moduleIds: Object.freeze(['M02', 'M18', 'M20', 'M27']) }),
  Object.freeze({ batchId: 'data-integration-analytics', moduleIds: Object.freeze(['M22', 'M25', 'M26']) }),
  Object.freeze({ batchId: 'ai-rules-governance', moduleIds: Object.freeze(['M23', 'M24', 'M28']) }),
  Object.freeze({ batchId: 'operating-model-expansion', moduleIds: Object.freeze(['M29', 'M30', 'M31', 'M32', 'M33']) })
]);

const moduleDepthProfiles = Object.freeze({
  M00: Object.freeze({
    operatingModelLabel: 'Platform configuration readiness loop',
    workflowNoun: 'configuration packet',
    queueLabel: 'Tenant and policy readiness queue',
    evidenceLabel: 'configuration_source_labels_only',
    disabledRuntimeLabel: 'tenant_feature_rule_mutation_disabled',
    routeLayoutLabels: Object.freeze(['wizard review', 'flag matrix', 'publish hold', 'diff review', 'environment hold'])
  }),
  M01: Object.freeze({
    operatingModelLabel: 'Trust and privacy governance loop',
    workflowNoun: 'access packet',
    queueLabel: 'Identity, access, break-glass, and consent queue',
    evidenceLabel: 'trust_source_labels_only',
    disabledRuntimeLabel: 'auth_rbac_consent_runtime_disabled',
    routeLayoutLabels: Object.freeze(['role review', 'mapping review', 'access exception', 'break-glass hold', 'consent checkpoint'])
  }),
  M02: Object.freeze({
    operatingModelLabel: 'Digital twin visibility loop',
    workflowNoun: 'location confidence packet',
    queueLabel: 'Map, anchor, confidence, asset, and simulation queue',
    evidenceLabel: 'rtls_source_labels_only',
    disabledRuntimeLabel: 'live_rtls_ingestion_disabled',
    routeLayoutLabels: Object.freeze(['map canvas', 'anchor review', 'confidence trend', 'asset proximity', 'simulation hold'])
  }),
  M18: Object.freeze({
    operatingModelLabel: 'Concierge communication readiness loop',
    workflowNoun: 'concierge draft packet',
    queueLabel: 'Inbox, forms, wait-time, and message queue',
    evidenceLabel: 'concierge_source_labels_only',
    disabledRuntimeLabel: 'outbound_patient_message_disabled',
    routeLayoutLabels: Object.freeze(['inbox triage', 'campaign draft', 'forms review', 'wait label', 'financial message hold'])
  }),
  M20: Object.freeze({
    operatingModelLabel: 'Asset and room operations readiness loop',
    workflowNoun: 'asset readiness packet',
    queueLabel: 'Asset, supply, EVS, cleaning, and inventory queue',
    evidenceLabel: 'assetops_source_labels_only',
    disabledRuntimeLabel: 'asset_evs_inventory_mutation_disabled',
    routeLayoutLabels: Object.freeze(['asset command', 'supply review', 'EVS queue', 'cleaning hold', 'inventory timeline'])
  }),
  M22: Object.freeze({
    operatingModelLabel: 'Executive intelligence review loop',
    workflowNoun: 'metric review packet',
    queueLabel: 'Outcome, quality, revenue, equity, and forecast queue',
    evidenceLabel: 'intelligence_source_labels_only',
    disabledRuntimeLabel: 'analytics_computation_disabled',
    routeLayoutLabels: Object.freeze(['executive rollup', 'quality revenue', 'equity slice', 'forecast hold', 'metric drilldown'])
  }),
  M23: Object.freeze({
    operatingModelLabel: 'Draft-only copilot governance loop',
    workflowNoun: 'copilot review packet',
    queueLabel: 'Prompt, agent run, tool approval, and source attribution queue',
    evidenceLabel: 'copilot_source_labels_only',
    disabledRuntimeLabel: 'ai_model_tool_execution_disabled',
    routeLayoutLabels: Object.freeze(['copilot draft', 'agent inspection', 'prompt review', 'tool hold', 'RAG source trace'])
  }),
  M24: Object.freeze({
    operatingModelLabel: 'AI governance evidence loop',
    workflowNoun: 'model governance packet',
    queueLabel: 'Model, bias, drift, override, and boundary queue',
    evidenceLabel: 'govern_source_labels_only',
    disabledRuntimeLabel: 'model_policy_execution_disabled',
    routeLayoutLabels: Object.freeze(['governance console', 'model card', 'bias drift', 'override audit', 'boundary board'])
  }),
  M25: Object.freeze({
    operatingModelLabel: 'Integration readiness loop',
    workflowNoun: 'integration readiness packet',
    queueLabel: 'FHIR, HL7, X12, device, and adapter queue',
    evidenceLabel: 'integrate_source_labels_only',
    disabledRuntimeLabel: 'integration_calls_disabled',
    routeLayoutLabels: Object.freeze(['hub review', 'FHIR map', 'HL7 monitor', 'X12 dashboard', 'adapter hold'])
  }),
  M26: Object.freeze({
    operatingModelLabel: 'Data platform governance loop',
    workflowNoun: 'data governance packet',
    queueLabel: 'Graph, search, retention, lineage, and quality queue',
    evidenceLabel: 'data_source_labels_only',
    disabledRuntimeLabel: 'database_query_job_execution_disabled',
    routeLayoutLabels: Object.freeze(['cloud console', 'graph review', 'search admin', 'retention board', 'quality monitor'])
  }),
  M27: Object.freeze({
    operatingModelLabel: 'Virtual care readiness loop',
    workflowNoun: 'virtual care packet',
    queueLabel: 'Telehealth, remote signal, escalation, and device onboarding queue',
    evidenceLabel: 'virtualcare_source_labels_only',
    disabledRuntimeLabel: 'telehealth_rpm_patient_message_disabled',
    routeLayoutLabels: Object.freeze(['hybrid board', 'telehealth queue', 'remote signal', 'escalation hold', 'device onboarding'])
  }),
  M28: Object.freeze({
    operatingModelLabel: 'Rules governance review loop',
    workflowNoun: 'rule review packet',
    queueLabel: 'Rule draft, standing order, payer rule, stop logic, and simulation queue',
    evidenceLabel: 'rules_source_labels_only',
    disabledRuntimeLabel: 'rule_publish_evaluation_disabled',
    routeLayoutLabels: Object.freeze(['rule draft', 'standing order', 'payer rule', 'stop logic', 'simulation hold'])
  }),
  M29: Object.freeze({
    operatingModelLabel: 'Excellence learning loop',
    workflowNoun: 'improvement packet',
    queueLabel: 'Defect, training, root-cause, and experiment queue',
    evidenceLabel: 'excellence_source_labels_only',
    disabledRuntimeLabel: 'defect_training_improvement_mutation_disabled',
    routeLayoutLabels: Object.freeze(['loop board', 'defect review', 'training tracker', 'RCA canvas', 'experiment hold'])
  }),
  M30: Object.freeze({
    operatingModelLabel: 'Primary care service playbook loop',
    workflowNoun: 'service playbook packet',
    queueLabel: 'AWV, TCM, chronic follow-up, procedure, vaccine, and lab queue',
    evidenceLabel: 'playbook_source_labels_only',
    disabledRuntimeLabel: 'service_workflow_activation_disabled',
    routeLayoutLabels: Object.freeze(['playbook home', 'AWV IPPE', 'TCM command', 'chronic follow-up', 'service guardrail'])
  }),
  M31: Object.freeze({
    operatingModelLabel: 'Specialty pack readiness loop',
    workflowNoun: 'specialty pack packet',
    queueLabel: 'Catalog, workflow, UI pack, metric, and deployment queue',
    evidenceLabel: 'specialty_source_labels_only',
    disabledRuntimeLabel: 'specialty_pack_deployment_disabled',
    routeLayoutLabels: Object.freeze(['catalog review', 'workflow composer', 'UI preview', 'metric mapper', 'deployment hold'])
  }),
  M32: Object.freeze({
    operatingModelLabel: 'Supervision and credentialing review loop',
    workflowNoun: 'supervision packet',
    queueLabel: 'Assignment, chart-review, director, credentialing, and scope queue',
    evidenceLabel: 'supervision_source_labels_only',
    disabledRuntimeLabel: 'supervision_signoff_disabled',
    routeLayoutLabels: Object.freeze(['assignment board', 'chart queue', 'director console', 'credentialing tracker', 'scope matrix'])
  }),
  M33: Object.freeze({
    operatingModelLabel: 'Value-based contract review loop',
    workflowNoun: 'contract review packet',
    queueLabel: 'Performance, Stars/HEDIS, risk, attribution, and incentive queue',
    evidenceLabel: 'valuebased_source_labels_only',
    disabledRuntimeLabel: 'payer_reporting_calculation_disabled',
    routeLayoutLabels: Object.freeze(['contract cockpit', 'Stars HEDIS', 'risk board', 'attribution explorer', 'incentive hold'])
  }),
  M34: Object.freeze({
    operatingModelLabel: 'Developer platform readiness loop',
    workflowNoun: 'developer operations packet',
    queueLabel: 'SDK, environment, sandbox, and build harness queue',
    evidenceLabel: 'developer_source_labels_only',
    disabledRuntimeLabel: 'api_key_sdk_sandbox_execution_disabled',
    routeLayoutLabels: Object.freeze(['portal home', 'SDK explorer', 'environment console', 'sandbox hold', 'build harness'])
  }),
  M35: Object.freeze({
    operatingModelLabel: 'Security resilience review loop',
    workflowNoun: 'security readiness packet',
    queueLabel: 'Incident, downtime, continuity, and recovery queue',
    evidenceLabel: 'security_source_labels_only',
    disabledRuntimeLabel: 'security_incident_execution_disabled',
    routeLayoutLabels: Object.freeze(['SOC review', 'incident console', 'downtime board', 'continuity runbook', 'recovery drill'])
  })
});

function routeSpecificSections(scenario, profile) {
  return Object.freeze(
    scenario.screens.map((screen, index) => {
      const panel = scenario.screenPanels[screen.screenId];
      const readinessDomain = scenario.readinessDomains[index % scenario.readinessDomains.length];
      const stageLabel = scenario.workflowStageLabels[index % scenario.workflowStageLabels.length];
      const routeLayoutLabel = profile.routeLayoutLabels[index % profile.routeLayoutLabels.length];

      return Object.freeze({
        screenId: screen.screenId,
        route: screen.route,
        title: screen.title,
        routeLayoutLabel,
        workbenchTitle: `${screen.title} ${profile.workflowNoun}`,
        productIntent: `${routeLayoutLabel} for ${readinessDomain}`,
        primaryLocalControl: `select ${profile.workflowNoun}`,
        secondaryLocalControl: `filter ${routeLayoutLabel} labels`,
        routeSpecificRows: Object.freeze(
          panel.rows.map((row, rowIndex) =>
            Object.freeze({
              rowKey: `${screen.screenId}-row-${rowIndex + 1}`,
              label: row,
              ownerLabel: scenario.primaryUserLabels[rowIndex % scenario.primaryUserLabels.length],
              domainLabel: scenario.readinessDomains[rowIndex % scenario.readinessDomains.length],
              stageLabel: scenario.workflowStageLabels[rowIndex % scenario.workflowStageLabels.length],
              statusLabel: rowIndex === 0 ? 'ready_for_review' : rowIndex === 1 ? 'watch_label' : rowIndex === 2 ? 'human_review_required' : 'execution_disabled'
            })
          )
        ),
        safeStateLabel: `${profile.evidenceLabel} / ${profile.disabledRuntimeLabel}`,
        stageLabel
      });
    })
  );
}

function makeDepthScenario(baseScenario) {
  const profile = moduleDepthProfiles[baseScenario.moduleId];
  const batch = remainingModuleM07DepthBatches.find((candidate) => candidate.moduleIds.includes(baseScenario.moduleId));

  return Object.freeze({
    ...baseScenario,
    specGapId: remainingModuleM07DepthSpecGaps[baseScenario.moduleId],
    checkpointSpecGapId: 'SPEC_GAP-0989',
    productDepthLevel: 'm07_depth_synthetic_vertical_slice',
    sharedRendererPrimary: false,
    moduleSpecificClientRequired: true,
    batchId: batch?.batchId ?? 'remaining-module-depth',
    operatingModelLabel: profile.operatingModelLabel,
    workflowNoun: profile.workflowNoun,
    queueLabel: profile.queueLabel,
    evidenceLabel: profile.evidenceLabel,
    disabledRuntimeLabel: profile.disabledRuntimeLabel,
    routeSpecificSections: routeSpecificSections(baseScenario, profile),
    localInteractionLabels: Object.freeze([
      `select ${profile.workflowNoun}`,
      `filter ${profile.queueLabel}`,
      'expand source trace drawer',
      'switch PHI-safe state label'
    ]),
    routeSpecificLayoutsImplemented: true,
    m07StyleSyntheticDepthImplemented: true
  });
}

export const remainingModuleM07DepthScenarios = Object.freeze(remainingModuleVerticalSliceScenarios.map((scenario) => makeDepthScenario(scenario)));

const depthScenariosByModuleId = new Map(remainingModuleM07DepthScenarios.map((scenario) => [scenario.moduleId, scenario]));

export function getRemainingModuleM07DepthScenario(moduleId) {
  return depthScenariosByModuleId.get(moduleId) ?? null;
}

export function getRemainingModuleM07DepthScreen(moduleId, screenId) {
  const scenario = getRemainingModuleM07DepthScenario(moduleId);
  return scenario?.routeSpecificSections.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildRemainingModuleM07DepthReport() {
  const forbiddenRuntimeFlags = [
    'productBehaviorImplemented',
    'callsApi',
    'persistsData',
    'performsAuthorization',
    'enforcesRbac',
    'enforcesAbac',
    'createsAuditRecords',
    'persistsAuditRecords',
    'persistsAuditLog',
    'performsDatabaseAccess',
    'emitsEvents',
    'consumesEvents',
    'performsWorkflowRouting',
    'performsWriteback',
    'callsExternalIntegrations',
    'sendsPatientCommunications',
    'performsClinicalDecisioning',
    'performsBillingCodingOrClaimActions',
    'determinesMedicalNecessity',
    'placesOrders',
    'deniesCare',
    'performsInfectionControlDecisioning',
    'performsAiBehavior'
  ];

  const forbiddenFlagHits = remainingModuleM07DepthScenarios.flatMap((scenario) =>
    forbiddenRuntimeFlags
      .filter((flag) => scenario.safety[flag] !== false)
      .map((flag) => `${scenario.moduleId}.${flag}`)
  );

  return Object.freeze({
    specGapRange: 'SPEC_GAP-0970..SPEC_GAP-0989',
    checkpointSpecGapId: 'SPEC_GAP-0989',
    moduleCount: remainingModuleM07DepthScenarios.length,
    routeCount: remainingModuleM07DepthScenarios.reduce((total, scenario) => total + scenario.routeCount, 0),
    batchCount: remainingModuleM07DepthBatches.length,
    namedClientCount: remainingModuleM07DepthScenarios.length,
    moduleIds: remainingModuleM07DepthScenarios.map((scenario) => scenario.moduleId),
    productDepthLevel: 'm07_depth_synthetic_vertical_slice',
    sharedRendererPrimary: false,
    routeSpecificLayoutsImplemented: true,
    productBehaviorImplemented: false,
    generatedSpecGaps: 0,
    forbiddenFlagHits,
    sideEffectFree: forbiddenFlagHits.length === 0
  });
}

export function validateRemainingModuleM07DepthSlices() {
  const errors = [];

  for (const scenario of remainingModuleM07DepthScenarios) {
    const baseScenario = getRemainingModuleVerticalSliceScenario(scenario.moduleId);
    if (!baseScenario) errors.push(`${scenario.moduleId} missing base remaining-module scenario`);
    if (!remainingModuleM07DepthSpecGaps[scenario.moduleId]) errors.push(`${scenario.moduleId} missing SPEC_GAP`);
    if (scenario.routeCount !== 5) errors.push(`${scenario.moduleId} expected five routes`);
    if (scenario.routeSpecificSections.length !== 5) errors.push(`${scenario.moduleId} expected five route-specific sections`);
    if (scenario.productDepthLevel !== 'm07_depth_synthetic_vertical_slice') errors.push(`${scenario.moduleId} expected M07-depth level`);
    if (scenario.sharedRendererPrimary !== false) errors.push(`${scenario.moduleId} shared renderer must not be primary`);
    if (scenario.moduleSpecificClientRequired !== true) errors.push(`${scenario.moduleId} expected module-specific client`);
    if (scenario.safety.productBehaviorImplemented !== false) errors.push(`${scenario.moduleId} product behavior must remain false`);
    if (scenario.safety.callsApi !== false) errors.push(`${scenario.moduleId} API calls must remain false`);
    if (scenario.safety.performsDatabaseAccess !== false) errors.push(`${scenario.moduleId} database access must remain false`);
    if (scenario.safety.performsWorkflowRouting !== false) errors.push(`${scenario.moduleId} workflow routing must remain false`);
    if (scenario.safety.performsAiBehavior !== false) errors.push(`${scenario.moduleId} AI behavior must remain false`);
  }

  const report = buildRemainingModuleM07DepthReport();
  if (report.moduleCount !== 19) errors.push(`expected 19 modules, got ${report.moduleCount}`);
  if (report.routeCount !== 95) errors.push(`expected 95 routes, got ${report.routeCount}`);
  if (report.forbiddenFlagHits.length > 0) errors.push(`forbidden runtime flags enabled: ${report.forbiddenFlagHits.join(', ')}`);

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
