import React from 'react';

import { M14InfectionShieldSliceClient } from './m14-infectionshield-slice-client.js';
import { infectionShieldRuntimeRoutes } from '../src/infectionshield-shells.mjs';

export function M14ShellView({ shell }) {
  return React.createElement(M14InfectionShieldSliceClient, {
    runtimeRoutes: infectionShieldRuntimeRoutes,
    shell
  });
}
