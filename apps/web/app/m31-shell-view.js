import React from 'react';

import { M31SpecialtyPackProductClient } from './m31-specialty-pack-product-client.js';
import { specialtyPackRuntimeRoutes } from '../src/specialty-pack-shells.mjs';

export function M31ShellView({ shell }) {
  return React.createElement(M31SpecialtyPackProductClient, {
    runtimeRoutes: specialtyPackRuntimeRoutes,
    shell
  });
}
