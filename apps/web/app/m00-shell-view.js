import React from 'react';

import { M00AdminStudioDepthClient } from './remaining-module-m07-depth-client.js';
import { adminStudioRuntimeRoutes } from '../src/admin-studio-shells.mjs';

export function M00ShellView({ shell }) {
  return React.createElement(M00AdminStudioDepthClient, {
    runtimeRoutes: adminStudioRuntimeRoutes,
    shell
  });
}
