import React from 'react';

import { M32SupervisionDepthClient } from './remaining-module-m07-depth-client.js';
import { supervisionRuntimeRoutes } from '../src/supervision-shells.mjs';

export function M32ShellView({ shell }) {
  return React.createElement(M32SupervisionDepthClient, {
    runtimeRoutes: supervisionRuntimeRoutes,
    shell
  });
}
