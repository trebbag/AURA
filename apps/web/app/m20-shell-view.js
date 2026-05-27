import React from 'react';

import { M20AssetOpsDepthClient } from './remaining-module-m07-depth-client.js';
import { assetOpsRuntimeRoutes } from '../src/assetops-shells.mjs';

export function M20ShellView({ shell }) {
  return React.createElement(M20AssetOpsDepthClient, {
    runtimeRoutes: assetOpsRuntimeRoutes,
    shell
  });
}
