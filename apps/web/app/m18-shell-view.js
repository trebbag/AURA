import React from 'react';

import { M18PatientConciergeDepthClient } from './remaining-module-m07-depth-client.js';
import { patientConciergeRuntimeRoutes } from '../src/patient-concierge-shells.mjs';

export function M18ShellView({ shell }) {
  return React.createElement(M18PatientConciergeDepthClient, {
    runtimeRoutes: patientConciergeRuntimeRoutes,
    shell
  });
}
