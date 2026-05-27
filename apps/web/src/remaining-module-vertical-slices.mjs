import { adminStudioRuntimeRoutes, adminStudioShellSafety } from './admin-studio-shells.mjs';
import { assetOpsRuntimeRoutes, assetOpsShellSafety } from './assetops-shells.mjs';
import { copilotRuntimeRoutes, copilotShellSafety } from './copilot-shells.mjs';
import { dataRuntimeRoutes, dataShellSafety } from './data-shells.mjs';
import { developerPlatformRuntimeRoutes, developerPlatformShellSafety } from './developer-platform-shells.mjs';
import { excellenceRuntimeRoutes, excellenceShellSafety } from './excellence-shells.mjs';
import { flowRtlsRuntimeRoutes, flowRtlsShellSafety } from './flow-rtls-shells.mjs';
import { governRuntimeRoutes, governShellSafety } from './govern-shells.mjs';
import { integrateRuntimeRoutes, integrateShellSafety } from './integrate-shells.mjs';
import { intelligenceRuntimeRoutes, intelligenceShellSafety } from './intelligence-shells.mjs';
import { patientConciergeRuntimeRoutes, patientConciergeShellSafety } from './patient-concierge-shells.mjs';
import { playbookRuntimeRoutes, playbookShellSafety } from './playbook-shells.mjs';
import { rulesStudioRuntimeRoutes, rulesStudioShellSafety } from './rules-studio-shells.mjs';
import { securityOpsRuntimeRoutes, securityOpsShellSafety } from './security-ops-shells.mjs';
import { specialtyPackRuntimeRoutes, specialtyPackShellSafety } from './specialty-pack-shells.mjs';
import { supervisionRuntimeRoutes, supervisionShellSafety } from './supervision-shells.mjs';
import { trustRuntimeRoutes, trustShellSafety } from './trust-shells.mjs';
import { valueBasedRuntimeRoutes, valueBasedShellSafety } from './value-based-shells.mjs';
import { virtualCareRuntimeRoutes, virtualCareShellSafety } from './virtualcare-shells.mjs';

export const remainingVerticalSliceModuleIds = Object.freeze([
  'M00',
  'M01',
  'M02',
  'M18',
  'M20',
  'M22',
  'M23',
  'M24',
  'M25',
  'M26',
  'M27',
  'M28',
  'M29',
  'M30',
  'M31',
  'M32',
  'M33',
  'M34',
  'M35'
]);

const commonSafety = Object.freeze({
  syntheticDataOnly: true,
  browserVisibleProductSurface: true,
  productUiFinalized: true,
  routeToRouteContextImplemented: true,
  productBehaviorImplemented: false,
  callsApi: false,
  persistsData: false,
  performsAuthorization: false,
  enforcesRbac: false,
  enforcesAbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  callsExternalSystems: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  determinesMedicalNecessity: false,
  placesOrders: false,
  deniesCare: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

const statePack = Object.freeze([
  Object.freeze({ stateKey: 'loading', label: 'loading synthetic labels only', behavior: 'show local skeletons without API calls' }),
  Object.freeze({ stateKey: 'empty', label: 'empty review state', behavior: 'show no synthetic work without creating records' }),
  Object.freeze({ stateKey: 'error', label: 'safe degraded state', behavior: 'show PHI-safe error labels without raw values' }),
  Object.freeze({ stateKey: 'permission-denied', label: 'permission label only', behavior: 'show disabled-access context without RBAC enforcement' }),
  Object.freeze({ stateKey: 'offline-degraded', label: 'offline review mode', behavior: 'show cached source labels without live integrations' }),
  Object.freeze({ stateKey: 'human-review-required', label: 'human review required', behavior: 'disable finalization, routing, writeback, messaging, and audit persistence' })
]);

const dueWindowLabels = Object.freeze(['pre-clinic review', 'first-wave readiness', 'midday checkpoint', 'end-of-day governance']);
const stateLabels = Object.freeze(['readiness_green', 'readiness_yellow', 'human_review_required', 'readiness_red']);
const priorityLabels = Object.freeze(['steady', 'watch', 'review', 'blocked']);

const moduleProductDepth = Object.freeze({
  M00: Object.freeze({
    productBrief: 'Configuration command surface for tenant setup, feature flags, policy versioning, and environment readiness.',
    primaryUserLabels: Object.freeze(['Platform operator', 'Configuration owner', 'Implementation lead', 'Governance reviewer']),
    readinessDomains: Object.freeze(['Tenant setup', 'Feature flags', 'Policy packs', 'Environment readiness']),
    workflowStageLabels: Object.freeze(['Draft tenant context', 'Review flag exposure', 'Compare configuration', 'Hold publish for human review']),
    workstreamLabels: Object.freeze(['Reference tenant rollout', 'Feature flag review', 'Configuration diff packet', 'Environment readiness hold'])
  }),
  M01: Object.freeze({
    productBrief: 'Trust operations surface for roles, group mapping, access review, consent, and break-glass preparedness.',
    primaryUserLabels: Object.freeze(['Access administrator', 'Privacy reviewer', 'Clinic operations lead', 'Medical director reviewer']),
    readinessDomains: Object.freeze(['Role bundles', 'Group mapping', 'Access reviews', 'Consent review']),
    workflowStageLabels: Object.freeze(['Inspect role bundle', 'Compare identity source', 'Queue access exceptions', 'Hold live enforcement']),
    workstreamLabels: Object.freeze(['Role bundle readiness', 'Entra mapping review', 'Break-glass governance', 'Consent and ROI checkpoint'])
  }),
  M02: Object.freeze({
    productBrief: 'Digital twin visibility surface for simulated clinic map, anchor health, confidence trends, and asset proximity.',
    primaryUserLabels: Object.freeze(['Flow operations lead', 'Facilities reviewer', 'MA pod lead', 'Technical operations reviewer']),
    readinessDomains: Object.freeze(['Map readiness', 'Anchor health', 'Location confidence', 'Asset visibility']),
    workflowStageLabels: Object.freeze(['Review synthetic map', 'Inspect anchor labels', 'Compare confidence trend', 'Hold live RTLS ingestion']),
    workstreamLabels: Object.freeze(['Clinic map review', 'Anchor health review', 'Confidence trend review', 'Asset proximity review'])
  }),
  M18: Object.freeze({
    productBrief: 'Patient-facing concierge review surface for inbox demand, digital forms, wait-time notices, and financial-message drafts.',
    primaryUserLabels: Object.freeze(['Front desk lead', 'Patient access reviewer', 'Financial experience reviewer', 'Clinic operations lead']),
    readinessDomains: Object.freeze(['Inbox readiness', 'Form readiness', 'Wait-time clarity', 'Message governance']),
    workflowStageLabels: Object.freeze(['Triage synthetic thread', 'Review form packet', 'Check wait-time label', 'Hold outbound communication']),
    workstreamLabels: Object.freeze(['Concierge inbox review', 'Digital forms readiness', 'Wait-time board review', 'Financial message draft hold'])
  }),
  M20: Object.freeze({
    productBrief: 'Asset and room operations surface for supplies, EVS turnover, equipment cleaning, and inventory event review.',
    primaryUserLabels: Object.freeze(['Asset operations lead', 'EVS reviewer', 'MA pod support', 'Facilities reviewer']),
    readinessDomains: Object.freeze(['Asset availability', 'Supply par', 'EVS turnover', 'Equipment cleaning']),
    workflowStageLabels: Object.freeze(['Review asset queue', 'Check supply label', 'Inspect EVS turnover', 'Hold maintenance task routing']),
    workstreamLabels: Object.freeze(['Asset command review', 'Supply par readiness', 'EVS turnover review', 'Equipment cleaning hold'])
  }),
  M22: Object.freeze({
    productBrief: 'Executive intelligence surface for outcome, revenue, quality, equity, and forecast review without live analytics computation.',
    primaryUserLabels: Object.freeze(['Executive reviewer', 'Quality lead', 'Revenue integrity reviewer', 'Analytics owner']),
    readinessDomains: Object.freeze(['Outcome view', 'Revenue view', 'Quality view', 'Equity view']),
    workflowStageLabels: Object.freeze(['Review static scorecard', 'Compare trend labels', 'Inspect equity slice', 'Hold publication']),
    workstreamLabels: Object.freeze(['Executive scorecard review', 'Quality revenue cockpit', 'Equity stratification review', 'Forecast packet hold'])
  }),
  M23: Object.freeze({
    productBrief: 'Copilot governance surface for draft-only agent context, prompt review, tool approval, and source attribution.',
    primaryUserLabels: Object.freeze(['AI safety reviewer', 'Prompt owner', 'Tool approval reviewer', 'Clinical governance reviewer']),
    readinessDomains: Object.freeze(['Prompt readiness', 'Tool approval', 'Source attribution', 'Model boundary']),
    workflowStageLabels: Object.freeze(['Review prompt card', 'Inspect agent run label', 'Check source trace', 'Hold model execution']),
    workstreamLabels: Object.freeze(['Draft copilot review', 'Agent run inspection', 'Prompt registry review', 'Tool approval hold'])
  }),
  M24: Object.freeze({
    productBrief: 'Model governance and regulatory boundary surface for model registry, bias/drift labels, override review, and evidence packets.',
    primaryUserLabels: Object.freeze(['AI governance lead', 'Compliance reviewer', 'Model steward', 'Safety reviewer']),
    readinessDomains: Object.freeze(['Model inventory', 'Bias review', 'Drift review', 'Regulatory boundary']),
    workflowStageLabels: Object.freeze(['Review model card', 'Inspect bias label', 'Check drift status', 'Hold governance publication']),
    workstreamLabels: Object.freeze(['Model registry review', 'Bias drift checkpoint', 'Override audit review', 'Regulatory boundary hold'])
  }),
  M25: Object.freeze({
    productBrief: 'Integration visibility surface for FHIR mapping, HL7 feed status, X12 transaction labels, and device adapter readiness.',
    primaryUserLabels: Object.freeze(['Integration lead', 'Interface analyst', 'Payer integration reviewer', 'Device integration reviewer']),
    readinessDomains: Object.freeze(['FHIR mapping', 'HL7 feed', 'X12 transaction', 'Adapter readiness']),
    workflowStageLabels: Object.freeze(['Review mapping', 'Inspect feed label', 'Check payer transaction', 'Hold integration calls']),
    workstreamLabels: Object.freeze(['FHIR mapping review', 'HL7 feed review', 'X12 transaction review', 'Adapter readiness hold'])
  }),
  M26: Object.freeze({
    productBrief: 'Data platform review surface for knowledge graph, search, retention, lineage, and data-quality labels.',
    primaryUserLabels: Object.freeze(['Data platform owner', 'Data governance reviewer', 'Search steward', 'Retention reviewer']),
    readinessDomains: Object.freeze(['Graph readiness', 'Search readiness', 'Retention policy', 'Data quality']),
    workflowStageLabels: Object.freeze(['Review graph node label', 'Inspect search index card', 'Check retention policy', 'Hold data job execution']),
    workstreamLabels: Object.freeze(['Data cloud review', 'Knowledge graph review', 'Search index review', 'Retention and quality hold'])
  }),
  M27: Object.freeze({
    productBrief: 'Hybrid care surface for telehealth queue, remote signal review, escalation labels, and device onboarding readiness.',
    primaryUserLabels: Object.freeze(['Virtual care lead', 'Telehealth coordinator', 'RPM reviewer', 'MA pod support']),
    readinessDomains: Object.freeze(['Telehealth queue', 'Remote signal', 'Escalation review', 'Device onboarding']),
    workflowStageLabels: Object.freeze(['Review hybrid queue', 'Inspect remote signal label', 'Check escalation context', 'Hold patient communication']),
    workstreamLabels: Object.freeze(['Hybrid care board review', 'Telehealth queue review', 'Remote signal checkpoint', 'Device onboarding hold'])
  }),
  M28: Object.freeze({
    productBrief: 'Rules Studio surface for rule drafting, standing-order labels, payer rule review, stop logic, and simulation evidence.',
    primaryUserLabels: Object.freeze(['Rules owner', 'Clinical governance reviewer', 'Payer rules reviewer', 'Safety reviewer']),
    readinessDomains: Object.freeze(['Rule draft', 'Standing order', 'Payer rule', 'Stop logic']),
    workflowStageLabels: Object.freeze(['Review draft rule', 'Inspect standing-order label', 'Compare stop logic', 'Hold publish']),
    workstreamLabels: Object.freeze(['Rules studio review', 'Standing order draft review', 'Payer rule review', 'Simulation evidence hold'])
  }),
  M29: Object.freeze({
    productBrief: 'Excellence loop surface for defect learning, training readiness, root-cause review, and improvement experiments.',
    primaryUserLabels: Object.freeze(['Excellence lead', 'Training reviewer', 'Operations coach', 'Clinic governance reviewer']),
    readinessDomains: Object.freeze(['Defect log', 'Training readiness', 'Root cause', 'Improvement experiment']),
    workflowStageLabels: Object.freeze(['Review defect label', 'Inspect training assignment', 'Compare root cause notes', 'Hold improvement routing']),
    workstreamLabels: Object.freeze(['Excellence loop review', 'Defect log review', 'Training readiness review', 'Improvement experiment hold'])
  }),
  M30: Object.freeze({
    productBrief: 'Primary-care service playbook surface for AWV, TCM, chronic follow-up, procedure, vaccine, and lab guardrails.',
    primaryUserLabels: Object.freeze(['Service playbook owner', 'NP owner reviewer', 'Quality reviewer', 'Clinic governance reviewer']),
    readinessDomains: Object.freeze(['AWV playbook', 'TCM playbook', 'Chronic follow-up', 'Procedure guardrail']),
    workflowStageLabels: Object.freeze(['Review service packet', 'Inspect visit-type guardrail', 'Check quality alignment', 'Hold workflow activation']),
    workstreamLabels: Object.freeze(['Primary care playbook home', 'AWV and IPPE packet', 'TCM command view', 'Service guardrail hold'])
  }),
  M31: Object.freeze({
    productBrief: 'Specialty pack surface for catalog review, workflow composition, UI pack preview, metric mapping, and deployment simulation.',
    primaryUserLabels: Object.freeze(['Specialty program lead', 'Workflow designer', 'UI pack reviewer', 'Implementation reviewer']),
    readinessDomains: Object.freeze(['Catalog readiness', 'Workflow composition', 'UI pack preview', 'Deployment simulation']),
    workflowStageLabels: Object.freeze(['Review specialty catalog', 'Inspect workflow map', 'Preview UI pack', 'Hold deployment']),
    workstreamLabels: Object.freeze(['Specialty catalog review', 'Workflow composer review', 'UI pack preview', 'Deployment simulation hold'])
  }),
  M32: Object.freeze({
    productBrief: 'Supervision surface for assignment labels, chart-review queue, medical-director oversight, credentialing, and scope policy.',
    primaryUserLabels: Object.freeze(['Medical director reviewer', 'Supervision coordinator', 'Credentialing reviewer', 'NP owner reviewer']),
    readinessDomains: Object.freeze(['Assignment readiness', 'Chart review', 'Credentialing', 'Scope policy']),
    workflowStageLabels: Object.freeze(['Review assignment label', 'Inspect chart-review queue', 'Check credentialing status', 'Hold signoff']),
    workstreamLabels: Object.freeze(['Supervision assignment review', 'Chart review queue', 'Medical director oversight', 'Scope policy hold'])
  }),
  M33: Object.freeze({
    productBrief: 'Value-based contract surface for payer performance, Stars/HEDIS labels, risk review, attribution, and incentive modeling.',
    primaryUserLabels: Object.freeze(['Contract performance lead', 'Quality measure reviewer', 'Risk documentation reviewer', 'Payer performance reviewer']),
    readinessDomains: Object.freeze(['Contract performance', 'Stars/HEDIS', 'Risk review', 'Attribution']),
    workflowStageLabels: Object.freeze(['Review contract scorecard', 'Inspect measure label', 'Check attribution context', 'Hold payer reporting']),
    workstreamLabels: Object.freeze(['Contract cockpit review', 'Stars HEDIS review', 'Risk review board', 'Attribution and incentive hold'])
  }),
  M34: Object.freeze({
    productBrief: 'Developer platform surface for SDK review, environment context, sandbox fixtures, and Codex build-harness evidence.',
    primaryUserLabels: Object.freeze(['Developer platform owner', 'SDK reviewer', 'Environment steward', 'Build harness reviewer']),
    readinessDomains: Object.freeze(['SDK explorer', 'Environment context', 'Sandbox fixtures', 'Build evidence']),
    workflowStageLabels: Object.freeze(['Review developer portal', 'Inspect SDK card', 'Check sandbox fixture label', 'Hold API-key creation']),
    workstreamLabels: Object.freeze(['Developer portal review', 'SDK explorer review', 'Environment console review', 'Build harness hold'])
  }),
  M35: Object.freeze({
    productBrief: 'Security operations surface for incident review, downtime readiness, continuity runbooks, recovery drills, and evidence labels.',
    primaryUserLabels: Object.freeze(['Security operations lead', 'Incident commander reviewer', 'Downtime coordinator', 'Continuity reviewer']),
    readinessDomains: Object.freeze(['Incident response', 'Downtime readiness', 'Continuity runbook', 'Recovery drill']),
    workflowStageLabels: Object.freeze(['Review incident board', 'Inspect downtime label', 'Check continuity runbook', 'Hold containment execution']),
    workstreamLabels: Object.freeze(['Security operations review', 'Incident response review', 'Downtime command review', 'Recovery drill hold'])
  })
});

function productDepthFor(moduleId) {
  return moduleProductDepth[moduleId];
}

function makeWorkstreams(moduleId, depth) {
  return Object.freeze(
    depth.workstreamLabels.map((label, index) =>
      Object.freeze({
        workstreamKey: `${moduleId.toLowerCase()}-${label.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-').replaceAll(/(^-|-$)/g, '')}`,
        workstreamLabel: label,
        ownerLabel: depth.primaryUserLabels[index % depth.primaryUserLabels.length],
        dueWindowLabel: dueWindowLabels[index % dueWindowLabels.length],
        stateLabel: stateLabels[index % stateLabels.length],
        priorityLabel: priorityLabels[index % priorityLabels.length],
        readinessScore: 92 - index * 9,
        blockerLabel: index < 2 ? 'no blocking synthetic item' : 'human review required before execution',
        sourceStatusLabel: 'source_metadata_only'
      })
    )
  );
}

function makeScreenPanels(routes, rowsByScreen = {}, depth) {
  return Object.freeze(
    Object.fromEntries(
      routes.map((route, index) => [
        route.screenId,
        Object.freeze({
          title: route.screenName,
          roleLabel: rowsByScreen[route.screenId]?.roleLabel ?? `${depth.primaryUserLabels[index % depth.primaryUserLabels.length]} synthetic review`,
          rows: Object.freeze(
            rowsByScreen[route.screenId]?.rows ?? [
              `${route.screenName} worklist`,
              depth.readinessDomains[index % depth.readinessDomains.length],
              depth.workflowStageLabels[index % depth.workflowStageLabels.length],
              'runtime action disabled'
            ]
          ),
          sequence: index + 1
        })
      ])
    )
  );
}

function screensFor(moduleId, routes) {
  return Object.freeze(
    routes.map((route, index) =>
      Object.freeze({
        moduleId,
        screenId: route.screenId,
        route: route.route,
        title: route.screenName,
        sequence: index + 1,
        productSurface: `synthetic_${moduleId.toLowerCase()}_product_vertical_slice`,
        sourceStatus: 'source_backed_route_runtime_disabled'
      })
    )
  );
}

const moduleConfigs = Object.freeze({
  M00: Object.freeze({
    title: 'AURA Admin Studio',
    moduleFocus: 'tenant, feature-flag, rule-pack, configuration, and environment-readiness operations',
    routeSource: adminStudioRuntimeRoutes,
    baseSafety: adminStudioShellSafety,
    rowsByScreen: Object.freeze({
      'M00-S01': Object.freeze({ rows: Object.freeze(['tenant creation disabled', 'site creation disabled', 'Left stepper', 'service-line creation disabled']) }),
      'M00-S02': Object.freeze({ rows: Object.freeze(['feature-flag changes disabled', 'enable feature flag disabled', 'rollout review label', 'rollback label only']) }),
      'M00-S03': Object.freeze({ rows: Object.freeze(['rule-pack draft label', 'configuration-profile publishing disabled', 'approve policy version disabled', 'policy-version approval disabled']) }),
      'M00-S04': Object.freeze({ rows: Object.freeze(['configuration diff label', 'Read-only diff canvas', 'environment comparison label', 'mutation disabled']) }),
      'M00-S05': Object.freeze({ rows: Object.freeze(['environment-readiness mutation disabled', 'Queue board for environment readiness', 'role-bundle updates disabled', 'human review required']) })
    }),
    disabledActionLabels: Object.freeze([
      'tenant creation disabled',
      'site creation disabled',
      'feature-flag changes disabled',
      'configuration-profile publishing disabled',
      'policy-version approval disabled',
      'role-bundle updates disabled',
      'environment-readiness mutation disabled',
      'create tenant disabled',
      'change feature flag disabled',
      'publish rule pack disabled',
      'approve policy version disabled',
      'mutate environment readiness disabled',
      'write audit note disabled'
    ])
  }),
  M01: Object.freeze({
    title: 'AURA Trust',
    moduleFocus: 'identity, roles, access review, break-glass, consent, and privacy governance',
    routeSource: trustRuntimeRoutes,
    baseSafety: trustShellSafety,
    rowsByScreen: Object.freeze({
      'M01-S01': Object.freeze({ rows: Object.freeze(['Role builder', 'Left stepper', 'RBAC evaluation disabled', 'ABAC evaluation disabled']) }),
      'M01-S02': Object.freeze({ rows: Object.freeze(['Entra group mapping', 'compare Entra group mapping', 'Entra calls disabled', 'authentication disabled']) }),
      'M01-S03': Object.freeze({ rows: Object.freeze(['Access review queue', 'Queue board for access-review metadata', 'authorization disabled', 'caregiver-access grants disabled']) }),
      'M01-S04': Object.freeze({ rows: Object.freeze(['Break-glass console', 'Break-glass board', 'break-glass opening or closing disabled', 'audit persistence disabled']) }),
      'M01-S05': Object.freeze({ rows: Object.freeze(['Consent/ROI viewer', 'inspect consent artifact', 'consent evaluation disabled', 'event emission disabled']) })
    }),
    disabledActionLabels: Object.freeze([
      'authenticate user disabled',
      'authentication disabled',
      'evaluate authorization disabled',
      'authorization disabled',
      'RBAC evaluation disabled',
      'ABAC evaluation disabled',
      'consent evaluation disabled',
      'caregiver-access grants disabled',
      'break-glass opening or closing disabled',
      'Entra calls disabled',
      'map Entra group disabled',
      'open break-glass session disabled',
      'change consent disabled',
      'persist audit record disabled'
    ])
  }),
  M02: Object.freeze({
    title: 'AURA Flow RTLS',
    moduleFocus: 'clinic digital twin, RTLS health, confidence, proximity, and simulation visibility',
    routeSource: flowRtlsRuntimeRoutes,
    baseSafety: flowRtlsShellSafety,
    rowsByScreen: Object.freeze({
      'M02-S01': Object.freeze({ rows: Object.freeze(['Live clinic map', 'Visualization canvas', 'RTLS ingestion disabled', 'semantic-location computation disabled']) }),
      'M02-S02': Object.freeze({ rows: Object.freeze(['RTLS anchor health board', 'flag stale RTLS signal', 'Azure IoT Hub calls disabled', 'edge gateway reads disabled']) }),
      'M02-S03': Object.freeze({ rows: Object.freeze(['Location confidence timeline', 'confidence', 'location ping normalization disabled', 'dwell-interval computation disabled']) }),
      'M02-S04': Object.freeze({ rows: Object.freeze(['Asset proximity view', 'request equipment search review', 'asset-state computation disabled', 'individual staff lookup disabled']) }),
      'M02-S05': Object.freeze({ rows: Object.freeze(['RTLS simulation console', 'Future mock-adapter behavior', 'event buffering or replay disabled', 'room assignment disabled']) })
    }),
    disabledActionLabels: Object.freeze([
      'read live RTLS disabled',
      'RTLS ingestion disabled',
      'vendor adapter calls disabled',
      'Azure IoT Hub calls disabled',
      'edge gateway reads disabled',
      'event buffering or replay disabled',
      'location ping normalization disabled',
      'semantic-location computation disabled',
      'room-state computation disabled',
      'asset-state computation disabled',
      'dwell-interval computation disabled',
      'live device reads disabled',
      'individual staff lookup disabled',
      'staff productivity scoring disabled',
      'room assignment disabled',
      'clinical decisions disabled',
      'update location disabled',
      'create movement event disabled',
      'run simulation disabled',
      'route workflow disabled',
      'write audit note disabled'
    ])
  }),
  M18: Object.freeze({
    title: 'AURA Patient Concierge',
    moduleFocus: 'inbox, SMS/web campaigns, digital forms, wait-time, and financial message review',
    routeSource: patientConciergeRuntimeRoutes,
    baseSafety: patientConciergeShellSafety,
    disabledActionLabels: Object.freeze([
      'send message disabled',
      'launch campaign disabled',
      'complete form disabled',
      'send wait update disabled',
      'send financial message disabled',
      'persist thread disabled'
    ])
  }),
  M20: Object.freeze({
    title: 'AURA AssetOps',
    moduleFocus: 'asset, supply, EVS, equipment-cleaning, and inventory operational visibility',
    routeSource: assetOpsRuntimeRoutes,
    baseSafety: assetOpsShellSafety,
    disabledActionLabels: Object.freeze([
      'assign asset disabled',
      'update par level disabled',
      'route EVS turnover disabled',
      'update cleaning status disabled',
      'create maintenance task disabled',
      'persist inventory event disabled'
    ])
  }),
  M22: Object.freeze({
    title: 'AURA Intelligence',
    moduleFocus: 'executive, quality, revenue, outcomes, equity, attribution, and trend review',
    routeSource: intelligenceRuntimeRoutes,
    baseSafety: intelligenceShellSafety,
    disabledActionLabels: Object.freeze([
      'calculate metric disabled',
      'export report disabled',
      'refresh warehouse disabled',
      'publish insight disabled',
      'run model disabled',
      'persist analytics snapshot disabled'
    ])
  }),
  M23: Object.freeze({
    title: 'AURA Copilot',
    moduleFocus: 'copilot panel, agent run inspection, prompt registry, tool approval, and source review',
    routeSource: copilotRuntimeRoutes,
    baseSafety: copilotShellSafety,
    rowsByScreen: Object.freeze({
      'M23-S01': Object.freeze({ rows: Object.freeze(['Copilot panel', 'Draft-only Copilot panel', 'AI output generation disabled', 'source attribution required']) }),
      'M23-S02': Object.freeze({ rows: Object.freeze(['Agent run inspector', 'Run context header', 'model gateway calls disabled', 'tool execution disabled']) }),
      'M23-S03': Object.freeze({ rows: Object.freeze(['Prompt registry', 'Filter bar', 'prompt execution disabled', 'reviewContext']) }),
      'M23-S04': Object.freeze({ rows: Object.freeze(['Tool approval queue', 'approve tool request disabled', 'tool execution disabled', 'audit persistence disabled']) }),
      'M23-S05': Object.freeze({ rows: Object.freeze(['RAG source viewer', 'Future RAG retrieval', 'RAG retrieval disabled', 'sourceAttribution']) })
    }),
    disabledActionLabels: Object.freeze([
      'run agent disabled',
      'model gateway calls disabled',
      'Azure OpenAI calls disabled',
      'RAG retrieval disabled',
      'prompt execution disabled',
      'tool execution disabled',
      'AI output generation disabled',
      'source attribution required',
      'clinical decisions disabled',
      'billing or coding actions disabled',
      'generate AI output disabled',
      'approve tool call disabled',
      'publish prompt disabled',
      'execute RAG lookup disabled',
      'persist AI audit disabled'
    ])
  }),
  M24: Object.freeze({
    title: 'AURA Govern',
    moduleFocus: 'AI governance, model registry, bias/drift, incident review, and compliance evidence',
    routeSource: governRuntimeRoutes,
    baseSafety: governShellSafety,
    disabledActionLabels: Object.freeze([
      'approve model disabled',
      'run bias evaluation disabled',
      'open compliance incident disabled',
      'publish governance evidence disabled',
      'change model policy disabled',
      'persist audit record disabled'
    ])
  }),
  M25: Object.freeze({
    title: 'AURA Integrate',
    moduleFocus: 'integration hub, FHIR mapping, HL7 feed, payer API, device, and registry visibility',
    routeSource: integrateRuntimeRoutes,
    baseSafety: integrateShellSafety,
    disabledActionLabels: Object.freeze([
      'call integration disabled',
      'publish FHIR map disabled',
      'consume HL7 feed disabled',
      'call payer API disabled',
      'sync device data disabled',
      'write integration audit disabled'
    ])
  }),
  M26: Object.freeze({
    title: 'AURA Data',
    moduleFocus: 'data cloud, knowledge graph, search, retention, lineage, and warehouse operations',
    routeSource: dataRuntimeRoutes,
    baseSafety: dataShellSafety,
    disabledActionLabels: Object.freeze([
      'query database disabled',
      'update knowledge graph disabled',
      'run search index disabled',
      'change retention policy disabled',
      'publish lineage event disabled',
      'persist data job disabled'
    ])
  }),
  M27: Object.freeze({
    title: 'AURA VirtualCare',
    moduleFocus: 'hybrid care, telehealth queues, RPM/RTM signals, virtual rooming, and device setup',
    routeSource: virtualCareRuntimeRoutes,
    baseSafety: virtualCareShellSafety,
    disabledActionLabels: Object.freeze([
      'start telehealth session disabled',
      'send virtual rooming message disabled',
      'read device signal disabled',
      'enroll RPM disabled',
      'write patient instruction disabled',
      'persist virtual care event disabled'
    ])
  }),
  M28: Object.freeze({
    title: 'AURA Rules Studio',
    moduleFocus: 'rules, standing orders, payer rules, infection rules, SLA rules, and UI configuration',
    routeSource: rulesStudioRuntimeRoutes,
    baseSafety: rulesStudioShellSafety,
    disabledActionLabels: Object.freeze([
      'publish rule disabled',
      'activate standing order disabled',
      'evaluate payer rule disabled',
      'change infection rule disabled',
      'apply SLA rule disabled',
      'persist configuration disabled'
    ])
  }),
  M29: Object.freeze({
    title: 'AURA Excellence',
    moduleFocus: 'excellence loop, defects, training, playbooks, improvement, and institutional learning',
    routeSource: excellenceRuntimeRoutes,
    baseSafety: excellenceShellSafety,
    disabledActionLabels: Object.freeze([
      'create defect disabled',
      'assign training disabled',
      'publish playbook change disabled',
      'start improvement cycle disabled',
      'route lesson learned disabled',
      'persist excellence event disabled'
    ])
  }),
  M30: Object.freeze({
    title: 'AURA Primary Care Service Playbook',
    moduleFocus: 'AWV, TCM, RPM, vaccine, lab, and primary-care service playbook readiness',
    routeSource: playbookRuntimeRoutes,
    baseSafety: playbookShellSafety,
    disabledActionLabels: Object.freeze([
      'publish service playbook disabled',
      'activate AWV workflow disabled',
      'activate TCM workflow disabled',
      'activate RPM workflow disabled',
      'change vaccine protocol disabled',
      'persist playbook event disabled'
    ])
  }),
  M31: Object.freeze({
    title: 'AURA Specialty Pack',
    moduleFocus: 'specialty catalog, workflow composer, UI pack preview, data map, and activation review',
    routeSource: specialtyPackRuntimeRoutes,
    baseSafety: specialtyPackShellSafety,
    disabledActionLabels: Object.freeze([
      'activate specialty pack disabled',
      'compose workflow disabled',
      'publish UI pack disabled',
      'map specialty data disabled',
      'deploy pack disabled',
      'persist specialty event disabled'
    ])
  }),
  M32: Object.freeze({
    title: 'AURA Supervision',
    moduleFocus: 'supervision assignments, chart review queue, medical director oversight, credentialing, and review policy',
    routeSource: supervisionRuntimeRoutes,
    baseSafety: supervisionShellSafety,
    disabledActionLabels: Object.freeze([
      'assign supervision disabled',
      'complete chart review disabled',
      'sign off disabled',
      'change credentialing status disabled',
      'publish review policy disabled',
      'persist supervision audit disabled'
    ])
  }),
  M33: Object.freeze({
    title: 'AURA Value-Based Contract',
    moduleFocus: 'contract, Stars/HEDIS, risk, payer performance, and attribution review',
    routeSource: valueBasedRuntimeRoutes,
    baseSafety: valueBasedShellSafety,
    disabledActionLabels: Object.freeze([
      'calculate contract performance disabled',
      'publish Stars score disabled',
      'change risk review disabled',
      'submit payer report disabled',
      'update attribution disabled',
      'persist contract event disabled'
    ])
  }),
  M34: Object.freeze({
    title: 'AURA Developer Platform',
    moduleFocus: 'developer portal, SDK, environment console, sandbox data, and Codex build harness visibility',
    routeSource: developerPlatformRuntimeRoutes,
    baseSafety: developerPlatformShellSafety,
    rowsByScreen: Object.freeze({
      'M34-S01': Object.freeze({ rows: Object.freeze(['Developer portal home', 'Operational metadata board', 'API calls disabled', 'contract publication disabled']) }),
      'M34-S02': Object.freeze({ rows: Object.freeze(['SDK explorer', 'Read-only explorer canvas', 'SDK generation disabled', 'schema registration disabled']) }),
      'M34-S03': Object.freeze({ rows: Object.freeze(['API key and environment console', 'open disabled API-key context', 'API-key creation disabled', 'secret storage disabled']) }),
      'M34-S04': Object.freeze({ rows: Object.freeze(['Sandbox data seeder', 'Future sandbox and fixture behavior', 'sandbox creation disabled', 'fixture seeding disabled']) }),
      'M34-S05': Object.freeze({ rows: Object.freeze(['Codex build harness dashboard', 'inspect generated gaps', 'Codex task execution disabled', 'event replay disabled']) })
    }),
    disabledActionLabels: Object.freeze([
      'create API key disabled',
      'API-key creation disabled',
      'secret storage disabled',
      'sandbox creation disabled',
      'fixture seeding disabled',
      'SDK generation disabled',
      'schema registration disabled',
      'contract publication disabled',
      'event replay disabled',
      'Codex task execution disabled',
      'display secret disabled',
      'seed sandbox data disabled',
      'publish SDK disabled',
      'run Codex task disabled',
      'persist developer audit disabled'
    ])
  }),
  M35: Object.freeze({
    title: 'AURA Security Operations',
    moduleFocus: 'security operations, incident response, downtime, continuity, recovery, and evidence review',
    routeSource: securityOpsRuntimeRoutes,
    baseSafety: securityOpsShellSafety,
    disabledActionLabels: Object.freeze([
      'open incident disabled',
      'execute containment disabled',
      'activate downtime mode disabled',
      'start recovery drill disabled',
      'change security policy disabled',
      'persist security event disabled'
    ])
  })
});

function makeScenario(moduleId) {
  const config = moduleConfigs[moduleId];
  const depth = productDepthFor(moduleId);
  const screens = screensFor(moduleId, config.routeSource);
  const moduleWorkstreams = makeWorkstreams(moduleId, depth);

  return Object.freeze({
    scenarioId: `${moduleId.toLowerCase()}-synthetic-product-vertical-slice`,
    specGapId: 'SPEC_GAP-0969',
    moduleId,
    title: config.title,
    productMarker: `data-${moduleId.toLowerCase()}-product-ui-finalized`,
    moduleFocus: config.moduleFocus,
    productBrief: depth.productBrief,
    primaryUserLabels: depth.primaryUserLabels,
    readinessDomains: depth.readinessDomains,
    workflowStageLabels: depth.workflowStageLabels,
    routeCount: screens.length,
    screens,
    workstreams: moduleWorkstreams,
    screenPanels: makeScreenPanels(config.routeSource, config.rowsByScreen, depth),
    disabledActionLabels: config.disabledActionLabels,
    statePack,
    sourceArtifacts: Object.freeze([
      'AGENTS.md',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
      'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
      'docs/generated/build-ledger.md',
      'docs/spec-gaps/SPEC_GAP-0968-remaining-module-product-vertical-slices.md',
      'docs/spec-gaps/SPEC_GAP-0969-remaining-module-product-depth-pass.md'
    ]),
    safety: Object.freeze({
      ...config.baseSafety,
      ...commonSafety
    })
  });
}

export const remainingModuleVerticalSliceScenarios = Object.freeze(remainingVerticalSliceModuleIds.map((moduleId) => makeScenario(moduleId)));

const scenariosByModuleId = new Map(remainingModuleVerticalSliceScenarios.map((scenario) => [scenario.moduleId, scenario]));

export function getRemainingModuleVerticalSliceScenario(moduleId) {
  return scenariosByModuleId.get(moduleId) ?? null;
}

export function getRemainingModuleVerticalSliceScreen(moduleId, screenId) {
  const scenario = getRemainingModuleVerticalSliceScenario(moduleId);
  return scenario?.screens.find((screen) => screen.screenId === screenId) ?? null;
}

export function buildRemainingModuleVerticalSlicesReport() {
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

  const forbiddenFlagHits = remainingModuleVerticalSliceScenarios.flatMap((scenario) =>
    forbiddenRuntimeFlags
      .filter((flag) => scenario.safety[flag] !== false)
      .map((flag) => `${scenario.moduleId}.${flag}`)
  );

  return Object.freeze({
    specGapId: 'SPEC_GAP-0969',
    moduleCount: remainingModuleVerticalSliceScenarios.length,
    routeCount: remainingModuleVerticalSliceScenarios.reduce((total, scenario) => total + scenario.routeCount, 0),
    workstreamCount: remainingModuleVerticalSliceScenarios[0]?.workstreams.length ?? 0,
    moduleIds: remainingModuleVerticalSliceScenarios.map((scenario) => scenario.moduleId),
    productDepthImplemented: true,
    productBehaviorImplemented: false,
    generatedSpecGaps: 0,
    forbiddenFlagHits,
    sideEffectFree: forbiddenFlagHits.length === 0
  });
}

export function validateRemainingModuleVerticalSlices() {
  const errors = [];
  const expectedModuleIds = new Set(remainingVerticalSliceModuleIds);

  if (remainingModuleVerticalSliceScenarios.length !== expectedModuleIds.size) {
    errors.push(`expected ${expectedModuleIds.size} scenarios`);
  }

  for (const scenario of remainingModuleVerticalSliceScenarios) {
    if (!expectedModuleIds.has(scenario.moduleId)) errors.push(`unexpected module ${scenario.moduleId}`);
    if (scenario.routeCount !== 5) errors.push(`${scenario.moduleId} expected five routes`);
    if (scenario.screens.length !== 5) errors.push(`${scenario.moduleId} expected five screens`);
    if (scenario.workstreams.length !== 4) errors.push(`${scenario.moduleId} expected four synthetic workstreams`);
    if (scenario.safety.productBehaviorImplemented !== false) errors.push(`${scenario.moduleId} product behavior must remain false`);
    if (scenario.safety.callsApi !== false) errors.push(`${scenario.moduleId} API calls must remain false`);
    if (scenario.safety.performsDatabaseAccess !== false) errors.push(`${scenario.moduleId} database access must remain false`);
    if (scenario.safety.performsWorkflowRouting !== false) errors.push(`${scenario.moduleId} workflow routing must remain false`);
    if (scenario.safety.performsAiBehavior !== false) errors.push(`${scenario.moduleId} AI behavior must remain false`);
  }

  const report = buildRemainingModuleVerticalSlicesReport();
  if (report.routeCount !== 95) errors.push(`expected 95 routes, got ${report.routeCount}`);
  if (report.forbiddenFlagHits.length > 0) errors.push(`forbidden runtime flags enabled: ${report.forbiddenFlagHits.join(', ')}`);

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
