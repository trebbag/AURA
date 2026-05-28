'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM33SyntheticValueStudioScreen, m33SyntheticValueStudioScenario } from '../src/m33-synthetic-value-studio-slice.mjs';
import { syntheticValueStudioRuntimeSafety, useSyntheticValueStudioStore } from '../src/state/useSyntheticValueStudioStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M33-S01': {
    title: 'Value-Based Contract Cockpit',
    subtitle: 'Review synthetic contract performance, payer performance, and measure dependency labels without importing contracts, calculating performance, or exporting payer files.'
  },
  'M33-S02': {
    title: 'Stars and HEDIS Performance Studio',
    subtitle: 'Inspect Stars and HEDIS readiness labels while quality evaluation, gap closure, score calculation, publication, and payer reporting remain disabled.'
  },
  'M33-S03': {
    title: 'Risk Adjustment Review Board',
    subtitle: 'Review risk evidence source labels without diagnosis conclusions, risk adjustment actions, coding completion, or payer submission.'
  },
  'M33-S04': {
    title: 'Payer Attribution Explorer',
    subtitle: 'Explore synthetic attribution labels without roster import, payer calls, attribution updates, contract mutation, or persistence.'
  },
  'M33-S05': {
    title: 'Incentive Opportunity Modeler',
    subtitle: 'Preview incentive opportunity labels without modeling execution, financial decisions, opportunity publication, or payer export.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'contract import=false',
  'contract performance calculation=false',
  'Stars HEDIS publication=false',
  'quality gap closure=false',
  'risk adjustment actions=false',
  'risk adjustment finalization=false',
  'attribution updates=false',
  'payer export=false',
  'incentive modeling=false',
  'incentive determination=false',
  'payer submission=false',
  'analytics computation=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M33 Value Studio product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Value Studio filters and local controls' },
    React.createElement(
      'label',
      null,
      'Review lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All Value Studio lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest Value Studio risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Value Studio drawer' : 'Open Value Studio drawer')
  );
}

function ValueCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.valueItemKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.visitLabel),
    React.createElement('p', null, `${row.reviewTypeLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.valueOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Contract'), React.createElement('dd', null, row.contractLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Stars HEDIS'), React.createElement('dd', null, row.starsHedisLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Risk'), React.createElement('dd', null, row.riskLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Attribution'), React.createElement('dd', null, row.attributionLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Incentive'), React.createElement('dd', null, row.incentiveLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function ValueGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Value Studio review cards' },
    view.rows.map((row) =>
      React.createElement(ValueCard, {
        key: row.valueItemKey,
        row,
        selected: row.valueItemKey === view.selectedRow.valueItemKey,
        onSelect: (valueItemKey) => dispatch({ type: 'select_value_item', valueItemKey })
      })
    )
  );
}

function ValueDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm33-value-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected value-based review detail'),
    React.createElement('h2', { id: 'm33-value-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveValueScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Value Studio evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', valueItemKey: item.valueItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', valueItemKey: view.selectedRow.valueItemKey, ownerLabel: 'Value contract lead' }) }, 'Assign contract lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_value_lane', valueItemKey: view.selectedRow.valueItemKey, laneLabel: 'ready_for_staff_review' }) }, 'Move to staff review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_contract_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local contract review note' }) }, 'Add contract note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_quality_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local Stars HEDIS note' }) }, 'Add quality note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_risk_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local risk review note' }) }, 'Add risk note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Value Studio readiness distribution' },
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
    { className: 'product-service-mix', 'aria-label': 'M33 users and domains' },
    React.createElement('span', null, 'Product users'),
    React.createElement(
      'div',
      null,
      ['Value contract lead', 'Quality performance lead', 'Risk review lead', 'Payer attribution lead'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    ),
    React.createElement('span', null, 'Readiness domains'),
    React.createElement(
      'div',
      null,
      ['contract readiness', 'quality performance', 'risk evidence', 'attribution confidence'].map((label) =>
        React.createElement('span', { className: 'service-mix-chip', key: label }, label)
      )
    )
  );
}

function StageFlow({ view }) {
  const stages = ['Stage 1: Review contract scorecard', 'Stage 2: Inspect Stars HEDIS label', 'Stage 3: Hold risk and attribution actions', 'Stage 4: Block payer reporting'];
  return React.createElement(
    'section',
    { className: 'previsit-panel clinic-day-workflow-rail', 'aria-labelledby': 'm33-stage-flow-title' },
    React.createElement('p', { className: 'product-eyebrow' }, 'synthetic full-module operating flow'),
    React.createElement('h2', { id: 'm33-stage-flow-title' }, `${view.selectedRow.visitLabel} route-to-route review`),
    React.createElement(
      'div',
      { className: 'clinic-day-route-grid' },
      stages.map((stage, index) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: stage },
          React.createElement('span', null, `Stage ${index + 1}`),
          React.createElement('strong', null, stage),
          React.createElement('em', null, 'M33 Value Studio')
        )
      )
    ),
    React.createElement('p', { className: 'product-safe-note' }, 'Local UI state only; selection changes review context only. No state is persisted and no workflow is routed.')
  );
}

function ReadinessBreakdown({ view }) {
  const domains = ['contract readiness', 'quality performance', 'risk evidence', 'attribution confidence'];
  return React.createElement(
    'section',
    { className: 'product-score-panel', 'aria-labelledby': 'm33-score-title' },
    React.createElement(
      'div',
      { className: 'product-panel-heading' },
      React.createElement('div', null, React.createElement('p', { className: 'product-eyebrow' }, 'Synthetic readiness'), React.createElement('h2', { id: 'm33-score-title' }, `${view.selectedRow.visitLabel}: ${view.selectedRow.effectiveValueScoreLabel}`)),
      React.createElement('strong', { className: 'readiness-score-pill is-yellow' }, view.selectedRow.effectiveLaneLabel.replaceAll('_', ' '))
    ),
    React.createElement(
      'div',
      { className: 'score-breakdown-list' },
      domains.map((domain, index) => {
        const value = Math.max(45, Number(view.selectedRow.effectiveValueScoreLabel) - index * 6);
        return React.createElement(
          'article',
          { className: 'score-breakdown-row is-yellow', key: domain },
          React.createElement('div', null, React.createElement('strong', null, domain), React.createElement('span', null, index === 0 ? view.selectedRow.contractLabel : index === 1 ? view.selectedRow.starsHedisLabel : index === 2 ? view.selectedRow.riskLabel : view.selectedRow.attributionLabel)),
          React.createElement('meter', { max: 100, min: 0, value, 'aria-label': `${domain} synthetic readiness score` }),
          React.createElement('em', null, `${value}`)
        );
      })
    )
  );
}

function ContractPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm33-contract-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Contract review without import or calculation'),
    React.createElement('h2', { id: 'm33-contract-title' }, 'Synthetic value-based contract cockpit'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Value Studio lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', valueItemKey: view.selectedRow.valueItemKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function QualityPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm33-quality-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Stars HEDIS review without quality publication'),
    React.createElement('h2', { id: 'm33-quality-title' }, 'Synthetic Stars and HEDIS performance studio'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['contractLabel', 'starsHedisLabel', 'riskLabel', 'payerSubmissionLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', valueItemKey: view.selectedRow.valueItemKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_quality_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local Stars HEDIS review note' }) }, 'Add quality note locally')
  );
}

function RiskPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic risk adjustment review board' },
    ['risk evidence label / no diagnosis conclusion', 'documentation support label / no chart interpretation', 'coding boundary label / no code finalization', view.selectedRow.payerSubmissionLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Risk review item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_risk_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local risk review note' }) }, 'Add local risk note')
      )
    )
  );
}

function AttributionPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm33-attribution-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Attribution review without updates'),
    React.createElement('h2', { id: 'm33-attribution-title' }, 'Synthetic payer attribution explorer'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['attribution source label / no attribution update', 'payer panel label / no payer call', 'contract alignment label / no contract mutation', view.selectedRow.incentiveLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Attribution context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_attribution_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local attribution review note' }) }, 'Add attribution note locally')
  );
}

function IncentivePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm33-incentive-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Incentive opportunity without modeling'),
    React.createElement('h2', { id: 'm33-incentive-title' }, 'Synthetic incentive opportunity modeler'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Incentive model boundary steps' },
      ['opportunity label / no incentive model execution', 'contract lever label / no financial decision', 'quality dependency label / no gap closure', 'payer action label / no payer submission'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_incentive_note', valueItemKey: view.selectedRow.valueItemKey, label: 'Local incentive review note' }) }, 'Add incentive note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M33-S02') return React.createElement(QualityPanel, { view, dispatch });
  if (shell.screenId === 'M33-S03') return React.createElement(RiskPanel, { view, dispatch });
  if (shell.screenId === 'M33-S04') return React.createElement(AttributionPanel, { view, dispatch });
  if (shell.screenId === 'M33-S05') return React.createElement(IncentivePanel, { view, dispatch });
  return React.createElement(ContractPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm33-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm33-state-coverage-title' }, 'Value Studio state coverage'),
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M33 Value Studio detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / contract import=false / contract performance calculation=false / Stars HEDIS publication=false / quality gap closure=false / risk adjustment actions=false / risk adjustment finalization=false / attribution updates=false / payer export=false / incentive modeling=false / payer submission=false / writeback=false / product behavior=false'),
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
  const labels = [...screen.disabledActionLabels, ...m33SyntheticValueStudioScenario.disabledRuntimeExpansionLabels];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Value Studio actions' },
    React.createElement('h2', null, 'Disabled Value Studio actions'),
    [...new Set(labels)].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M33ValueStudioProductClient({ runtimeRoutes, shell }) {
  const screen = getM33SyntheticValueStudioScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Value Studio product surface.' };
  const { state, view, dispatch } = useSyntheticValueStudioStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m33-value-studio-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m33-product-ui-finalized': 'true',
      'data-synthetic-full-module-ui': 'true',
      'data-module-depth-client': 'M33',
      'data-product-depth-level': 'synthetic_full_module',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-value-studio-scenario-id': m33SyntheticValueStudioScenario.scenarioId,
      'data-value-studio-route-count': String(m33SyntheticValueStudioScenario.routeCount),
      'data-connected-revenue-route-count': String(m33SyntheticValueStudioScenario.connectedRevenueRouteCount),
      'data-combined-revenue-route-count': String(m33SyntheticValueStudioScenario.combinedRevenueRouteCount),
      'data-synthetic-value-studio-safety': JSON.stringify(syntheticValueStudioRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Value-Based Contract',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m33SyntheticValueStudioScenario.siteLabel,
          'Value Studio review',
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
            sourceArtifacts: m33SyntheticValueStudioScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M33 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Product behavior is not implemented'),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic full-module operating flow'),
      React.createElement('p', { className: 'visually-hidden' }, 'route-specific product cards'),
      React.createElement('p', { className: 'visually-hidden' }, 'import contracts disabled and risk adjustment actions disabled'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(ProductPersonaPanel, null),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M33 Value Studio operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Value Studio labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open value risk', value: `${view.openValueRiskCount}`, detail: 'Human review labels', tone: view.openValueRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Contract notes', value: `${view.contractNoteCount}`, detail: 'No contract import', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(ValueGrid, { view, dispatch }),
      React.createElement(StageFlow, { view }),
      React.createElement(ReadinessBreakdown, { view }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm33-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screen?.boardLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm33-screen-role-title' }, screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screen?.surfaceRows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific Value Studio content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(ValueDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Value Studio local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, { screen }),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Value Studio product surface')
    )
  );
}
