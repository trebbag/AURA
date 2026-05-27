import React from 'react';

import {
  qualityGuardRuntimeRoutes
} from '../src/qualityguard-shells.mjs';
import { NextClinicDayVerticalSliceClient } from './next-clinic-day-vertical-slice-client.js';

export function M13ShellView({ shell, stateKey = 'ready' }) {
  return React.createElement(NextClinicDayVerticalSliceClient, {
    runtimeRoutes: qualityGuardRuntimeRoutes,
    shell,
    stateKey
  });
}
