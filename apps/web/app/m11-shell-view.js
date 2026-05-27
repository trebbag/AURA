import React from 'react';

import {
  revCycleRuntimeRoutes
} from '../src/revcycle-shells.mjs';
import { NextClinicDayVerticalSliceClient } from './next-clinic-day-vertical-slice-client.js';

export function M11ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(NextClinicDayVerticalSliceClient, {
    runtimeRoutes: revCycleRuntimeRoutes,
    shell,
    stateKey
  });
}
