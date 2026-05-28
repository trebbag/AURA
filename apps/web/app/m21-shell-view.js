import React from 'react';

import { chargeIntegrityRuntimeRoutes } from '../src/charge-integrity-shells.mjs';
import { M21ChargeIntegrityProductClient } from './m21-charge-integrity-product-client.js';

export function M21ShellView({ shell }) {
  return React.createElement(M21ChargeIntegrityProductClient, {
    runtimeRoutes: chargeIntegrityRuntimeRoutes,
    shell
  });
}
