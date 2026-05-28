import React from 'react';

import { M35SecurityOpsProductClient } from './m35-security-ops-product-client.js';
import { securityOpsRuntimeRoutes } from '../src/security-ops-shells.mjs';

export function M35ShellView({ shell }) {
  return React.createElement(M35SecurityOpsProductClient, {
    runtimeRoutes: securityOpsRuntimeRoutes,
    shell
  });
}
