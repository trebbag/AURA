import React from 'react';

import { careOpsRuntimeRoutes } from '../src/careops-shells.mjs';
import { M15CareOpsProductClient } from './m15-careops-product-client.js';

export function M15ShellView({ shell }) {
  return React.createElement(M15CareOpsProductClient, {
    runtimeRoutes: careOpsRuntimeRoutes,
    shell
  });
}
