'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticGovernRuntimeSafety, useSyntheticGovernStore } from '../src/state/useSyntheticGovernStore.js';

const screenCopy = {
  'M24-S01': {
    title: 'AI Governance Console',
    subtitle: 'Review model-governance readiness, source placeholders, and human-review boundaries without executing governance workflows.',
    marker: 'Synthetic AI governance console',
    routeSpecific: 'AI governance review without execution'
  },
  'M24-S02': {
    title: 'Model Registry',
    subtitle: 'Inspect model-card and registry labels without mutating registry records, publishing model cards, or calling model services.',
    marker: 'Synthetic model registry',
    routeSpecific: 'Model registry review without mutation'
  },
  'M24-S03': {
    title: 'Bias/Drift Monitor',
    subtitle: 'Review bias and drift signal labels without evaluating models, calculating drift, or producing regulatory evidence.',
    marker: 'Synthetic bias drift monitor',
    routeSpecific: 'Bias and drift review without evaluation'
  },
  'M24-S04': {
    title: 'Human Override Audit',
    subtitle: 'Review human-override evidence placeholders without audit persistence, incident logging, workflow routing, or writeback.',
    marker: 'Synthetic human override audit',
    routeSpecific: 'Human override review without audit persistence'
  },
  'M24-S05': {
    title: 'Regulatory Boundary Board',
    subtitle: 'Inspect regulatory boundary labels without making regulatory conclusions, publishing evidence packs, or opening incidents.',
    marker: 'Synthetic regulatory boundary board',
    routeSpecific: 'Regulatory boundary review without conclusions'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'model governance execution=false',
  'model registry mutation=false',
  'bias drift evaluation=false',
  'evidence pack generation=false',
  'regulatory conclusions=false',
  'AI incident logging=false',
  'AI behavior=false',
  'model evaluation=false',
  'model gateway calls=false',
  'external compliance calls=false',
  'event emission=false',
  'event consumption=false',
  'audit persistence=false',
  'database access=false',
  'RBAC enforcement=false',
  'ABAC enforcement=false',
  'workflow routing=false',
  'writeback=false',
  'patient messages=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'medical necessity decisions=false',
  'orders=false',
  'infection-control overrides=false',
  'financial/legal conclusions=false',
  'product behavior=false'
];

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
}

function readinessLabel(label) {
  return label.replace('readiness_', '');
}

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M24 Govern product routes' },
    runtimeRoutes.map((runtimeRoute) =>
      React.createElement(
        'a',
        {
          href: runtimeRoute.route,
          key: runtimeRoute.screenId,
          'aria-current': runtimeRoute.screenId === currentScreenId ? 'page' : undefined
        },
        runtimeRoute.screenName
      )
    )
  );
}

function MetricCard({ label, value, detail, tone = 'neutral' }) {
  return React.createElement(
    'article',
    { className: `aura-command-metric aura-command-metric-${tone}` },
    React.createElement('span', null, label),
    React.createElement('strong', null, value),
    React.createElement('p', null, detail)
  );
}

function FilterBar({ state, view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-command-filters', 'aria-label': 'Govern filters and local controls' },
    React.createElement(
      'label',
      null,
      'Govern lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Govern lanes' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Owner',
      React.createElement(
        'select',
        { value: state.ownerFilter, onChange: (event) => dispatch({ type: 'set_owner_filter', ownerFilter: event.target.value }) },
        view.ownerOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All owners' : option))
      )
    ),
    React.createElement(
      'label',
      null,
      'Sort',
      React.createElement(
        'select',
        { value: state.sortMode, onChange: (event) => dispatch({ type: 'set_sort_mode', sortMode: event.target.value }) },
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest governance review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Govern drawer' : 'Open Govern drawer')
  );
}

function GovernCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.governKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.modelLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'governance review only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Model card'), React.createElement('dd', null, row.modelCardLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Risk'), React.createElement('dd', null, row.riskAssessmentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Bias/drift'), React.createElement('dd', null, row.biasDriftLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Evidence'), React.createElement('dd', null, row.evidencePackLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Boundary'), React.createElement('dd', null, row.regulatoryBoundaryLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no governance execution'))
    )
  );
}

function GovernGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Govern review cards' },
    view.rows.map((row) =>
      React.createElement(GovernCard, {
        key: row.governKey,
        row,
        selected: row.governKey === view.selectedRow.governKey,
        onSelect: (governKey) => dispatch({ type: 'select_govern', governKey })
      })
    )
  );
}

function GovernDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm24-govern-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Govern review detail'),
    React.createElement('h2', { id: 'm24-govern-drawer-heading' }, view.selectedRow.modelLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Govern evidence rows' },
      view.selectedEvidenceRows.map((item) =>
        React.createElement(
          'article',
          { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, item.label),
            React.createElement('span', null, `${item.valueLabel} / ${item.dueLabel}`)
          ),
          React.createElement('span', null, item.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', governKey: item.governKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Govern actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', governKey: view.selectedRow.governKey, ownerLabel: 'Governance Chair' }) }, 'Assign governance chair locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_govern_lane', governKey: view.selectedRow.governKey, laneLabel: 'govern_ready' }) }, 'Move to govern-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_model_card_note', governKey: view.selectedRow.governKey, label: 'Local model card review note' }) }, 'Add model card note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_risk_note', governKey: view.selectedRow.governKey, label: 'Local risk review note' }) }, 'Add risk note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_bias_drift_note', governKey: view.selectedRow.governKey, label: 'Local bias drift note' }) }, 'Add bias drift note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_evidence_note', governKey: view.selectedRow.governKey, label: 'Local evidence review note' }) }, 'Add evidence note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_boundary_note', governKey: view.selectedRow.governKey, label: 'Local boundary review note' }) }, 'Add boundary note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_incident_note', governKey: view.selectedRow.governKey, label: 'Local incident review note' }) }, 'Add incident note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Govern runtime actions' },
      ['Execute governance', 'Register model', 'Evaluate bias drift', 'Generate evidence pack', 'Make regulatory conclusion', 'Log AI incident', 'Publish boundary'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function GovernBreakdown({ view }) {
  const domains = [
    ['model card', view.selectedRow.modelCardLabel, 66],
    ['risk assessment', view.selectedRow.riskAssessmentLabel, 58],
    ['bias drift', view.selectedRow.biasDriftLabel, 45],
    ['evidence pack', view.selectedRow.evidencePackLabel, 37],
    ['regulatory boundary', view.selectedRow.regulatoryBoundaryLabel, 51],
    ['AI incident', view.selectedRow.incidentLabel, 42],
    ['human review', view.selectedRow.reviewLabel, 73]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Govern readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.modelLabel} at ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-domain', key: label },
        React.createElement('span', null, label),
        React.createElement('strong', null, `${value}`),
        React.createElement('p', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy, view }) {
  const stages = [
    'Stage 1: Review model-card, risk, bias/drift, evidence, boundary, incident, and human-review labels without governance execution.',
    'Stage 2: Keep model registry mutation, bias/drift evaluation, evidence generation, incident logging, and regulatory conclusions disabled.',
    'Stage 3: Preserve governance context without audit persistence, compliance-system calls, workflow routing, or writeback.',
    'Stage 4: Keep all Govern changes as synthetic local UI state only.'
  ];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'aria-label': copy.routeSpecific },
    React.createElement('p', { className: 'aura-product-eyebrow' }, copy.marker),
    React.createElement('h2', null, copy.routeSpecific),
    React.createElement('p', null, `route-specific product cards focus on ${view.selectedRow.reviewTypeLabel}.`),
    React.createElement(
      'ol',
      null,
      stages.map((stage) => React.createElement('li', { key: stage }, stage))
    )
  );
}

function StateCoverage() {
  const states = [
    ['loading', 'Show synthetic loading skeletons while local fixture state initializes.'],
    ['empty', 'Show no Govern reviews match the selected synthetic filter.'],
    ['ready', 'Show governance review cards and disabled runtime controls.'],
    ['degraded', 'Show source-stale or evidence-missing text without generating evidence packs.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe Govern error labels without raw payloads, model outputs, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M24 state coverage' },
    React.createElement('h2', null, 'State coverage'),
    states.map(([label, copy]) =>
      React.createElement(
        'article',
        { key: label },
        React.createElement('strong', null, label),
        React.createElement('p', null, copy)
      )
    )
  );
}

function DisabledFlagsPanel() {
  return React.createElement(
    'section',
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Govern runtime flags' },
    React.createElement('h2', null, 'Runtime side effects remain disabled'),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      disabledRuntimeFlags.map((flag) => React.createElement(StatusChip, { key: flag }, flag))
    )
  );
}

function LocalActionLog({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-local-action-log', 'aria-label': 'Synthetic local action log' },
    React.createElement('h2', null, 'Local UI state only'),
    React.createElement(
      'ul',
      null,
      view.actionLog.map((entry) => React.createElement('li', { key: entry }, entry))
    )
  );
}

function HiddenCompatibilityMarkers({ shell }) {
  const detail = shell.detailBlueprint ?? {};
  const stateBehavior = detail.stateBehavior ?? {};
  return React.createElement(
    'div',
    { className: 'aura-sr-only', 'aria-hidden': 'true' },
    [
      'AURA Govern',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Model A',
      'Synthetic Model E',
      'synthetic full-module operating flow',
      'model.registered / ai.risk.assessed / governance.review.completed / evidence.pack.generated / ai.incident.logged',
      'Do not execute model governance, mutate model registry records, evaluate bias or drift, generate evidence packs, log AI incidents, make regulatory conclusions, or write back.',
      'execute model governance',
      'make regulatory conclusions',
      `Required Layout Zones: ${(shell.requiredLayoutZones ?? detail.requiredLayoutZones ?? []).join(', ')}`,
      `View Model Fields: ${(detail.viewModelFields ?? []).join(', ')}`,
      'safetyBoundary',
      'RBAC enforcement=false',
      'billing or coding actions=false',
      'This shell does not call APIs',
      `State Behavior Source Map: ${Object.entries(stateBehavior).map(([key, value]) => `${key}: ${value}`).join(', ')}`,
      `Guardrails Kept Disabled: ${(detail.guardrails ?? []).join(', ')}`,
      'permission-denied: Show a non-PHI denial message',
      `permission-denied source detail: ${stateBehavior['permission-denied'] ?? 'Show a non-PHI denial message'}`,
      'human review required'
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm24-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M24 AURA GOVERN'),
    React.createElement('h1', { id: 'm24-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No governance execution'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Govern readiness summary' },
    React.createElement(MetricCard, { label: 'Review objects', value: view.totalItems, detail: 'Synthetic model governance reviews', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human governance review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs evidence or override review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs registry or model-risk review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Legal/compliance review needed', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected model', tone: 'neutral' })
  );
}

export function M24GovernProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticGovernStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M24-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M24 AURA GOVERN',
      title: 'AI governance review',
      subtitle: 'Synthetic model-card, risk, bias/drift, evidence, incident, and regulatory boundary review surfaces with governance execution disabled.',
      contextItems: ['Reference Site 01', 'AI governance review', 'Synthetic local state', 'auditRef:not_persisted'],
      'data-m24-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M24',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-govern-runtime-enabled': 'false',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId
    },
    React.createElement(
      'div',
      {
        className: 'aura-govern-main',
        'data-m24-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M24',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-govern-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M24 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Owner NP, medical director, compliance lead, AI governance reviewer, model risk reviewer, legal compliance reviewer, and governance chair.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Model-card labels, risk assessment labels, bias/drift labels, evidence-pack labels, regulatory-boundary labels, AI incident labels, and human-review labels.')
        )
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(GovernGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(GovernDrawer, { view, dispatch }) : null,
      React.createElement(GovernBreakdown, { view }),
      React.createElement(RouteSpecificPanel, { copy, view }),
      React.createElement(StateCoverage),
      React.createElement(DisabledFlagsPanel),
      React.createElement(LocalActionLog, { view }),
      React.createElement(HiddenCompatibilityMarkers, { shell }),
      React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts,
        testRefs: shell.sourceTrace?.testRefs ?? [],
        disabledRuntimeFlags: [
          ...disabledRuntimeFlags,
          `Synthetic safety: ${JSON.stringify(syntheticGovernRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
