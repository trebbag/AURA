import React from 'react';

import { M01TrustProductClient } from './m01-trust-product-client.js';
import { trustRuntimeRoutes } from '../src/trust-shells.mjs';

export function M01ShellView({ shell }) {
  return React.createElement(M01TrustProductClient, {
    runtimeRoutes: trustRuntimeRoutes,
    shell
  });
}
