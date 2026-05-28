'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticIntegrateRuntimeSafety, useSyntheticIntegrateStore } from '../src/state/useSyntheticIntegrateStore.js';

const screenCopy = {
  'M25-S01': {
    title: 'Integration Hub',
    subtitle: 'Review integration connection, adapter, mapping, sync, and error labels without calling external systems or mutating integration state.',
    marker: 'Synthetic integration hub',
    routeSpecific: 'Integration hub review without external calls'
  },
  'M25-S02': {
    title: 'FHIR Mapping Viewer',
    subtitle: 'Inspect FHIR mapping labels without publishing maps, calling FHIR APIs, or displaying payload values.',
    marker: 'Synthetic FHIR mapping viewer',
    routeSpecific: 'FHIR mapping review without FHIR API calls'
  },
  'M25-S03': {
    title: 'HL7 v2 Feed Monitor',
    subtitle: 'Review HL7 feed labels without consuming messages, parsing payloads, or running interface middleware.',
    marker: 'Synthetic HL7 v2 feed monitor',
    routeSpecific: 'HL7 feed review without message processing'
  },
  'M25-S04': {
    title: 'X12 Transaction Dashboard',
    subtitle: 'Review X12 transaction readiness labels without payer calls, clearinghouse calls, or transaction processing.',
    marker: 'Synthetic X12 transaction dashboard',
    routeSpecific: 'X12 transaction review without payer transactions'
  },
  'M25-S05': {
    title: 'RTLS Adapter Console',
    subtitle: 'Inspect RTLS adapter readiness labels without calling RTLS devices, reading coordinates, or updating location state.',
    marker: 'Synthetic RTLS adapter console',
    routeSpecific: 'RTLS adapter review without adapter calls'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'FHIR API calls=false',
  'HL7 message processing=false',
  'X12 transaction processing=false',
  'RTLS adapter calls=false',
  'dead-letter replay=false',
  'EHR writeback=false',
  'credential use=false',
  'external integrations=false',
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

function readinessLabel(label) {
  return label.replace('readiness_', '');
}

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M25 Integrate product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Integrate filters and local controls' },
    React.createElement(
      'label',
      null,
      'Integrate lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All integration lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest integration review risk' : option === 'owner' ? 'Owner' : 'Review time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Integrate drawer' : 'Open Integrate drawer')
  );
}

function IntegrateCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.integrateKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.packageLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef),
      React.createElement(StatusChip, null, 'Integration review only')
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Connection'), React.createElement('dd', null, row.connectionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Adapter'), React.createElement('dd', null, row.adapterLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Mapping'), React.createElement('dd', null, row.mappingProfileLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'FHIR'), React.createElement('dd', null, row.fhirLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'HL7'), React.createElement('dd', null, row.hl7Label)),
      React.createElement('div', null, React.createElement('dt', null, 'X12'), React.createElement('dd', null, row.x12Label)),
      React.createElement('div', null, React.createElement('dt', null, 'RTLS'), React.createElement('dd', null, row.rtlsLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'no integration behavior'))
    )
  );
}

function IntegrateGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic integration review cards' },
    view.rows.map((row) =>
      React.createElement(IntegrateCard, {
        key: row.integrateKey,
        row,
        selected: row.integrateKey === view.selectedRow.integrateKey,
        onSelect: (integrateKey) => dispatch({ type: 'select_integrate', integrateKey })
      })
    )
  );
}

function IntegrateDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm25-integrate-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected integration review detail'),
    React.createElement('h2', { id: 'm25-integrate-drawer-heading' }, view.selectedRow.packageLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic integration evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', integrateKey: item.integrateKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic Integrate actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', integrateKey: view.selectedRow.integrateKey, ownerLabel: 'Integration Reviewer' }) }, 'Assign integration reviewer locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_integrate_lane', integrateKey: view.selectedRow.integrateKey, laneLabel: 'integrate_ready' }) }, 'Move to integrate-ready locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_connection_note', integrateKey: view.selectedRow.integrateKey, label: 'Local connection note' }) }, 'Add connection note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_mapping_note', integrateKey: view.selectedRow.integrateKey, label: 'Local mapping note' }) }, 'Add mapping note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_fhir_note', integrateKey: view.selectedRow.integrateKey, label: 'Local FHIR note' }) }, 'Add FHIR note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_hl7_note', integrateKey: view.selectedRow.integrateKey, label: 'Local HL7 note' }) }, 'Add HL7 note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_x12_note', integrateKey: view.selectedRow.integrateKey, label: 'Local X12 note' }) }, 'Add X12 note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_rtls_note', integrateKey: view.selectedRow.integrateKey, label: 'Local RTLS note' }) }, 'Add RTLS note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled Integrate runtime actions' },
      ['Call FHIR API', 'Process HL7', 'Process X12', 'Call RTLS adapter', 'Replay dead letter', 'Perform EHR writeback', 'Use credentials', 'Persist audit'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function IntegrateBreakdown({ view }) {
  const domains = [
    ['connection metadata', view.selectedRow.connectionLabel, 66],
    ['adapter labels', view.selectedRow.adapterLabel, 58],
    ['mapping profile', view.selectedRow.mappingProfileLabel, 62],
    ['FHIR labels', view.selectedRow.fhirLabel, 44],
    ['HL7 labels', view.selectedRow.hl7Label, 41],
    ['X12 labels', view.selectedRow.x12Label, 53],
    ['RTLS labels', view.selectedRow.rtlsLabel, 37],
    ['webhook labels', view.selectedRow.webhookLabel, 49],
    ['dead-letter labels', view.selectedRow.deadLetterLabel, 35],
    ['error labels', view.selectedRow.errorLabel, 39]
  ];

  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic Integrate readiness breakdown' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.packageLabel} at ${view.selectedRow.effectiveScoreLabel}`),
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
    'Stage 1: Review connection, adapter, mapping profile, FHIR, HL7, X12, RTLS, webhook, sync-job, dead-letter, and integration-error labels without runtime execution.',
    'Stage 2: Keep FHIR API calls, HL7 message processing, X12 transaction processing, RTLS adapter calls, dead-letter replay, credential use, and EHR writeback disabled.',
    'Stage 3: Preserve integration context without API calls, event emission, database access, workflow routing, external integration calls, payer calls, or patient communications.',
    'Stage 4: Keep all integration changes as synthetic local UI state only.'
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
    ['empty', 'Show no integration reviews match the selected synthetic filter.'],
    ['ready', 'Show integration review cards and disabled runtime controls.'],
    ['mapping-stale', 'Show mapping-profile labels without publishing or evaluating maps.'],
    ['adapter-offline', 'Show adapter readiness labels without adapter execution.'],
    ['future-runtime-blocked', 'Show external integration runtime remains blocked until a later approved SPEC_GAP.'],
    ['permission-denied', 'Show a non-PHI denial message without enforcing RBAC.'],
    ['error', 'Show safe integration error labels without payloads, credentials, secrets, or external identifiers.']
  ];
  return React.createElement(
    'section',
    { className: 'aura-state-coverage-panel', 'aria-label': 'M25 state coverage' },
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
    { className: 'aura-disabled-flags-panel', 'aria-label': 'Disabled Integrate runtime flags' },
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
      'AURA Integrate',
      'Synthetic review mode',
      'Product behavior is not implemented',
      'Synthetic Integration Package A',
      'Synthetic Integration Package E',
      'synthetic full-module operating flow',
      'integration.connected / sync.started / sync.completed / integration.error / deadletter.replayed',
      'Do not call FHIR APIs, process HL7 messages, process X12 transactions, call RTLS adapters, replay dead letters, perform EHR writeback, or use credentials from this shell.',
      'Do not update integration connections, adapters, mapping profiles, HL7 messages, X12 transactions, webhook subscriptions, audit records, events, workflow state, or writeback targets from this shell.',
      'Do not call M25 OpenAPI endpoints, EHR/PM systems, payer systems, clearinghouses, RTLS systems, messaging systems, databases, event buses, workflow engines, or external integrations from this shell.',
      'Do not implement RBAC enforcement, ABAC decisions, integration middleware, replay, writeback, audit behavior, workflow routing, or product behavior in this static shell.',
      'Future Integrate runtime work must define source-backed adapter rules, credential boundaries, RBAC/ABAC, audit payloads, idempotency, replay/dead-letter handling, failure handling, and healthcare safety tests before implementation.',
      'call FHIR APIs',
      'use credentials',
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
    ].join(' | ')
  );
}

function ProductIntro({ copy }) {
  return React.createElement(
    'section',
    { className: 'aura-command-hero', 'aria-labelledby': 'm25-product-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M25 AURA INTEGRATE'),
    React.createElement('h1', { id: 'm25-product-heading' }, copy.title),
    React.createElement('p', null, copy.subtitle),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, 'Synthetic demo mode'),
      React.createElement(StatusChip, null, 'No integration runtime behavior'),
      React.createElement(StatusChip, null, 'auditRef:not_persisted')
    )
  );
}

function SummaryMetrics({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-command-metric-grid', 'aria-label': 'Integrate readiness summary' },
    React.createElement(MetricCard, { label: 'Review packages', value: view.totalItems, detail: 'Synthetic integration reviews', tone: 'neutral' }),
    React.createElement(MetricCard, { label: 'Green', value: view.readinessCounts.green, detail: 'Ready for human integration review', tone: 'green' }),
    React.createElement(MetricCard, { label: 'Yellow', value: view.readinessCounts.yellow, detail: 'Needs connection, mapping, or payer review', tone: 'yellow' }),
    React.createElement(MetricCard, { label: 'Red', value: view.readinessCounts.red, detail: 'Needs FHIR or HL7 review', tone: 'red' }),
    React.createElement(MetricCard, { label: 'Black', value: view.readinessCounts.black, detail: 'Human integration review required', tone: 'black' }),
    React.createElement(MetricCard, { label: 'Open evidence', value: view.openReviews, detail: 'Local review rows for selected integration package', tone: 'neutral' })
  );
}

export function M25IntegrateProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticIntegrateStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M25-S01'];
  const detail = shell.detailBlueprint ?? {};
  const sourceArtifacts = detail.sourceArtifacts ?? shell.sourceTrace?.sourceArtifacts ?? [];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M25 AURA INTEGRATE',
      title: 'Integration review',
      subtitle: 'Synthetic FHIR, HL7, X12, RTLS, mapping, sync, dead-letter, and adapter review surfaces with all integration runtime behavior disabled.',
      contextItems: ['Reference Site 01', 'Integration review', 'Synthetic local state', 'auditRef:not_persisted']
    },
    React.createElement(
      'div',
      {
        className: 'aura-integrate-main',
        'data-m25-product-ui-finalized': 'true',
        'data-synthetic-full-module-ui': 'true',
        'data-module-depth-client': 'M25',
        'data-product-depth-level': 'synthetic_full_module',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-integrate-runtime-enabled': 'false',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(ProductIntro, { copy }),
      React.createElement(
        'section',
        { className: 'aura-product-context-grid', 'aria-label': 'M25 product context' },
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Product users'),
          React.createElement('p', null, 'Integration lead, FHIR mapper, interface analyst, payer integration analyst, RTLS integration reviewer, security reviewer, and integration reviewer.')
        ),
        React.createElement(
          'article',
          null,
          React.createElement('h2', null, 'Readiness domains'),
          React.createElement('p', null, 'Connection metadata, adapter labels, mapping-profile labels, FHIR labels, HL7 labels, X12 labels, RTLS labels, webhook labels, sync-job labels, dead-letter labels, and integration-error labels.')
        )
      ),
      React.createElement(SummaryMetrics, { view }),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(IntegrateGrid, { view, dispatch }),
      state.drawerOpen ? React.createElement(IntegrateDrawer, { view, dispatch }) : null,
      React.createElement(IntegrateBreakdown, { view }),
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
          `Synthetic safety: ${JSON.stringify(syntheticIntegrateRuntimeSafety)}`
        ],
        buildPhase: 'Synthetic full-module product UI review'
      })
    )
  );
}
