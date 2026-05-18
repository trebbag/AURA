import React from 'react';

import { accessRuntimeRoutes } from '../src/access-shells.mjs';
import { adminStudioRuntimeRoutes } from '../src/admin-studio-shells.mjs';
import { authRuntimeRoutes } from '../src/auth-shells.mjs';
import { assetOpsRuntimeRoutes } from '../src/assetops-shells.mjs';
import { careOpsRuntimeRoutes } from '../src/careops-shells.mjs';
import { chargeIntegrityRuntimeRoutes } from '../src/charge-integrity-shells.mjs';
import { commandCenterRuntimeRoutes } from '../src/command-center-shells.mjs';
import { copilotRuntimeRoutes } from '../src/copilot-shells.mjs';
import { developerPlatformRuntimeRoutes } from '../src/developer-platform-shells.mjs';
import { flowRtlsRuntimeRoutes } from '../src/flow-rtls-shells.mjs';
import { frontDeskRuntimeRoutes } from '../src/frontdesk-shells.mjs';
import { infectionShieldRuntimeRoutes } from '../src/infectionshield-shells.mjs';
import { medicationSentinelRuntimeRoutes } from '../src/medication-sentinel-shells.mjs';
import { npCockpitRuntimeRoutes } from '../src/np-cockpit-shells.mjs';
import { panelRuntimeRoutes } from '../src/panel-shells.mjs';
import { patientConciergeRuntimeRoutes } from '../src/patient-concierge-shells.mjs';
import { preVisitRuntimeRoutes } from '../src/previsit-shells.mjs';
import { qualityGuardRuntimeRoutes } from '../src/qualityguard-shells.mjs';
import { readinessGraphRuntimeRoutes } from '../src/readiness-graph-shells.mjs';
import { recordsRuntimeRoutes } from '../src/records-shells.mjs';
import { revCycleRuntimeRoutes } from '../src/revcycle-shells.mjs';
import { roomingRuntimeRoutes } from '../src/rooming-shells.mjs';
import { trustRuntimeRoutes } from '../src/trust-shells.mjs';
import { workRuntimeRoutes } from '../src/work-shells.mjs';

export default function HomePage() {
  const routeGroups = [
    ['Admin Studio Shell Routes', adminStudioRuntimeRoutes],
    ['Trust Shell Routes', trustRuntimeRoutes],
    ['Readiness Graph Shell Routes', readinessGraphRuntimeRoutes],
    ['Work Shell Routes', workRuntimeRoutes],
    ['Panel Shell Routes', panelRuntimeRoutes],
    ['Access Shell Routes', accessRuntimeRoutes],
    ['Flow RTLS Shell Routes', flowRtlsRuntimeRoutes],
    ['Developer Platform Shell Routes', developerPlatformRuntimeRoutes],
    ['Copilot Shell Routes', copilotRuntimeRoutes],
    ['PreVisit Shell Routes', preVisitRuntimeRoutes],
    ['FrontDesk Shell Routes', frontDeskRuntimeRoutes],
    ['Records Shell Routes', recordsRuntimeRoutes],
    ['Medication Sentinel Shell Routes', medicationSentinelRuntimeRoutes],
    ['RevCycle Shell Routes', revCycleRuntimeRoutes],
    ['Auth Shell Routes', authRuntimeRoutes],
    ['QualityGuard Shell Routes', qualityGuardRuntimeRoutes],
    ['InfectionShield Shell Routes', infectionShieldRuntimeRoutes],
    ['CareOps Shell Routes', careOpsRuntimeRoutes],
    ['Rooming Shell Routes', roomingRuntimeRoutes],
    ['NP Cockpit Shell Routes', npCockpitRuntimeRoutes],
    ['Patient Concierge Shell Routes', patientConciergeRuntimeRoutes],
    ['Command Center Shell Routes', commandCenterRuntimeRoutes],
    ['AssetOps Shell Routes', assetOpsRuntimeRoutes],
    ['Charge Integrity Shell Routes', chargeIntegrityRuntimeRoutes]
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
        'Static M00, M01, M02, M03, M04, M05, M06, M07, M08, M09, M10, M11, M12, M13, M14, M15, M16, M17, M18, M19, M20, M21, M23, and M34 route shells are available for source-trace review. Product behavior remains disabled.'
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
