import React from 'react';

export function ModuleRouteNav({ currentScreenId, runtimeRoutes, label = 'Module product routes' }) {
  return React.createElement(
    'nav',
    {
      className: 'aura-module-route-nav',
      'aria-label': label,
      'data-design-component': 'ModuleRouteNav',
      'data-responsive-container': 'true'
    },
    runtimeRoutes.map((runtimeRoute) =>
      React.createElement(
        'a',
        {
          href: runtimeRoute.route,
          key: runtimeRoute.screenId,
          'aria-current': runtimeRoute.screenId === currentScreenId ? 'page' : undefined
        },
        runtimeRoute.screenName
      )
    )
  );
}
