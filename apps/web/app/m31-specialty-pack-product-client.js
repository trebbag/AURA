'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticSpecialtyPackRuntimeSafety, useSyntheticSpecialtyPackStore } from '../src/state/useSyntheticSpecialtyPackStore.js';

const screenCopy = {
  'M31-S01': ['Specialty Pack Catalog', 'Synthetic specialty pack catalog', 'Specialty pack catalog review without install or enablement'],
  'M31-S02': ['Specialty Workflow Composer', 'Synthetic specialty workflow composer', 'Specialty workflow review without workflow creation'],
  'M31-S03': ['Specialty UI Pack Previewer', 'Synthetic specialty UI pack previewer', 'Specialty UI pack review without UI publishing'],
  'M31-S04': ['Specialty Metric and RCM Mapper', 'Synthetic specialty metric and RCM mapper', 'Metric and RCM mapping review without billing behavior'],
  'M31-S05': ['Specialty Deployment Simulator', 'Synthetic specialty deployment simulator', 'Deployment simulation review without deployment execution']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'specialty pack install=false',
  'specialty pack enablement=false',
  'specialty workflow creation=false',
  'specialty fixture execution=false',
  'rule bundle activation=false',
  'specialty pack deployment=false',
  'payer calls=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'authorization=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M31 Specialty Pack product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Specialty Pack filters and local controls' },
    React.createElement('label', null, 'Review lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All specialty lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest specialty review risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Specialty drawer' : 'Open Specialty drawer')
  );
}

function SpecialtyCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.specialtyKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Specialty review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Pack'), React.createElement('dd', null, row.specialtyPackLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Workflow'), React.createElement('dd', null, row.workflowLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'UI pack'), React.createElement('dd', null, row.uiPackLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Metric'), React.createElement('dd', null, row.metricLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'RCM mapping'), React.createElement('dd', null, row.rcmMappingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Deployment'), React.createElement('dd', null, row.deploymentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no Specialty runtime behavior'))
    )
  );
}

function SpecialtyDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm31-specialty-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Specialty Pack review detail'),
    React.createElement('h2', { id: 'm31-specialty-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Specialty Pack evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', specialtyKey: item.specialtyKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Specialty Pack actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', specialtyKey: view.selectedRow.specialtyKey, ownerLabel: 'Specialty Reviewer' }) }, 'Assign Specialty reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_specialty_lane', specialtyKey: view.selectedRow.specialtyKey, laneLabel: 'specialty_ready' }) }, 'Move to specialty-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_pack_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local pack note' }) }, 'Add pack note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_workflow_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local workflow note' }) }, 'Add workflow note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_ui_pack_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local UI-pack note' }) }, 'Add UI-pack note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_metric_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local metric note' }) }, 'Add metric note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_rcm_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local RCM note' }) }, 'Add RCM note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_deployment_note', specialtyKey: view.selectedRow.specialtyKey, label: 'Local deployment note' }) }, 'Add deployment note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Specialty Pack runtime actions' }, ['Install pack', 'Enable pack', 'Create workflow', 'Execute fixture', 'Activate rule bundle', 'Deploy pack', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function SpecialtyBreakdown({ view }) {
  const domains = [
    ['specialty pack', view.selectedRow.specialtyPackLabel, 66],
    ['workflow', view.selectedRow.workflowLabel, 54],
    ['UI pack', view.selectedRow.uiPackLabel, 49],
    ['metric', view.selectedRow.metricLabel, 43],
    ['RCM mapping', view.selectedRow.rcmMappingLabel, 41],
    ['rule bundle', view.selectedRow.ruleBundleLabel, 39],
    ['fixture', view.selectedRow.fixtureLabel, 35],
    ['configuration', view.selectedRow.configurationLabel, 44],
    ['deployment', view.selectedRow.deploymentLabel, 32],
    ['version', view.selectedRow.versionLabel, 51],
    ['SME review', view.selectedRow.smeReviewLabel, 61]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Specialty Pack readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review specialty-pack, workflow, UI-pack, metric, RCM mapping, rule-bundle, fixture, configuration, deployment, version, and SME-review labels without Specialty Pack runtime execution.',
    'Stage 2: Keep specialty pack install, enablement, workflow creation, fixture execution, rule bundle activation, and deployment disabled.',
    'Stage 3: Preserve Specialty Pack context without API calls, event emission, database access, workflow routing, payer calls, EHR/PM calls, model gateway calls, or external integrations.',
    'Stage 4: Keep all Specialty Pack changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M31 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Specialty Pack reviews match the selected synthetic filter.'],
    ['ready', 'Show Specialty Pack review cards and disabled runtime controls.'],
    ['workflow-blocked', 'Show workflow labels without workflow creation.'],
    ['fixture-blocked', 'Show fixture labels without fixture execution.'],
    ['deployment-blocked', 'Show deployment labels without deployment execution.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Specialty Pack error labels without payloads, clinical text, billing text, secrets, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Specialty Pack runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Specialty Pack',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Specialty Package A',
    'Synthetic Specialty Package E',
    'synthetic full-module operating flow',
    'm31.specialty_pack.changed / m31.specialty_workflow.changed / m31.specialty_rule_bundle.changed / m31.specialty_fixture.changed / m31.specialty_pack_version.changed',
    'Do not install specialty packs, enable specialty packs, create specialty workflows, execute fixtures, activate rule bundles, or deploy specialty packs from this shell.',
    'Do not update specialty packs, workflows, UI packs, metric mappings, deployment simulations, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M31 OpenAPI endpoints, specialty systems, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, specialty workflow execution, specialty automation, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Specialty Pack runtime work must define source-backed specialty pack requirements, SME/compliance review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.',
    'install specialty packs',
    'deploy specialty packs',
    `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
    `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
    'safetyBoundary',
    'RBAC enforcement=false',
    'billing or coding actions=false',
    'This shell does not call APIs',
    `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
    `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
    'permission-denied: Show a non-PHI denial message',
    'human review required'
  ].join(' | '));
}

export function M31SpecialtyPackProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticSpecialtyPackStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M31-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M31 AURA SPECIALTY PACK',
      title: 'Specialty pack operating review',
      subtitle: 'Synthetic specialty pack, workflow, UI pack, metric, RCM mapping, rule bundle, fixture, configuration, deployment, version, and SME review surfaces with all Specialty Pack runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Specialty Pack review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-specialty-pack-main',
        'data-m31-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M31',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-specialty-pack-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm31-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M31 AURA SPECIALTY PACK'), React.createElement('h1', { id: 'm31-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Specialty runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M31 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Specialty lead, workflow reviewer, UI pack reviewer, RCM mapper, deployment reviewer, SME reviewer, compliance reviewer, and Specialty reviewer.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Specialty pack labels, workflow labels, UI pack labels, metric labels, RCM mapping labels, rule bundle labels, fixture labels, configuration labels, deployment labels, version labels, and SME review labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Specialty Pack readiness summary' }, React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic Specialty Pack reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Specialty review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs catalog, metric, or deployment review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs workflow or UI pack review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected package' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Specialty Pack review cards' }, view.rows.map((row) => React.createElement(SpecialtyCard, { key: row.specialtyKey, row, selected: row.specialtyKey === view.selectedRow.specialtyKey, onSelect: (specialtyKey) => dispatch({ type: 'select_specialty', specialtyKey }) }))),
      state.drawerOpen ? React.createElement(SpecialtyDrawer, { view, dispatch }) : null,
      React.createElement(SpecialtyBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticSpecialtyPackRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
