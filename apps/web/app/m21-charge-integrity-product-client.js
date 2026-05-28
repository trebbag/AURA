'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM21SyntheticChargeIntegrityScreen, m21SyntheticChargeIntegrityScenario } from '../src/m21-synthetic-charge-integrity-slice.mjs';
import { syntheticChargeIntegrityRuntimeSafety, useSyntheticChargeIntegrityStore } from '../src/state/useSyntheticChargeIntegrityStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M21-S01': {
    title: 'ClaimGuard Prebill Board',
    subtitle: 'Review synthetic prebill readiness, documentation support, and charge-release boundaries without scoring claims, creating holds, or submitting anything.'
  },
  'M21-S02': {
    title: 'Charge Candidate Queue',
    subtitle: 'Inspect source-linked charge candidate labels while every create, approve, code, writeback, and submission action remains disabled.'
  },
  'M21-S03': {
    title: 'Documentation Gap Panel',
    subtitle: 'Surface documentation gaps as staff-review labels only. AURA does not decide sufficiency, medical necessity, coding, or charges.'
  },
  'M21-S04': {
    title: 'Risk-Adjustment Evidence Viewer',
    subtitle: 'Keep risk evidence source-linked and review-only. No diagnosis conclusion, risk adjustment, export, or payer submission executes.'
  },
  'M21-S05': {
    title: 'Denial Learning Console',
    subtitle: 'Show synthetic denial-learning patterns without root-cause logging, rule mutation, training assignment, appeal submission, or automation.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'claim readiness scoring=false',
  'charge creation=false',
  'documentation hold creation=false',
  'coding review completion=false',
  'medical necessity finalization=false',
  'risk adjustment finalization=false',
  'denial root-cause logging=false',
  'claim submission=false',
  'payer submission=false',
  'collections pressure=false',
  'care denial=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M21 Charge Integrity product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'Charge Integrity filters and local controls' },
    React.createElement(
      'label',
      null,
      'Review lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All charge-integrity lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest charge-integrity risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close Charge Integrity drawer' : 'Open Charge Integrity drawer')
  );
}

function ChargeCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.chargeItemKey)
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
      React.createElement(StatusChip, null, row.billingOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Candidate'), React.createElement('dd', null, row.candidateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Docs'), React.createElement('dd', null, row.documentationLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Coding'), React.createElement('dd', null, row.codingLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Medical necessity'), React.createElement('dd', null, row.medicalNecessityLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Risk evidence'), React.createElement('dd', null, row.riskEvidenceLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function ChargeGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic Charge Integrity review cards' },
    view.rows.map((row) =>
      React.createElement(ChargeCard, {
        key: row.chargeItemKey,
        row,
        selected: row.chargeItemKey === view.selectedRow.chargeItemKey,
        onSelect: (chargeItemKey) => dispatch({ type: 'select_charge_item', chargeItemKey })
      })
    )
  );
}

function ChargeDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm21-charge-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected charge-integrity review detail'),
    React.createElement('h2', { id: 'm21-charge-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveChargeScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic Charge Integrity evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', chargeItemKey: item.chargeItemKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', chargeItemKey: view.selectedRow.chargeItemKey, ownerLabel: 'Billing lead' }) }, 'Assign Billing lead locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_charge_lane', chargeItemKey: view.selectedRow.chargeItemKey, laneLabel: 'ready_for_staff_review' }) }, 'Move to staff review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_prebill_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local prebill review note' }) }, 'Add prebill note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_candidate_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local candidate review note' }) }, 'Add candidate note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_documentation_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local documentation review note' }) }, 'Add documentation note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'Charge Integrity readiness distribution' },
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

function PrebillPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm21-prebill-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Synthetic prebill labels without scoring'),
    React.createElement('h2', { id: 'm21-prebill-title' }, 'Synthetic ClaimGuard prebill review board'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'Charge Integrity lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', chargeItemKey: view.selectedRow.chargeItemKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function CandidatePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm21-candidate-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Charge candidate labels without creation'),
    React.createElement('h2', { id: 'm21-candidate-title' }, 'Synthetic charge candidate review queue'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['candidateLabel', 'documentationLabel', 'codingLabel', 'payerSubmissionLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', chargeItemKey: view.selectedRow.chargeItemKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_candidate_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local charge candidate review note' }) }, 'Add candidate note locally')
  );
}

function DocumentationPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm21-documentation-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Documentation gaps without sufficiency decisions'),
    React.createElement('h2', { id: 'm21-documentation-title' }, 'Synthetic documentation gap review panel'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['documentation gap label / no sufficiency decision', 'source evidence label / no clinical interpretation', 'provider query label / no query creation', view.selectedRow.medicalNecessityLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'Documentation context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_documentation_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local documentation review note' }) }, 'Add documentation note locally')
  );
}

function RiskEvidencePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic risk-adjustment evidence viewer' },
    ['source freshness label / no chart interpretation', 'diagnosis evidence label / no diagnosis conclusion', 'risk factor label / no risk adjustment', view.selectedRow.payerSubmissionLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `Risk evidence item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_risk_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local risk evidence note' }) }, 'Add local risk note')
      )
    )
  );
}

function DenialLearningPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm21-denial-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Denial learning without automation'),
    React.createElement('h2', { id: 'm21-denial-title' }, 'Synthetic denial learning review console'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Denial learning boundary steps' },
      ['denial category label / no root-cause logging', 'rule change label / no rule mutation', 'training label / no assignment', 'claim prevention label / no payer action'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Review'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_denial_note', chargeItemKey: view.selectedRow.chargeItemKey, label: 'Local denial learning note' }) }, 'Add denial note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M21-S02') return React.createElement(CandidatePanel, { view, dispatch });
  if (shell.screenId === 'M21-S03') return React.createElement(DocumentationPanel, { view, dispatch });
  if (shell.screenId === 'M21-S04') return React.createElement(RiskEvidencePanel, { view, dispatch });
  if (shell.screenId === 'M21-S05') return React.createElement(DenialLearningPanel, { view, dispatch });
  return React.createElement(PrebillPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm21-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm21-state-coverage-title' }, 'Charge Integrity state coverage'),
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M21 Charge Integrity detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / claim readiness scoring=false / charge creation=false / documentation hold creation=false / coding review completion=false / medical necessity finalization=false / risk adjustment finalization=false / denial root-cause logging=false / claim submission=false / payer submission=false / collections pressure=false / care denial=false / writeback=false / product behavior=false'),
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
  const labels = [...screen.disabledActionLabels, ...m21SyntheticChargeIntegrityScenario.disabledRuntimeExpansionLabels];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled Charge Integrity actions' },
    React.createElement('h2', null, 'Disabled Charge Integrity actions'),
    [...new Set(labels)].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M21ChargeIntegrityProductClient({ runtimeRoutes, shell }) {
  const screen = getM21SyntheticChargeIntegrityScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic Charge Integrity product surface.' };
  const { state, view, dispatch } = useSyntheticChargeIntegrityStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m21-charge-integrity-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m21-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-charge-integrity-scenario-id': m21SyntheticChargeIntegrityScenario.scenarioId,
      'data-charge-integrity-route-count': String(m21SyntheticChargeIntegrityScenario.routeCount),
      'data-connected-continuity-route-count': String(m21SyntheticChargeIntegrityScenario.connectedContinuityRouteCount),
      'data-combined-revenue-route-count': String(m21SyntheticChargeIntegrityScenario.combinedRevenueRouteCount),
      'data-synthetic-charge-integrity-safety': JSON.stringify(syntheticChargeIntegrityRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA Charge Integrity',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m21SyntheticChargeIntegrityScenario.siteLabel,
          'Revenue integrity review',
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
            sourceArtifacts: m21SyntheticChargeIntegrityScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M21 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Charge Integrity synthetic review surface'),
      React.createElement('p', { className: 'visually-hidden' }, 'Charge Integrity review loop'),
      React.createElement('p', { className: 'visually-hidden' }, 'Connected to 45-route synthetic continuity / 50-route revenue review'),
      React.createElement('p', { className: 'visually-hidden' }, 'View all 5 Charge Integrity review screens'),
      React.createElement('p', { className: 'visually-hidden' }, 'Safe degraded states'),
      React.createElement('p', { className: 'visually-hidden' }, 'permission-denied'),
      React.createElement('p', { className: 'visually-hidden' }, 'no claim scoring / no charge creation / no coding completion / no medical-necessity finalization / no risk adjustment / no claim submission / no payer submission / no collections pressure'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M21 Charge Integrity operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'Charge Integrity labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open charge risk', value: `${view.openChargeRiskCount}`, detail: 'Human review labels', tone: view.openChargeRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Prebill notes', value: `${view.prebillNoteCount}`, detail: 'No claim release', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(ChargeGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm21-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screen?.boardLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm21-screen-role-title' }, screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screen?.surfaceRows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific Charge Integrity content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(ChargeDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic Charge Integrity local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, { screen }),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic Charge Integrity product surface')
    )
  );
}
