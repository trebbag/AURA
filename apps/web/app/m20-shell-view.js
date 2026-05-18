import React from 'react';

import { StaticModuleShellView } from './static-module-shell-view.js';
import { assetOpsRuntimeRoutes } from '../src/assetops-shells.mjs';

export function M20ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(StaticModuleShellView, {
    moduleLabel: 'AssetOps',
    runtimeRoutes: assetOpsRuntimeRoutes,
    shell,
    stateKey
  });
}

