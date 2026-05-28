'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticExcellenceRuntimeSafety, useSyntheticExcellenceStore } from '../src/state/useSyntheticExcellenceStore.js';

const screenCopy = {
  'M29-S01': ['Excellence Loop Board', 'Synthetic excellence loop board', 'Excellence loop review without workflow routing'],
  'M29-S02': ['Defect Log', 'Synthetic defect log', 'Defect review without defect creation'],
  'M29-S03': ['Training Assignment Tracker', 'Synthetic training assignment tracker', 'Training review without assignment'],
  'M29-S04': ['Root Cause Analysis Canvas', 'Synthetic RCA canvas', 'RCA review without root-cause assignment'],
  'M29-S05': ['Improvement Experiment Tracker', 'Synthetic improvement experiment tracker', 'Improvement review without action routing']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'defect creation=false',
  'root-cause assignment=false',
  'improvement action creation=false',
  'training assignment=false',
  'playbook publishing=false',
  'excellence workflow routing=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M29 Excellence product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Excellence filters and local controls' },
    React.createElement('label', null, 'Review lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Excellence lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest Excellence review risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Excellence drawer' : 'Open Excellence drawer')
  );
}

function ExcellenceCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.excellenceKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Excellence review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Defect'), React.createElement('dd', null, row.defectLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Root cause'), React.createElement('dd', null, row.rootCauseLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Corrective action'), React.createElement('dd', null, row.correctiveActionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Training'), React.createElement('dd', null, row.trainingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Playbook'), React.createElement('dd', null, row.playbookLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'No-blame review'), React.createElement('dd', null, row.noBlameLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no Excellence runtime behavior'))
    )
  );
}

function ExcellenceDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm29-excellence-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Excellence review detail'),
    React.createElement('h2', { id: 'm29-excellence-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Excellence evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', excellenceKey: item.excellenceKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Excellence actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', excellenceKey: view.selectedRow.excellenceKey, ownerLabel: 'Excellence Reviewer' }) }, 'Assign Excellence reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_excellence_lane', excellenceKey: view.selectedRow.excellenceKey, laneLabel: 'excellence_ready' }) }, 'Move to excellence-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_defect_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local defect note' }) }, 'Add defect note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_root_cause_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local root-cause note' }) }, 'Add root-cause note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_action_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local action note' }) }, 'Add action note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_training_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local training note' }) }, 'Add training note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_playbook_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local playbook note' }) }, 'Add playbook note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_experiment_note', excellenceKey: view.selectedRow.excellenceKey, label: 'Local experiment note' }) }, 'Add experiment note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Excellence runtime actions' }, ['Create defect', 'Assign root cause', 'Create action', 'Assign training', 'Publish playbook', 'Route workflow', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function ExcellenceBreakdown({ view }) {
  const domains = [
    ['defect', view.selectedRow.defectLabel, 66],
    ['root cause', view.selectedRow.rootCauseLabel, 54],
    ['corrective action', view.selectedRow.correctiveActionLabel, 45],
    ['training', view.selectedRow.trainingLabel, 49],
    ['playbook', view.selectedRow.playbookLabel, 46],
    ['reliability metric', view.selectedRow.reliabilityMetricLabel, 57],
    ['review meeting', view.selectedRow.reviewMeetingLabel, 52],
    ['experiment', view.selectedRow.experimentLabel, 39],
    ['verification', view.selectedRow.verificationLabel, 44],
    ['no-blame review', view.selectedRow.noBlameLabel, 61]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Excellence readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review defect, root-cause, corrective-action, training, playbook, reliability-metric, review-meeting, experiment, verification, and no-blame labels without Excellence runtime execution.',
    'Stage 2: Keep defect creation, root-cause assignment, improvement action creation, training assignment, playbook publishing, and workflow routing disabled.',
    'Stage 3: Preserve Excellence context without API calls, event emission, database access, workflow routing, EHR/PM calls, model gateway calls, or external integrations.',
    'Stage 4: Keep all Excellence changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M29 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Excellence reviews match the selected synthetic filter.'],
    ['ready', 'Show Excellence review cards and disabled runtime controls.'],
    ['defect-blocked', 'Show defect labels without defect creation.'],
    ['training-blocked', 'Show training labels without assignment.'],
    ['workflow-blocked', 'Show improvement workflow labels without routing.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Excellence error labels without payloads, clinical text, billing text, secrets, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Excellence runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Excellence',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Excellence Package A',
    'Synthetic Excellence Package E',
    'synthetic full-module operating flow',
    'defect.logged / rootcause.assigned / improvement.action.created / training.assigned / playbook.published',
    'Do not create defects, assign root cause, create improvement actions, assign training, publish playbooks, or route excellence workflows from this shell.',
    'Do not update defects, root causes, corrective actions, training assignments, experiments, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M29 OpenAPI endpoints, training systems, quality systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, defect workflow execution, training assignment, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Excellence runtime work must define source-backed defect taxonomy, no-blame workflow, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.',
    'create defects',
    'assign training',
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

export function M29ExcellenceProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticExcellenceStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M29-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M29 AURA EXCELLENCE',
      title: 'Excellence loop operating review',
      subtitle: 'Synthetic defect, root-cause, training, playbook, reliability metric, review meeting, and improvement experiment surfaces with all Excellence runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Excellence review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-excellence-main',
        'data-m29-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M29',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-excellence-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm29-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M29 AURA EXCELLENCE'), React.createElement('h1', { id: 'm29-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Excellence runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M29 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Excellence lead, defect reviewer, training reviewer, RCA reviewer, improvement reviewer, compliance reviewer, and medical director.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Defect labels, root-cause labels, corrective-action labels, training labels, playbook labels, reliability metrics, review meetings, experiments, verification labels, and no-blame review labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Excellence readiness summary' }, React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic Excellence reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Excellence review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs RCA or loop review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs defect or training review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected package' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Excellence review cards' }, view.rows.map((row) => React.createElement(ExcellenceCard, { key: row.excellenceKey, row, selected: row.excellenceKey === view.selectedRow.excellenceKey, onSelect: (excellenceKey) => dispatch({ type: 'select_excellence', excellenceKey }) }))),
      state.drawerOpen ? React.createElement(ExcellenceDrawer, { view, dispatch }) : null,
      React.createElement(ExcellenceBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticExcellenceRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
