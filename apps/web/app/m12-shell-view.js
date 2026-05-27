import React from 'react';

import { authRuntimeRoutes } from '../src/auth-shells.mjs';
import { PreVisitSupportVerticalSliceClient } from './previsit-support-vertical-slice-client.js';

export function M12ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(PreVisitSupportVerticalSliceClient, {
    runtimeRoutes: authRuntimeRoutes,
    shell,
    stateKey
  });
}
