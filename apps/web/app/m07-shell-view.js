import React from 'react';

import { M07OperationalSliceClient } from './m07-operational-slice-client.js';
import { preVisitRuntimeRoutes } from '../src/previsit-shells.mjs';

export function M07ShellView({ shell }) {
  return React.createElement(M07OperationalSliceClient, { shell, runtimeRoutes: preVisitRuntimeRoutes });
}
