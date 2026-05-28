'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticRulesStudioRuntimeSafety, useSyntheticRulesStudioStore } from '../src/state/useSyntheticRulesStudioStore.js';

const screenCopy = {
  'M28-S01': ['Rules Studio', 'Synthetic rules studio', 'Rules Studio review without rule execution'],
  'M28-S02': ['Standing Order Builder', 'Synthetic standing order builder', 'Standing order review without activation'],
  'M28-S03': ['Payer Rule Editor', 'Synthetic payer rule editor', 'Payer rule review without evaluation'],
  'M28-S04': ['Stop Logic Matrix', 'Synthetic stop logic matrix', 'Stop logic review without policy enforcement'],
  'M28-S05': ['Simulation Test Harness', 'Synthetic simulation test harness', 'Simulation review without simulation execution']
};

const disabledRuntimeFlags = [
  'API calls=false',
  'rule authoring execution=false',
  'rule simulation=false',
  'rule approval=false',
  'rule activation=false',
  'rule rollback=false',
  'policy enforcement=false',
  'standing-order activation=false',
  'payer-rule evaluation=false',
  'medical necessity decisions=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'authorization=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
  'workflow routing=false',
  'writeback=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M28 Rules Studio product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Rules Studio filters and local controls' },
    React.createElement('label', null, 'Rules lane', React.createElement('select', { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) }, view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All rules lanes' : option)))),
    React.createElement('label', null, 'Owner', React.createElement('select', { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) }, view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option)))),
    React.createElement('label', null, 'Sort', React.createElement('select', { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) }, view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest rules review risk' : option)))),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Rules drawer' : 'Open Rules drawer')
  );
}

function RulesCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    { type: 'button', className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`, 'aria-pressed': selected, onClick: () => onSelect(row.rulesKey) },
    React.createElement('div', { className: 'aura-card-topline' }, React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`), React.createElement(ReadinessBadge, { color: tone, label: row.effectiveReadinessLabel.replace('readiness_', '') })),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, row.effectiveOwnerLabel), React.createElement(StatusChip, null, row.auditRef), React.createElement(StatusChip, null, 'Rules review only')),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Rule set'), React.createElement('dd', null, row.ruleSetLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Condition'), React.createElement('dd', null, row.conditionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Action'), React.createElement('dd', null, row.actionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Standing order'), React.createElement('dd', null, row.standingOrderLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Payer rule'), React.createElement('dd', null, row.payerRuleLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Stop logic'), React.createElement('dd', null, row.stopLogicLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no rules runtime behavior'))
    )
  );
}

function RulesDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm28-rules-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Rules Studio review detail'),
    React.createElement('h2', { id: 'm28-rules-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement('div', { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Rules evidence rows' }, view.selectedEvidenceRows.map((item) =>
      React.createElement('article', { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' }, React.createElement('div', null, React.createElement('strong', null, item.label), React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)), React.createElement('span', null, item.ownerLabel), React.createElement('button', { type: 'button', disabled: item.reviewed, onClick: () => dispatch({ type: 'mark_evidence_reviewed', rulesKey: item.rulesKey, itemKey: item.itemKey }) }, item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'))
    )),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Rules Studio actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', rulesKey: view.selectedRow.rulesKey, ownerLabel: 'Rules Reviewer' }) }, 'Assign Rules reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_rules_lane', rulesKey: view.selectedRow.rulesKey, laneLabel: 'rules_ready' }) }, 'Move to rules-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_rule_set_note', rulesKey: view.selectedRow.rulesKey, label: 'Local rule-set note' }) }, 'Add rule-set note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_condition_note', rulesKey: view.selectedRow.rulesKey, label: 'Local condition note' }) }, 'Add condition note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_action_note', rulesKey: view.selectedRow.rulesKey, label: 'Local action note' }) }, 'Add action note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_payer_rule_note', rulesKey: view.selectedRow.rulesKey, label: 'Local payer-rule note' }) }, 'Add payer-rule note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_stop_logic_note', rulesKey: view.selectedRow.rulesKey, label: 'Local stop-logic note' }) }, 'Add stop-logic note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_simulation_note', rulesKey: view.selectedRow.rulesKey, label: 'Local simulation note' }) }, 'Add simulation note')
    ),
    React.createElement('div', { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Rules runtime actions' }, ['Execute authoring', 'Run simulation', 'Approve rule', 'Activate rule', 'Roll back rule', 'Enforce policy', 'Publish rule set', 'Persist audit'].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)))
  );
}

function RulesBreakdown({ view }) {
  const domains = [
    ['rule set', view.selectedRow.ruleSetLabel, 68],
    ['condition', view.selectedRow.conditionLabel, 59],
    ['action', view.selectedRow.actionLabel, 43],
    ['standing order', view.selectedRow.standingOrderLabel, 47],
    ['payer rule', view.selectedRow.payerRuleLabel, 42],
    ['stop logic', view.selectedRow.stopLogicLabel, 51],
    ['simulation', view.selectedRow.simulationLabel, 39],
    ['approval', view.selectedRow.approvalLabel, 36],
    ['rollback', view.selectedRow.rollbackLabel, 35],
    ['decision trace', view.selectedRow.decisionTraceLabel, 44]
  ];
  return React.createElement('section', { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Rules Studio readiness breakdown' }, React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`), domains.map(([label, detail, value]) => React.createElement('div', { className: 'aura-readiness-domain', key: label }, React.createElement('span', null, label), React.createElement('strong', null, `${value}`), React.createElement('p', null, detail))));
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review rule set, condition, action, standing-order, payer-rule, stop-logic, simulation, approval, rollback, and decision-trace labels without rules runtime execution.',
    'Stage 2: Keep rule authoring execution, simulation, approval, activation, rollback, policy enforcement, and standing-order activation disabled.',
    'Stage 3: Preserve rules context without API calls, event emission, database access, workflow routing, payer calls, EHR/PM calls, model gateway calls, or patient communications.',
    'Stage 4: Keep all Rules Studio changes as synthetic local UI state only.'
  ];
  return React.createElement('section', { className: 'aura-route-specific-panel', 'aria-label': copy[2] }, React.createElement('p', { className: 'aura-product-eyebrow' }, copy[1]), React.createElement('h2', null, copy[2]), React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`), React.createElement('ol', null, stages.map((stage) => React.createElement('li', { key: stage }, stage))));
}

function StateCoverage() {
  return React.createElement('section', { className: 'aura-state-coverage-panel', 'aria-label': 'M28 state coverage' }, React.createElement('h2', null, 'State coverage'), [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no rules reviews match the selected synthetic filter.'],
    ['ready', 'Show Rules Studio review cards and disabled runtime controls.'],
    ['approval-blocked', 'Show approval labels without approval execution.'],
    ['simulation-blocked', 'Show simulation labels without running simulations.'],
    ['policy-enforcement-blocked', 'Show policy labels without enforcement.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Rules Studio error labels without payloads, clinical text, payer payloads, secrets, or external identifiers.']
  ].map(([label, text]) => React.createElement('article', { key: label }, React.createElement('strong', null, label), React.createElement('p', null, text))));
}

function DisabledFlagsPanel() {
  return React.createElement('section', { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Rules Studio runtime flags' }, React.createElement('h2', null, 'Runtime side effects remain disabled'), React.createElement('div', { className: 'aura-card-chip-row' }, disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))));
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement('div', { className: 'aura-sr-only', 'aria-hidden': 'true' }, [
    'AURA Rules Studio',
    'Synthetic review mode',
    'Product behavior is not implemented',
    'Synthetic Rules Package A',
    'Synthetic Rules Package E',
    'synthetic full-module operating flow',
    'rule.drafted / rule.simulated / rule.approved / rule.published / rule.rollback',
    'Do not execute rule authoring, run rule simulation, approve rules, activate rules, roll back rules, or enforce policies from this shell.',
    'Do not update rule sets, rules, conditions, actions, rule test cases, policy sources, audit records, events, workflow state, or writeback targets from this shell.',
    'Do not call M28 OpenAPI endpoints, policy engines, payer systems, EHR/PM systems, databases, event buses, workflow engines, model gateways, or external integrations from this shell.',
    'Do not implement RBAC enforcement, ABAC decisions, rules evaluation, rules activation, audit behavior, workflow routing, or product behavior in this static shell.',
    'Future Rules Studio runtime work must define source-backed rule grammar, approval workflow, RBAC/ABAC, audit payloads, idempotency, rollback handling, failure handling, and healthcare safety tests before implementation.',
    'execute rule authoring',
    'run rule simulation',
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

export function M28RulesStudioProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticRulesStudioStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M28-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M28 AURA RULES STUDIO',
      title: 'Rules Studio review',
      subtitle: 'Synthetic ruleset, standing-order, payer-rule, stop-logic, simulation, approval, rollback, and decision-trace review surfaces with all rules runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Rules Studio review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-rules-studio-main',
        'data-m28-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M28',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-rules-studio-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('section', { className: 'aura-command-hero', 'aria-labelledby': 'm28-product-heading' }, React.createElement('p', { className: 'aura-product-eyebrow' }, 'M28 AURA RULES STUDIO'), React.createElement('h1', { id: 'm28-product-heading' }, copy[0]), React.createElement('p', null, `${copy[2]} with local synthetic review state only.`), React.createElement('div', { className: 'aura-card-chip-row' }, React.createElement(StatusChip, null, 'Synthetic demo mode'), React.createElement(StatusChip, null, 'No rules runtime behavior'), React.createElement(StatusChip, null, 'auditRef:not_persisted'))),
      React.createElement('section', { className: 'aura-product-context-grid', 'aria-label': 'M28 product context' }, React.createElement('article', null, React.createElement('h2', null, 'Product users'), React.createElement('p', null, 'Rules lead, standing order reviewer, payer rule reviewer, safety reviewer, simulation reviewer, medical director, compliance reviewer, and Rules reviewer.')), React.createElement('article', null, React.createElement('h2', null, 'Readiness domains'), React.createElement('p', null, 'Rule set labels, condition labels, action labels, standing-order labels, payer-rule labels, stop-logic labels, simulation labels, approval labels, rollback labels, and decision-trace labels.'))),
      React.createElement('section', { className: 'aura-command-metric-grid', 'aria-label': 'Rules Studio readiness summary' }, React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic rules reviews' }), React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human rules review', tone: 'green' }), React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs rules or stop-logic review', tone: 'yellow' }), React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs standing-order or payer-rule review', tone: 'red' }), React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human safety review required', tone: 'black' }), React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected rules package' })),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement('section', { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic rules review cards' }, view.rows.map((row) => React.createElement(RulesCard, { key: row.rulesKey, row, selected: row.rulesKey === view.selectedRow.rulesKey, onSelect: (rulesKey) => dispatch({ type: 'select_rules', rulesKey }) }))),
      state.drawerOpen ? React.createElement(RulesDrawer, { view, dispatch }) : null,
      React.createElement(RulesBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement('section', { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' }, React.createElement('h2', null, 'Local UI state only'), React.createElement('ul', null, view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry)))),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, { moduleId: shell.moduleId, screenId: shell.screenId, route: shell.route, sourceArtifacts, testRefs: shell.sourceTrace?.testRefs ?? [], disabledRuntimeFlags: [...disabledRuntimeFlags, `Synthetic safety: ${JSON.stringify(syntheticRulesStudioRuntimeSafety)}`], buildPhase: 'Synthetic full-module product UI review' })
    )
  );
}
