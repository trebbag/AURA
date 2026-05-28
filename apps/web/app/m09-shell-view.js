import React from 'react';

import { recordsRuntimeRoutes } from '../src/records-shells.mjs';
import { M09RecordsProductClient } from './m09-records-product-client.js';

export function M09ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(M09RecordsProductClient, {
    runtimeRoutes: recordsRuntimeRoutes,
    shell,
    stateKey
  });
}
