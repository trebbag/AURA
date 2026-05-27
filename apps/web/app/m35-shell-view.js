import React from 'react';

import { M35SecurityOpsDepthClient } from './remaining-module-m07-depth-client.js';
import { securityOpsRuntimeRoutes } from '../src/security-ops-shells.mjs';

export function M35ShellView({ shell }) {
  return React.createElement(M35SecurityOpsDepthClient, {
    runtimeRoutes: securityOpsRuntimeRoutes,
    shell
  });
}
