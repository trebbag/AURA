import React from 'react';

import { preVisitRuntimeRoutes } from '../src/previsit-shells.mjs';

export default function HomePage() {
  return React.createElement(
    'main',
    { className: 'shell-main', 'aria-label': 'AURA scaffold home' },
    React.createElement(
      'section',
      { className: 'shell-header' },
      React.createElement('p', { className: 'shell-trace' }, 'AURA ClinicOS / Controlled runtime scaffold'),
      React.createElement('h1', null, 'PreVisit Shell Routes'),
      React.createElement(
        'p',
        null,
        'Static M07 route shells are available for source-trace review. Product behavior remains disabled.'
      ),
      React.createElement(
        'ul',
        { className: 'shell-list' },
        preVisitRuntimeRoutes.map((runtimeRoute) =>
          React.createElement(
            'li',
            { key: runtimeRoute.screenId },
            React.createElement('a', { href: runtimeRoute.route }, `${runtimeRoute.screenId} - ${runtimeRoute.screenName}`)
          )
        )
      )
    )
  );
}
