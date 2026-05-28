import React from 'react';

import { M01TrustDepthClient } from './remaining-module-m07-depth-client.js';
import { trustRuntimeRoutes } from '../src/trust-shells.mjs';

export function M01ShellView({ shell }) {
  return React.createElement(M01TrustDepthClient, {
    runtimeRoutes: trustRuntimeRoutes,
    shell
  });
}
