import React from 'react';

import { M14InfectionShieldProductClient } from './m14-infectionshield-product-client.js';
import { infectionShieldRuntimeRoutes } from '../src/infectionshield-shells.mjs';

export function M14ShellView({ shell }) {
  return React.createElement(M14InfectionShieldProductClient, {
    runtimeRoutes: infectionShieldRuntimeRoutes,
    shell
  });
}
