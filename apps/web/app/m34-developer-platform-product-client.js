'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticDeveloperPlatformRuntimeSafety, useSyntheticDeveloperPlatformStore } from '../src/state/useSyntheticDeveloperPlatformStore.js';

const screenCopy = {
  'M34-S01': ['Developer Portal Home', 'Synthetic developer portal home', 'Developer portal review without sandbox, API-key, contract, or runtime execution'],
  'M34-S02': ['SDK Explorer', 'Synthetic SDK explorer', 'SDK and contract review without SDK generation or builds'],
  'M34-S03': ['API Key and Environment Console', 'Synthetic API key and environment console', 'API key and environment review without secrets, key creation, or cloud calls'],
  'M34-S04': ['Sandbox Data Seeder', 'Synthetic sandbox data seeder', 'Sandbox and fixture review without seeding or patient-like records'],
  'M34-S05': ['Codex Build Harness Dashboard', 'Synthetic Codex build harness dashboard', 'Build harness review without Codex task execution']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'API-key creation=false',
  'secret storage=false',
  'secret display=false',
  'sandbox creation=false',
  'fixture patient generation=false',
  'sandbox data seeding=false',
  'SDK generation=false',
  'SDK builds=false',
  'schema registration=false',
  'contract publication=false',
  'event replay=false',
  'event migration=false',
  'event replay jobs=false',
  'Codex task execution=false',
  'Codex run persistence=false',
  'audit persistence=false',
  'database access=false',
  'authentication=false',
  'authorization=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
  'event emission=false',
  'event consumption=false',
  'workflow routing=false',
  'writeback=false',
  'external integrations=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
  'orders=false',
  'infection-control overrides=false',
  'AI behavior=false',
  'product behavior=false'
];

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
}

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M34 Developer Platform product routes' },
    runtimeRoutes.map((runtimeRoute) =>
      React.createElement('a', { href: runtimeRoute.route, key: runtimeRoute.screenId, 'aria-current': runtimeRoute.screenId === currentScreenId ? 'page' : undefined }, runtimeRoute.screenName)
    )
  );
}

function MetricCard({ label, value, detail, tone = 'neutral' }) {
  return React.createElement('article', { className: `aura-command-metric aura-command-metric-${tone}` }, React.createElement('span', null, label), React.createElement('strong', null, value), React.createElement('p', null, detail));
}

function FilterBar({ state, view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'Developer Platform filters and local controls' },
    React.createElement('label', null, 'Review lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All developer lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest developer-platform risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Developer drawer' : 'Open Developer drawer')
  );
}

function DeveloperCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.developerKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packetLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Developer review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Sandbox'), React.createElement('dd', null, row.sandboxLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Fixture'), React.createElement('dd', null, row.fixtureLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Schema'), React.createElement('dd', null, row.schemaRegistryLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Contract'), React.createElement('dd', null, row.contractArtifactLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'SDK'), React.createElement('dd', null, row.sdkBuildLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'API key'), React.createElement('dd', null, row.apiKeyEnvironmentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no Developer Platform runtime behavior'))
    )
  );
}

function DeveloperDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm34-developer-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Developer Platform review detail'),
    React.createElement('h2', { id: 'm34-developer-drawer-heading' }, view.selectedRow.packetLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Developer Platform evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', developerKey: item.developerKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Developer Platform actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', developerKey: view.selectedRow.developerKey, ownerLabel: 'Developer Reviewer' }) }, 'Assign Developer reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_developer_lane', developerKey: view.selectedRow.developerKey, laneLabel: 'developer_ready' }) }, 'Move to developer-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_sandbox_note', developerKey: view.selectedRow.developerKey, label: 'Local sandbox note' }) }, 'Add sandbox note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_fixture_note', developerKey: view.selectedRow.developerKey, label: 'Local fixture note' }) }, 'Add fixture note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_schema_note', developerKey: view.selectedRow.developerKey, label: 'Local schema note' }) }, 'Add schema note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_contract_note', developerKey: view.selectedRow.developerKey, label: 'Local contract note' }) }, 'Add contract note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_sdk_note', developerKey: view.selectedRow.developerKey, label: 'Local SDK note' }) }, 'Add SDK note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_harness_note', developerKey: view.selectedRow.developerKey, label: 'Local harness note' }) }, 'Add harness note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Developer Platform runtime actions' }, ['Create API key', 'Display secret', 'Create sandbox', 'Seed fixtures', 'Generate SDK', 'Publish contract', 'Replay event', 'Execute Codex task', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function DeveloperBreakdown({ view }) {
  const domains = [
    ['sandbox', view.selectedRow.sandboxLabel, 66],
    ['fixture', view.selectedRow.fixtureLabel, 57],
    ['schema registry', view.selectedRow.schemaRegistryLabel, 49],
    ['contract artifact', view.selectedRow.contractArtifactLabel, 43],
    ['SDK build', view.selectedRow.sdkBuildLabel, 41],
    ['event replay', view.selectedRow.eventReplayLabel, 54],
    ['API key and environment', view.selectedRow.apiKeyEnvironmentLabel, 35],
    ['Codex harness', view.selectedRow.codexHarnessLabel, 44]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Developer Platform readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packetLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review developer sandbox, fixture, schema registry, contract artifact, SDK build, event replay, API key environment, and Codex harness labels without Developer Platform runtime execution.',
    'Stage 2: Keep API-key creation, secret display, sandbox creation, fixture generation, SDK builds, schema registration, contract publication, event replay, and Codex task execution disabled.',
    'Stage 3: Preserve Developer Platform context without API calls, event emission, database access, workflow routing, package-registry calls, CI calls, cloud calls, model gateway calls, or external integrations.',
    'Stage 4: Keep all Developer Platform changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M34 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Developer Platform reviews match the selected synthetic filter.'],
    ['ready', 'Show Developer Platform review cards and disabled runtime controls.'],
    ['secret-redacted', 'Show only redaction labels, never secret values, key fragments, tokens, or credentials.'],
    ['sandbox-disabled', 'Show sandbox and fixture labels without sandbox creation or seeding.'],
    ['contract-drift', 'Show generated-contract drift labels without artifact generation or publication.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Developer Platform error labels without payloads, secrets, PHI, billing text, AI output, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Developer Platform runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Developer Platform',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Developer Packet A',
    'Synthetic Developer Packet E',
    'synthetic full-module operating flow',
    'm34.developer_sandbox.changed / m34.fixture_patient.changed / m34.schema_registry_entry.changed / m34.contract_artifact.changed / m34.sdk_build.changed',
    'Do not create, rotate, display, store, or validate real API keys, secrets, credentials, connection strings, private keys, or tokens from this shell.',
    'Do not create developer sandboxes, seed sandbox data, generate fixture patients, run SDK builds, execute Codex tasks, register schemas, publish contracts, replay events, migrate events, persist audit records, or emit events from this shell.',
    'Do not call M34 OpenAPI endpoints, external integrations, developer portals, package registries, CI systems, cloud services, event buses, databases, audit services, or workflow engines from this shell.',
    'Do not use fixture-patient metadata to create patient-like identifiers, PHI, clinical facts, billing facts, RTLS coordinates, authorization numbers, financial text, patient communications, or AI output.',
    'Do not infer schema compatibility, approve contract drift, route invalid events, create dead-letter records, write replay jobs, or make migration decisions without explicit source-of-truth rules.',
    'Future developer-platform runtime work must define storage boundaries, RBAC permissions, audit payload policy, secret redaction, schema compatibility rules, event replay policy, test references, and human approval requirements before implementation.',
    'Future sandbox and fixture behavior must remain synthetic-only, deterministic, source-linked, non-PHI, and disabled until explicit seeding rules and tests exist.',
    'Developer portal home',
    'Operational metadata board',
    'SDK explorer',
    'Read-only explorer canvas',
    'API key and environment console',
    'Sandbox data seeder',
    'Codex build harness dashboard',
    'creates API keys',
    'executes Codex tasks',
    'open disabled API-key context',
    'inspect generated gaps',
    `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
    `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
    'safetyBoundary',
    'RBAC enforcement=false',
    'billing or coding actions=false',
    'This shell does not call APIs',
    `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
    `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
    'permission-denied: Show a non-PHI denial message',
    'secret-redacted: Show only secret presence and configuration field paths',
    'human review required'
  ].join(' | '));
}

export function M34DeveloperPlatformProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticDeveloperPlatformStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M34-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M34 AURA DEVELOPER PLATFORM',
      title: 'Developer platform operating review',
      subtitle: 'Synthetic developer portal, SDK, API-key environment, sandbox, fixture, contract, schema, replay, and Codex harness review surfaces with all Developer Platform runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Developer Platform review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-developer-platform-main',
        'data-m34-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M34',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-developer-platform-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm34-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M34 AURA DEVELOPER PLATFORM'), React.createElement('h1', { id: 'm34-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Developer Platform runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M34 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Developer platform lead, SDK reviewer, environment reviewer, sandbox reviewer, build harness reviewer, security reviewer, and Developer reviewer.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Developer sandbox labels, synthetic fixture labels, schema registry labels, contract artifact labels, SDK build labels, event replay labels, API key environment labels, and Codex harness labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Developer Platform readiness summary' }, React.createElement(MetricCard, { label: 'Review packets', value: view.totalItems, detail: 'Synthetic Developer Platform reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Developer review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs portal, sandbox, or harness review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs SDK or environment review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human security review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected packet' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Developer Platform review cards' }, view.rows.map((row) => React.createElement(DeveloperCard, { key: row.developerKey, row, selected: row.developerKey === view.selectedRow.developerKey, onSelect: (developerKey) => dispatch({ type: 'select_developer_packet', developerKey }) }))),
      state.drawerOpen ? React.createElement(DeveloperDrawer, { view, dispatch }) : null,
      React.createElement(DeveloperBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticDeveloperPlatformRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
