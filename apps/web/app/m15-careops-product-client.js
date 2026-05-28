'use client';

import React from 'react';

import { AuraProductShell } from '../src/product-ui/aura-product-shell.js';
import { DevTraceDrawer } from '../src/product-ui/dev-trace-drawer.js';
import { ReadinessBadge } from '../src/product-ui/readiness-badge.js';
import { StatusChip } from '../src/product-ui/status-chip.js';
import { getM15SyntheticCareOpsScreen, m15SyntheticCareOpsScenario } from '../src/m15-synthetic-careops-slice.mjs';
import { syntheticCareOpsRuntimeSafety, useSyntheticCareOpsStore } from '../src/state/useSyntheticCareOpsStore.js';
import { SyntheticClinicWorkflowRail } from './synthetic-clinic-workflow-rail.js';

const screenCopy = {
  'M15-S01': {
    title: 'CareOps Eligibility Registry',
    subtitle: 'Review synthetic care-management opportunity labels without detecting eligibility, capturing consent, activating programs, or clearing billing readiness.'
  },
  'M15-S02': {
    title: 'TCM Command Flow',
    subtitle: 'Prepare transition continuity labels for staff review only. No contact task, follow-up schedule, outreach, or TCM workflow is started.'
  },
  'M15-S03': {
    title: 'CCM/APCM Enrollment Panel',
    subtitle: 'Separate consent, coverage, care-plan, and human-review blockers before any enrollment can exist.'
  },
  'M15-S04': {
    title: 'RPM Device Board',
    subtitle: 'Show synthetic device-readiness and escalation labels without device assignment, monitoring, transmissions, or alerts.'
  },
  'M15-S05': {
    title: 'Care Plan Builder',
    subtitle: 'Preview draft care-plan sections as source-linked labels without approval, writeback, messaging, or monthly service-period creation.'
  }
};

const disabledRuntimeFlags = [
  'API calls=false',
  'event emission=false',
  'eligibility detection=false',
  'clinical appropriateness determination=false',
  'payer coverage determination=false',
  'program activation=false',
  'care management enrollment=false',
  'consent capture=false',
  'care plan creation=false',
  'care plan approval=false',
  'monthly service period opening=false',
  'monthly activity tracking=false',
  'time threshold tracking=false',
  'billing readiness calculation=false',
  'duplicate billing clearance=false',
  'TCM workflow start=false',
  'RPM device assignment=false',
  'care management task routing=false',
  'patient outreach=false',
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
    { className: 'aura-module-route-nav', 'aria-label': 'M15 CareOps product routes' },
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
    { className: 'aura-command-filters', 'aria-label': 'CareOps filters and local controls' },
    React.createElement(
      'label',
      null,
      'CareOps lane',
      React.createElement(
        'select',
        { value: state.laneFilter, onChange: (event) => dispatch({ type: 'set_lane_filter', laneFilter: event.target.value }) },
        view.laneOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'all' ? 'All CareOps lanes' : option))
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
        view.sortOptions.map((option) => React.createElement('option', { key: option, value: option }, option === 'risk' ? 'Highest CareOps risk' : option === 'owner' ? 'Owner' : 'Visit time'))
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'toggle_drawer' }) }, state.drawerOpen ? 'Close CareOps drawer' : 'Open CareOps drawer')
  );
}

function CareOpsCard({ row, selected, onSelect }) {
  const tone = readinessTone(row.effectiveReadinessLabel);
  return React.createElement(
    'button',
    {
      type: 'button',
      className: `aura-patient-visit-card aura-readiness-border-${tone}${selected ? ' is-selected' : ''}`,
      'aria-pressed': selected,
      onClick: () => onSelect(row.careOpsKey)
    },
    React.createElement(
      'div',
      { className: 'aura-card-topline' },
      React.createElement('span', null, `${row.timeLabel} / ${row.dueWindowLabel}`),
      React.createElement(ReadinessBadge, { color: tone, label: readinessLabel(row.effectiveReadinessLabel) })
    ),
    React.createElement('h2', null, row.visitLabel),
    React.createElement('p', null, `${row.serviceMixLabel} / ${row.effectiveLaneLabel}`),
    React.createElement(
      'div',
      { className: 'aura-card-chip-row' },
      React.createElement(StatusChip, null, row.effectiveOwnerLabel),
      React.createElement(StatusChip, null, row.npOwnerLabel),
      React.createElement(StatusChip, null, row.auditRef)
    ),
    React.createElement(
      'dl',
      { className: 'aura-visit-status-list' },
      React.createElement('div', null, React.createElement('dt', null, 'Opportunity'), React.createElement('dd', null, row.programLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Consent'), React.createElement('dd', null, row.consentLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Care plan'), React.createElement('dd', null, row.carePlanLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Monthly'), React.createElement('dd', null, row.monthlyLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Duplicate'), React.createElement('dd', null, row.duplicateLabel)),
      React.createElement('div', null, React.createElement('dt', null, 'Runtime'), React.createElement('dd', null, 'synthetic local state only'))
    )
  );
}

function CareOpsGrid({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-patient-grid-v2', 'aria-label': 'Synthetic CareOps readiness cards' },
    view.rows.map((row) =>
      React.createElement(CareOpsCard, {
        key: row.careOpsKey,
        row,
        selected: row.careOpsKey === view.selectedRow.careOpsKey,
        onSelect: (careOpsKey) => dispatch({ type: 'select_careops_item', careOpsKey })
      })
    )
  );
}

function CareOpsDrawer({ view, dispatch }) {
  return React.createElement(
    'aside',
    { className: 'aura-task-drawer', 'aria-labelledby': 'm15-careops-drawer-heading' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Selected care-management readiness detail'),
    React.createElement('h2', { id: 'm15-careops-drawer-heading' }, view.selectedRow.visitLabel),
    React.createElement('p', null, `${view.selectedRow.effectiveLaneLabel} / score label ${view.selectedRow.effectiveCareOpsScoreLabel}`),
    React.createElement(
      'div',
      { className: 'aura-task-list', role: 'list', 'aria-label': 'Synthetic CareOps evidence rows' },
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
            { type: 'button', onClick: () => dispatch({ type: 'mark_evidence_reviewed', careOpsKey: item.careOpsKey, itemKey: item.itemKey }), disabled: item.reviewed },
            item.reviewed ? 'Reviewed locally' : 'Mark reviewed locally'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'assign_owner', careOpsKey: view.selectedRow.careOpsKey, ownerLabel: 'Care manager' }) }, 'Assign Care manager locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'set_careops_lane', careOpsKey: view.selectedRow.careOpsKey, laneLabel: 'care_plan_review' }) }, 'Move to care-plan review locally'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_opportunity_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local opportunity review note' }) }, 'Add opportunity note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_enrollment_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local enrollment boundary note' }) }, 'Add enrollment note'),
      React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_care_plan_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local care-plan draft note' }) }, 'Add care-plan note')
    )
  );
}

function DistributionPanel({ view }) {
  return React.createElement(
    'section',
    { className: 'aura-readiness-distribution', 'aria-label': 'CareOps readiness distribution' },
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

function OpportunityPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm15-opportunity-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Program opportunity labels without eligibility detection'),
    React.createElement('h2', { id: 'm15-opportunity-title' }, 'Synthetic CareOps opportunity registry'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      view.laneDistribution.map((lane) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: lane.laneLabel },
          React.createElement('span', null, 'CareOps lane'),
          React.createElement('strong', null, lane.laneLabel),
          React.createElement('em', null, `${lane.count} synthetic visits`),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', careOpsKey: view.selectedRow.careOpsKey, sectionKey: lane.laneLabel }) }, 'Mark lane reviewed locally')
        )
      )
    )
  );
}

function TcmPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm15-tcm-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Transition continuity without TCM workflow start'),
    React.createElement('h2', { id: 'm15-tcm-title' }, 'Synthetic TCM command flow'),
    React.createElement(
      'div',
      { className: 'clinic-day-board-grid' },
      ['discharge source label / no ADT ingestion', 'contact preparation label / no patient outreach', 'face-to-face window label / no scheduling', view.selectedRow.duplicateLabel].map((label) =>
        React.createElement(
          'article',
          { className: 'clinic-day-board-card', key: label },
          React.createElement('span', null, 'TCM continuity context'),
          React.createElement('strong', null, label),
          React.createElement('em', null, 'human review required')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_transition_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local TCM continuity review note' }) }, 'Add TCM note locally')
  );
}

function EnrollmentPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm15-enrollment-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'CCM/APCM enrollment readiness without activation'),
    React.createElement('h2', { id: 'm15-enrollment-title' }, 'Synthetic enrollment readiness panel'),
    React.createElement(
      'div',
      { className: 'previsit-handoff-grid' },
      ['consentLabel', 'carePlanLabel', 'duplicateLabel', 'escalationLabel'].map((field) =>
        React.createElement(
          'article',
          { className: 'previsit-handoff-section', key: field },
          React.createElement('h3', null, field),
          React.createElement('p', null, view.selectedRow[field]),
          React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'mark_section_reviewed', careOpsKey: view.selectedRow.careOpsKey, sectionKey: field }) }, 'Review locally')
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_enrollment_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local enrollment readiness note' }) }, 'Add enrollment note locally')
  );
}

function DevicePanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'aura-huddle-list', 'aria-label': 'Synthetic RPM device readiness board' },
    ['device fit label / no assignment', 'transmission readiness label / no ingestion', 'escalation path label / no alert routing', view.selectedRow.monthlyLabel].map((label, index) =>
      React.createElement(
        'article',
        { className: 'aura-huddle-issue-card', key: label },
        React.createElement(
          'div',
          { className: 'aura-card-topline' },
          React.createElement('span', null, `RPM item ${index + 1}`),
          React.createElement(StatusChip, { tone: 'yellow' }, 'human review required')
        ),
        React.createElement('h2', null, label),
        React.createElement('p', null, `${view.selectedRow.visitLabel} / ${view.selectedRow.effectiveOwnerLabel}`),
        React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_device_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local RPM device-readiness note' }) }, 'Add local device note')
      )
    )
  );
}

function CarePlanPanel({ view, dispatch }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm15-care-plan-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'Care-plan draft preview without approval'),
    React.createElement('h2', { id: 'm15-care-plan-title' }, 'Synthetic care-plan draft builder'),
    React.createElement(
      'ol',
      { className: 'workflow-compact-stepper', 'aria-label': 'Care-plan draft boundary steps' },
      ['draft goal label / no clinical approval', 'staff task label / no routing', 'source evidence label / no EHR writeback', 'monthly period label / no period opening'].map((step) =>
        React.createElement(
          'li',
          { className: 'workflow-compact-phase', key: step },
          React.createElement('span', null, 'Draft'),
          React.createElement('strong', null, step),
          React.createElement('em', null, view.selectedRow.visitLabel)
        )
      )
    ),
    React.createElement('button', { type: 'button', onClick: () => dispatch({ type: 'add_care_plan_note', careOpsKey: view.selectedRow.careOpsKey, label: 'Local care-plan draft note' }) }, 'Add care-plan note locally')
  );
}

function ScreenSpecificWorkbench({ shell, view, dispatch }) {
  if (shell.screenId === 'M15-S02') return React.createElement(TcmPanel, { view, dispatch });
  if (shell.screenId === 'M15-S03') return React.createElement(EnrollmentPanel, { view, dispatch });
  if (shell.screenId === 'M15-S04') return React.createElement(DevicePanel, { view, dispatch });
  if (shell.screenId === 'M15-S05') return React.createElement(CarePlanPanel, { view, dispatch });
  return React.createElement(OpportunityPanel, { view, dispatch });
}

function StateCoveragePanel({ shell }) {
  return React.createElement(
    'section',
    { className: 'previsit-panel', 'aria-labelledby': 'm15-state-coverage-title' },
    React.createElement('p', { className: 'aura-product-eyebrow' }, 'PHI-safe state coverage'),
    React.createElement('h2', { id: 'm15-state-coverage-title' }, 'CareOps state coverage'),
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
    { className: 'previsit-panel', 'aria-label': 'Source-specified M15 CareOps detail' },
    React.createElement('p', { className: 'shell-trace' }, 'static source detail preserved in developer controls'),
    React.createElement('p', { className: 'visually-hidden' }, 'safetyBoundary: API calls=false / event emission=false / audit persistence=false / RBAC enforcement=false / workflow routing=false / database access=false / eligibility detection=false / enrollment activation=false / consent capture=false / care plan approval=false / TCM workflow start=false / RPM device assignment=false / billing readiness calculation=false / patient outreach=false / writeback=false / product behavior=false'),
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
  const labels = [...screen.disabledActionLabels, ...m15SyntheticCareOpsScenario.disabledRuntimeExpansionLabels];
  return React.createElement(
    'section',
    { className: 'previsit-action-rail', 'aria-label': 'Disabled CareOps actions' },
    React.createElement('h2', null, 'Disabled CareOps actions'),
    [...new Set(labels)].map((label) => React.createElement('button', { disabled: true, key: label, type: 'button' }, label))
  );
}

export function M15CareOpsProductClient({ runtimeRoutes, shell }) {
  const screen = getM15SyntheticCareOpsScreen(shell.screenId);
  const copy = screenCopy[shell.screenId] ?? { title: shell.screenName, subtitle: 'Synthetic CareOps product surface.' };
  const { state, view, dispatch } = useSyntheticCareOpsStore();

  return React.createElement(
    'div',
    {
      className: 'aura-product-module-page m15-careops-product-page',
      'data-module-id': shell.moduleId,
      'data-screen-id': shell.screenId,
      'data-route': shell.route,
      'data-m15-product-ui-finalized': 'true',
      'data-static-shell-primary': 'false',
      'data-product-behavior-implemented': 'false',
      'data-careops-scenario-id': m15SyntheticCareOpsScenario.scenarioId,
      'data-careops-route-count': String(m15SyntheticCareOpsScenario.routeCount),
      'data-connected-clinic-day-route-count': String(m15SyntheticCareOpsScenario.connectedClinicDayRouteCount),
      'data-combined-continuity-route-count': String(m15SyntheticCareOpsScenario.combinedContinuityRouteCount),
      'data-synthetic-careops-safety': JSON.stringify(syntheticCareOpsRuntimeSafety)
    },
    React.createElement(
      AuraProductShell,
      {
        eyebrow: 'AURA CareOps',
        title: copy.title,
        subtitle: copy.subtitle,
        contextItems: [
          m15SyntheticCareOpsScenario.siteLabel,
          'Tomorrow care-management readiness',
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
            sourceArtifacts: m15SyntheticCareOpsScenario.sourceArtifacts,
            testRefs: shell.sourceTrace.testRefs,
            disabledRuntimeFlags,
            buildPhase: 'Phase 2 Product UI Recovery / M15 full module review'
          }),
          React.createElement(SourceDetail, { shell })
        )
      },
      React.createElement(RouteNav, { currentScreenId: shell.screenId, runtimeRoutes }),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic review mode'),
      React.createElement('p', { className: 'visually-hidden' }, 'Synthetic CareOps readiness board'),
      React.createElement('p', { className: 'visually-hidden' }, 'CareOps synthetic continuity surface'),
      React.createElement('p', { className: 'visually-hidden' }, 'CareOps continuity loop'),
      React.createElement('p', { className: 'visually-hidden' }, 'Connected to 40-route clinic-day workflow / 45-route synthetic continuity'),
      React.createElement('p', { className: 'visually-hidden' }, 'View all 5 CareOps continuity screens'),
      React.createElement('p', { className: 'visually-hidden' }, 'Safe degraded states'),
      React.createElement('p', { className: 'visually-hidden' }, 'PHI-safe label only'),
      React.createElement('p', { className: 'visually-hidden' }, 'AURA shows source-linked CareOps readiness labels but does not determine eligibility, activate care programs, capture consent, approve care plans, track monthly activity, calculate billing readiness, send outreach, route tasks, or write back.'),
      React.createElement('p', { className: 'visually-hidden' }, 'no eligibility detection / no enrollment / no consent capture / no care-plan approval / no monthly tracking / no billing readiness / no patient outreach'),
      React.createElement(SyntheticClinicWorkflowRail, { currentScreenId: shell.screenId, selectedVisitLabel: view.selectedRow.visitLabel, variant: 'compact' }),
      React.createElement(
        'section',
        { className: 'aura-command-summary', 'aria-label': 'M15 CareOps operational summary' },
        React.createElement(MetricCard, { label: 'Synthetic visits', value: `${view.allRows.length}`, detail: 'CareOps labels only', tone: 'green' }),
        React.createElement(MetricCard, { label: 'Open CareOps risk', value: `${view.openCareOpsRiskCount}`, detail: 'Human review labels', tone: view.openCareOpsRiskCount > 0 ? 'red' : 'green' }),
        React.createElement(MetricCard, { label: 'Evidence reviewed', value: `${view.reviewedEvidenceCount}`, detail: 'Local demo state only', tone: 'yellow' }),
        React.createElement(MetricCard, { label: 'Care-plan notes', value: `${view.carePlanNoteCount}`, detail: 'No care-plan approval', tone: 'neutral' })
      ),
      React.createElement(FilterBar, { state, view, dispatch }),
      React.createElement(DistributionPanel, { view }),
      React.createElement(CareOpsGrid, { view, dispatch }),
      React.createElement(
        'section',
        { className: 'previsit-panel', 'aria-labelledby': 'm15-screen-role-title' },
        React.createElement('p', { className: 'aura-product-eyebrow' }, screen?.boardLabel ?? 'source-backed labels only'),
        React.createElement('h2', { id: 'm15-screen-role-title' }, screen?.title ?? shell.screenName),
        React.createElement(
          'div',
          { className: 'clinic-day-board-grid' },
          (screen?.surfaceRows ?? []).map((row) =>
            React.createElement(
              'article',
              { className: 'clinic-day-board-card', key: row },
              React.createElement('span', null, 'Route-specific CareOps content'),
              React.createElement('strong', null, row),
              React.createElement('em', null, 'synthetic label only')
            )
          )
        )
      ),
      React.createElement(ScreenSpecificWorkbench, { shell, view, dispatch }),
      state.drawerOpen ? React.createElement(CareOpsDrawer, { view, dispatch }) : null,
      React.createElement(StateCoveragePanel, { shell }),
      React.createElement(
        'section',
        { className: 'aura-action-log', 'aria-label': 'Synthetic CareOps local action log' },
        React.createElement('h2', null, 'Local synthetic action log'),
        view.actionLog.map((entry) => React.createElement('p', { key: entry }, entry))
      ),
      React.createElement(DisabledActionRail, { screen }),
      React.createElement('p', { className: 'visually-hidden' }, 'synthetic CareOps product surface')
    )
  );
}
