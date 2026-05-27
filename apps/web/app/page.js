import React from 'react';

import { accessRuntimeRoutes } from '../src/access-shells.mjs';
import { adminStudioRuntimeRoutes } from '../src/admin-studio-shells.mjs';
import { authRuntimeRoutes } from '../src/auth-shells.mjs';
import { assetOpsRuntimeRoutes } from '../src/assetops-shells.mjs';
import { careOpsRuntimeRoutes } from '../src/careops-shells.mjs';
import { chargeIntegrityRuntimeRoutes } from '../src/charge-integrity-shells.mjs';
import { commandCenterRuntimeRoutes } from '../src/command-center-shells.mjs';
import { copilotRuntimeRoutes } from '../src/copilot-shells.mjs';
import { dataRuntimeRoutes } from '../src/data-shells.mjs';
import { developerPlatformRuntimeRoutes } from '../src/developer-platform-shells.mjs';
import { excellenceRuntimeRoutes } from '../src/excellence-shells.mjs';
import { flowRtlsRuntimeRoutes } from '../src/flow-rtls-shells.mjs';
import { frontDeskRuntimeRoutes } from '../src/frontdesk-shells.mjs';
import { governRuntimeRoutes } from '../src/govern-shells.mjs';
import { infectionShieldRuntimeRoutes } from '../src/infectionshield-shells.mjs';
import { integrateRuntimeRoutes } from '../src/integrate-shells.mjs';
import { intelligenceRuntimeRoutes } from '../src/intelligence-shells.mjs';
import { medicationSentinelRuntimeRoutes } from '../src/medication-sentinel-shells.mjs';
import { npCockpitRuntimeRoutes } from '../src/np-cockpit-shells.mjs';
import { panelRuntimeRoutes } from '../src/panel-shells.mjs';
import { patientConciergeRuntimeRoutes } from '../src/patient-concierge-shells.mjs';
import { playbookRuntimeRoutes } from '../src/playbook-shells.mjs';
import { preVisitRuntimeRoutes } from '../src/previsit-shells.mjs';
import { qualityGuardRuntimeRoutes } from '../src/qualityguard-shells.mjs';
import { readinessGraphRuntimeRoutes } from '../src/readiness-graph-shells.mjs';
import { recordsRuntimeRoutes } from '../src/records-shells.mjs';
import { revCycleRuntimeRoutes } from '../src/revcycle-shells.mjs';
import { roomingRuntimeRoutes } from '../src/rooming-shells.mjs';
import { rulesStudioRuntimeRoutes } from '../src/rules-studio-shells.mjs';
import { securityOpsRuntimeRoutes } from '../src/security-ops-shells.mjs';
import { specialtyPackRuntimeRoutes } from '../src/specialty-pack-shells.mjs';
import { supervisionRuntimeRoutes } from '../src/supervision-shells.mjs';
import { trustRuntimeRoutes } from '../src/trust-shells.mjs';
import { valueBasedRuntimeRoutes } from '../src/value-based-shells.mjs';
import { virtualCareRuntimeRoutes } from '../src/virtualcare-shells.mjs';
import { workRuntimeRoutes } from '../src/work-shells.mjs';

export default function HomePage() {
  const routeGroups = [
    ['M00 Admin Studio Product Routes', adminStudioRuntimeRoutes],
    ['M01 Trust Product Routes', trustRuntimeRoutes],
    ['M02 Flow RTLS Product Routes', flowRtlsRuntimeRoutes],
    ['M03 Readiness Graph Product Routes', readinessGraphRuntimeRoutes],
    ['M04 Work Product Routes', workRuntimeRoutes],
    ['M05 Panel Product Routes', panelRuntimeRoutes],
    ['M06 Access Product Routes', accessRuntimeRoutes],
    ['M07 PreVisit Product Routes', preVisitRuntimeRoutes],
    ['M08 FrontDesk Product Routes', frontDeskRuntimeRoutes],
    ['M09 Records Product Routes', recordsRuntimeRoutes],
    ['M10 Medication Sentinel Product Routes', medicationSentinelRuntimeRoutes],
    ['M11 RevCycle Product Routes', revCycleRuntimeRoutes],
    ['M12 Auth Product Routes', authRuntimeRoutes],
    ['M13 QualityGuard Product Routes', qualityGuardRuntimeRoutes],
    ['M14 InfectionShield Product Routes', infectionShieldRuntimeRoutes],
    ['M15 CareOps Product Routes', careOpsRuntimeRoutes],
    ['M16 Rooming Product Routes', roomingRuntimeRoutes],
    ['M17 NP Cockpit Product Routes', npCockpitRuntimeRoutes],
    ['M18 Patient Concierge Product Routes', patientConciergeRuntimeRoutes],
    ['M19 Command Center Product Routes', commandCenterRuntimeRoutes],
    ['M20 AssetOps Product Routes', assetOpsRuntimeRoutes],
    ['M21 Charge Integrity Product Routes', chargeIntegrityRuntimeRoutes],
    ['M22 Intelligence Product Routes', intelligenceRuntimeRoutes],
    ['M23 Copilot Product Routes', copilotRuntimeRoutes],
    ['M24 Govern Product Routes', governRuntimeRoutes],
    ['M25 Integrate Product Routes', integrateRuntimeRoutes],
    ['M26 Data Product Routes', dataRuntimeRoutes],
    ['M27 VirtualCare Product Routes', virtualCareRuntimeRoutes],
    ['M28 Rules Studio Product Routes', rulesStudioRuntimeRoutes],
    ['M29 Excellence Product Routes', excellenceRuntimeRoutes],
    ['M30 Primary Care Playbook Product Routes', playbookRuntimeRoutes],
    ['M31 Specialty Pack Product Routes', specialtyPackRuntimeRoutes],
    ['M32 Supervision Product Routes', supervisionRuntimeRoutes],
    ['M33 Value-Based Contract Product Routes', valueBasedRuntimeRoutes],
    ['M34 Developer Platform Product Routes', developerPlatformRuntimeRoutes],
    ['M35 Security Operations Product Routes', securityOpsRuntimeRoutes]
  ];

  return React.createElement(
    'main',
    { className: 'shell-main', 'aria-label': 'AURA scaffold home' },
    React.createElement(
      'section',
      { className: 'shell-header' },
      React.createElement('p', { className: 'shell-trace' }, 'AURA ClinicOS / Synthetic product review mode'),
      React.createElement('h1', null, 'Synthetic Product Vertical Slice Routes'),
      React.createElement(
        'p',
        null,
        'All 36 source-backed AURA module route groups are available as synthetic, product-first review surfaces. Developer traceability remains available inside each route, while live APIs, persistence, workflow routing, writeback, messaging, AI, clinical behavior, billing behavior, and product behavior remain disabled.'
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
