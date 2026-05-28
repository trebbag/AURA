import React from 'react';

import { M25IntegrateProductClient } from './m25-integrate-product-client.js';
import { integrateRuntimeRoutes } from '../src/integrate-shells.mjs';

export function M25ShellView({ shell }) {
  return React.createElement(M25IntegrateProductClient, {
    runtimeRoutes: integrateRuntimeRoutes,
    shell
  });
}
