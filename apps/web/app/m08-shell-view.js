import React from 'react';

import {
  frontDeskRuntimeRoutes,
  frontDeskStateKeys
} from '../src/frontdesk-shells.mjs';
import { M08FrontDeskVerticalSliceClient } from './m08-frontdesk-vertical-slice-client.js';

function listItems(values, keyPrefix) {
  return values.map((value) => React.createElement('li', { key: `${keyPrefix}-${value}` }, value));
}

function shellChips(values, keyPrefix) {
  return values.map((value) => React.createElement('span', { className: 'shell-chip', key: `${keyPrefix}-${value}` }, value));
}

function sectionList(title, values, keyPrefix) {
  return React.createElement(
    'article',
    { className: 'shell-grid-panel' },
    React.createElement('h2', null, title),
    React.createElement('ul', { className: 'shell-list' }, listItems(values, keyPrefix))
  );
}

export function M08ShellView({ shell, stateKey = 'ready' }) {
  if (!frontDeskStateKeys.includes(stateKey)) return React.createElement(M08FrontDeskVerticalSliceClient, { runtimeRoutes: frontDeskRuntimeRoutes, shell });
  return React.createElement(M08FrontDeskVerticalSliceClient, { runtimeRoutes: frontDeskRuntimeRoutes, shell });
}
