import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { patientConciergeRuntimeRoutes } from '../src/patient-concierge-shells.mjs';

export function M18ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'Patient Concierge',
    runtimeRoutes: patientConciergeRuntimeRoutes,
    shell,
    stateKey
  });
}

