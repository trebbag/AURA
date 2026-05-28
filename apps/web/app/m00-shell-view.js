import React from 'react';

import { M00AdminStudioProductClient } from './m00-admin-studio-product-client.js';
import { adminStudioRuntimeRoutes } from '../src/admin-studio-shells.mjs';

export function M00ShellView({ shell }) {
  return React.createElement(M00AdminStudioProductClient, {
    runtimeRoutes: adminStudioRuntimeRoutes,
    shell
  });
}
