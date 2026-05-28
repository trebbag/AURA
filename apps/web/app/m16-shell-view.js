import React from 'react';

import { roomingRuntimeRoutes } from '../src/rooming-shells.mjs';
import { M16RoomingWorkbenchClient } from './m16-rooming-workbench-client.js';

export function M16ShellView({ shell }) {
  return React.createElement(M16RoomingWorkbenchClient, {
    runtimeRoutes: roomingRuntimeRoutes,
    shell
  });
}
