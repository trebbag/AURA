import React from 'react';

import { M32SupervisionProductClient } from './m32-supervision-product-client.js';
import { supervisionRuntimeRoutes } from '../src/supervision-shells.mjs';

export function M32ShellView({ shell }) {
  return React.createElement(M32SupervisionProductClient, {
    runtimeRoutes: supervisionRuntimeRoutes,
    shell
  });
}
