import React from 'react';

import { medicationSentinelRuntimeRoutes } from '../src/medication-sentinel-shells.mjs';
import { PreVisitSupportVerticalSliceClient } from './previsit-support-vertical-slice-client.js';

export function M10ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(PreVisitSupportVerticalSliceClient, {
    runtimeRoutes: medicationSentinelRuntimeRoutes,
    shell,
    stateKey
  });
}
