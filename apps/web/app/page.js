import React from 'react';

import { careOpsRuntimeRoutes } from '../src/careops-shells.mjs';
import { copilotRuntimeRoutes } from '../src/copilot-shells.mjs';
import { flowRtlsRuntimeRoutes } from '../src/flow-rtls-shells.mjs';
import { frontDeskRuntimeRoutes } from '../src/frontdesk-shells.mjs';
import { infectionShieldRuntimeRoutes } from '../src/infectionshield-shells.mjs';
import { preVisitRuntimeRoutes } from '../src/previsit-shells.mjs';
import { qualityGuardRuntimeRoutes } from '../src/qualityguard-shells.mjs';
import { revCycleRuntimeRoutes } from '../src/revcycle-shells.mjs';
import { roomingRuntimeRoutes } from '../src/rooming-shells.mjs';

export default function HomePage() {
  const routeGroups = [
    ['Flow RTLS Shell Routes', flowRtlsRuntimeRoutes],
    ['Copilot Shell Routes', copilotRuntimeRoutes],
    ['PreVisit Shell Routes', preVisitRuntimeRoutes],
    ['FrontDesk Shell Routes', frontDeskRuntimeRoutes],
    ['RevCycle Shell Routes', revCycleRuntimeRoutes],
    ['QualityGuard Shell Routes', qualityGuardRuntimeRoutes],
    ['InfectionShield Shell Routes', infectionShieldRuntimeRoutes],
    ['CareOps Shell Routes', careOpsRuntimeRoutes],
    ['Rooming Shell Routes', roomingRuntimeRoutes]
  ];

  return React.createElement(
    'main',
    { className: 'shell-main', 'aria-label': 'AURA scaffold home' },
    React.createElement(
      'section',
      { className: 'shell-header' },
      React.createElement('p', { className: 'shell-trace' }, 'AURA ClinicOS / Controlled runtime scaffold'),
      React.createElement('h1', null, 'Controlled Runtime Shell Routes'),
      React.createElement(
        'p',
        null,
        'Static M02, M07, M08, M11, M13, M14, M15, M16, and M23 route shells are available for source-trace review. Product behavior remains disabled.'
      ),
      routeGroups.map(([title, runtimeRoutes]) =>
        React.createElement(
          'section',
          { key: title, className: 'shell-band' },
          React.createElement('h2', null, title),
          React.createElement(
            'ul',
            { className: 'shell-list' },
            runtimeRoutes.map((runtimeRoute) =>
              React.createElement(
                'li',
                { key: runtimeRoute.screenId },
                React.createElement('a', { href: runtimeRoute.route }, `${runtimeRoute.screenId} - ${runtimeRoute.screenName}`)
              )
            )
          )
        )
      )
    )
  );
}
