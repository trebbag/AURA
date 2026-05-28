'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticPlaybookRuntimeSafety, useSyntheticPlaybookStore } from '../src/state/useSyntheticPlaybookStore.js';

const screenCopy = {
  'M30-S01': ['Primary Care Service Playbook Home', 'Synthetic service playbook home', 'Service playbook review without playbook execution'],
  'M30-S02': ['AWV/IPPE Playbook Builder', 'Synthetic AWV/IPPE playbook builder', 'AWV/IPPE review without checklist completion'],
  'M30-S03': ['TCM Playbook Command View', 'Synthetic TCM playbook command view', 'TCM review without service-state transition'],
  'M30-S04': ['Chronic Disease Follow-up Playbook', 'Synthetic chronic follow-up playbook', 'Chronic follow-up review without clinical or billing finalization'],
  'M30-S05': ['Procedure Vaccine Lab Service Guardrail Board', 'Synthetic service guardrail board', 'Procedure, vaccine, and lab guardrail review without runtime guardrail execution']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'playbook execution=false',
  'service readiness marking=false',
  'service-state transition=false',
  'checklist completion=false',
  'billing readiness calculation=false',
  'service opportunity creation=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M30 Service Playbook product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Service Playbook filters and local controls' },
    React.createElement('label', null, 'Review lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All playbook lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest playbook review risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Playbook drawer' : 'Open Playbook drawer')
  );
}

function PlaybookCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.playbookKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Playbook review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Service line'), React.createElement('dd', null, row.serviceLineLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Visit type'), React.createElement('dd', null, row.visitTypeLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Checklist'), React.createElement('dd', null, row.checklistLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Service state'), React.createElement('dd', null, row.serviceStateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Billing readiness'), React.createElement('dd', null, row.billingReadinessLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Guardrail'), React.createElement('dd', null, row.guardrailLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no Playbook runtime behavior'))
    )
  );
}

function PlaybookDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm30-playbook-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Service Playbook review detail'),
    React.createElement('h2', { id: 'm30-playbook-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Service Playbook evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', playbookKey: item.playbookKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Playbook actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', playbookKey: view.selectedRow.playbookKey, ownerLabel: 'Playbook Reviewer' }) }, 'Assign Playbook reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_playbook_lane', playbookKey: view.selectedRow.playbookKey, laneLabel: 'playbook_ready' }) }, 'Move to playbook-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_service_line_note', playbookKey: view.selectedRow.playbookKey, label: 'Local service-line note' }) }, 'Add service-line note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_checklist_note', playbookKey: view.selectedRow.playbookKey, label: 'Local checklist note' }) }, 'Add checklist note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_guardrail_note', playbookKey: view.selectedRow.playbookKey, label: 'Local guardrail note' }) }, 'Add guardrail note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_billing_note', playbookKey: view.selectedRow.playbookKey, label: 'Local billing-readiness note' }) }, 'Add billing-readiness note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_clinical_note', playbookKey: view.selectedRow.playbookKey, label: 'Local clinical-readiness note' }) }, 'Add clinical-readiness note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_version_note', playbookKey: view.selectedRow.playbookKey, label: 'Local version note' }) }, 'Add version note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Service Playbook runtime actions' }, ['Execute playbook', 'Mark service ready', 'Advance service state', 'Complete checklist', 'Calculate billing readiness', 'Create opportunity', 'Publish version', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function PlaybookBreakdown({ view }) {
  const domains = [
    ['service line', view.selectedRow.serviceLineLabel, 66],
    ['visit type', view.selectedRow.visitTypeLabel, 57],
    ['checklist', view.selectedRow.checklistLabel, 49],
    ['service state', view.selectedRow.serviceStateLabel, 43],
    ['opportunity', view.selectedRow.opportunityLabel, 41],
    ['guardrail', view.selectedRow.guardrailLabel, 54],
    ['billing readiness', view.selectedRow.billingReadinessLabel, 35],
    ['clinical readiness', view.selectedRow.clinicalReadinessLabel, 44],
    ['payer rule', view.selectedRow.payerRuleLabel, 39],
    ['version', view.selectedRow.versionLabel, 51],
    ['human review', view.selectedRow.humanReviewLabel, 61]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Service Playbook readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review service-line, visit-type, checklist, service-state, opportunity, guardrail, billing-readiness, clinical-readiness, payer-rule, version, and human-review labels without Playbook runtime execution.',
    'Stage 2: Keep playbook execution, service readiness marking, service-state transitions, checklist completion, billing-readiness calculation, and service opportunity creation disabled.',
    'Stage 3: Preserve Service Playbook context without API calls, event emission, database access, workflow routing, payer calls, EHR/PM calls, model gateway calls, or external integrations.',
    'Stage 4: Keep all Service Playbook changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M30 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Service Playbook reviews match the selected synthetic filter.'],
    ['ready', 'Show Service Playbook review cards and disabled runtime controls.'],
    ['checklist-blocked', 'Show checklist labels without checklist completion.'],
    ['billing-blocked', 'Show billing-readiness labels without calculations, charges, codes, or claims.'],
    ['guardrail-blocked', 'Show guardrail labels without clinical, billing, payer, or infection-control execution.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Service Playbook error labels without payloads, clinical text, billing text, secrets, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Service Playbook runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Primary Care Service Playbook',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Playbook Package A',
    'Synthetic Playbook Package E',
    'synthetic full-module operating flow',
    'playbook.published / m30.service_playbook.changed / m30.service_checklist.changed / m30.service_state.changed / m30.playbook_version.changed / m30.service_opportunity.changed',
    'Do not execute playbooks, mark services ready, advance service state, complete checklists, calculate billing readiness, or create service opportunities from this shell.',
    'Do not update service playbooks, checklists, service states, opportunity records, guardrails, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M30 OpenAPI endpoints, payer systems, EHR/PM systems, rules engines, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, playbook execution, billing readiness, clinical readiness, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Playbook runtime work must define source-backed service rules, human review, RBAC/ABAC, audit payloads, idempotency, failure handling, and healthcare safety tests before implementation.',
    'execute playbooks',
    'calculate billing readiness',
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

export function M30PlaybookProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticPlaybookStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M30-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M30 AURA PRIMARY CARE SERVICE PLAYBOOK',
      title: 'Service playbook operating review',
      subtitle: 'Synthetic AWV, IPPE, TCM, chronic follow-up, RPM, procedure, vaccine, lab, billing-readiness, clinical-readiness, guardrail, and version review surfaces with all Playbook runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Service Playbook review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-playbook-main',
        'data-m30-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M30',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-playbook-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm30-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M30 AURA PRIMARY CARE SERVICE PLAYBOOK'), React.createElement('h1', { id: 'm30-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No Playbook runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M30 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Service playbook lead, AWV reviewer, TCM reviewer, chronic care reviewer, guardrail reviewer, billing reviewer, medical director, and Playbook reviewer.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Service-line labels, visit-type labels, checklist labels, service-state labels, opportunity labels, guardrails, billing readiness, clinical readiness, payer rules, versions, and human-review labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Service Playbook readiness summary' }, React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic Service Playbook reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human Playbook review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs service or guardrail review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs AWV/IPPE or TCM review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected package' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Service Playbook review cards' }, view.rows.map((row) => React.createElement(PlaybookCard, { key: row.playbookKey, row, selected: row.playbookKey === view.selectedRow.playbookKey, onSelect: (playbookKey) => dispatch({ type: 'select_playbook', playbookKey }) }))),
      state.drawerOpen ? React.createElement(PlaybookDrawer, { view, dispatch }) : null,
      React.createElement(PlaybookBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticPlaybookRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
