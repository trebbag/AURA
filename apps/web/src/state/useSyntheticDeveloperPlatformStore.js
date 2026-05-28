'use client';

import { useMemo, useReducer } from 'react';

export const syntheticDeveloperPlatformRuntimeSafety = Object.freeze({
  syntheticDataOnly: true,
  inMemoryOnly: true,
  callsApi: false,
  persistsAuditRecords: false,
  emitsEvents: false,
  consumesEvents: false,
  performsDatabaseAccess: false,
  performsWorkflowRouting: false,
  performsWriteback: false,
  callsExternalIntegrations: false,
  sendsPatientCommunications: false,
  performsAuthentication: false,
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
  createsApiKeys: false,
  storesSecrets: false,
  exposesSecrets: false,
  createsDeveloperSandboxes: false,
  generatesFixturePatients: false,
  seedsSandboxData: false,
  generatesSdks: false,
  runsSdkBuilds: false,
  executesCodexTasks: false,
  persistsCodexRuns: false,
  registersSchemas: false,
  publishesContractArtifacts: false,
  replaysEvents: false,
  migratesEvents: false,
  createsEventReplayJobs: false,
  productBehaviorImplemented: false
});

const developerRows = Object.freeze([
  Object.freeze({
    developerKey: 'developer-packet-a',
    packetLabel: 'Synthetic Developer Packet A',
    timeLabel: '08:00',
    reviewTypeLabel: 'Developer portal home review',
    ownerLabel: 'Developer Platform Lead',
    laneLabel: 'developer_portal_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '74',
    sandboxLabel: 'developer sandbox creation blocked label',
    fixtureLabel: 'fixture patient generation blocked label',
    schemaRegistryLabel: 'schema registry mutation blocked label',
    contractArtifactLabel: 'contract artifact publication blocked label',
    sdkBuildLabel: 'SDK generation blocked label',
    eventReplayLabel: 'event replay blocked label',
    apiKeyEnvironmentLabel: 'API key and secret values redacted label',
    codexHarnessLabel: 'Codex task execution blocked label',
    dueWindowLabel: 'first wave',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    developerKey: 'developer-packet-b',
    packetLabel: 'Synthetic Developer Packet B',
    timeLabel: '08:30',
    reviewTypeLabel: 'SDK explorer review',
    ownerLabel: 'SDK Reviewer',
    laneLabel: 'sdk_explorer_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '42',
    sandboxLabel: 'SDK sandbox dependency label',
    fixtureLabel: 'SDK fixture dependency label',
    schemaRegistryLabel: 'SDK schema source label',
    contractArtifactLabel: 'contract drift review label',
    sdkBuildLabel: 'SDK build execution blocked label',
    eventReplayLabel: 'SDK event replay dependency label',
    apiKeyEnvironmentLabel: 'SDK environment secret redacted label',
    codexHarnessLabel: 'SDK harness execution blocked label',
    dueWindowLabel: 'mid-morning',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    developerKey: 'developer-packet-c',
    packetLabel: 'Synthetic Developer Packet C',
    timeLabel: '09:00',
    reviewTypeLabel: 'API key and environment console review',
    ownerLabel: 'Environment Reviewer',
    laneLabel: 'environment_console_review',
    readinessLabel: 'readiness_red',
    scoreLabel: '38',
    sandboxLabel: 'environment sandbox disabled label',
    fixtureLabel: 'environment fixture disabled label',
    schemaRegistryLabel: 'environment schema review label',
    contractArtifactLabel: 'environment contract review label',
    sdkBuildLabel: 'environment SDK build blocked label',
    eventReplayLabel: 'environment replay blocked label',
    apiKeyEnvironmentLabel: 'API key creation and secret display blocked label',
    codexHarnessLabel: 'environment Codex run blocked label',
    dueWindowLabel: 'midday',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    developerKey: 'developer-packet-d',
    packetLabel: 'Synthetic Developer Packet D',
    timeLabel: '09:30',
    reviewTypeLabel: 'Sandbox data seeder review',
    ownerLabel: 'Sandbox Reviewer',
    laneLabel: 'sandbox_review',
    readinessLabel: 'readiness_yellow',
    scoreLabel: '68',
    sandboxLabel: 'sandbox creation disabled label',
    fixtureLabel: 'fixture seeding disabled label',
    schemaRegistryLabel: 'sandbox schema dependency label',
    contractArtifactLabel: 'sandbox contract dependency label',
    sdkBuildLabel: 'sandbox SDK dependency label',
    eventReplayLabel: 'sandbox event replay blocked label',
    apiKeyEnvironmentLabel: 'sandbox secret redacted label',
    codexHarnessLabel: 'sandbox Codex task blocked label',
    dueWindowLabel: 'afternoon',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    developerKey: 'developer-packet-e',
    packetLabel: 'Synthetic Developer Packet E',
    timeLabel: '10:00',
    reviewTypeLabel: 'Codex build harness dashboard review',
    ownerLabel: 'Build Harness Reviewer',
    laneLabel: 'human_review_needed',
    readinessLabel: 'readiness_black',
    scoreLabel: '16',
    sandboxLabel: 'build harness sandbox blocked label',
    fixtureLabel: 'build harness fixture blocked label',
    schemaRegistryLabel: 'build harness schema review label',
    contractArtifactLabel: 'build harness contract review label',
    sdkBuildLabel: 'build harness SDK execution blocked label',
    eventReplayLabel: 'build harness event replay blocked label',
    apiKeyEnvironmentLabel: 'build harness secret redaction required label',
    codexHarnessLabel: 'Codex task execution human review required label',
    dueWindowLabel: 'late day',
    auditRef: 'not_persisted'
  }),
  Object.freeze({
    developerKey: 'developer-packet-f',
    packetLabel: 'Synthetic Developer Packet F',
    timeLabel: '10:30',
    reviewTypeLabel: 'Developer platform ready review',
    ownerLabel: 'Developer Reviewer',
    laneLabel: 'developer_ready',
    readinessLabel: 'readiness_green',
    scoreLabel: '90',
    sandboxLabel: 'sandbox review ready label',
    fixtureLabel: 'fixture review ready label',
    schemaRegistryLabel: 'schema registry review ready label',
    contractArtifactLabel: 'contract artifact review ready label',
    sdkBuildLabel: 'SDK review ready label',
    eventReplayLabel: 'event replay review ready label',
    apiKeyEnvironmentLabel: 'environment review ready label',
    codexHarnessLabel: 'Codex harness review ready label',
    dueWindowLabel: 'end of day',
    auditRef: 'not_persisted'
  })
]);

const evidenceTemplates = Object.freeze([
  Object.freeze({ itemKey: 'sandbox', label: 'Developer sandbox', fieldName: 'sandboxLabel', dueLabel: 'no sandbox creation' }),
  Object.freeze({ itemKey: 'fixture', label: 'Synthetic fixture', fieldName: 'fixtureLabel', dueLabel: 'no fixture generation or seeding' }),
  Object.freeze({ itemKey: 'schema-registry', label: 'Schema registry', fieldName: 'schemaRegistryLabel', dueLabel: 'no schema registration' }),
  Object.freeze({ itemKey: 'contract-artifact', label: 'Contract artifact', fieldName: 'contractArtifactLabel', dueLabel: 'no contract publication' }),
  Object.freeze({ itemKey: 'sdk-build', label: 'SDK build', fieldName: 'sdkBuildLabel', dueLabel: 'no SDK generation or build' }),
  Object.freeze({ itemKey: 'event-replay', label: 'Event replay', fieldName: 'eventReplayLabel', dueLabel: 'no replay or migration' }),
  Object.freeze({ itemKey: 'api-key-environment', label: 'API key and environment', fieldName: 'apiKeyEnvironmentLabel', dueLabel: 'no key creation or secret display' }),
  Object.freeze({ itemKey: 'codex-harness', label: 'Codex build harness', fieldName: 'codexHarnessLabel', dueLabel: 'no Codex task execution' })
]);

const laneRank = Object.freeze({
  human_review_needed: 0,
  sdk_explorer_review: 1,
  environment_console_review: 2,
  sandbox_review: 3,
  build_harness_review: 4,
  developer_portal_review: 5,
  developer_ready: 6
});

function laneForRow(row, laneOverrides = {}) {
  return laneOverrides[row.developerKey] ?? row.laneLabel;
}

function ownerForRow(row, ownerAssignments = {}) {
  return ownerAssignments[row.developerKey] ?? row.ownerLabel;
}

function readinessForLane(laneLabel, fallback) {
  if (laneLabel === 'developer_ready') return 'readiness_green';
  if (laneLabel === 'developer_portal_review' || laneLabel === 'sandbox_review' || laneLabel === 'build_harness_review') return 'readiness_yellow';
  if (laneLabel === 'sdk_explorer_review' || laneLabel === 'environment_console_review') return 'readiness_red';
  if (laneLabel === 'human_review_needed') return 'readiness_black';
  return fallback;
}

function scoreForReadiness(readinessLabel, fallback) {
  if (readinessLabel === 'readiness_green') return '90';
  if (readinessLabel === 'readiness_yellow') return '74';
  if (readinessLabel === 'readiness_red') return '42';
  if (readinessLabel === 'readiness_black') return '16';
  return fallback;
}

function buildEvidenceRows(row, state) {
  return evidenceTemplates.map((template) => ({
    ...template,
    developerKey: row.developerKey,
    valueLabel: row[template.fieldName],
    ownerLabel: ownerForRow(row, state.ownerAssignments),
    reviewed: state.reviewedEvidence.includes(`${row.developerKey}:${template.itemKey}`)
  }));
}

export function buildSyntheticDeveloperPlatformInitialState() {
  return {
    selectedDeveloperKey: developerRows[0].developerKey,
    laneFilter: 'all',
    ownerFilter: 'all',
    sortMode: 'risk',
    drawerOpen: true,
    laneOverrides: {},
    ownerAssignments: {},
    reviewedEvidence: [],
    sandboxNotes: [],
    fixtureNotes: [],
    schemaNotes: [],
    contractNotes: [],
    sdkNotes: [],
    harnessNotes: [],
    actionLog: ['Synthetic Developer Platform module opened']
  };
}

export function syntheticDeveloperPlatformReducer(state, action) {
  if (action.type === 'select_developer_packet') return { ...state, selectedDeveloperKey: action.developerKey, drawerOpen: true };
  if (action.type === 'set_lane_filter') return { ...state, laneFilter: action.laneFilter };
  if (action.type === 'set_owner_filter') return { ...state, ownerFilter: action.ownerFilter };
  if (action.type === 'set_sort_mode') return { ...state, sortMode: action.sortMode };
  if (action.type === 'toggle_drawer') return { ...state, drawerOpen: !state.drawerOpen };
  if (action.type === 'set_developer_lane') return { ...state, laneOverrides: { ...state.laneOverrides, [action.developerKey]: action.laneLabel }, actionLog: [`Moved ${action.developerKey} to ${action.laneLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'assign_owner') return { ...state, ownerAssignments: { ...state.ownerAssignments, [action.developerKey]: action.ownerLabel }, actionLog: [`Assigned ${action.developerKey} to ${action.ownerLabel} locally`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'mark_evidence_reviewed') {
    const key = `${action.developerKey}:${action.itemKey}`;
    if (state.reviewedEvidence.includes(key)) return state;
    return { ...state, reviewedEvidence: [...state.reviewedEvidence, key], actionLog: [`Reviewed ${key} locally`, ...state.actionLog].slice(0, 8) };
  }
  if (action.type === 'add_sandbox_note') return { ...state, sandboxNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.sandboxNotes].slice(0, 4), actionLog: [`Added sandbox note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_fixture_note') return { ...state, fixtureNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.fixtureNotes].slice(0, 4), actionLog: [`Added fixture note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_schema_note') return { ...state, schemaNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.schemaNotes].slice(0, 4), actionLog: [`Added schema note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_contract_note') return { ...state, contractNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.contractNotes].slice(0, 4), actionLog: [`Added contract note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_sdk_note') return { ...state, sdkNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.sdkNotes].slice(0, 4), actionLog: [`Added SDK note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  if (action.type === 'add_harness_note') return { ...state, harnessNotes: [{ developerKey: action.developerKey, label: action.label }, ...state.harnessNotes].slice(0, 4), actionLog: [`Added harness note locally for ${action.developerKey}`, ...state.actionLog].slice(0, 8) };
  return state;
}

export function deriveSyntheticDeveloperPlatformView(state) {
  const rows = developerRows
    .map((row) => {
      const effectiveLaneLabel = laneForRow(row, state.laneOverrides);
      const effectiveReadinessLabel = readinessForLane(effectiveLaneLabel, row.readinessLabel);
      return {
        ...row,
        effectiveLaneLabel,
        effectiveOwnerLabel: ownerForRow(row, state.ownerAssignments),
        effectiveReadinessLabel,
        effectiveScoreLabel: scoreForReadiness(effectiveReadinessLabel, row.scoreLabel)
      };
    })
    .filter((row) => state.laneFilter === 'all' || row.effectiveLaneLabel === state.laneFilter)
    .filter((row) => state.ownerFilter === 'all' || row.effectiveOwnerLabel === state.ownerFilter)
    .sort((left, right) => {
      if (state.sortMode === 'owner') return left.effectiveOwnerLabel.localeCompare(right.effectiveOwnerLabel);
      if (state.sortMode === 'time') return left.timeLabel.localeCompare(right.timeLabel);
      return (laneRank[left.effectiveLaneLabel] ?? 9) - (laneRank[right.effectiveLaneLabel] ?? 9);
    });

  const selectedRow = rows.find((row) => row.developerKey === state.selectedDeveloperKey) ?? rows[0] ?? developerRows[0];
  const selectedEvidenceRows = buildEvidenceRows(selectedRow, state);
  const readinessCounts = developerRows.reduce(
    (counts, row) => {
      const readiness = readinessForLane(laneForRow(row, state.laneOverrides), row.readinessLabel).replace('readiness_', '');
      counts[readiness] += 1;
      return counts;
    },
    { green: 0, yellow: 0, red: 0, black: 0 }
  );

  return {
    rows,
    selectedRow,
    selectedEvidenceRows,
    readinessCounts,
    totalItems: developerRows.length,
    openReviews: selectedEvidenceRows.filter((item) => !item.reviewed).length,
    laneOptions: ['all', ...Object.keys(laneRank)],
    ownerOptions: ['all', 'Developer Platform Lead', 'SDK Reviewer', 'Environment Reviewer', 'Sandbox Reviewer', 'Build Harness Reviewer', 'Developer Reviewer'],
    sortOptions: ['risk', 'owner', 'time'],
    actionLog: state.actionLog
  };
}

export function useSyntheticDeveloperPlatformStore() {
  const [state, dispatch] = useReducer(syntheticDeveloperPlatformReducer, undefined, buildSyntheticDeveloperPlatformInitialState);
  const view = useMemo(() => deriveSyntheticDeveloperPlatformView(state), [state]);
  return { state, dispatch, view };
}
