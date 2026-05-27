import React from 'react';

import { careOpsRuntimeRoutes } from '../src/careops-shells.mjs';
import { M15CareOpsSliceClient } from './m15-careops-slice-client.js';

export function M15ShellView({ shell }) {
  return React.createElement(M15CareOpsSliceClient, {
    runtimeRoutes: careOpsRuntimeRoutes,
    shell
  });
}
