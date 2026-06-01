import React from 'react';

import { StatusChip } from './status-chip.js';

export function HandoffPreview({ visit, handoffs, verifiedKeys = [], compact = false, onVerify, onFlagDecision, onToggleCompact }) {
  return React.createElement(
    'section',
    {
      className: compact ? 'aura-handoff-preview is-compact' : 'aura-handoff-preview',
      'aria-labelledby': 'np-handoff-preview-heading',
      'data-design-component': 'HandoffPreviewPanel'
    },
    React.createElement(
      'div',
      { className: 'aura-section-heading-row' },
      React.createElement(
        'div',
        null,
        React.createElement('p', { className: 'aura-product-eyebrow' }, 'Draft only'),
        React.createElement('h2', { id: 'np-handoff-preview-heading' }, 'One-page NP handoff preview')
      ),
      React.createElement('button', { type: 'button', onClick: onToggleCompact }, compact ? 'Show full preview' : 'Preview compact handoff')
    ),
    React.createElement(
      'article',
      { className: 'aura-handoff-context-card' },
      React.createElement('h3', null, visit.patientDisplayName),
      React.createElement('p', null, `${visit.visitType} / ${visit.timeLabel} / ${visit.npLabel}`),
      React.createElement(
        'div',
        { className: 'aura-card-chip-row' },
        React.createElement(StatusChip, null, visit.supervisionLabel),
        React.createElement(StatusChip, null, visit.payerAuthStatus),
        React.createElement(StatusChip, null, visit.recordsStatus),
        React.createElement(StatusChip, null, visit.infectionStatus)
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-handoff-section-list' },
      handoffs.map((handoff) =>
        React.createElement(
          'article',
          { className: verifiedKeys.includes(handoff.handoffKey) ? 'aura-handoff-section is-verified' : 'aura-handoff-section', key: handoff.handoffKey },
          React.createElement(
            'div',
            null,
            React.createElement('strong', null, handoff.sectionLabel),
            React.createElement('p', null, handoff.textLabel)
          ),
          React.createElement(
            'button',
            { type: 'button', onClick: () => onVerify(handoff.handoffKey), disabled: verifiedKeys.includes(handoff.handoffKey) },
            verifiedKeys.includes(handoff.handoffKey) ? 'Staff-verified locally' : 'Mark staff-verified'
          )
        )
      )
    ),
    React.createElement(
      'div',
      { className: 'aura-inline-actions' },
      React.createElement('button', { type: 'button', onClick: () => onFlagDecision(visit.visitKey) }, 'Flag NP decision needed'),
      React.createElement('button', { type: 'button', disabled: true }, 'Publish handoff disabled'),
      React.createElement('button', { type: 'button', disabled: true }, 'Writeback disabled')
    )
  );
}
