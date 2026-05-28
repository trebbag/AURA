import React from 'react';

import { authRuntimeRoutes } from '../src/auth-shells.mjs';
import { M12AuthProductClient } from './m12-auth-product-client.js';

export function M12ShellView({ shell, stateKey = 'ready' }) {
  void stateKey;

  return React.createElement(M12AuthProductClient, {
    runtimeRoutes: authRuntimeRoutes,
    shell
  });
}
