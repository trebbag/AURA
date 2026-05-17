import React from 'react';

import {
  flowRtlsRuntimeRoutes,
  flowRtlsStateKeys
} from '../src/flow-rtls-shells.mjs';

function listItems(values, keyPrefix) {
  return values.map((value) => React.createElement('li', { key: `${keyPrefix}-${value}` }, value));
}

function shellChips(values, keyPrefix) {
  return values.map((value) => React.createElement('span', { className: 'shell-chip', key: `${keyPrefix}-${value}` }, value));
}

function sectionList(title, values, keyPrefix) {
  return React.createElement(
    'article',
    { className: 'shell-grid-panel' },
    React.createElement('h2', null, title),
    React.createElement('ul', { className: 'shell-list' }, listItems(values, keyPrefix))
  );
}

export function M02ShellView({ shell, stateKey = 'ready' }) {
  const actions = shell.actionSurface.primaryActions.length > 0 ? shell.actionSurface.primaryActions : ['Source-backed action pending'];
  const visibleState = flowRtlsStateKeys.includes(stateKey) ? stateKey : 'error';
  const detailBlueprint = shell.detailBlueprint;

  return React.createElement(
    'div',
    { className: 'shell-page' },
    React.createElement(
      'header',
      { className: 'shell-topbar' },
      React.createElement(
        'div',
        { className: 'shell-brand' },
        React.createElement('strong', null, 'AURA ClinicOS'),
        React.createElement('span', null, 'M02 Flow RTLS runtime shell')
      ),
      React.createElement(
        'div',
        { className: 'shell-trace' },
        `Module ${shell.moduleId} / Screen ${shell.screenId} / ${shell.route}`
      )
    ),
    React.createElement(
      'div',
      { className: 'shell-layout' },
      React.createElement(
        'nav',
        { className: 'shell-nav', 'aria-label': 'M02 Flow RTLS route shells' },
        flowRtlsRuntimeRoutes.map((runtimeRoute) =>
          React.createElement(
            'a',
            {
              href: runtimeRoute.route,
              key: runtimeRoute.screenId,
              'aria-current': runtimeRoute.screenId === shell.screenId ? 'page' : undefined
            },
            `${runtimeRoute.screenId} ${runtimeRoute.screenName}`
          )
        )
      ),
      React.createElement(
        'main',
        {
          className: 'shell-main',
          'aria-label': `${shell.screenName} shell`,
          'data-module-id': shell.moduleId,
          'data-screen-id': shell.screenId,
          'data-route': shell.route,
          'data-state': visibleState,
          'data-product-behavior-implemented': 'false'
        },
        React.createElement(
          'div',
          { className: 'shell-stack' },
          React.createElement(
            'section',
            { className: 'shell-header', 'aria-labelledby': `${shell.screenId}-title` },
            React.createElement('p', { className: 'shell-trace' }, `${shell.archetype} / ${visibleState}`),
            React.createElement('h1', { id: `${shell.screenId}-title` }, shell.screenName),
            React.createElement(
              'p',
              null,
              'This is a static, source-traceable Flow RTLS runtime shell and mock-adapter boundary. Product behavior, API calls, event emission, database access, workflow routing, writeback, authorization enforcement, RTLS ingestion, vendor adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, location ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, live device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer routing, InfectionShield override, clinical decisions, revenue decisions, and patient data are disabled.'
            ),
            React.createElement(
              'div',
              { className: 'shell-meta', 'aria-label': 'Traceability chips' },
              shellChips([shell.moduleId, shell.screenId, shell.route], 'trace')
            )
          ),
          React.createElement(
            'section',
            { className: 'shell-band', 'aria-label': 'Disabled action surface' },
            React.createElement('h2', null, 'Action Surface'),
            React.createElement(
              'div',
              { className: 'disabled-actions' },
              actions.map((action) => React.createElement('button', { disabled: true, key: action, type: 'button' }, action))
            )
          ),
          React.createElement(
            'section',
            { className: 'shell-grid', 'aria-label': 'Runtime shell metadata' },
            sectionList('Required States', shell.states.map((state) => state.stateKey), 'state'),
            sectionList('Source References', shell.sourceTrace.testRefs.slice(0, 5), 'test'),
            sectionList(
              'Safety Flags',
              [
                `callsApi=${shell.safety.callsApi}`,
                `emitsEvents=${shell.safety.emitsEvents}`,
                `performsWriteback=${shell.safety.performsWriteback}`,
                `mockAdapterBoundaryImplemented=${shell.safety.mockAdapterBoundaryImplemented}`,
                `performsRtlsIngestion=${shell.safety.performsRtlsIngestion}`,
                `callsVendorRtlsAdapter=${shell.safety.callsVendorRtlsAdapter}`,
                `callsAzureIotHub=${shell.safety.callsAzureIotHub}`,
                `readsEdgeGateway=${shell.safety.readsEdgeGateway}`,
                `buffersEdgeEvents=${shell.safety.buffersEdgeEvents}`,
                `replaysEvents=${shell.safety.replaysEvents}`,
                `normalizesLocationPings=${shell.safety.normalizesLocationPings}`,
                `computesSemanticLocation=${shell.safety.computesSemanticLocation}`,
                `computesRoomState=${shell.safety.computesRoomState}`,
                `computesAssetState=${shell.safety.computesAssetState}`,
                `computesDwellIntervals=${shell.safety.computesDwellIntervals}`,
                `computesFlowSignals=${shell.safety.computesFlowSignals}`,
                `publishesLocationEvents=${shell.safety.publishesLocationEvents}`,
                `simulatesLocationEvents=${shell.safety.simulatesLocationEvents}`,
                `performsLiveRtlsReads=${shell.safety.performsLiveRtlsReads}`,
                `performsPatientTracking=${shell.safety.performsPatientTracking}`,
                `performsIndividualStaffLookup=${shell.safety.performsIndividualStaffLookup}`,
                `performsStaffProductivityScoring=${shell.safety.performsStaffProductivityScoring}`,
                `exposesUnnecessaryPhi=${shell.safety.exposesUnnecessaryPhi}`,
                `assignsRooms=${shell.safety.assignsRooms}`,
                `performsOptimizerRoomAssignment=${shell.safety.performsOptimizerRoomAssignment}`,
                `overridesInfectionShield=${shell.safety.overridesInfectionShield}`,
                `determinesClinicalAppropriateness=${shell.safety.determinesClinicalAppropriateness}`,
                `productBehaviorImplemented=${shell.safety.productBehaviorImplemented}`
              ],
              'safety'
            )
          ),
          detailBlueprint
            ? React.createElement(
                'section',
                { className: 'shell-grid', 'aria-label': 'Source-specified static screen detail' },
                sectionList('Required Layout Zones', detailBlueprint.requiredLayoutZones, 'layout-zone'),
                sectionList('View Model Fields', detailBlueprint.viewModelFields, 'view-model'),
                sectionList('Guardrails Kept Disabled', detailBlueprint.guardrails, 'guardrail'),
                sectionList('Data Requirements Kept Disabled', detailBlueprint.dataRequirements, 'data-requirement')
              )
            : null,
          detailBlueprint
            ? React.createElement(
                'section',
                { className: 'shell-band', 'aria-label': 'State behavior source map' },
                React.createElement('h2', null, 'State Behavior Source Map'),
                React.createElement(
                  'ul',
                  { className: 'shell-list' },
                  shell.states.map((state) =>
                    React.createElement('li', { key: `state-behavior-${state.stateKey}` }, `${state.stateKey}: ${detailBlueprint.stateBehavior[state.stateKey]}`)
                  )
                )
              )
            : null,
          React.createElement(
            'section',
            { className: 'shell-band', 'aria-label': 'Acceptance criteria snapshot' },
            React.createElement('h2', null, 'Acceptance Criteria Snapshot'),
            React.createElement('ul', { className: 'shell-list' }, listItems(shell.acceptanceCriteria.slice(0, 4), 'acceptance'))
          )
        )
      )
    )
  );
}
