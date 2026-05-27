import React from 'react';

import { commandCenterRuntimeRoutes } from '../src/command-center-shells.mjs';
import { NextClinicDayVerticalSliceClient } from './next-clinic-day-vertical-slice-client.js';

export function M19ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(NextClinicDayVerticalSliceClient, {
    runtimeRoutes: commandCenterRuntimeRoutes,
    shell,
    stateKey
  });
}
