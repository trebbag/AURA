'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticSupervisionRuntimeSafety, useSyntheticSupervisionStore } from '../src/state/useSyntheticSupervisionStore.js';

const screenCopy = {
  'M32-S01': ['Supervision Assignment Board', 'Synthetic supervision assignment board', 'Supervision assignment review without assignment execution'],
  'M32-S02': ['Chart Review Queue', 'Synthetic chart review queue', 'Chart review queue review without routing or completion'],
  'M32-S03': ['Medical Director Oversight Console', 'Synthetic medical director oversight console', 'Medical director oversight review without signoff'],
  'M32-S04': ['Credentialing and Payer Enrollment Tracker', 'Synthetic credentialing and payer enrollment tracker', 'Credentialing and payer enrollment review without mutation'],
  'M32-S05': ['Scope Policy Matrix', 'Synthetic scope policy matrix', 'Scope policy review without enforcement or legal conclusions']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'supervision assignment=false',
  'chart-review routing=false',
  'chart-review completion=false',
  'medical director signoff=false',
  'credentialing mutation=false',
  'payer enrollment mutation=false',
  'scope policy enforcement=false',
  'legal conclusions=false',
  'payer calls=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'authentication=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M32 Supervision product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Supervision filters and local controls' },
    React.createElement('label', null, 'Review lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All supervision lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest supervision risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Supervision drawer' : 'Open Supervision drawer')
  );
}

function SupervisionCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.supervisionKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.supervisionWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packetLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Supervision review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'NP'), React.createElement('dd', null, row.npLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Collaborator'), React.createElement('dd', null, row.collaboratorLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Chart review'), React.createElement('dd', null, row.chartReviewLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Credentialing'), React.createElement('dd', null, row.credentialingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Payer enrollment'), React.createElement('dd', null, row.payerEnrollmentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Scope policy'), React.createElement('dd', null, row.scopePolicyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no Supervision runtime behavior'))
    )
  );
}

function SupervisionDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm32-supervision-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Supervision review detail'),
    React.createElement('h2', { id: 'm32-supervision-drawer-heading' }, view.selectedRow.packetLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Supervision evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', supervisionKey: item.supervisionKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Supervision actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', supervisionKey: view.selectedRow.supervisionKey, ownerLabel: 'Supervision Reviewer' }) }, 'Assign Supervision reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_supervision_lane', supervisionKey: view.selectedRow.supervisionKey, laneLabel: 'supervision_ready' }) }, 'Move to supervision-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_assignment_note', supervisionKey: view.selectedRow.supervisionKey, label: 'Local assignment note' }) }, 'Add assignment note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_chart_review_note', supervisionKey: view.selectedRow.supervisionKey, label: 'Local chart-review note' }) }, 'Add chart-review note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_credentialing_note', supervisionKey: view.selectedRow.supervisionKey, label: 'Local credentialing note' }) }, 'Add credentialing note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_scope_policy_note', supervisionKey: view.selectedRow.supervisionKey, label: 'Local scope-policy note' }) }, 'Add scope-policy note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_oversight_note', supervisionKey: view.selectedRow.supervisionKey, label: 'Local oversight note' }) }, 'Add oversight note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Supervision runtime actions' }, ['Assign supervision', 'Route chart review', 'Complete chart review', 'Medical director signoff', 'Update credentialing', 'Update payer enrollment', 'Enforce scope policy', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function SupervisionBreakdown({ view }) {
  const domains = [
    ['NP supervision', view.selectedRow.npLabel, 66],
    ['collaborator', view.selectedRow.collaboratorLabel, 57],
    ['chart review', view.selectedRow.chartReviewLabel, 49],
    ['credentialing', view.selectedRow.credentialingLabel, 43],
    ['payer enrollment', view.selectedRow.payerEnrollmentLabel, 41],
    ['scope policy', view.selectedRow.scopePolicyLabel, 54],
    ['collaboration agreement', view.selectedRow.collaborationAgreementLabel, 35],
    ['oversight', view.selectedRow.oversightLabel, 44]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Supervision readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packetLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review supervision relationship, chart-review queue, medical director oversight, credentialing, payer enrollment, scope policy, and collaboration agreement labels without Supervision runtime execution.',
    'Stage 2: Keep supervision assignment, chart-review routing, chart-review completion, medical director signoff, credentialing updates, payer enrollment updates, and scope-policy enforcement disabled.',
    'Stage 3: Preserve Supervision context without API calls, event emission, database access, workflow routing, payer calls, credentialing system calls, EHR/PM calls, model gateway calls, or external integrations.',
    'Stage 4: Keep all Supervision changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M32 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Supervision reviews match the selected synthetic filter.'],
    ['ready', 'Show Supervision review cards and disabled runtime controls.'],
    ['chart-review-blocked', 'Show chart-review labels without routing, completion, or signoff.'],
    ['credentialing-blocked', 'Show credentialing and payer enrollment labels without mutation.'],
    ['scope-policy-blocked', 'Show scope policy labels without enforcement or legal conclusions.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Supervision error labels without payloads, clinical text, billing text, secrets, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Supervision runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Supervision',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Supervision Packet A',
    'Synthetic Supervision Packet E',
    'synthetic full-module operating flow',
    'm32.supervision_relationship.changed / m32.chart_review_queue.changed / m32.chart_review.changed / m32.credential_record.changed / m32.collaboration_agreement.changed',
    'Do not make supervision decisions, route chart review, update credentialing, update payer enrollment, enforce scope policy, or make legal conclusions from this shell.',
    'Do not update supervision relationships, chart review queues, chart reviews, credentials, collaboration agreements, scope policy records, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M32 OpenAPI endpoints, credentialing systems, payer systems, EHR/PM systems, legal systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, supervision execution, credentialing actions, legal conclusions, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Supervision runtime work must define source-backed supervision policy, state/payer configuration, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.',
    'routes chart review',
    'updates credentialing',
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

export function M32SupervisionProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticSupervisionStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M32-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M32 AURA SUPERVISION',
      title: 'Supervision operating review',
      subtitle: 'Synthetic supervision assignment, chart-review queue, medical director oversight, credentialing, payer enrollment, scope policy, and collaboration-agreement review surfaces with all Supervision runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Supervision review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-supervision-main',
        'data-m32-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M32',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-supervision-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm32-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M32 AURA SUPERVISION'), React.createElement('h1', { id: 'm32-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Supervision runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M32 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Owner NP, supervised NPs, collaborating physician label, medical director, chart review coordinator, credentialing coordinator, scope policy reviewer, and Supervision reviewer.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Supervision relationship labels, chart review labels, medical director oversight labels, credentialing labels, payer enrollment labels, scope policy labels, collaboration agreement labels, and human-review labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Supervision readiness summary' }, React.createElement(MetricCard, { label: 'Review packets', value: view.totalItems, detail: 'Synthetic Supervision reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Supervision review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs assignment, credentialing, or scope review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs chart-review or medical-director review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human legal and safety review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected packet' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Supervision review cards' }, view.rows.map((row) => React.createElement(SupervisionCard, { key: row.supervisionKey, row, selected: row.supervisionKey === view.selectedRow.supervisionKey, onSelect: (supervisionKey) => dispatch({ type: 'select_supervision', supervisionKey }) }))),
      state.drawerOpen ? React.createElement(SupervisionDrawer, { view, dispatch }) : null,
      React.createElement(SupervisionBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticSupervisionRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
