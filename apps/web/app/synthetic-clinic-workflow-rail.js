'use client';

import React from 'react';

import {
  m07M16M17WorkflowMilestones
} from '../src/m07-m16-m17-synthetic-clinic-workflow.mjs';
import {
  getSyntheticClinicDayRoute,
  syntheticClinicDayModules,
  syntheticClinicDayScenario,
  syntheticClinicDayWorkflowRoutes
} from '../src/synthetic-clinic-day-readiness.mjs';

function currentRouteFor(screenId) {
  return getSyntheticClinicDayRoute(screenId) ?? syntheticClinicDayWorkflowRoutes[0];
}

function phaseLabelFor(route) {
  if (route.moduleId === 'M03') return 'Readiness';
  if (route.moduleId === 'M07') return 'Prep';
  if (route.moduleId === 'M08') return 'Front desk';
  if (route.moduleId === 'M11') return 'Revenue';
  if (route.moduleId === 'M13') return 'Quality';
  if (route.moduleId === 'M16') return 'Rooming';
  if (route.moduleId === 'M17') return 'NP review';
  return 'Command';
}

function phaseStatusFor(phase, activeRoute) {
  if (phase.moduleId === activeRoute.moduleId) return 'Current phase';
  if (phase.moduleId === 'M03') return 'Shared spine';
  if (phase.moduleId === 'M07') return 'Prepared context';
  if (phase.moduleId === 'M08') return 'Check-in context';
  if (phase.moduleId === 'M11') return 'Revenue context';
  if (phase.moduleId === 'M13') return 'Quality context';
  if (phase.moduleId === 'M16') return 'Rooming context';
  if (phase.moduleId === 'M17') return 'NP review context';
  return 'Flow rollup';
}

export function SyntheticClinicWorkflowRail({ currentScreenId, selectedVisitLabel, variant = 'default' }) {
  const activeRoute = currentRouteFor(currentScreenId);
  const routeCount = syntheticClinicDayWorkflowRoutes.length;
  const currentRouteLabel = `${activeRoute.sequence} of ${routeCount}: ${activeRoute.title}`;

  if (variant === 'compact') {
    return React.createElement(
      'section',
      {
        className: 'workflow-rail workflow-rail-compact',
        'aria-labelledby': `${currentScreenId}-workflow-rail-title`,
        'data-workflow-id': syntheticClinicDayScenario.workflowId,
        'data-workflow-route-count': String(routeCount),
        'data-workflow-product-behavior-implemented': 'false',
        'data-workflow-variant': 'compact'
      },
      React.createElement(
        'div',
        { className: 'workflow-rail-header' },
        React.createElement(
          'div',
          null,
          React.createElement('p', { className: 'product-eyebrow' }, 'Clinic-day context'),
          React.createElement('h2', { id: `${currentScreenId}-workflow-rail-title` }, 'PreVisit feeds rooming and NP review'),
          React.createElement(
            'p',
            { className: 'workflow-rail-context' },
            `${selectedVisitLabel ?? 'Synthetic visit'} / ${currentRouteLabel}`
          )
        ),
        React.createElement('span', { className: 'workflow-compact-status' }, 'local synthetic state only')
      ),
      React.createElement(
        'ol',
        { className: 'workflow-compact-stepper', 'aria-label': 'Clinic day phases' },
        syntheticClinicDayModules.map((phase) =>
          React.createElement(
            'li',
            {
              className: phase.moduleId === activeRoute.moduleId ? 'workflow-compact-phase is-active' : 'workflow-compact-phase',
              key: phase.moduleId
            },
            React.createElement('span', null, phase.moduleId),
            React.createElement('strong', null, phase.phaseLabel ?? phase.moduleId),
            React.createElement('em', null, phaseStatusFor(phase, activeRoute))
          )
        )
      ),
      React.createElement(
        'details',
        { className: 'workflow-route-drawer workflow-compact-drawer' },
        React.createElement('summary', null, 'Review all 40 source-backed workflow routes'),
        React.createElement(
          'div',
          { className: 'workflow-route-rail', 'aria-label': 'Forty source-backed clinic-day workflow routes' },
          syntheticClinicDayWorkflowRoutes.map((route) =>
            React.createElement(
              'a',
              {
                'aria-current': route.screenId === currentScreenId ? 'page' : undefined,
                className: route.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
                href: route.route,
                key: route.screenId
              },
              React.createElement('span', null, `${route.sequence}. ${phaseLabelFor(route)}`),
              React.createElement('strong', null, route.title),
              React.createElement('em', null, route.moduleId)
            )
          )
        )
      ),
      React.createElement(
        'p',
        { className: 'workflow-boundary-note' },
        'Route links change browser view only. No persistence, workflow routing, messaging, writeback, or product behavior is executed.'
      )
    );
  }

  return React.createElement(
    'section',
    {
      className: 'workflow-rail',
      'aria-labelledby': `${currentScreenId}-workflow-rail-title`,
      'data-workflow-id': syntheticClinicDayScenario.workflowId,
      'data-workflow-route-count': String(routeCount),
      'data-workflow-product-behavior-implemented': 'false'
    },
    React.createElement(
      'div',
      { className: 'workflow-rail-header' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'product-eyebrow' }, 'Clinic-day workflow path'),
        React.createElement(
          'h2',
          { id: `${currentScreenId}-workflow-rail-title` },
          'Readiness to front desk to rooming to NP review'
        ),
        React.createElement('span', { className: 'visually-hidden' }, 'Clinic workflow path')
      ),
      React.createElement(
        'p',
        { className: 'workflow-rail-context' },
        `${selectedVisitLabel ?? 'Synthetic visit'} / ${currentRouteLabel}`
      )
    ),
    React.createElement(
      'ol',
      { className: 'workflow-phase-stepper', 'aria-label': 'Workflow phases' },
      syntheticClinicDayModules.map((phase) =>
        React.createElement(
          'li',
          {
            className: phase.moduleId === activeRoute.moduleId ? 'workflow-phase is-active' : 'workflow-phase',
            key: phase.moduleId
          },
          React.createElement('span', null, phase.moduleId),
          React.createElement('strong', null, phase.roleLabel ?? phase.moduleName),
          React.createElement('em', null, phaseStatusFor(phase, activeRoute))
        )
      )
    ),
    React.createElement(
      'details',
      { className: 'workflow-route-drawer' },
      React.createElement('summary', null, 'View all 40 clinic-day workflow screens'),
      React.createElement(
        'div',
        { className: 'workflow-route-rail', 'aria-label': 'Forty source-backed clinic-day workflow routes' },
        syntheticClinicDayWorkflowRoutes.map((route) =>
          React.createElement(
            'a',
            {
              'aria-current': route.screenId === currentScreenId ? 'page' : undefined,
              className: route.screenId === currentScreenId ? 'workflow-route-link is-active' : 'workflow-route-link',
              href: route.route,
              key: route.screenId
            },
            React.createElement('span', null, `${route.sequence}. ${phaseLabelFor(route)}`),
            React.createElement('strong', null, route.title),
            React.createElement('em', null, route.moduleId)
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'workflow-milestones', 'aria-label': 'Review readiness status' },
      m07M16M17WorkflowMilestones.map((milestone) =>
        React.createElement(
          'article',
          { className: 'workflow-milestone', key: milestone.milestoneId },
          React.createElement('strong', null, milestone.label),
          React.createElement('span', null, 'Ready for review')
        )
      )
    ),
    React.createElement(
      'p',
      { className: 'workflow-boundary-note' },
      'Synthetic review mode. Route links change the browser view only; no state is persisted, no workflow is routed, and product behavior is disabled.'
    )
  );
}
