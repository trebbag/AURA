import React from 'react';

import { M24GovernProductClient } from './m24-govern-product-client.js';
import { governRuntimeRoutes } from '../src/govern-shells.mjs';

export function M24ShellView({ shell }) {
  return React.createElement(M24GovernProductClient, {
    runtimeRoutes: governRuntimeRoutes,
    shell
  });
}
