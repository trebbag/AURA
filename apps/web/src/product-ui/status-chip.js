import React from 'react';

export function StatusChip({ children, tone = 'neutral' }) {
  return React.createElement(
    'span',
    {
      className: `aura-status-chip aura-status-chip-${tone}`,
      'data-design-component': 'StatusChip',
      'data-tone': tone
    },
    children
  );
}
