import React from 'react';

import { medicationSentinelRuntimeRoutes } from '../src/medication-sentinel-shells.mjs';
import { M10MedicationSentinelProductClient } from './m10-medication-sentinel-product-client.js';

export function M10ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(M10MedicationSentinelProductClient, {
    runtimeRoutes: medicationSentinelRuntimeRoutes,
    shell,
    stateKey
  });
}
