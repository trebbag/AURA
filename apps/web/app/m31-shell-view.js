import React from 'react';

import { M31SpecialtyPackDepthClient } from './remaining-module-m07-depth-client.js';
import { specialtyPackRuntimeRoutes } from '../src/specialty-pack-shells.mjs';

export function M31ShellView({ shell }) {
  return React.createElement(M31SpecialtyPackDepthClient, {
    runtimeRoutes: specialtyPackRuntimeRoutes,
    shell
  });
}
