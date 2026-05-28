import React from 'react';

import { commandCenterRuntimeRoutes } from '../src/command-center-shells.mjs';
import { M19CommandCenterProductClient } from './m19-command-center-product-client.js';

export function M19ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(M19CommandCenterProductClient, {
    runtimeRoutes: commandCenterRuntimeRoutes,
    shell,
    stateKey
  });
}
