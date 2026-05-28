import React from 'react';

export function ReadinessBadge({ color, label }) {
  return React.createElement(
    'span',
    {
      className: `aura-readiness-badge aura-readiness-${color}`,
      'data-readiness-color': color
    },
    label ?? color
  );
}
