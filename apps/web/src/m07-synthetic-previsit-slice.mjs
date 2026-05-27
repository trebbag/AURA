export const m07SyntheticPreVisitSliceSafety = Object.freeze({
  syntheticDataOnly: true,
  localSyntheticWorkflowImplemented: true,
  productUiRecoveryImplemented: true,
  traceabilityPrimarySurface: false,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsPatientLikeIdentifiers: false,
  callsApi: false,
  performsAuthorization: false,
  enforcesRbac: false,
  createsAuditRecords: false,
  persistsAuditRecords: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  consumesEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  performsInfectionControlDecisioning: false,
  performsAiBehavior: false
});

const sourceArtifacts = Object.freeze([
  'AGENTS.md',
  'docs/design-handoff/product-brief.md',
  'docs/design-handoff/route-map.md',
  'docs/design-handoff/screen-inventory.md',
  'docs/design-handoff/data-contracts.md',
  'docs/design-handoff/component-needs.md',
  'docs/design-handoff/figma-prompt.md',
  'docs/design-handoff/backend-boundaries.md',
  'docs/generated/build-ledger.md',
  'docs/generated/spec-index.md',
  'docs/spec-gaps/SPEC_GAP-0896-m07-synthetic-previsit-operational-slice.md',
  'docs/spec-gaps/SPEC_GAP-0897-web-build-runner-stabilization.md',
  'docs/spec-gaps/SPEC_GAP-0907-synthetic-handoff-contract.md',
  'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Route_Map_v6_1.json',
  'docs/specs/frontend_v6_1/AURA_ClinicOS_Frontend_Screen_Catalog_v6_1.json',
  'apps/web/src/previsit-shells.mjs'
]);

const bridgeSourceArtifacts = Object.freeze([
  ...sourceArtifacts,
  'docs/spec-gaps/SPEC_GAP-0906-m07-m16-m17-handoff-bridge-source-lock.md',
  'docs/spec-gaps/SPEC_GAP-0908-m16-final-handoff-readonly-bridge.md',
  'docs/spec-gaps/SPEC_GAP-0909-m17-source-linked-handoff-readonly-bridge.md',
  'docs/spec-gaps/SPEC_GAP-0917-handoff-bridge-no-runtime-side-effects.md',
  'docs/generated/spec-index.md#M07-S05',
  'docs/generated/spec-index.md#M16-S05',
  'docs/generated/spec-index.md#M17-S04'
]);

export const m07SyntheticPreVisitScreens = Object.freeze([
  Object.freeze({
    screenId: 'M07-S01',
    screenName: 'Pre-Visit Command Center',
    route: '/app/m07/pre-visit-command-center',
    role: 'command_center',
    primarySections: Object.freeze([
      'Synthetic schedule strip',
      'Readiness summary tiles',
      'Priority worklist',
      'Blocker panel',
      'Source trace panel',
      'Disabled action rail'
    ])
  }),
  Object.freeze({
    screenId: 'M07-S02',
    screenName: 'Day-before scrub board',
    route: '/app/m07/day-before-scrub-board',
    role: 'scrub_board',
    primarySections: Object.freeze([
      'Owner/status filter',
      'Grouped synthetic task board',
      'Selected task detail',
      'Source trace panel',
      'Disabled completion actions'
    ])
  }),
  Object.freeze({
    screenId: 'M07-S03',
    screenName: 'Huddle board',
    route: '/app/m07/huddle-board',
    role: 'huddle_board',
    primarySections: Object.freeze([
      'Morning huddle run list',
      'Synthetic exceptions by impact',
      'Owner timing panel',
      'Escalation notes',
      'Disabled huddle publication actions'
    ])
  }),
  Object.freeze({
    screenId: 'M07-S04',
    screenName: 'Readiness lock console',
    route: '/app/m07/readiness-lock-console',
    role: 'readiness_lock',
    primarySections: Object.freeze([
      'Readiness color review',
      'Blocker explanation',
      'Lock status panel',
      'Human review requirement',
      'Disabled lock/writeback actions'
    ])
  }),
  Object.freeze({
    screenId: 'M07-S05',
    screenName: 'NP handoff builder',
    route: '/app/m07/np-handoff-builder',
    role: 'handoff_builder',
    primarySections: Object.freeze([
      'Draft-only handoff preview',
      'Staff-completed preparation',
      'NP decisions needed',
      'Source-linked evidence labels',
      'Disabled publish/writeback actions'
    ])
  })
]);

export const m07SyntheticPreVisitScenario = Object.freeze({
  scenarioId: 'm07-synthetic-previsit-operational-slice',
  specGapId: 'SPEC_GAP-0896',
  moduleId: 'M07',
  moduleName: 'AURA PreVisit',
  siteLabel: 'Reference Site 01',
  clinicModelLabel: 'Synthetic four-NP primary care site',
  sourceArtifacts,
  runtimeBoundary: 'local_synthetic_browser_workflow_only',
  auditRef: 'not_persisted',
  permissionMode: 'metadata_only_not_enforced',
  routes: m07SyntheticPreVisitScreens,
  summaryMetrics: Object.freeze([
    Object.freeze({ metricId: 'tomorrow_visits', label: 'Tomorrow visits', value: 4, status: 'reference_site_fixture' }),
    Object.freeze({ metricId: 'thirty_minute_visits', label: '30-minute visits', value: 3, status: 'mostly_30_minute_template' }),
    Object.freeze({ metricId: 'open_prep_tasks', label: 'Open prep tasks', value: 9, status: 'needs_review' }),
    Object.freeze({ metricId: 'blocking_items', label: 'Blocking items', value: 3, status: 'human_review_required' }),
    Object.freeze({ metricId: 'draft_handoffs', label: 'Draft handoffs', value: 4, status: 'draft_only' })
  ]),
  clinicFixture: Object.freeze({
    siteLabel: 'Reference Site 01',
    clinicDayLabel: 'Tomorrow clinic day',
    modelLabel: '4 NPs / 4 MA pods / mostly 30-minute visits',
    marketFocusLabel: 'Medicare Advantage and value-based primary care',
    npPods: Object.freeze([
      Object.freeze({ npLabel: 'NP Owner', maLabel: 'MA Pod 1', supervisionLabel: 'autonomous_np_owner' }),
      Object.freeze({ npLabel: 'Supervised NP 1', maLabel: 'MA Pod 2', supervisionLabel: 'collaborating_physician_chart_review' }),
      Object.freeze({ npLabel: 'Supervised NP 2', maLabel: 'MA Pod 3', supervisionLabel: 'collaborating_physician_chart_review' }),
      Object.freeze({ npLabel: 'Supervised NP 3', maLabel: 'MA Pod 4', supervisionLabel: 'collaborating_physician_chart_review' })
    ])
  }),
  serviceMixLabels: Object.freeze([
    'AWV',
    'TCM',
    'chronic follow-up',
    'preventive + E/M',
    'care-management',
    'RPM',
    'labs',
    'vaccines',
    'telehealth',
    'urgent/same-day'
  ]),
  readinessDomains: Object.freeze([
    Object.freeze({ domainId: 'clinical_preparation', label: 'Clinical preparation metadata', status: 'readiness_yellow' }),
    Object.freeze({ domainId: 'revenue_preparation', label: 'Revenue preparation metadata', status: 'readiness_yellow' }),
    Object.freeze({ domainId: 'quality_preparation', label: 'Quality preparation metadata', status: 'readiness_green' }),
    Object.freeze({ domainId: 'patient_preparation', label: 'Patient preparation metadata', status: 'readiness_yellow' }),
    Object.freeze({ domainId: 'np_preparation', label: 'NP preparation metadata', status: 'readiness_red' })
  ]),
  visits: Object.freeze([
    Object.freeze({
      visitKey: 'synthetic-visit-a',
      visitLabel: 'Synthetic Visit A',
      fixturePatientLabel: 'Synthetic Patient A',
      ageBandLabel: 'Medicare age band',
      appointmentLengthLabel: '30 min',
      visitTypeLabel: 'AWV + vaccine readiness',
      ownerLabel: 'MA Pod 1',
      npLabel: 'NP Owner',
      supervisionLabel: 'autonomous_np_owner',
      timeWindowLabel: 'Morning block',
      readinessLabel: 'readiness_yellow',
      readinessScore: 78,
      blockerCount: 1,
      taskCount: 3,
      huddleRequired: true,
      lockStatus: 'human_review_required',
      scoreBreakdown: Object.freeze([
        Object.freeze({ domain: 'Clinical prep', score: 80, status: 'yellow', detail: 'source status review open' }),
        Object.freeze({ domain: 'Revenue prep', score: 74, status: 'yellow', detail: 'estimate label pending' }),
        Object.freeze({ domain: 'Quality prep', score: 88, status: 'green', detail: 'AWV and vaccine prompts ready' }),
        Object.freeze({ domain: 'Patient prep', score: 72, status: 'yellow', detail: 'digital forms reminder disabled' }),
        Object.freeze({ domain: 'NP prep', score: 76, status: 'yellow', detail: 'handoff draft needs review' })
      ]),
      sourceStatusLabel: 'EHR + payer + quality sources partially refreshed',
      payerAuthEstimateStatus: 'MA eligibility label ready / estimate review pending / no payer calls',
      qualityGapLabels: Object.freeze(['AWV readiness label', 'vaccine readiness label']),
      medicationIssueLabels: Object.freeze(['medication list source freshness review']),
      recordsStatusLabel: 'outside records not requested / source metadata only',
      careManagementOpportunityLabel: 'care-management screen: annual wellness planning only',
      infectionRoomingCaveatLabel: 'standard rooming caveat / no infection-control action',
      huddleExceptionLabel: 'Source-link verification needed before readiness lock',
      finalHandoffPreview: 'Draft handoff: wellness readiness, estimate review, source-link verification.'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-b',
      visitLabel: 'Synthetic Visit B',
      fixturePatientLabel: 'Synthetic Patient B',
      ageBandLabel: 'Medicare age band',
      appointmentLengthLabel: '40 min exception',
      visitTypeLabel: 'TCM + labs readiness',
      ownerLabel: 'MA Pod 2',
      npLabel: 'Supervised NP 1',
      supervisionLabel: 'collaborating_physician_chart_review',
      timeWindowLabel: 'Late morning block',
      readinessLabel: 'readiness_red',
      readinessScore: 54,
      blockerCount: 2,
      taskCount: 4,
      huddleRequired: true,
      lockStatus: 'blocked_by_open_items',
      scoreBreakdown: Object.freeze([
        Object.freeze({ domain: 'Clinical prep', score: 52, status: 'red', detail: 'records source not ready' }),
        Object.freeze({ domain: 'Revenue prep', score: 61, status: 'yellow', detail: 'TCM timing label needs review' }),
        Object.freeze({ domain: 'Quality prep', score: 70, status: 'yellow', detail: 'follow-up measure labels queued' }),
        Object.freeze({ domain: 'Patient prep', score: 48, status: 'red', detail: 'contact-prep task open' }),
        Object.freeze({ domain: 'NP prep', score: 42, status: 'red', detail: 'supervised NP chart-review status open' })
      ]),
      sourceStatusLabel: 'ADT/records labels stale / no live HIE call',
      payerAuthEstimateStatus: 'MA plan label present / authorization not evaluated / no estimate generation',
      qualityGapLabels: Object.freeze(['transition follow-up label', 'lab readiness label']),
      medicationIssueLabels: Object.freeze(['medication reconciliation review label only']),
      recordsStatusLabel: 'outside discharge source label requires staff review',
      careManagementOpportunityLabel: 'TCM continuity opportunity label / no enrollment',
      infectionRoomingCaveatLabel: 'rooming caveat: late source refresh may delay handoff',
      huddleExceptionLabel: 'Owner resolution gap blocks NP-ready state',
      finalHandoffPreview: 'Draft handoff: TCM readiness blocked by records and owner-resolution labels.'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-c',
      visitLabel: 'Synthetic Visit C',
      fixturePatientLabel: 'Synthetic Patient C',
      ageBandLabel: 'Medicare age band',
      appointmentLengthLabel: '30 min',
      visitTypeLabel: 'Chronic follow-up + RPM readiness',
      ownerLabel: 'MA Pod 3',
      npLabel: 'Supervised NP 2',
      supervisionLabel: 'collaborating_physician_chart_review',
      timeWindowLabel: 'Afternoon block',
      readinessLabel: 'readiness_green',
      readinessScore: 91,
      blockerCount: 0,
      taskCount: 1,
      huddleRequired: false,
      lockStatus: 'ready_for_human_review',
      scoreBreakdown: Object.freeze([
        Object.freeze({ domain: 'Clinical prep', score: 92, status: 'green', detail: 'chronic follow-up labels ready' }),
        Object.freeze({ domain: 'Revenue prep', score: 88, status: 'green', detail: 'coverage label ready' }),
        Object.freeze({ domain: 'Quality prep', score: 94, status: 'green', detail: 'quality readiness labels ready' }),
        Object.freeze({ domain: 'Patient prep', score: 90, status: 'green', detail: 'prep tasks reviewed' }),
        Object.freeze({ domain: 'NP prep', score: 91, status: 'green', detail: 'handoff draft review ready' })
      ]),
      sourceStatusLabel: 'EHR + quality + RPM metadata labels current',
      payerAuthEstimateStatus: 'MA value-based attribution ready / no payer transaction',
      qualityGapLabels: Object.freeze(['chronic follow-up readiness label', 'RPM signal review label']),
      medicationIssueLabels: Object.freeze(['no medication text / source freshness ready']),
      recordsStatusLabel: 'records labels current / no document summary',
      careManagementOpportunityLabel: 'RPM review opportunity label / no device assignment',
      infectionRoomingCaveatLabel: 'standard rooming caveat / no room assignment',
      huddleExceptionLabel: 'No huddle exception; human review still required before lock',
      finalHandoffPreview: 'Draft handoff: chronic follow-up readiness with RPM source labels.'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-d',
      visitLabel: 'Synthetic Visit D',
      fixturePatientLabel: 'Synthetic Patient D',
      ageBandLabel: 'Medicare age band',
      appointmentLengthLabel: '30 min',
      visitTypeLabel: 'Preventive + E/M telehealth urgent/same-day readiness',
      ownerLabel: 'MA Pod 4',
      npLabel: 'Supervised NP 3',
      supervisionLabel: 'collaborating_physician_chart_review',
      timeWindowLabel: 'Afternoon block',
      readinessLabel: 'readiness_black',
      readinessScore: 32,
      blockerCount: 1,
      taskCount: 2,
      huddleRequired: true,
      lockStatus: 'blocked_by_safety_review',
      scoreBreakdown: Object.freeze([
        Object.freeze({ domain: 'Clinical prep', score: 38, status: 'red', detail: 'urgent/same-day review label open' }),
        Object.freeze({ domain: 'Revenue prep', score: 45, status: 'red', detail: 'payer/auth label not ready' }),
        Object.freeze({ domain: 'Quality prep', score: 40, status: 'red', detail: 'preventive gap label open' }),
        Object.freeze({ domain: 'Patient prep', score: 28, status: 'black', detail: 'telehealth readiness caveat open' }),
        Object.freeze({ domain: 'NP prep', score: 30, status: 'black', detail: 'safety review required' })
      ]),
      sourceStatusLabel: 'telehealth + rooming caveat labels require review',
      payerAuthEstimateStatus: 'auth status not evaluated / estimate not generated',
      qualityGapLabels: Object.freeze(['preventive readiness label', 'urgent/same-day review label']),
      medicationIssueLabels: Object.freeze(['medication source caveat label only']),
      recordsStatusLabel: 'records status requires staff review / no ADT ingestion',
      careManagementOpportunityLabel: 'care-management opportunity not activated',
      infectionRoomingCaveatLabel: 'telehealth safety caveat blocks readiness lock',
      huddleExceptionLabel: 'Safety-boundary label prevents readiness lock',
      finalHandoffPreview: 'Draft handoff: telehealth urgent/same-day readiness remains blocked.'
    })
  ]),
  tasks: Object.freeze([
    Object.freeze({
      taskKey: 'synthetic-task-a',
      visitKey: 'synthetic-visit-a',
      taskLabel: 'Confirm source links for readiness packet',
      ownerLabel: 'MA Pod 1',
      status: 'needs_review',
      priorityLabel: 'high',
      dueWindowLabel: 'Before huddle',
      readinessLabel: 'readiness_yellow',
      sourceRef: 'M07_ui_core_behavior',
      disabledAction: 'complete task disabled until audit/RBAC/writeback policy exists'
    }),
    Object.freeze({
      taskKey: 'synthetic-task-b',
      visitKey: 'synthetic-visit-b',
      taskLabel: 'Resolve transition-readiness ownership gap',
      ownerLabel: 'MA Pod 2',
      status: 'blocked',
      priorityLabel: 'critical',
      dueWindowLabel: 'Before NP entry',
      readinessLabel: 'readiness_red',
      sourceRef: 'M07_safety_boundary',
      disabledAction: 'escalation disabled until workflow routing is authorized'
    }),
    Object.freeze({
      taskKey: 'synthetic-task-c',
      visitKey: 'synthetic-visit-b',
      taskLabel: 'Add huddle exception note label',
      ownerLabel: 'NP Owner',
      status: 'human_review_required',
      priorityLabel: 'high',
      dueWindowLabel: 'Morning huddle',
      readinessLabel: 'readiness_red',
      sourceRef: 'M07_huddle_metadata',
      disabledAction: 'huddle publish disabled until audit persistence is authorized'
    }),
    Object.freeze({
      taskKey: 'synthetic-task-d',
      visitKey: 'synthetic-visit-c',
      taskLabel: 'Verify quality-prep metadata label',
      ownerLabel: 'MA Pod 3',
      status: 'source_metadata_only',
      priorityLabel: 'standard',
      dueWindowLabel: 'Before visit start',
      readinessLabel: 'readiness_green',
      sourceRef: 'M07_quality_metadata',
      disabledAction: 'writeback disabled'
    }),
    Object.freeze({
      taskKey: 'synthetic-task-e',
      visitKey: 'synthetic-visit-d',
      taskLabel: 'Review telehealth safety boundary label',
      ownerLabel: 'Supervised NP 3',
      status: 'blocked',
      priorityLabel: 'critical',
      dueWindowLabel: 'Before rooming',
      readinessLabel: 'readiness_black',
      sourceRef: 'M07_telehealth_boundary',
      disabledAction: 'safety clearance disabled until human review policy exists'
    })
  ]),
  huddleItems: Object.freeze([
    Object.freeze({
      huddleKey: 'synthetic-huddle-a',
      visitKey: 'synthetic-visit-a',
      impactLabel: 'prep_gap',
      ownerLabel: 'MA Pod 1',
      timingLabel: 'discuss early',
      huddleText: 'Source-link verification needed before readiness lock.',
      actionState: 'local_demo_state_only'
    }),
    Object.freeze({
      huddleKey: 'synthetic-huddle-b',
      visitKey: 'synthetic-visit-b',
      impactLabel: 'np_blocker',
      ownerLabel: 'NP Owner',
      timingLabel: 'discuss first',
      huddleText: 'Owner resolution gap blocks NP-ready state.',
      actionState: 'local_demo_state_only'
    }),
    Object.freeze({
      huddleKey: 'synthetic-huddle-c',
      visitKey: 'synthetic-visit-d',
      impactLabel: 'safety_review',
      ownerLabel: 'Supervised NP 3',
      timingLabel: 'requires human review',
      huddleText: 'Safety-boundary label prevents readiness lock.',
      actionState: 'local_demo_state_only'
    })
  ]),
  readinessLocks: Object.freeze([
    Object.freeze({
      visitKey: 'synthetic-visit-a',
      lockLabel: 'yellow lock preview',
      finalLockAllowed: false,
      blockedReasonLabel: 'source_link_review_required'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-b',
      lockLabel: 'red lock preview',
      finalLockAllowed: false,
      blockedReasonLabel: 'owner_resolution_gap'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-c',
      lockLabel: 'green human-review preview',
      finalLockAllowed: false,
      blockedReasonLabel: 'runtime_lock_not_authorized'
    }),
    Object.freeze({
      visitKey: 'synthetic-visit-d',
      lockLabel: 'black stop preview',
      finalLockAllowed: false,
      blockedReasonLabel: 'safety_review_required'
    })
  ]),
  draftHandoffSections: Object.freeze([
    Object.freeze({
      sectionId: 'staff_completed_preparation',
      title: 'Staff-completed preparation',
      rows: Object.freeze([
        'Synthetic readiness packet assembled',
        'Source-link labels reviewed',
        'Open ownership gaps highlighted'
      ])
    }),
    Object.freeze({
      sectionId: 'np_decisions_needed',
      title: 'NP decisions needed',
      rows: Object.freeze([
        'Review unresolved owner gap label',
        'Review safety-boundary label',
        'Confirm readiness state before any future writeback'
      ])
    }),
    Object.freeze({
      sectionId: 'not_included',
      title: 'Not included in this synthetic slice',
      rows: Object.freeze([
        'No diagnosis text',
        'No medication text',
        'No billing text',
        'No AI-generated handoff content',
        'No patient communication'
      ])
    })
  ]),
  disabledActionLabels: Object.freeze([
    'Complete task disabled',
    'Assign owner disabled',
    'Escalate disabled',
    'Readiness lock disabled',
    'Publish handoff disabled',
    'Writeback disabled',
    'Audit persistence disabled',
    'Patient message disabled'
  ]),
  safety: m07SyntheticPreVisitSliceSafety
});

export const m07SyntheticPreVisitStatePack = Object.freeze([
  Object.freeze({
    stateKey: 'loading',
    label: 'Loading source labels',
    screenBehavior: 'Show skeleton rows for synthetic schedule, queue, source trace, and disabled controls only.'
  }),
  Object.freeze({
    stateKey: 'empty',
    label: 'No synthetic rows match',
    screenBehavior: 'Explain that local filters returned no synthetic prep rows and offer clear-filter only.'
  }),
  Object.freeze({
    stateKey: 'error',
    label: 'Safe degraded error',
    screenBehavior: 'Show PHI-safe error labels without raw payloads, clinical text, billing text, or identifiers.'
  }),
  Object.freeze({
    stateKey: 'offline-degraded',
    label: 'Offline degraded',
    screenBehavior: 'Keep source-backed synthetic context visible and block every high-risk action.'
  }),
  Object.freeze({
    stateKey: 'permission-denied',
    label: 'Permission metadata only',
    screenBehavior: 'Show role/permission categories as metadata only; do not enforce RBAC or reveal sensitive values.'
  }),
  Object.freeze({
    stateKey: 'human-review-required',
    label: 'Human review required',
    screenBehavior: 'Show why lock, publish, handoff, writeback, audit, and routing remain disabled.'
  })
]);

export const m07SyntheticPreVisitHandoffPreview = Object.freeze({
  handoffId: 'synthetic-handoff-preview',
  sourceModuleId: 'M07',
  sourceScreenId: 'M07-S05',
  sourceRoute: '/app/m07/np-handoff-builder',
  auditRef: m07SyntheticPreVisitScenario.auditRef,
  statusLabel: 'draft_only_not_persisted',
  sourceArtifacts: bridgeSourceArtifacts,
  visitSummaries: Object.freeze(
    m07SyntheticPreVisitScenario.visits.map((visit) =>
      Object.freeze({
        visitKey: visit.visitKey,
        visitLabel: visit.visitLabel,
        visitTypeLabel: visit.visitTypeLabel,
        ownerLabel: visit.ownerLabel,
        npLabel: visit.npLabel,
        readinessLabel: visit.readinessLabel,
        lockStatus: visit.lockStatus,
        blockerCount: visit.blockerCount,
        taskCount: visit.taskCount,
        handoffStatus: 'draft_only',
        reviewRequirement: visit.blockerCount > 0 ? 'human_review_required' : 'human_review_before_any_future_writeback'
      })
    )
  ),
  staffCompletedPreparation: Object.freeze([
    'Synthetic readiness packet assembled',
    'Source-link labels reviewed',
    'Staff prep status grouped by owner role label',
    'Open ownership and safety-boundary labels highlighted'
  ]),
  npDecisionsNeeded: Object.freeze([
    'Review unresolved owner gap label',
    'Review readiness lock status label',
    'Confirm source-linked handoff before any future writeback',
    'Retain human review for all clinical, billing, and safety-impacting decisions'
  ]),
  bridgeSections: Object.freeze([
    Object.freeze({
      sectionId: 'handoff_readiness_snapshot',
      title: 'Handoff readiness snapshot',
      rows: Object.freeze(['readiness_yellow: source-link review', 'readiness_red: owner gap', 'readiness_black: safety review'])
    }),
    Object.freeze({
      sectionId: 'staff_completed_preparation',
      title: 'Staff-completed preparation',
      rows: Object.freeze(['Synthetic readiness packet assembled', 'Source-link labels reviewed', 'Open ownership gaps highlighted'])
    }),
    Object.freeze({
      sectionId: 'np_decisions_needed',
      title: 'NP decisions needed',
      rows: Object.freeze(['Review blocker labels', 'Review source trace labels', 'Confirm human review before any future action'])
    })
  ]),
  forbiddenRuntimeActions: Object.freeze([
    'acknowledge handoff disabled',
    'finalize handoff disabled',
    'route to NP disabled',
    'writeback disabled',
    'patient message disabled',
    'audit write disabled',
    'event emission disabled',
    'workflow routing disabled'
  ])
});

export const m07M16M17SyntheticHandoffBridge = Object.freeze({
  bridgeId: 'm07-m16-m17-synthetic-handoff-bridge',
  specGapRange: 'SPEC_GAP-0906-through-SPEC_GAP-0926',
  sourceScreens: Object.freeze([
    Object.freeze({ moduleId: 'M07', screenId: 'M07-S05', route: '/app/m07/np-handoff-builder', bridgeRole: 'draft_source' }),
    Object.freeze({ moduleId: 'M16', screenId: 'M16-S05', route: '/app/m16/final-handoff-screen', bridgeRole: 'rooming_readonly_receiver' }),
    Object.freeze({ moduleId: 'M17', screenId: 'M17-S04', route: '/app/m17/source-linked-handoff-viewer', bridgeRole: 'np_readonly_viewer' })
  ]),
  statePack: m07SyntheticPreVisitStatePack,
  handoffPreview: m07SyntheticPreVisitHandoffPreview,
  localNavigation: Object.freeze({
    visitSelection: 'local_demo_state_only',
    persistsSelection: false,
    resetsOnRefresh: true,
    routesWorkflow: false
  }),
  safety: m07SyntheticPreVisitSliceSafety
});

const forbiddenSubstrings = Object.freeze([
  'patientName',
  'firstName',
  'lastName',
  'mrn',
  'dateOfBirth',
  'dob',
  'ssn',
  'phone',
  'email',
  'address',
  'externalId',
  'payerId',
  'memberId',
  'claimId',
  'diagnosisText',
  'medicationText',
  'billingText',
  'clinicalText',
  'aiOutput',
  'payloadSnippet',
  'secret',
  'token'
]);

export function getM07SyntheticPreVisitScreen(screenId) {
  return m07SyntheticPreVisitScreens.find((screen) => screen.screenId === screenId);
}

export function getM07SyntheticPreVisitTasksForVisit(visitKey) {
  return Object.freeze(m07SyntheticPreVisitScenario.tasks.filter((task) => task.visitKey === visitKey));
}

export function buildM07SyntheticPreVisitReport() {
  const scenarioJson = JSON.stringify(m07SyntheticPreVisitScenario);
  const forbiddenMatches = forbiddenSubstrings.filter((substring) => scenarioJson.toLowerCase().includes(substring.toLowerCase()));
  const routeCount = m07SyntheticPreVisitScenario.routes.length;
  const allLocksBlocked = m07SyntheticPreVisitScenario.readinessLocks.every((lock) => lock.finalLockAllowed === false);
  const disabledActionCount = m07SyntheticPreVisitScenario.disabledActionLabels.length;

  return Object.freeze({
    specGapId: m07SyntheticPreVisitScenario.specGapId,
    moduleId: m07SyntheticPreVisitScenario.moduleId,
    routeCount,
    visitCount: m07SyntheticPreVisitScenario.visits.length,
    taskCount: m07SyntheticPreVisitScenario.tasks.length,
    huddleItemCount: m07SyntheticPreVisitScenario.huddleItems.length,
    draftHandoffSectionCount: m07SyntheticPreVisitScenario.draftHandoffSections.length,
    statePackCount: m07SyntheticPreVisitStatePack.length,
    disabledActionCount,
    allLocksBlocked,
    productUiRecoveryImplemented: m07SyntheticPreVisitSliceSafety.productUiRecoveryImplemented,
    traceabilityPrimarySurface: m07SyntheticPreVisitSliceSafety.traceabilityPrimarySurface,
    serviceMixCount: m07SyntheticPreVisitScenario.serviceMixLabels.length,
    hasReadinessScoreBreakdown: m07SyntheticPreVisitScenario.visits.every((visit) => Array.isArray(visit.scoreBreakdown) && visit.scoreBreakdown.length >= 5),
    forbiddenMatches: Object.freeze(forbiddenMatches),
    productBehaviorImplemented: m07SyntheticPreVisitSliceSafety.productBehaviorImplemented,
    callsApi: m07SyntheticPreVisitSliceSafety.callsApi,
    emitsEvents: m07SyntheticPreVisitSliceSafety.emitsEvents,
    persistsAuditRecords: m07SyntheticPreVisitSliceSafety.persistsAuditRecords,
    performsWriteback: m07SyntheticPreVisitSliceSafety.performsWriteback,
    performsClinicalDecisioning: m07SyntheticPreVisitSliceSafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: m07SyntheticPreVisitSliceSafety.performsBillingCodingOrClaimActions,
    performsAiBehavior: m07SyntheticPreVisitSliceSafety.performsAiBehavior
  });
}

export function buildM07M16M17SyntheticHandoffBridgeReport() {
  const bridgeJson = JSON.stringify(m07M16M17SyntheticHandoffBridge);
  const forbiddenMatches = forbiddenSubstrings.filter((substring) => bridgeJson.toLowerCase().includes(substring.toLowerCase()));

  return Object.freeze({
    bridgeId: m07M16M17SyntheticHandoffBridge.bridgeId,
    sourceScreenCount: m07M16M17SyntheticHandoffBridge.sourceScreens.length,
    visitSummaryCount: m07SyntheticPreVisitHandoffPreview.visitSummaries.length,
    bridgeSectionCount: m07SyntheticPreVisitHandoffPreview.bridgeSections.length,
    statePackCount: m07M16M17SyntheticHandoffBridge.statePack.length,
    disabledRuntimeActionCount: m07SyntheticPreVisitHandoffPreview.forbiddenRuntimeActions.length,
    localSelectionPersists: m07M16M17SyntheticHandoffBridge.localNavigation.persistsSelection,
    localSelectionRoutesWorkflow: m07M16M17SyntheticHandoffBridge.localNavigation.routesWorkflow,
    forbiddenMatches: Object.freeze(forbiddenMatches),
    productBehaviorImplemented: m07SyntheticPreVisitSliceSafety.productBehaviorImplemented,
    callsApi: m07SyntheticPreVisitSliceSafety.callsApi,
    createsAuditRecords: m07SyntheticPreVisitSliceSafety.createsAuditRecords,
    persistsAuditRecords: m07SyntheticPreVisitSliceSafety.persistsAuditRecords,
    performsDatabaseAccess: m07SyntheticPreVisitSliceSafety.performsDatabaseAccess,
    emitsEvents: m07SyntheticPreVisitSliceSafety.emitsEvents,
    performsWorkflowRouting: m07SyntheticPreVisitSliceSafety.performsWorkflowRouting,
    performsWriteback: m07SyntheticPreVisitSliceSafety.performsWriteback,
    sendsPatientCommunications: m07SyntheticPreVisitSliceSafety.sendsPatientCommunications,
    performsClinicalDecisioning: m07SyntheticPreVisitSliceSafety.performsClinicalDecisioning,
    performsBillingCodingOrClaimActions: m07SyntheticPreVisitSliceSafety.performsBillingCodingOrClaimActions,
    performsInfectionControlDecisioning: m07SyntheticPreVisitSliceSafety.performsInfectionControlDecisioning,
    performsAiBehavior: m07SyntheticPreVisitSliceSafety.performsAiBehavior
  });
}

export function validateM07SyntheticPreVisitSlice() {
  const report = buildM07SyntheticPreVisitReport();
  const errors = [];

  if (report.routeCount !== 5) errors.push('M07 synthetic slice must cover exactly five M07 routes');
  if (report.visitCount < 4) errors.push('M07 synthetic slice must include at least four synthetic visits');
  if (report.taskCount < 5) errors.push('M07 synthetic slice must include visible synthetic prep tasks');
  if (report.huddleItemCount < 3) errors.push('M07 synthetic slice must include synthetic huddle items');
  if (report.draftHandoffSectionCount < 3) errors.push('M07 synthetic slice must include draft handoff sections');
  if (report.statePackCount < 6) errors.push('M07 synthetic slice must include static state coverage');
  if (report.disabledActionCount < 6) errors.push('M07 synthetic slice must keep high-risk actions visible and disabled');
  if (report.allLocksBlocked !== true) errors.push('M07 readiness locks must remain blocked from final execution');
  if (report.forbiddenMatches.length !== 0) errors.push(`M07 synthetic slice includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticPreVisitSliceSafety)) {
    if (key === 'syntheticDataOnly' || key === 'localSyntheticWorkflowImplemented' || key === 'productUiRecoveryImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'traceabilityPrimarySurface') {
      if (value !== false) errors.push(`${key} must remain false`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  if (report.productUiRecoveryImplemented !== true) errors.push('M07 product UI recovery must be explicitly implemented');
  if (report.traceabilityPrimarySurface !== false) errors.push('M07 traceability must not remain the primary surface');
  if (report.serviceMixCount < 10) errors.push('M07 product UI recovery must render the requested primary-care service mix labels');
  if (report.hasReadinessScoreBreakdown !== true) errors.push('M07 visits must expose readiness score breakdowns');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}

export function validateM07M16M17SyntheticHandoffBridge() {
  const report = buildM07M16M17SyntheticHandoffBridgeReport();
  const errors = [];

  if (report.sourceScreenCount !== 3) errors.push('Synthetic handoff bridge must lock exactly M07-S05, M16-S05, and M17-S04');
  if (report.visitSummaryCount !== 4) errors.push('Synthetic handoff bridge must reuse the four M07 synthetic visits');
  if (report.bridgeSectionCount < 3) errors.push('Synthetic handoff bridge must include source-linked handoff sections');
  if (report.statePackCount < 6) errors.push('Synthetic handoff bridge must include static state coverage');
  if (report.disabledRuntimeActionCount < 6) errors.push('Synthetic handoff bridge must keep runtime actions disabled');
  if (report.localSelectionPersists !== false) errors.push('Synthetic handoff bridge local selection must not persist');
  if (report.localSelectionRoutesWorkflow !== false) errors.push('Synthetic handoff bridge local selection must not route workflow');
  if (report.forbiddenMatches.length !== 0) errors.push(`Synthetic handoff bridge includes forbidden labels: ${report.forbiddenMatches.join(', ')}`);

  for (const [key, value] of Object.entries(m07SyntheticPreVisitSliceSafety)) {
    if (key === 'syntheticDataOnly' || key === 'localSyntheticWorkflowImplemented' || key === 'productUiRecoveryImplemented') {
      if (value !== true) errors.push(`${key} must remain true`);
    } else if (key === 'traceabilityPrimarySurface') {
      if (value !== false) errors.push(`${key} must remain false`);
    } else if (value !== false) {
      errors.push(`${key} must remain false`);
    }
  }

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}
