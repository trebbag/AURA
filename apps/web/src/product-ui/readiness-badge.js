import React from 'react';

export function ReadinessBadge({ color, label }) {
  const displayLabel = label ?? color;
  return React.createElement(
    'span',
    {
      className: `aura-readiness-badge aura-readiness-${color}`,
      'data-design-component': 'ReadinessBadge',
      'data-readiness-color': color,
      'aria-label': `Readiness status: ${displayLabel}`
    },
    displayLabel
  );
}
