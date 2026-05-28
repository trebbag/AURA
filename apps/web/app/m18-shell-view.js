import React from 'react';

import { M18PatientConciergeProductClient } from './m18-patient-concierge-product-client.js';
import { patientConciergeRuntimeRoutes } from '../src/patient-concierge-shells.mjs';

export function M18ShellView({ shell }) {
  return React.createElement(M18PatientConciergeProductClient, {
    runtimeRoutes: patientConciergeRuntimeRoutes,
    shell
  });
}
