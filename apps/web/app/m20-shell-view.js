import React from 'react';

import { M20AssetOpsProductClient } from './m20-assetops-product-client.js';
import { assetOpsRuntimeRoutes } from '../src/assetops-shells.mjs';

export function M20ShellView({ shell }) {
  return React.createElement(M20AssetOpsProductClient, {
    runtimeRoutes: assetOpsRuntimeRoutes,
    shell
  });
}
