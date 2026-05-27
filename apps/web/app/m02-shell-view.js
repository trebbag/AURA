import React from 'react';

import { M02FlowRtlsDepthClient } from './remaining-module-m07-depth-client.js';
import { flowRtlsRuntimeRoutes } from '../src/flow-rtls-shells.mjs';

export function M02ShellView({ shell }) {
  return React.createElement(M02FlowRtlsDepthClient, {
    runtimeRoutes: flowRtlsRuntimeRoutes,
    shell
  });
}
