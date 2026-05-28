import React from 'react';

import { recordsRuntimeRoutes } from '../src/records-shells.mjs';
import { PreVisitSupportVerticalSliceClient } from './previsit-support-vertical-slice-client.js';

export function M09ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(PreVisitSupportVerticalSliceClient, {
    runtimeRoutes: recordsRuntimeRoutes,
    shell,
    stateKey
  });
}
