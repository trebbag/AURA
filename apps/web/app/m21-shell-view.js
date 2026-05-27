import React from 'react';

import { chargeIntegrityRuntimeRoutes } from '../src/charge-integrity-shells.mjs';
import { M21ChargeIntegritySliceClient } from './m21-charge-integrity-slice-client.js';

export function M21ShellView({ shell }) {
  return React.createElement(M21ChargeIntegritySliceClient, {
    runtimeRoutes: chargeIntegrityRuntimeRoutes,
    shell
  });
}
