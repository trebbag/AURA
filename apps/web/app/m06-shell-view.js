import React from 'react';

import { accessRuntimeRoutes } from '../src/access-shells.mjs';
import { PreVisitSupportVerticalSliceClient } from './previsit-support-vertical-slice-client.js';

export function M06ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(PreVisitSupportVerticalSliceClient, {
    runtimeRoutes: accessRuntimeRoutes,
    shell,
    stateKey
  });
}
