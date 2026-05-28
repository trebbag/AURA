import React from 'react';

import { M06AccessProductClient } from './m06-access-product-client.js';
import { accessRuntimeRoutes } from '../src/access-shells.mjs';

export function M06ShellView({ shell, stateKey = 'ready' }) {
  void stateKey;
  return React.createElement(M06AccessProductClient, {
    runtimeRoutes: accessRuntimeRoutes,
    shell
  });
}
