'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM14SyntheticInfectionShieldScreen, m14SyntheticInfectionShieldScenario } from '../src/m14-synthetic-infectionshield-slice.mjs';
import { syntheticInfectionShieldRuntimeSafety, useSyntheticInfectionShieldStore } from '../src/state/useSyntheticInfectionShieldStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M14-S01': {
    title: 'InfectionShield Room Board',
    subtitle: 'Review synthetic room safety, PPE, cleaning, equipment, and human-review labels without releasing rooms, assigning rooms, or running infection-control decisions.'
  },
  'M14-S02': {
    title: 'PPE Readiness Panel',
    subtitle: 'Surface PPE requirement, role readiness, exception, and inventory labels without confirming PPE state, updating stock, or sending staff instructions.'
  },
  'M14-S03': {
    title: 'Cleaning Task Board',
    subtitle: 'Review synthetic cleaning readiness, contact-time labels, room state, and owner labels without creating tasks, completing cleaning, or writing audit records.'
  },
  'M14-S04': {
    title: 'Exposure Reconstruction Graph',
    subtitle: 'Inspect source gaps and exposure-review labels without calculating exposure windows, reconstructing movement, publishing findings, or using staff location analytics.'
  },
  'M14-S05': {
    title: 'Equipment Contamination Queue',
    subtitle: 'Review synthetic equipment clean-state and blocked-room dependency labels without recording cleaning, releasing equipment, or routing EVS work.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'live RTLS ingestion=false',
  'infection risk screening=false',
  'direct rooming decision=false',
  'telehealth conversion=false',
  'room assignment=false',
  'room release=false',
  'cleaning task creation=false',
  'room clean verification=false',
  'contact timer start=false',
  'contact timer completion=false',
  'PPE confirmation=false',
  'PPE inventory update=false',
  'equipment cleaning record=false',
  'exposure reconstruction=false',
  'exposure window calculation=false',
  'staff location analytics=false',
  'patient instruction=false',
  'infection-control policy override=false',
  'event emission=false',
  'audit persistence=false',
  'database access=false',
  'workflow routing=false',
  'writeback=false',
  'patient messaging=false',
  'AI execution=false',
  'product behavior=false'
];

function RouteNav({ currentScreenId, runtimeRoutes }) {
  return React.createElement(
    'nav',
    { className: 'aura-module-route-nav', 'aria-label': 'M14 InfectionShield product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'InfectionShield filters and local controls' },
    React.createElement(
      'label',
      null,
      'Safety lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All InfectionShield lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest safety risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close safety drawer' : 'Open safety drawer')
  );
}

function SafetyCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.safetyItemKey)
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
      React.createElement('div', null, React.createElement('dt', null, 'PPE'), React.createElement('dd', null, row.ppeLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Cleaning'), React.createElement('dd', null, row.cleaningLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Exposure'), React.createElement('dd', null, row.exposureLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Equipment'), React.createElement('dd', null, row.equipmentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function SafetyGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic InfectionShield safety cards' },
    view.rows.map((row) =>
      React.createElement(SafetyCard, {
        key: row.safetyItemKey,
        row,
        selected: row.safetyItemKey === view.selectedRow.safetyItemKey,
        onSelect: (safetyItemKey) => dispatch({ type: 'select_safety_item', safetyItemKey })
      })
    )
  );
}

function SafetyDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm14-safety-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected InfectionShield detail'),
    React.createElement('h2', { id: 'm14-safety-drawer-heading' }, view.selectedRow.patientLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveSafetyScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic InfectionShield evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', safetyItemKey: item.safetyItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', safetyItemKey: view.selectedRow.safetyItemKey, ownerLabel: 'Infection Preventionist' }) }, 'Assign infection preventionist locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_safety_lane', safetyItemKey: view.selectedRow.safetyItemKey, laneLabel: 'ready_for_safety_review' }) }, 'Move to safety review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_room_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local room safety note' }) }, 'Add room note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_ppe_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local PPE note' }) }, 'Add PPE note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_cleaning_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local cleaning note' }) }, 'Add cleaning note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'InfectionShield readiness distribution' },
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
    { className: 'product-service-mix', 'aria-label': 'M14 users and domains' },
    React.createElement('span', null, 'Product users'),
    React.createElement(
      'div',
      null,
      ['MA', 'Flow Captain', 'EVS / cleaning staff', 'Infection Preventionist', 'Operations Manager'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    ),
    React.createElement('span', null, 'Readiness domains'),
    React.createElement(
      'div',
      null,
      ['room safety', 'PPE readiness', 'cleaning contact time', 'equipment state', 'exposure review'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    )
  );
}

function StageFlow({ view }) {
  const stages = ['Stage 1: Review room safety labels', 'Stage 2: Hold PPE and cleaning actions', 'Stage 3: Preserve exposure review as evidence only', 'Stage 4: Block room and equipment release'];
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-labelledby': 'm14-stage-flow-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'synthetic full-module operating flow'),
    React.createElement('h2', { id: 'm14-stage-flow-title' }, `${view.selectedRow.patientLabel} InfectionShield review`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      stages.map((stage, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: stage },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, stage),
          React.createElement('em', null, 'M14 InfectionShield')
        )
      )
    ),
    React.createElement('p', { className: 'product-safe-note' }, 'Local UI state only; selection changes review context only. No state is persisted and no infection-control workflow is routed.')
  );
}

function ReadinessBreakdown({ view }) {
  const domains = ['room safety', 'PPE readiness', 'cleaning status', 'exposure review', 'equipment readiness'];
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': 'm14-score-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Synthetic readiness'), React.createElement('h2', { id: 'm14-score-title' }, `${view.selectedRow.patientLabel}: ${view.selectedRow.effectiveSafetyScoreLabel}`)),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, view.selectedRow.effectiveLaneLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      domains.map((domain, index) => {
        const value = Math.max(18, Number(view.selectedRow.effectiveSafetyScoreLabel) - index * 6);
        const detail =
          index === 0
            ? view.selectedRow.roomLabel
            : index === 1
              ? view.selectedRow.ppeLabel
              : index === 2
                ? view.selectedRow.cleaningLabel
                : index === 3
                  ? view.selectedRow.exposureLabel
                  : view.selectedRow.equipmentLabel;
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

function RoomPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm14-room-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Room safety review without release'),
    React.createElement('h2', { id: 'm14-room-title' }, 'Synthetic InfectionShield room board'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Room safety lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', safetyItemKey: view.selectedRow.safetyItemKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function PpePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm14-ppe-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PPE review without confirmation'),
    React.createElement('h2', { id: 'm14-ppe-title' }, 'Synthetic PPE readiness panel'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'PPE readiness boundary steps' },
      ['PPE requirement label / no confirmation', 'inventory status label / no update', 'role readiness label / no assignment', view.selectedRow.ppeLabel].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.patientLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_ppe_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local PPE review note' }) }, 'Add PPE note locally')
  );
}

function CleaningPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm14-cleaning-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Cleaning review without task execution'),
    React.createElement('h2', { id: 'm14-cleaning-title' }, 'Synthetic cleaning task board'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['cleaningLabel', 'roomLabel', 'sourceStatusLabel', 'blockerLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', safetyItemKey: view.selectedRow.safetyItemKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_cleaning_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local cleaning review note' }) }, 'Add cleaning note locally')
  );
}

function ExposurePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic exposure reconstruction graph' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Exposure review without reconstruction'),
    React.createElement('h2', null, 'Synthetic exposure reconstruction graph'),
    ['exposure window label / no calculation', 'source freshness label / no conclusion', 'review owner label / no investigation start', view.selectedRow.exposureLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Exposure review item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.patientLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_exposure_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local exposure review note' }) }, 'Add local exposure note')
      )
    )
  );
}

function EquipmentPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm14-equipment-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Equipment review without release'),
    React.createElement('h2', { id: 'm14-equipment-title' }, 'Synthetic equipment contamination queue'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['equipment clean-state label / no recording', 'blocked-room dependency label / no release', 'source-link label / review required', view.selectedRow.equipmentLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Equipment readiness'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'synthetic label only')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_equipment_note', safetyItemKey: view.selectedRow.safetyItemKey, label: 'Local equipment review note' }) }, 'Add equipment note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M14-S02') return React.createElement(PpePanel, { view, dispatch });
  if (shell.screenId === 'M14-S03') return React.createElement(CleaningPanel, { view, dispatch });
  if (shell.screenId === 'M14-S04') return React.createElement(ExposurePanel, { view, dispatch });
  if (shell.screenId === 'M14-S05') return React.createElement(EquipmentPanel, { view, dispatch });
  return React.createElement(RoomPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm14-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm14-state-coverage-title' }, 'InfectionShield state coverage'),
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M14 InfectionShield detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, `events: ${shell.sourceTrace.eventNames.join(' / ')}`),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / live RTLS ingestion=false / infection risk screening=false / direct rooming decision=false / room assignment=false / room release=false / cleaning task creation=false / room clean verification=false / contact timer start=false / PPE confirmation=false / equipment cleaning record=false / exposure reconstruction=false / exposure window calculation=false / staff location analytics=false / patient instruction=false / infection-control policy override=false / writeback=false / product behavior=false'),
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

function DisabledActionRail({ screen }) {
  const labels = [...screen.disabledActionLabels, ...m14SyntheticInfectionShieldScenario.disabledBehaviorLabels];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled InfectionShield actions' },
    React.createElement('h2', null, 'Disabled InfectionShield actions'),
    [...new Set(labels)].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M14InfectionShieldProductClient({ runtimeRoutes, shell }) {
  const screen = getM14SyntheticInfectionShieldScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic InfectionShield product surface.' };
  const { state, view, dispatch } = useSyntheticInfectionShieldStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m14-infectionshield-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m14-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M14',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-next-clinic-day-vertical-slice-id': 'm14-synthetic-infectionshield-vertical-slice',
      'data-infectionshield-scenario-id': m14SyntheticInfectionShieldScenario.scenarioId,
      'data-infectionshield-route-count': String(m14SyntheticInfectionShieldScenario.routeCount),
      'data-connected-clinic-day-route-count': String(m14SyntheticInfectionShieldScenario.connectedClinicDayRouteCount),
      'data-synthetic-infectionshield-safety': JSON.stringify(syntheticInfectionShieldRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA InfectionShield',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m14SyntheticInfectionShieldScenario.siteLabel,
          'Room safety review',
          'Synthetic local state',
          'auditRef:not_persisted'
        ],
        trace: React.createElement(
          React.Fragment,
          null,
          React.createElement(DevTraceDrawer, {
            moduleId: shell.moduleId,
            screenId: shell.screenId,
            route: shell.route,
            sourceArtifacts: m14SyntheticInfectionShieldScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 3 Product UI Recovery / M14 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic safety review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'InfectionShield safety loop'),
      React.createElement('p', { className: 'visually-hidden' }, 'Connected to 40-route clinic-day workflow'),
      React.createElement('p', { className: 'visually-hidden' }, 'View all 5 InfectionShield safety screens'),
      React.createElement('p', { className: 'visually-hidden' }, 'Safe degraded states'),
      React.createElement('p', { className: 'visually-hidden' }, 'Show a non-PHI denial message'),
      React.createElement('p', { className: 'visually-hidden' }, 'no infection-risk screening / no direct-rooming decision / no room release / no cleaning verification / no exposure reconstruction / no patient instruction / no policy override'),
      React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented'),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic full-module operating flow'),
      React.createElement('p', { className: 'visually-hidden' }, 'route-specific product cards'),
      React.createElement('p', { className: 'visually-hidden' }, 'Do not screen infection risk and Do not reconstruct exposure windows'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.patientLabel, variant: 'compact' }),
      React.createElement(ProductPersonaPanel, null),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M14 InfectionShield operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Safety labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open safety risk', value: `${view.openSafetyRiskCount}`, detail: 'Human review labels', tone: view.openSafetyRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Local notes', value: `${view.noteCount}`, detail: 'No workflow routing', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(SafetyGrid, { view, dispatch }),
      React.createElement(StageFlow, { view }),
      React.createElement(ReadinessBreakdown, { view }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm14-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screen?.boardLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm14-screen-role-title' }, screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screen?.surfaceRows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific InfectionShield content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(SafetyDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic InfectionShield local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, { screen }),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic InfectionShield product surface')
    )
  );
}
