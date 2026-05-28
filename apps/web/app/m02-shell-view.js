import React from 'react';

import { M02FlowRtlsProductClient } from './m02-flow-rtls-product-client.js';
import { flowRtlsRuntimeRoutes } from '../src/flow-rtls-shells.mjs';

export function M02ShellView({ shell }) {
  return React.createElement(M02FlowRtlsProductClient, {
    runtimeRoutes: flowRtlsRuntimeRoutes,
    shell
  });
}
