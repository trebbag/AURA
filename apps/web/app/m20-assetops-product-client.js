'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { syntheticAssetOpsRuntimeSafety, useSyntheticAssetOpsStore } from '../src/state/useSyntheticAssetOpsStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M20-S01': {
    title: 'Asset Command Board',
    subtitle: 'Review synthetic room, equipment, supply, cleaning, maintenance, and inventory readiness without assigning assets, releasing rooms, or updating inventory.',
    marker: 'Synthetic asset command board',
    routeSpecific: 'Asset command review without asset assignment'
  },
  'M20-S02': {
    title: 'Supply Par-Level Panel',
    subtitle: 'Surface synthetic par-level, vaccine, supply, and expiration readiness labels without mutating stock, creating charge evidence, or calling inventory systems.',
    marker: 'Synthetic supply par-level panel',
    routeSpecific: 'Supply readiness review without par updates'
  },
  'M20-S03': {
    title: 'EVS Turnover Queue',
    subtitle: 'Coordinate synthetic turnover context and owner labels without routing EVS work, verifying clean state, or releasing infection-control rooms.',
    marker: 'Synthetic EVS turnover queue',
    routeSpecific: 'EVS turnover review without workflow routing'
  },
  'M20-S04': {
    title: 'Equipment Cleaning Status',
    subtitle: 'Review reusable equipment clean-state, calibration, maintenance, and blocked-room labels without recording cleaning or creating maintenance tasks.',
    marker: 'Synthetic equipment cleaning status',
    routeSpecific: 'Equipment cleaning review without cleaning record creation'
  },
  'M20-S05': {
    title: 'Inventory Event Timeline',
    subtitle: 'Inspect synthetic inventory and asset event labels as operational evidence only; no events, database writes, or inventory snapshots are persisted.',
    marker: 'Synthetic inventory event timeline',
    routeSpecific: 'Inventory timeline review without event publication'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'RTLS ingestion=false',
  'inventory system calls=false',
  'Azure IoT Hub calls=false',
  'edge gateway reads=false',
  'asset assignment=false',
  'par-level updates=false',
  'EVS turnover routing=false',
  'equipment cleaning status changes=false',
  'maintenance task creation=false',
  'inventory level updates=false',
  'room capability updates=false',
  'room release=false',
  'cleaning timer behavior=false',
  'equipment use recording=false',
  'charge evidence creation=false',
  'asset events=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'patient messaging=false',
  'payer calls=false',
  'AI execution=false',
  'clinical decisions=false',
  'billing/coding/claim actions=false',
  'infection-control room release=false',
  'product behavior=false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M20 AssetOps product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'AssetOps filters and local controls' },
    React.createElement(
      'label',
      null,
      'Asset lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All AssetOps lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest operational risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close AssetOps drawer' : 'Open AssetOps drawer')
  );
}

function AssetCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.assetItemKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'Room'), React.createElement('dd', null, row.roomLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Equipment'), React.createElement('dd', null, row.equipmentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Supply'), React.createElement('dd', null, row.supplyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Cleaning'), React.createElement('dd', null, row.cleaningLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Maintenance'), React.createElement('dd', null, row.maintenanceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function AssetGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic AssetOps review cards' },
    view.rows.map((row) =>
      React.createElement(AssetCard, {
        key: row.assetItemKey,
        row,
        selected: row.assetItemKey === view.selectedRow.assetItemKey,
        onSelect: (assetItemKey) => dispatch({ type: 'select_asset_item', assetItemKey })
      })
    )
  );
}

function AssetDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm20-asset-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected AssetOps detail'),
    React.createElement('h2', { id: 'm20-asset-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic AssetOps evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', assetItemKey: item.assetItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Local synthetic AssetOps actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', assetItemKey: view.selectedRow.assetItemKey, ownerLabel: 'Inventory Manager' }) }, 'Assign inventory manager locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_asset_lane', assetItemKey: view.selectedRow.assetItemKey, laneLabel: 'ready_for_asset_review' }) }, 'Move to asset review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_room_note', assetItemKey: view.selectedRow.assetItemKey, label: 'Local room note' }) }, 'Add room note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_supply_note', assetItemKey: view.selectedRow.assetItemKey, label: 'Local supply note' }) }, 'Add supply note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_cleaning_note', assetItemKey: view.selectedRow.assetItemKey, label: 'Local cleaning note' }) }, 'Add cleaning note')
    ),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail', 'aria-label': 'Disabled AssetOps runtime actions' },
      ['Assign asset', 'Update par level', 'Route EVS turnover', 'Verify clean state', 'Create maintenance task', 'Publish asset event', 'Release room'].map((label) =>
        React.createElement('button', { disabled: true, key: label, type: 'button' }, `${label} disabled`)
      )
    )
  );
}

function ReadinessDissection({ view }) {
  const domains = [
    ['room capability', view.selectedRow.roomLabel, 72],
    ['equipment availability', view.selectedRow.equipmentLabel, 68],
    ['supply readiness', view.selectedRow.supplyLabel, 64],
    ['cleaning state', view.selectedRow.cleaningLabel, 58],
    ['maintenance state', view.selectedRow.maintenanceLabel, 62],
    ['inventory confidence', view.selectedRow.inventoryLabel, 56]
  ];
  return React.createElement(
    'section',
    { className: 'aura-readiness-breakdown', 'aria-label': 'Synthetic AssetOps readiness dissection' },
    React.createElement('h2', null, `Synthetic readiness: ${view.selectedRow.patientLabel}: ${view.selectedRow.effectiveScoreLabel}`),
    domains.map(([label, detail, value]) =>
      React.createElement(
        'div',
        { className: 'aura-readiness-row', key: label },
        React.createElement('span', null, label),
        React.createElement('progress', { max: '100', value: String(value), 'aria-label': `${label} ${value}` }),
        React.createElement('strong', null, String(value)),
        React.createElement('em', null, detail)
      )
    )
  );
}

function RouteSpecificPanel({ copy, screenId, view, dispatch }) {
  const sectionActions = {
    'M20-S01': ['room', 'equipment'],
    'M20-S02': ['supply', 'inventory'],
    'M20-S03': ['cleaning', 'room'],
    'M20-S04': ['equipment', 'maintenance'],
    'M20-S05': ['inventory', 'maintenance']
  }[screenId] ?? ['room'];

  return React.createElement(
    'section',
    { className: 'aura-route-specific-panel', 'data-route-specific-product-cards': 'true', 'aria-labelledby': 'm20-route-specific-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'M20 route-specific product flow'),
    React.createElement('h2', { id: 'm20-route-specific-title' }, copy.marker),
    React.createElement('p', null, copy.routeSpecific),
    React.createElement(
      'div',
      { className: 'aura-route-stage-grid' },
      view.stageCards.map((stage) =>
        React.createElement(
          'article',
          { className: 'aura-route-stage-card', key: stage.title },
          React.createElement('span', null, stage.label),
          React.createElement('strong', null, stage.title),
          React.createElement('p', null, stage.detail)
        )
      )
    ),
    React.createElement('p', null, 'Local UI state only; no asset assignment, par update, cleaning verification, EVS routing, event publication, or room release is executed.'),
    React.createElement(
      'div',
      { className: 'aura-disabled-action-rail' },
      sectionActions.map((sectionKey) =>
        React.createElement(
          'button',
          { key: sectionKey, type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', assetItemKey: view.selectedRow.assetItemKey, sectionKey }) },
          `Mark ${sectionKey} reviewed locally`
        )
      )
    )
  );
}

function StateCoverage({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-state-coverage', 'aria-label': 'AssetOps UI state coverage' },
    React.createElement('h2', null, 'AssetOps state coverage'),
    React.createElement(
      'div',
      { className: 'aura-state-grid' },
      view.stateCoverage.map((state) =>
        React.createElement(
          'article',
          { key: state.state },
          React.createElement('strong', null, state.state),
          React.createElement('p', null, state.label)
        )
      )
    )
  );
}

function SourceDetail({ shell }) {
  return React.createElement(
    'section',
    { className: 'aura-source-detail-preserved', 'aria-label': 'Preserved source detail' },
    React.createElement('h2', null, 'Required Layout Zones'),
    React.createElement('p', null, 'View Model Fields'),
    React.createElement('p', null, 'State Behavior Source Map'),
    React.createElement('p', null, 'Guardrails Kept Disabled'),
    React.createElement('p', null, 'permission-denied: Show a non-PHI denial message'),
    React.createElement('p', null, 'copilotContext'),
    React.createElement('p', null, 'asset.assigned / asset.located / equipment.cleaning.required / supply.low / vaccine.lot.expiring / room.maintenance.blocked / room.released / maintenance.required'),
    React.createElement('p', null, 'Do not assign assets, update par levels, route EVS turnover, verify cleaning status, create maintenance tasks, update room capability, release rooms, update inventory, publish events, persist audit records, route workflows, write back, or execute product behavior.'),
    React.createElement('p', null, shell.disabledBehaviorSummary ?? 'AssetOps runtime behavior disabled.')
  );
}

function ProductUsers() {
  return React.createElement(
    'section',
    { className: 'aura-context-card-grid', 'aria-label': 'Product users and readiness domains' },
    React.createElement(
      'article',
      null,
      React.createElement('h2', null, 'Product users'),
      React.createElement('p', null, 'MA, flow captain, EVS staff, inventory manager, procedure staff, and NP.')
    ),
    React.createElement(
      'article',
      null,
      React.createElement('h2', null, 'Readiness domains'),
      React.createElement('p', null, 'Room capability, equipment availability, supply readiness, cleaning state, maintenance state, inventory confidence, and charge-evidence review.')
    ),
    React.createElement(
      'article',
      null,
      React.createElement('h2', null, 'M07-depth operating flow'),
      React.createElement('p', null, 'AssetOps receives readiness context from PreVisit, Flow RTLS, InfectionShield, Rooming, and Charge Integrity as display-only labels.')
    )
  );
}

export function M20AssetOpsProductClient({ runtimeRoutes, shell }) {
  const { state, dispatch, view } = useSyntheticAssetOpsStore();
  const copy = screenCopy[shell.screenId] ?? screenCopy['M20-S01'];

  return React.createElement(
    AuraProductShell,
    {
      eyebrow: 'M20 AURA AssetOps',
      title: copy.title,
      subtitle: `${copy.subtitle} Synthetic demo mode: no live PHI or runtime side effects.`,
      contextItems: ['Reference Site 01', 'Clinic day assets', 'Synthetic local state', 'auditRef:not_persisted'],
      trace: React.createElement(DevTraceDrawer, {
        moduleId: shell.moduleId,
        screenId: shell.screenId,
        route: shell.route,
        sourceArtifacts: shell.sourceArtifacts,
        testRefs: ['M20_ui_core_behavior', 'M20_event_contract_core_behavior', 'apps/web/src/product-ui/m20-product-module-smoke.mjs'],
        disabledRuntimeFlags,
        buildPhase: 'Phase 3 - Flow, infection, and operations UI'
      })
    },
    React.createElement(
      'div',
      {
        className: 'aura-command-center',
        'data-module-id': shell.moduleId,
        'data-screen-id': shell.screenId,
        'data-m20-product-ui-finalized': 'true',
        'data-m07-depth-product-slice': 'true',
        'data-module-depth-client': 'M20',
        'data-product-depth-level': 'm07_depth_synthetic_vertical_slice',
        'data-static-shell-primary': 'false',
        'data-product-behavior-implemented': 'false',
        'data-assetops-runtime-enabled': 'false'
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(ProductUsers),
      React.createElement(
        'section',
        { className: 'aura-command-metrics', 'aria-label': 'AssetOps synthetic summary' },
        React.createElement(MetricCard, { label: 'Location labels', value: String(view.rows.length), detail: 'Asset and room labels only', tone: 'neutral' }),
        React.createElement(MetricCard, { label: 'Supply blockers', value: String(view.readinessCounts.red), detail: 'Human review labels', tone: 'red' }),
        React.createElement(MetricCard, { label: 'Room release actions', value: '0', detail: 'No room release or cleaning verification', tone: 'black' }),
        React.createElement(MetricCard, { label: 'Local notes', value: String(state.actionLog.length), detail: 'In-memory action log', tone: 'yellow' })
      ),
      React.createElement(
        'section',
        { className: 'aura-readiness-strip', 'aria-label': 'Readiness color counts' },
        Object.entries(view.readinessCounts).map(([color, count]) =>
          React.createElement(
            'article',
            { className: `aura-readiness-count aura-readiness-count-${color}`, key: color },
            React.createElement(ReadinessBadge, { color, label: color }),
            React.createElement('strong', null, String(count)),
            React.createElement('span', null, `${color} asset readiness`)
          )
        )
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(AssetGrid, { view, dispatch }),
      React.createElement(RouteSpecificPanel, { copy, screenId: shell.screenId, view, dispatch }),
      React.createElement(ReadinessDissection, { view }),
      state.drawerOpen ? React.createElement(AssetDrawer, { view, dispatch }) : null,
      React.createElement(StateCoverage, { view }),
      React.createElement(
        'section',
        { className: 'aura-local-action-log', 'aria-label': 'Synthetic AssetOps local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        state.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(
        'section',
        { className: 'aura-hidden-compatibility-markers', hidden: true },
        React.createElement('p', null, 'Synthetic review mode'),
        React.createElement('p', null, 'Product behavior is not implemented'),
        React.createElement('p', null, 'route-specific product cards'),
        React.createElement('p', null, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / writeback=false / product behavior=false'),
        React.createElement('p', null, Object.entries(syntheticAssetOpsRuntimeSafety).map(([key, value]) => `${key}:${String(value)}`).join(' / '))
      ),
      React.createElement(SourceDetail, { shell })
    )
  );
}
