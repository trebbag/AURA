export const preVisitReadinessScores = Object.freeze([
  Object.freeze({
    visitKey: 'demo-visit-a',
    score: 78,
    color: 'yellow',
    label: 'Yellow readiness',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 80, color: 'yellow', detail: 'Source freshness review open' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 74, color: 'yellow', detail: 'Estimate review pending' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 88, color: 'green', detail: 'AWV and vaccine labels ready' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 72, color: 'yellow', detail: 'Forms reminder remains synthetic only' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 76, color: 'yellow', detail: 'Handoff draft needs review' })
    ])
  }),
  Object.freeze({
    visitKey: 'demo-visit-b',
    score: 62,
    color: 'red',
    label: 'Red readiness',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 58, color: 'red', detail: 'Outside summary source label missing' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 64, color: 'red', detail: 'TCM coverage label requires staff review' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 66, color: 'yellow', detail: 'Follow-up quality context pending' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 70, color: 'yellow', detail: 'Transition questionnaire draft only' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 52, color: 'red', detail: 'Chart-review packet incomplete' })
    ])
  }),
  Object.freeze({
    visitKey: 'demo-visit-c',
    score: 91,
    color: 'green',
    label: 'Green readiness',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 92, color: 'green', detail: 'RPM source labels ready' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 89, color: 'green', detail: 'Payer readiness label green' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 94, color: 'green', detail: 'Chronic-care quality context ready' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 90, color: 'green', detail: 'Digital intake ready' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 91, color: 'green', detail: 'Draft handoff ready for review' })
    ])
  }),
  Object.freeze({
    visitKey: 'demo-visit-d',
    score: 38,
    color: 'black',
    label: 'Black stop',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 34, color: 'black', detail: 'Record source review blocked' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 42, color: 'red', detail: 'Manual estimate label pending' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 40, color: 'red', detail: 'Quality gap unresolved' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 36, color: 'black', detail: 'Preventive form source label missing' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 38, color: 'black', detail: 'Human review required before lock' })
    ])
  }),
  Object.freeze({
    visitKey: 'demo-visit-e',
    score: 95,
    color: 'green',
    label: 'Green readiness',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 96, color: 'green', detail: 'Telehealth prep ready' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 94, color: 'green', detail: 'Telehealth payer label ready' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 92, color: 'green', detail: 'Preventive reminder label ready' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 96, color: 'green', detail: 'Digital intake ready' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 95, color: 'green', detail: 'Draft handoff ready' })
    ])
  }),
  Object.freeze({
    visitKey: 'demo-visit-f',
    score: 55,
    color: 'red',
    label: 'Red readiness',
    domains: Object.freeze([
      Object.freeze({ domainKey: 'clinical', label: 'Clinical prep', score: 54, color: 'red', detail: 'Recent source status unknown' }),
      Object.freeze({ domainKey: 'revenue', label: 'Revenue prep', score: 48, color: 'red', detail: 'Same-day estimate not prepared' }),
      Object.freeze({ domainKey: 'quality', label: 'Quality prep', score: 66, color: 'yellow', detail: 'Quality deferred label' }),
      Object.freeze({ domainKey: 'patient', label: 'Patient prep', score: 58, color: 'red', detail: 'Abbreviated form draft only' }),
      Object.freeze({ domainKey: 'np', label: 'NP readiness', score: 50, color: 'red', detail: 'Huddle exception required' })
    ])
  })
]);
