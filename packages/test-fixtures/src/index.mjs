import {
  backlogItems,
  contracts,
  getModule,
  getTestsForModule,
  modulesById,
  testReferences
} from '../../contracts/src/index.mjs';

const fixtureSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  performsAuthorization: false,
  performsValidation: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  emitsEvents: false,
  sendsPatientCommunications: false
});

export const referenceClinicFixtureFieldAllowlist = Object.freeze({
  specGapId: 'SPEC_GAP-0069',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'metadata_only_field_allowlist',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0069-reference-clinic-fixture-field-allowlist.md'
  ]),
  allowedReferenceClinicFields: Object.freeze([
    'fixtureKey',
    'label',
    'moduleIds',
    'defaultSlotMinutes',
    'careModel',
    'personnel role labels',
    'autonomyStatus',
    'chartReviewRequired',
    'sourceTrace',
    'safety'
  ]),
  forbiddenFields: Object.freeze([
    'address',
    'dateOfBirth',
    'dob',
    'email',
    'firstName',
    'lastName',
    'mrn',
    'patientName',
    'phone',
    'ssn',
    'externalId',
    'authorizationNumber',
    'clinicalText',
    'billingText'
  ]),
  createsPatientFixtures: false,
  seedsDatabases: false,
  persistsFixtures: false,
  productBehaviorImplemented: false
});

const sourceRefs = Object.freeze({
  governingArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-order.md',
    'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md',
    'docs/specs/v6_1/AURA_ClinicOS_Codex_Backlog_v6_1.json',
    'docs/specs/v6_1/AURA_ClinicOS_Test_Plan_v6_1.json',
    'docs/specs/v6_1/AURA_ClinicOS_Module_Registry_v6_1.json'
  ]),
  moduleIds: Object.freeze(['M00', 'M03', 'M06', 'M07', 'M17', 'M32', 'M34']),
  backlogIds: Object.freeze(['M00-E2', 'M00-E4', 'M03-E4', 'M06-E4', 'M17-E2', 'M32-E1', 'M34-E1', 'M34-E2']),
  storyIds: Object.freeze([
    'M00-S05',
    'M00-S13',
    'M03-S16',
    'M06-S16',
    'M17-S05',
    'M32-S02',
    'M34-S04',
    'M34-S07'
  ]),
  fixtureKeys: Object.freeze([
    'reference_four_np_site',
    'medicare_advantage_value_based_payer',
    'supervised_np_chart_review',
    'patient_visit_readiness_graph'
  ])
});

export const syntheticFixtureSafety = fixtureSafety;

export const referenceClinic = Object.freeze({
  fixtureKey: 'reference_four_np_site',
  label: 'Synthetic reference four-NP primary care site',
  moduleIds: Object.freeze(['M00', 'M06', 'M17', 'M32', 'M34']),
  defaultSlotMinutes: 30,
  careModel: Object.freeze({
    npLed: true,
    primaryCareReferenceImplementation: true,
    medicareAdvantageValueBasedDefault: true,
    liveIntegrationEnabled: false
  }),
  personnel: Object.freeze({
    nursePractitioners: Object.freeze([
      Object.freeze({
        actorId: 'synthetic-np-owner',
        roleKey: 'autonomous-owner-np',
        autonomyStatus: 'autonomous',
        chartReviewRequired: false
      }),
      Object.freeze({
        actorId: 'synthetic-np-supervised-1',
        roleKey: 'non-autonomous-np',
        autonomyStatus: 'non_autonomous',
        chartReviewRequired: true
      }),
      Object.freeze({
        actorId: 'synthetic-np-supervised-2',
        roleKey: 'non-autonomous-np',
        autonomyStatus: 'non_autonomous',
        chartReviewRequired: true
      }),
      Object.freeze({
        actorId: 'synthetic-np-supervised-3',
        roleKey: 'non-autonomous-np',
        autonomyStatus: 'non_autonomous',
        chartReviewRequired: true
      })
    ]),
    medicalAssistants: Object.freeze([
      Object.freeze({ actorId: 'synthetic-ma-pod-1', assignedNpActorId: 'synthetic-np-owner' }),
      Object.freeze({ actorId: 'synthetic-ma-pod-2', assignedNpActorId: 'synthetic-np-supervised-1' }),
      Object.freeze({ actorId: 'synthetic-ma-pod-3', assignedNpActorId: 'synthetic-np-supervised-2' }),
      Object.freeze({ actorId: 'synthetic-ma-pod-4', assignedNpActorId: 'synthetic-np-supervised-3' })
    ]),
    collaboratingPhysician: Object.freeze({
      actorId: 'synthetic-collaborating-physician',
      reviewScope: 'chart-review-only-unless-configured'
    }),
    medicalDirector: Object.freeze({
      actorId: 'synthetic-medical-director',
      governanceScope: 'clinical-protocol-governance-quality-escalation-scope-policy'
    })
  }),
  sourceTrace: Object.freeze({
    moduleIds: Object.freeze(['M00', 'M06', 'M17', 'M32', 'M34']),
    backlogIds: Object.freeze(['M00-E2', 'M17-E2', 'M32-E1', 'M34-E1']),
    storyIds: Object.freeze(['M00-S05', 'M17-S05', 'M32-S02', 'M34-S04']),
    testFixtureKeys: Object.freeze(['reference_four_np_site', 'supervised_np_chart_review'])
  }),
  safety: fixtureSafety
});

export const syntheticPayerFixtures = Object.freeze([
  Object.freeze({
    fixtureKey: 'medicare_advantage_value_based_payer',
    label: 'Synthetic Medicare Advantage/value-based payer metadata',
    moduleIds: Object.freeze(['M00', 'M06', 'M11', 'M12', 'M15', 'M21', 'M33']),
    liveEligibilityEnabled: false,
    liveClaimsEnabled: false,
    finalBillingDecisionAllowed: false,
    sourceTrace: Object.freeze({
      backlogIds: Object.freeze(['M00-E2', 'M06-E4', 'M34-E1']),
      storyIds: Object.freeze(['M00-S05', 'M06-S16', 'M34-S04']),
      testFixtureKeys: Object.freeze(['medicare_advantage_value_based_payer'])
    })
  })
]);

const scenarioDefinitions = [
  {
    scenarioId: 'awv-ippe-readiness',
    label: 'Synthetic AWV/IPPE readiness scenario',
    visitFamily: 'AWV/IPPE',
    fixturePatientId: 'synthetic-patient-awvid-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M30', 'M34'],
    requiredSourceBacklogIds: ['M00-E4', 'M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M00-S13', 'M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-readiness-score-computed-in-fixture-package']
  },
  {
    scenarioId: 'tcm-transition-readiness',
    label: 'Synthetic TCM transition readiness scenario',
    visitFamily: 'TCM',
    fixturePatientId: 'synthetic-patient-tcmid-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M09', 'M15', 'M34'],
    requiredSourceBacklogIds: ['M00-E4', 'M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M00-S13', 'M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-tcm-eligibility-computed-in-fixture-package']
  },
  {
    scenarioId: 'chronic-follow-up-readiness',
    label: 'Synthetic chronic follow-up readiness scenario',
    visitFamily: 'chronic_follow_up',
    fixturePatientId: 'synthetic-patient-chronic-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M13', 'M34'],
    requiredSourceBacklogIds: ['M00-E4', 'M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M00-S13', 'M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-clinical-risk-computed-in-fixture-package']
  },
  {
    scenarioId: 'telehealth-readiness',
    label: 'Synthetic telehealth readiness scenario',
    visitFamily: 'telehealth',
    fixturePatientId: 'synthetic-patient-telehealth-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M16', 'M27', 'M34'],
    requiredSourceBacklogIds: ['M00-E4', 'M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M00-S13', 'M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-telehealth-safety-decision-in-fixture-package']
  },
  {
    scenarioId: 'respiratory-risk-direct-rooming',
    label: 'Synthetic respiratory-risk direct-rooming scenario',
    visitFamily: 'urgent_same_day',
    fixturePatientId: 'synthetic-patient-respiratory-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M14', 'M16', 'M34'],
    requiredSourceBacklogIds: ['M00-E4', 'M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M00-S13', 'M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-infection-control-routing-in-fixture-package']
  },
  {
    scenarioId: 'procedure-visit-readiness',
    label: 'Synthetic procedure visit readiness scenario',
    visitFamily: 'procedure',
    fixturePatientId: 'synthetic-patient-procedure-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M20', 'M30', 'M34'],
    requiredSourceBacklogIds: ['M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-procedure-safety-decision-in-fixture-package']
  },
  {
    scenarioId: 'rpm-setup-readiness',
    label: 'Synthetic RPM setup readiness scenario',
    visitFamily: 'RPM',
    fixturePatientId: 'synthetic-patient-rpmid-001',
    owningModuleIds: ['M03', 'M06', 'M07', 'M15', 'M27', 'M34'],
    requiredSourceBacklogIds: ['M03-E4', 'M06-E4', 'M34-E1'],
    requiredStoryIds: ['M03-S16', 'M06-S16', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-readiness-output-required', 'no-rpm-activation-decision-in-fixture-package']
  },
  {
    scenarioId: 'non-autonomous-np-chart-review',
    label: 'Synthetic non-autonomous NP chart-review scenario',
    visitFamily: 'chart_review',
    fixturePatientId: 'synthetic-patient-chartreview-001',
    owningModuleIds: ['M17', 'M32', 'M34'],
    requiredSourceBacklogIds: ['M17-E2', 'M32-E1', 'M34-E1'],
    requiredStoryIds: ['M17-S05', 'M32-S02', 'M34-S04'],
    expectedMetadataAssertions: ['source-linked-review-output-required', 'no-supervision-decision-in-fixture-package']
  },
  {
    scenarioId: 'auth-denial-review',
    label: 'Synthetic authorization-denial review scenario',
    visitFamily: 'authorization_review',
    fixturePatientId: 'synthetic-patient-auth-001',
    owningModuleIds: ['M12', 'M21', 'M34'],
    requiredSourceBacklogIds: ['M34-E1'],
    requiredStoryIds: ['M34-S04'],
    expectedMetadataAssertions: ['source-linked-review-output-required', 'no-payer-decision-in-fixture-package']
  },
  {
    scenarioId: 'dirty-room-block',
    label: 'Synthetic dirty-room block scenario',
    visitFamily: 'infection_control_room_state',
    fixturePatientId: 'synthetic-patient-roomstate-001',
    owningModuleIds: ['M02', 'M14', 'M20', 'M34'],
    requiredSourceBacklogIds: ['M34-E1'],
    requiredStoryIds: ['M34-S04'],
    expectedMetadataAssertions: ['source-linked-room-state-required', 'no-room-release-decision-in-fixture-package']
  }
];

export const syntheticScenarios = Object.freeze(
  scenarioDefinitions.map((scenario) =>
    Object.freeze({
      ...scenario,
      owningModuleIds: Object.freeze([...scenario.owningModuleIds]),
      requiredSourceBacklogIds: Object.freeze([...scenario.requiredSourceBacklogIds]),
      requiredStoryIds: Object.freeze([...scenario.requiredStoryIds]),
      expectedMetadataAssertions: Object.freeze([...scenario.expectedMetadataAssertions]),
      sourceTrace: Object.freeze({
        moduleIds: Object.freeze([...scenario.owningModuleIds]),
        backlogIds: Object.freeze([...scenario.requiredSourceBacklogIds]),
        storyIds: Object.freeze([...scenario.requiredStoryIds]),
        fixtureKeys: Object.freeze(['reference_four_np_site', 'patient_visit_readiness_graph'])
      }),
      safety: fixtureSafety
    })
  )
);

export const referenceClinicScenarioCatalog = Object.freeze({
  specGapId: 'SPEC_GAP-0070',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'static_synthetic_scenario_metadata_catalog',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0070-reference-clinic-scenario-catalog.md'
  ]),
  referenceModel: Object.freeze({
    nursePractitionerCount: referenceClinic.personnel.nursePractitioners.length,
    medicalAssistantCount: referenceClinic.personnel.medicalAssistants.length,
    defaultSlotMinutes: referenceClinic.defaultSlotMinutes,
    supervisedNpChartReviewQueue: true
  }),
  scenarioCount: syntheticScenarios.length,
  scenarios: Object.freeze(
    syntheticScenarios.map((scenario) =>
      Object.freeze({
        scenarioId: scenario.scenarioId,
        visitFamily: scenario.visitFamily,
        owningModuleIds: scenario.owningModuleIds,
        expectedMetadataAssertions: scenario.expectedMetadataAssertions,
        fixtureSubjectLabel: 'synthetic_subject_label_only',
        createsPatientRecord: false,
        persistsFixture: false,
        productBehaviorImplemented: false
      })
    )
  ),
  createsPatientFixtures: false,
  seedsDatabases: false,
  persistsFixtures: false,
  productBehaviorImplemented: false
});

export const syntheticFixturePrivacyHygieneGate = Object.freeze({
  specGapId: 'SPEC_GAP-0071',
  status: 'resolved',
  selectedOption: 'option-1',
  implementation: 'deterministic_privacy_hygiene_gate',
  sourceArtifacts: Object.freeze([
    'AGENTS.md',
    'docs/generated/build-ledger.md',
    'docs/spec-gaps/SPEC_GAP-0071-synthetic-fixture-privacy-hygiene-gate.md'
  ]),
  forbiddenFields: referenceClinicFixtureFieldAllowlist.forbiddenFields,
  forbiddenValueCategories: Object.freeze([
    'real names',
    'real identifiers',
    'PHI-like values',
    'clinical free text',
    'billing free text',
    'secrets',
    'tokens',
    'external IDs'
  ]),
  generatedSpecGapsRequired: 0,
  createsPatientFixtures: false,
  seedsDatabases: false,
  persistsFixtures: false,
  productBehaviorImplemented: false
});

export const syntheticFixtureCatalog = Object.freeze({
  sourceRefs,
  safety: fixtureSafety,
  referenceClinic,
  payerFixtures: syntheticPayerFixtures,
  scenarios: syntheticScenarios,
  fieldAllowlist: referenceClinicFixtureFieldAllowlist,
  scenarioCatalog: referenceClinicScenarioCatalog,
  privacyHygieneGate: syntheticFixturePrivacyHygieneGate
});

export const scenarioById = Object.freeze(
  Object.fromEntries(syntheticScenarios.map((scenario) => [scenario.scenarioId, scenario]))
);

export const scenariosByModule = Object.freeze(
  syntheticScenarios.reduce((accumulator, scenario) => {
    for (const moduleId of scenario.owningModuleIds) {
      accumulator[moduleId] ??= [];
      accumulator[moduleId].push(scenario);
    }
    return accumulator;
  }, {})
);

export function getSyntheticScenario(scenarioId) {
  return scenarioById[scenarioId];
}

export function getScenariosForModule(moduleId) {
  return Object.freeze([...(scenariosByModule[moduleId] ?? [])]);
}

export function getReferenceClinic() {
  return referenceClinic;
}

export function getFixtureTestReferences(moduleId) {
  return getTestsForModule(moduleId).filter((testRef) =>
    (testRef.fixtures ?? []).some((fixtureKey) => sourceRefs.fixtureKeys.includes(fixtureKey))
  );
}

export function getFixtureSourceHealth() {
  return Object.freeze({
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    productBehaviorImplemented: fixtureSafety.productBehaviorImplemented,
    referencedModuleCount: sourceRefs.moduleIds.filter((moduleId) => modulesById[moduleId]).length,
    referencedBacklogCount: sourceRefs.backlogIds.filter((backlogId) =>
      backlogItems.some((item) => item.backlogId === backlogId)
    ).length,
    referencedTestCount: testReferences.filter((testRef) =>
      (testRef.fixtures ?? []).some((fixtureKey) => sourceRefs.fixtureKeys.includes(fixtureKey))
    ).length
  });
}

export function validateSyntheticFixturePrivacyHygiene() {
  const forbiddenKeys = new Set(referenceClinicFixtureFieldAllowlist.forbiddenFields);
  const violations = [];

  function visit(value, path = '$') {
    if (!value || typeof value !== 'object') return;
    for (const [key, nestedValue] of Object.entries(value)) {
      if (forbiddenKeys.has(key)) {
        violations.push(path === '$' ? key : `${path}.${key}`);
      }
      visit(nestedValue, path === '$' ? key : `${path}.${key}`);
    }
  }

  visit(referenceClinic);
  visit(syntheticScenarios);
  visit(referenceClinicScenarioCatalog);

  return Object.freeze({
    ok: violations.length === 0 && contracts.sourceHealth.generatedSpecGaps === 0,
    specGapId: syntheticFixturePrivacyHygieneGate.specGapId,
    generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
    forbiddenKeyViolations: Object.freeze(violations),
    createsPatientFixtures: false,
    persistsFixtures: false,
    productBehaviorImplemented: false
  });
}

export function validateFixtureSourceTrace() {
  const missingModules = sourceRefs.moduleIds.filter((moduleId) => !getModule(moduleId));
  const missingBacklog = sourceRefs.backlogIds.filter(
    (backlogId) => !backlogItems.some((item) => item.backlogId === backlogId)
  );

  return Object.freeze({
    ok: missingModules.length === 0 && missingBacklog.length === 0,
    missingModules: Object.freeze(missingModules),
    missingBacklog: Object.freeze(missingBacklog)
  });
}

export default syntheticFixtureCatalog;
