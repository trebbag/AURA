import React from 'react';

import { roomingRuntimeRoutes } from '../src/rooming-shells.mjs';
import { M16RoomingWorkbenchClient } from './m16-rooming-workbench-client.js';
import { SyntheticHandoffBridgeClient } from './synthetic-handoff-bridge-client.js';

export function M16ShellView({ shell }) {
  if (shell.screenId === 'M16-S05') {
    return React.createElement(SyntheticHandoffBridgeClient, {
      moduleLabel: 'Rooming',
      runtimeRoutes: roomingRuntimeRoutes,
      shell
    });
  }

  return React.createElement(M16RoomingWorkbenchClient, {
    runtimeRoutes: roomingRuntimeRoutes,
    shell
  });
}
