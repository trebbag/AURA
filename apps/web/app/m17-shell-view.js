import React from 'react';

import { M17NpCockpitClient } from './m17-np-cockpit-client.js';
import { SyntheticHandoffBridgeClient } from './synthetic-handoff-bridge-client.js';
import { npCockpitRuntimeRoutes } from '../src/np-cockpit-shells.mjs';

export function M17ShellView({ shell }) {
  if (shell.screenId === 'M17-S04') {
    return React.createElement(SyntheticHandoffBridgeClient, {
      moduleLabel: 'NP Cockpit',
      runtimeRoutes: npCockpitRuntimeRoutes,
      shell
    });
  }

  return React.createElement(M17NpCockpitClient, {
    runtimeRoutes: npCockpitRuntimeRoutes,
    shell
  });
}
