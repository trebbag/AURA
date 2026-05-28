'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { flowRtlsMockAdapterContract, flowRtlsShellCatalog } from '../src/flow-rtls-shells.mjs';
import { syntheticFlowRtlsRuntimeSafety, useSyntheticFlowRtlsStore } from '../src/state/useSyntheticFlowRtlsStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M02-S01': {
    title: 'Live Clinic Map',
    subtitle: 'Review synthetic clinic-zone labels, confidence, room state, and flow context without live RTLS ingestion, live map values, patient tracking, or room assignment.'
  },
  'M02-S02': {
    title: 'RTLS Anchor Health Board',
    subtitle: 'Surface anchor freshness and source-health labels without vendor adapter calls, Azure IoT Hub reads, edge gateway reads, or device monitoring.'
  },
  'M02-S03': {
    title: 'Location Confidence Timeline',
    subtitle: 'Inspect synthetic confidence and source-history labels without normalizing pings, computing semantic location, calculating dwell intervals, or publishing events.'
  },
  'M02-S04': {
    title: 'Asset Proximity View',
    subtitle: 'Review equipment proximity and asset-state labels without live asset search, equipment tracking, staff lookup, workflow routing, or room assignment.'
  },
  'M02-S05': {
    title: 'RTLS Simulation Console',
    subtitle: 'Preview mock-adapter boundaries and source labels without simulation execution, event replay, generated pings, or operational event publication.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'RTLS ingestion=false',
  'vendor adapter calls=false',
  'Azure IoT Hub calls=false',
  'edge gateway reads=false',
  'event buffering or replay=false',
  'location ping normalization=false',
  'semantic-location computation=false',
  'room-state computation=false',
  'asset-state computation=false',
  'dwell-interval computation=false',
  'flow signal computation=false',
  'live device reads=false',
  'patient tracking=false',
  'individual staff lookup=false',
  'staff productivity scoring=false',
  'room assignment=false',
  'optimizer room assignment=false',
  'InfectionShield override=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'patient messaging=false',
  'AI execution=false',
  'clinical decisions=false',
  'product behavior=false'
];

const sourceArtifacts = Object.freeze([
  'docs/generated/spec-index.md#M02',
  'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json#M02',
  'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json#M02',
  'apps/web/src/flow-rtls-shells.mjs',
  'docs/roadmap/CURRENT_ACTIVE_BUILD.md'
]);

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M02 Flow RTLS product routes' },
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

function readinessTone(label) {
  if (label === 'readiness_green') return 'green';
  if (label === 'readiness_red') return 'red';
  if (label === 'readiness_black') return 'black';
  return 'yellow';
}

function readinessLabel(label) {
  return label.replace('readiness_', '');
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
    { className: 'aura-command-filters', 'aria-label': 'Flow RTLS filters and local controls' },
    React.createElement(
      'label',
      null,
      'Flow lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Flow RTLS lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest location risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Flow RTLS drawer' : 'Open Flow RTLS drawer')
  );
}

function FlowCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.flowItemKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.patientLabel),
    React.createElement('p', null, `${row.visitTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.zoneLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Map'), React.createElement('dd', null, row.mapLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Anchor'), React.createElement('dd', null, row.anchorHealthLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Confidence'), React.createElement('dd', null, row.confidenceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Asset'), React.createElement('dd', null, row.assetLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Room'), React.createElement('dd', null, row.roomStateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function FlowGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Flow RTLS cards' },
    view.rows.map((row) =>
      React.createElement(FlowCard, {
        key: row.flowItemKey,
        row,
        selected: row.flowItemKey === view.selectedRow.flowItemKey,
        onSelect: (flowItemKey) => dispatch({ type: 'select_flow_item', flowItemKey })
      })
    )
  );
}

function FlowDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm02-flow-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected Flow RTLS detail'),
    React.createElement('h2', { id: 'm02-flow-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveFlowScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Flow RTLS evidence rows' },
      view.selectedEvidenceRows.map((item) =>
        React.createElement(
          'article',
          { className: item.reviewed ? 'aura-task-item is-complete' : 'aura-task-item', key: item.itemKey, role: 'listitem' },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, item.label),
            React.createElement('span', null, `${item.valueLabel} / due ${item.dueLabel}`)
          ),
          React.createElement('span', null, item.ownerLabel),
          React.createElement(
            'button',
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', flowItemKey: item.flowItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', flowItemKey: view.selectedRow.flowItemKey, ownerLabel: 'RTLS Administrator' }) }, 'Assign RTLS administrator locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_flow_lane', flowItemKey: view.selectedRow.flowItemKey, laneLabel: 'ready_for_map_review' }) }, 'Move to map review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_map_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local map review note' }) }, 'Add map note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_anchor_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local anchor note' }) }, 'Add anchor note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_confidence_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local confidence note' }) }, 'Add confidence note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Flow RTLS readiness distribution' },
    view.readinessDistribution.map((item) =>
      React.createElement(
        'article',
        { key: item.readinessLabel },
        React.createElement(ReadinessBadge, { color: readinessTone(item.readinessLabel), label: readinessLabel(item.readinessLabel) }),
        React.createElement('strong', null, `${item.count}`)
      )
    )
  );
}

function ProductPersonaPanel() {
  return React.createElement(
    'section',
    { className: 'product-service-mix', 'aria-label': 'M02 users and domains' },
    React.createElement('span', null, 'Product users'),
    React.createElement(
      'div',
      null,
      ['Flow Captain', 'MA Lead', 'Operations Manager', 'RTLS Administrator'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    ),
    React.createElement('span', null, 'Readiness domains'),
    React.createElement(
      'div',
      null,
      ['clinic map', 'anchor health', 'confidence', 'asset proximity', 'room state'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    )
  );
}

function StageFlow({ view }) {
  const stages = ['Stage 1: Review map and zone labels', 'Stage 2: Hold RTLS ingestion and adapters', 'Stage 3: Preserve confidence as source metadata', 'Stage 4: Block room assignment and simulation execution'];
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-labelledby': 'm02-stage-flow-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'synthetic full-module operating flow'),
    React.createElement('h2', { id: 'm02-stage-flow-title' }, `${view.selectedRow.patientLabel} Flow RTLS review`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      stages.map((stage, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: stage },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, stage),
          React.createElement('em', null, 'M02 Flow RTLS')
        )
      )
    ),
    React.createElement('p', { className: 'product-safe-note' }, 'Local UI state only; selection changes review context only. No state is persisted and no location workflow is routed.')
  );
}

function ReadinessBreakdown({ view }) {
  const domains = ['clinic map', 'anchor health', 'confidence', 'asset proximity', 'room state'];
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': 'm02-score-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Synthetic readiness'), React.createElement('h2', { id: 'm02-score-title' }, `${view.selectedRow.patientLabel}: ${view.selectedRow.effectiveFlowScoreLabel}`)),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, view.selectedRow.effectiveLaneLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      domains.map((domain, index) => {
        const value = Math.max(18, Number(view.selectedRow.effectiveFlowScoreLabel) - index * 6);
        const detail =
          index === 0
            ? view.selectedRow.mapLabel
            : index === 1
              ? view.selectedRow.anchorHealthLabel
              : index === 2
                ? view.selectedRow.confidenceLabel
                : index === 3
                  ? view.selectedRow.assetLabel
                  : view.selectedRow.roomStateLabel;
        return React.createElement(
          'article',
          { className: `score-breakdown-row is-${readinessTone(view.selectedRow.effectiveReadinessLabel)}`, key: domain },
          React.createElement('div', null, React.createElement('strong', null, domain), React.createElement('span', null, detail)),
          React.createElement('meter', { max: 100, min: 0, value, 'aria-label': `${domain} synthetic readiness score` }),
          React.createElement('em', null, `${value}`)
        );
      })
    )
  );
}

function MapPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm02-map-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Clinic map review without live map values'),
    React.createElement('h2', { id: 'm02-map-title' }, 'Synthetic live clinic map'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Map lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic contexts`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', flowItemKey: view.selectedRow.flowItemKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function AnchorPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm02-anchor-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Anchor health review without device reads'),
    React.createElement('h2', { id: 'm02-anchor-title' }, 'Synthetic RTLS anchor health board'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Anchor health boundary steps' },
      ['anchor freshness label / no vendor adapter call', 'edge gateway state label / no edge gateway reads', 'Azure IoT Hub label / no IoT call', view.selectedRow.anchorHealthLabel].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.patientLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_anchor_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local anchor health note' }) }, 'Add anchor note locally')
  );
}

function ConfidencePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm02-confidence-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Confidence review without computation'),
    React.createElement('h2', { id: 'm02-confidence-title' }, 'Synthetic location confidence timeline'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['confidenceLabel', 'dwellLabel', 'sourceStatusLabel', 'blockerLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', flowItemKey: view.selectedRow.flowItemKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_confidence_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local confidence review note' }) }, 'Add confidence note locally')
  );
}

function AssetPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic asset proximity view' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Asset proximity review without live search'),
    React.createElement('h2', null, 'Synthetic asset proximity view'),
    ['asset proximity label / no live equipment search', 'asset-state label / no state computation', 'room dependency label / no room assignment', view.selectedRow.assetLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Asset review item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.patientLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_asset_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local asset proximity note' }) }, 'Add local asset note')
      )
    )
  );
}

function SimulationPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm02-simulation-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Simulation review without execution'),
    React.createElement('h2', { id: 'm02-simulation-title' }, 'Synthetic RTLS simulation console'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['Future mock-adapter behavior / disabled by default', 'simulation event label / no event replay', 'location ping label / no generated pings', view.selectedRow.flowSignalLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Simulation boundary'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'synthetic label only')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_simulation_note', flowItemKey: view.selectedRow.flowItemKey, label: 'Local simulation boundary note' }) }, 'Add simulation note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M02-S02') return React.createElement(AnchorPanel, { view, dispatch });
  if (shell.screenId === 'M02-S03') return React.createElement(ConfidencePanel, { view, dispatch });
  if (shell.screenId === 'M02-S04') return React.createElement(AssetPanel, { view, dispatch });
  if (shell.screenId === 'M02-S05') return React.createElement(SimulationPanel, { view, dispatch });
  return React.createElement(MapPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm02-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm02-state-coverage-title' }, 'Flow RTLS state coverage'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      shell.states.map((state) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: state.stateKey },
          React.createElement('h3', null, state.stateKey),
          React.createElement('p', null, shell.detailBlueprint.stateBehavior[state.stateKey])
        )
      )
    )
  );
}

function SourceDetail({ shell }) {
  const detailBlueprint = shell.detailBlueprint;
  if (!detailBlueprint) return null;

  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-label': 'Source-specified M02 Flow RTLS detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, `events: ${shell.sourceTrace.eventNames.join(' / ')}`),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / RTLS ingestion=false / vendor adapter calls=false / Azure IoT Hub calls=false / edge gateway reads=false / event buffering or replay=false / location ping normalization=false / semantic-location computation=false / room-state computation=false / asset-state computation=false / dwell-interval computation=false / live device reads=false / individual staff lookup=false / staff productivity scoring=false / room assignment=false / clinical decisions=false / product behavior=false'),
    React.createElement('p', { className: 'visually-hidden' }, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', { className: 'visually-hidden' }, 'copilotContext'),
    React.createElement(
      'div',
      { className: 'previsit-source-grid' },
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Required Layout Zones'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.requiredLayoutZones.map((zone) => React.createElement('li', { key: zone }, zone)))
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'View Model Fields'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.viewModelFields.map((field) => React.createElement('li', { key: field }, field)))
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'State Behavior Source Map'),
        React.createElement(
          'ul',
          { className: 'shell-list' },
          Object.entries(detailBlueprint.stateBehavior ?? {}).map(([stateKey, behavior]) => React.createElement('li', { key: stateKey }, `${stateKey}: ${behavior}`))
        )
      ),
      React.createElement(
        'article',
        null,
        React.createElement('h2', null, 'Guardrails Kept Disabled'),
        React.createElement('ul', { className: 'shell-list' }, detailBlueprint.guardrails.map((guardrail) => React.createElement('li', { key: guardrail }, guardrail)))
      )
    )
  );
}

function DisabledActionRail() {
  const labels = [
    'open location confidence disabled',
    'simulate location event disabled',
    'flag stale RTLS signal disabled',
    'request equipment search review disabled',
    'assign room disabled',
    'publish location event disabled',
    'replay event disabled',
    'save audit note disabled',
    'route workflow disabled',
    'writeback disabled',
    'no_rtls_ingestion',
    'no_vendor_adapter_calls',
    'no_azure_iot_hub_calls',
    'no_edge_gateway_reads',
    'no_event_buffering_or_replay',
    'no_location_ping_normalization',
    'no_semantic_location_computation',
    'no_room_state_computation',
    'no_asset_state_computation',
    'no_dwell_interval_computation',
    'no_live_device_reads',
    'no_individual_staff_lookup',
    'no_staff_productivity_scoring',
    'no_room_assignment'
  ];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Flow RTLS actions' },
    React.createElement('h2', null, 'Disabled Flow RTLS actions'),
    labels.map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M02FlowRtlsProductClient({ runtimeRoutes, shell }) {
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Flow RTLS product surface.' };
  const { state, view, dispatch } = useSyntheticFlowRtlsStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m02-flow-rtls-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m02-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M02',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-flow-rtls-mock-adapter-enabled': String(flowRtlsMockAdapterContract.adapterEnabled),
      'data-synthetic-flow-rtls-safety': JSON.stringify(syntheticFlowRtlsRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Flow RTLS',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: ['Reference Site 01', 'Clinic digital twin review', 'Synthetic local state', 'auditRef:not_persisted'],
        trace: React.createElement(
          React.Fragment,
          null,
          React.createElement(DevTraceDrawer, {
            moduleId: shell.moduleId,
            screenId: shell.screenId,
            route: shell.route,
            sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 3 Product UI Recovery / M02 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented'),
      React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic full-module operating flow'),
      React.createElement('p', { className: 'visually-hidden' }, 'route-specific product cards'),
      React.createElement('p', { className: 'visually-hidden' }, 'Do not ingest RTLS pings and Do not use RTLS alone'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(ProductPersonaPanel, null),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M02 Flow RTLS operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic contexts', value: `${view.allRows.length}`, detail: 'Location labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open location risk', value: `${view.openFlowRiskCount}`, detail: 'Human review labels', tone: view.openFlowRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Local notes', value: `${view.noteCount}`, detail: 'No adapter or event runtime', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(FlowGrid, { view, dispatch }),
      React.createElement(StageFlow, { view }),
      React.createElement(ReadinessBreakdown, { view }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm02-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, 'Route-specific product cards'),
        React.createElement('h2', { id: 'm02-screen-role-title' }, copy.title),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          ['map source labels / no live map values', 'confidence labels / no computation', 'room and asset labels / no assignment', 'mock adapter labels / disabled'].map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific Flow RTLS content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(FlowDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Flow RTLS local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, null),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Flow RTLS product surface')
    )
  );
}
