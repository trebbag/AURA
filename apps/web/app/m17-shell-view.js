import React from 'react';

import { M17NpCockpitClient } from './m17-np-cockpit-client.js';
import { npCockpitRuntimeRoutes } from '../src/np-cockpit-shells.mjs';

export function M17ShellView({ shell }) {
  return React.createElement(M17NpCockpitClient, {
    runtimeRoutes: npCockpitRuntimeRoutes,
    shell
  });
}
