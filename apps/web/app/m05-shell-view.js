import React from 'react';

import { panelRuntimeRoutes } from '../src/panel-shells.mjs';
import { PreVisitSupportVerticalSliceClient } from './previsit-support-vertical-slice-client.js';

export function M05ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(PreVisitSupportVerticalSliceClient, {
    runtimeRoutes: panelRuntimeRoutes,
    shell,
    stateKey
  });
}
