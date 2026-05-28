import React from 'react';

import { M25IntegrateDepthClient } from './remaining-module-m07-depth-client.js';
import { integrateRuntimeRoutes } from '../src/integrate-shells.mjs';

export function M25ShellView({ shell }) {
  return React.createElement(M25IntegrateDepthClient, {
    runtimeRoutes: integrateRuntimeRoutes,
    shell
  });
}
