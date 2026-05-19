import {
  contracts,
  getRoute,
  getScreen
} from '../../contracts/src/index.mjs';
import {
  accessRuntimeRoutes,
  accessShellCatalog,
  adminStudioRuntimeRoutes,
  adminStudioShellCatalog,
  assetOpsRuntimeRoutes,
  assetOpsShellCatalog,
  authRuntimeRoutes,
  authShellCatalog,
  careOpsRuntimeRoutes,
  careOpsShellCatalog,
  chargeIntegrityRuntimeRoutes,
  chargeIntegrityShellCatalog,
  commandCenterRuntimeRoutes,
  commandCenterShellCatalog,
  copilotRuntimeRoutes,
  copilotShellCatalog,
  developerPlatformRuntimeRoutes,
  developerPlatformShellCatalog,
  flowRtlsRuntimeRoutes,
  flowRtlsShellCatalog,
  frontDeskRuntimeRoutes,
  frontDeskShellCatalog,
  infectionShieldRuntimeRoutes,
  infectionShieldShellCatalog,
  medicationSentinelRuntimeRoutes,
  medicationSentinelShellCatalog,
  npCockpitRuntimeRoutes,
  npCockpitShellCatalog,
  panelRuntimeRoutes,
  panelShellCatalog,
  patientConciergeRuntimeRoutes,
  patientConciergeShellCatalog,
  preVisitRuntimeRoutes,
  preVisitShellCatalog,
  qualityGuardRuntimeRoutes,
  qualityGuardShellCatalog,
  readinessGraphRuntimeRoutes,
  readinessGraphShellCatalog,
  recordsRuntimeRoutes,
  recordsShellCatalog,
  revCycleRuntimeRoutes,
  revCycleShellCatalog,
  roomingRuntimeRoutes,
  roomingShellCatalog,
  trustRuntimeRoutes,
  trustShellCatalog,
  validateAccessShellCatalog,
  validateAdminStudioShellCatalog,
  validateAssetOpsShellCatalog,
  validateAuthShellCatalog,
  validateCareOpsShellCatalog,
  validateChargeIntegrityShellCatalog,
  validateCommandCenterShellCatalog,
  validateCopilotShellCatalog,
  validateDeveloperPlatformShellCatalog,
  validateFlowRtlsShellCatalog,
  validateFrontDeskShellCatalog,
  validateInfectionShieldShellCatalog,
  validateMedicationSentinelShellCatalog,
  validateNpCockpitShellCatalog,
  validatePanelShellCatalog,
  validatePatientConciergeShellCatalog,
  validatePreVisitShellCatalog,
  validateQualityGuardShellCatalog,
  validateReadinessGraphShellCatalog,
  validateRecordsShellCatalog,
  validateRevCycleShellCatalog,
  validateRoomingShellCatalog,
  validateTrustShellCatalog,
  intelligenceRuntimeRoutes,
  intelligenceShellCatalog,
  validateIntelligenceShellCatalog,
  governRuntimeRoutes,
  governShellCatalog,
  validateGovernShellCatalog,
  integrateRuntimeRoutes,
  integrateShellCatalog,
  validateIntegrateShellCatalog,
  dataRuntimeRoutes,
  dataShellCatalog,
  validateDataShellCatalog,
  virtualCareRuntimeRoutes,
  virtualCareShellCatalog,
  validateVirtualCareShellCatalog,
  rulesStudioRuntimeRoutes,
  rulesStudioShellCatalog,
  validateRulesStudioShellCatalog,
  excellenceRuntimeRoutes,
  excellenceShellCatalog,
  validateExcellenceShellCatalog,
  playbookRuntimeRoutes,
  playbookShellCatalog,
  validatePlaybookShellCatalog,
  specialtyPackRuntimeRoutes,
  specialtyPackShellCatalog,
  validateSpecialtyPackShellCatalog,
  supervisionRuntimeRoutes,
  supervisionShellCatalog,
  validateSupervisionShellCatalog,
  valueBasedRuntimeRoutes,
  valueBasedShellCatalog,
  validateValueBasedShellCatalog,
  securityOpsRuntimeRoutes,
  securityOpsShellCatalog,
  validateSecurityOpsShellCatalog,
  validateWorkShellCatalog,
  workRuntimeRoutes,
  workShellCatalog
} from '../../../apps/web/src/index.mjs';

export const shellHarnessSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  performsAuthorization: false,
  enforcesRbac: false,
  performsValidation: false,
  callsApi: false,
  performsWorkflowRouting: false,
  performsDatabaseAccess: false,
  persistsAuditLog: false,
  performsWriteback: false,
  emitsEvents: false,
  sendsPatientCommunications: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false,
  implementsRuntimeBehavior: false
});

const moduleDefinitions = [
  {
    moduleId: 'M34',
    label: 'Developer Platform',
    catalog: developerPlatformShellCatalog,
    runtimeRoutes: developerPlatformRuntimeRoutes,
    validate: validateDeveloperPlatformShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze([
      'createsApiKeys',
      'storesSecrets',
      'exposesSecrets',
      'createsDeveloperSandboxes',
      'generatesFixturePatients',
      'replaysEvents',
      'executesCodexTasks'
    ])
  },
  {
    moduleId: 'M00',
    label: 'Admin Studio',
    catalog: adminStudioShellCatalog,
    runtimeRoutes: adminStudioRuntimeRoutes,
    validate: validateAdminStudioShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'createsTenants',
      'createsSites',
      'createsCarePods',
      'changesFeatureFlags',
      'publishesConfigurationProfiles',
      'approvesPolicyVersions'
    ])
  },
  {
    moduleId: 'M01',
    label: 'Trust',
    catalog: trustShellCatalog,
    runtimeRoutes: trustRuntimeRoutes,
    validate: validateTrustShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'performsAuthentication',
      'performsAuthorization',
      'enforcesRbac',
      'enforcesAbac',
      'evaluatesConsent',
      'opensBreakGlass'
    ])
  },
  {
    moduleId: 'M03',
    label: 'Readiness Graph',
    catalog: readinessGraphShellCatalog,
    runtimeRoutes: readinessGraphRuntimeRoutes,
    validate: validateReadinessGraphShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'createsVisitGraphs',
      'mutatesVisitGraphs',
      'calculatesReadinessScores',
      'createsBlockingIssues',
      'addsSourceLinks',
      'locksReadiness'
    ])
  },
  {
    moduleId: 'M04',
    label: 'Work',
    catalog: workShellCatalog,
    runtimeRoutes: workRuntimeRoutes,
    validate: validateWorkShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'createsTasks',
      'assignsTasks',
      'startsWorkflowRuns',
      'advancesWorkflowRuns',
      'emitsEvents',
      'consumesEvents',
      'replaysEvents',
      'persistsAuditLog'
    ])
  },
  {
    moduleId: 'M05',
    label: 'Panel',
    catalog: panelShellCatalog,
    runtimeRoutes: panelRuntimeRoutes,
    validate: validatePanelShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'performsPanelRiskScoring',
      'createsOutreachCandidates',
      'launchesOutreachCampaigns',
      'segmentsNoShowRisk',
      'schedulesPatients'
    ])
  },
  {
    moduleId: 'M06',
    label: 'Access',
    catalog: accessShellCatalog,
    runtimeRoutes: accessRuntimeRoutes,
    validate: validateAccessShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'classifiesVisitTypes',
      'runsCapacitySimulation',
      'scoresScheduleRisk',
      'reservesSlots',
      'booksAppointments'
    ])
  },
  {
    moduleId: 'M07',
    label: 'PreVisit',
    catalog: preVisitShellCatalog,
    runtimeRoutes: preVisitRuntimeRoutes,
    validate: validatePreVisitShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['performsWorkflowRouting', 'performsClinicalDecisioning', 'performsSupervisionDecisioning'])
  },
  {
    moduleId: 'M08',
    label: 'FrontDesk',
    catalog: frontDeskShellCatalog,
    runtimeRoutes: frontDeskRuntimeRoutes,
    validate: validateFrontDeskShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['performsIdentityVerification', 'performsEligibilityDecisioning', 'performsFinancialCounseling'])
  },
  {
    moduleId: 'M09',
    label: 'Records',
    catalog: recordsShellCatalog,
    runtimeRoutes: recordsRuntimeRoutes,
    validate: validateRecordsShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'requestsExternalRecords',
      'ingestsAdtEvents',
      'summarizesOutsideDocuments',
      'flagsUrgentResults',
      'callsHieNetworks'
    ])
  },
  {
    moduleId: 'M10',
    label: 'Medication Sentinel',
    catalog: medicationSentinelShellCatalog,
    runtimeRoutes: medicationSentinelRuntimeRoutes,
    validate: validateMedicationSentinelShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'performsMedicationReconciliation',
      'createsMedicationDiscrepancies',
      'detectsAdherenceRisk',
      'checksFormularyBarriers',
      'callsPharmacies'
    ])
  },
  {
    moduleId: 'M16',
    label: 'Rooming',
    catalog: roomingShellCatalog,
    runtimeRoutes: roomingRuntimeRoutes,
    validate: validateRoomingShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['recordsVitals', 'performsStandingOrders', 'finalizesHandoff'])
  },
  {
    moduleId: 'M17',
    label: 'NP Cockpit',
    catalog: npCockpitShellCatalog,
    runtimeRoutes: npCockpitRuntimeRoutes,
    validate: validateNpCockpitShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'performsNpDecisionSupport',
      'acknowledgesDecisionPrompts',
      'completesEncounterSupport',
      'routesSupervisionReviews',
      'completesChartReviews'
    ])
  },
  {
    moduleId: 'M18',
    label: 'Patient Concierge',
    catalog: patientConciergeShellCatalog,
    runtimeRoutes: patientConciergeRuntimeRoutes,
    validate: validatePatientConciergeShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'sendsPatientMessages',
      'processesPatientReplies',
      'launchesSmsWebCampaigns',
      'completesDigitalForms',
      'sendsFinancialMessages'
    ])
  },
  {
    moduleId: 'M19',
    label: 'Command Center',
    catalog: commandCenterShellCatalog,
    runtimeRoutes: commandCenterRuntimeRoutes,
    validate: validateCommandCenterShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'predictsDelays',
      'recommendsOptimization',
      'approvesInterventions',
      'changesFlowSequences',
      'runsAutopilotRecommendations'
    ])
  },
  {
    moduleId: 'M20',
    label: 'AssetOps',
    catalog: assetOpsShellCatalog,
    runtimeRoutes: assetOpsRuntimeRoutes,
    validate: validateAssetOpsShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'assignsAssets',
      'updatesParLevels',
      'routesEvsTurnover',
      'updatesCleaningStatus',
      'updatesInventoryLevels'
    ])
  },
  {
    moduleId: 'M11',
    label: 'RevCycle',
    catalog: revCycleShellCatalog,
    runtimeRoutes: revCycleRuntimeRoutes,
    validate: validateRevCycleShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['performsEligibilityChecks', 'generatesEstimates', 'collectsPayments', 'submitsClaims'])
  },
  {
    moduleId: 'M12',
    label: 'Auth',
    catalog: authShellCatalog,
    runtimeRoutes: authRuntimeRoutes,
    validate: validateAuthShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'evaluatesPayerRules',
      'submitsAuthorizations',
      'ingestsPayerDecisions',
      'routesReferrals',
      'checksMedicalNecessity',
      'callsPayerSystems'
    ])
  },
  {
    moduleId: 'M21',
    label: 'Charge Integrity',
    catalog: chargeIntegrityShellCatalog,
    runtimeRoutes: chargeIntegrityRuntimeRoutes,
    validate: validateChargeIntegrityShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'scoresClaimReadiness',
      'createsChargeCandidates',
      'createsDocumentationHolds',
      'performsCodingReview',
      'evaluatesRiskAdjustmentEvidence',
      'submitsClaims'
    ])
  },
  {
    moduleId: 'M13',
    label: 'QualityGuard',
    catalog: qualityGuardShellCatalog,
    runtimeRoutes: qualityGuardRuntimeRoutes,
    validate: validateQualityGuardShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['performsMeasureEvaluation', 'classifiesCareGaps', 'submitsQualityReports'])
  },
  {
    moduleId: 'M14',
    label: 'InfectionShield',
    catalog: infectionShieldShellCatalog,
    runtimeRoutes: infectionShieldRuntimeRoutes,
    validate: validateInfectionShieldShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['performsInfectionRiskScreening', 'performsDirectRoomingDecisioning', 'releasesRooms'])
  },
  {
    moduleId: 'M15',
    label: 'CareOps',
    catalog: careOpsShellCatalog,
    runtimeRoutes: careOpsRuntimeRoutes,
    validate: validateCareOpsShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(['detectsCareManagementEligibility', 'activatesCarePrograms', 'calculatesBillingReadiness'])
  },
  {
    moduleId: 'M02',
    label: 'Flow RTLS',
    catalog: flowRtlsShellCatalog,
    runtimeRoutes: flowRtlsRuntimeRoutes,
    validate: validateFlowRtlsShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'performsRtlsIngestion',
      'callsVendorRtlsAdapter',
      'callsAzureIotHub',
      'readsEdgeGateway',
      'normalizesLocationPings',
      'assignsRooms'
    ])
  },
  {
    moduleId: 'M23',
    label: 'Copilot',
    catalog: copilotShellCatalog,
    runtimeRoutes: copilotRuntimeRoutes,
    validate: validateCopilotShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze([
      'callsModelGateway',
      'callsAzureOpenAi',
      'performsRagRetrieval',
      'executesPrompts',
      'executesTools',
      'generatesAiOutput'
    ])
  },
  {
    moduleId: 'M22',
    label: 'Intelligence',
    catalog: intelligenceShellCatalog,
    runtimeRoutes: intelligenceRuntimeRoutes,
    validate: validateIntelligenceShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["computesAnalytics","refreshesMetrics","generatesInsights","runsForecasting","exportsDashboards","startsImprovementWorkflows"])
  },
  {
    moduleId: 'M24',
    label: 'Govern',
    catalog: governShellCatalog,
    runtimeRoutes: governRuntimeRoutes,
    validate: validateGovernShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["executesModelGovernance","mutatesModelRegistry","evaluatesBiasDrift","generatesEvidencePacks","makesRegulatoryConclusions","logsAiIncidents"])
  },
  {
    moduleId: 'M25',
    label: 'Integrate',
    catalog: integrateShellCatalog,
    runtimeRoutes: integrateRuntimeRoutes,
    validate: validateIntegrateShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["callsFhirApis","processesHl7Messages","processesX12Transactions","callsRtlsAdapters","replaysDeadLetters","performsEhrWriteback","usesCredentials"])
  },
  {
    moduleId: 'M26',
    label: 'Data',
    catalog: dataShellCatalog,
    runtimeRoutes: dataRuntimeRoutes,
    validate: validateDataShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["accessesDatabases","runsDataQualityJobs","mutatesKnowledgeGraph","updatesSearchIndexes","executesRetentionPolicies","loadsWarehouses"])
  },
  {
    moduleId: 'M27',
    label: 'VirtualCare',
    catalog: virtualCareShellCatalog,
    runtimeRoutes: virtualCareRuntimeRoutes,
    validate: validateVirtualCareShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["launchesTelehealth","completesVirtualRooming","ingestsRemoteReadings","assignsRemoteDevices","sendsPatientMessages","routesRemoteEscalations"])
  },
  {
    moduleId: 'M28',
    label: 'Rules Studio',
    catalog: rulesStudioShellCatalog,
    runtimeRoutes: rulesStudioRuntimeRoutes,
    validate: validateRulesStudioShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["executesRuleAuthoring","runsRuleSimulation","approvesRules","activatesRules","rollsBackRules","enforcesPolicies"])
  },
  {
    moduleId: 'M29',
    label: 'Excellence',
    catalog: excellenceShellCatalog,
    runtimeRoutes: excellenceRuntimeRoutes,
    validate: validateExcellenceShellCatalog,
    expectedRbacGrantCount: 19,
    expectedTestCount: 10,
    disabledBoundaryFlags: Object.freeze(["createsDefects","assignsRootCause","createsImprovementActions","assignsTraining","publishesPlaybooks","routesExcellenceWorkflows"])
  },
  {
    moduleId: 'M30',
    label: 'Primary Care Service Playbook',
    catalog: playbookShellCatalog,
    runtimeRoutes: playbookRuntimeRoutes,
    validate: validatePlaybookShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze(["executesPlaybooks","marksServiceReady","advancesServiceState","completesChecklists","calculatesBillingReadiness","createsServiceOpportunities"])
  },
  {
    moduleId: 'M31',
    label: 'Specialty Pack',
    catalog: specialtyPackShellCatalog,
    runtimeRoutes: specialtyPackRuntimeRoutes,
    validate: validateSpecialtyPackShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze(["installsSpecialtyPacks","enablesSpecialtyPacks","createsSpecialtyWorkflows","executesSpecialtyFixtures","activatesRuleBundles","deploysSpecialtyPacks"])
  },
  {
    moduleId: 'M32',
    label: 'Supervision',
    catalog: supervisionShellCatalog,
    runtimeRoutes: supervisionRuntimeRoutes,
    validate: validateSupervisionShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze(["makesSupervisionDecisions","routesChartReview","updatesCredentialing","updatesPayerEnrollment","enforcesScopePolicy","makesLegalConclusions"])
  },
  {
    moduleId: 'M33',
    label: 'Value-Based Contract',
    catalog: valueBasedShellCatalog,
    runtimeRoutes: valueBasedRuntimeRoutes,
    validate: validateValueBasedShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze(["importsContracts","updatesAttribution","performsRiskAdjustmentActions","closesQualityGaps","exportsPayerFiles","modelsIncentives"])
  },
  {
    moduleId: 'M35',
    label: 'Security Operations',
    catalog: securityOpsShellCatalog,
    runtimeRoutes: securityOpsRuntimeRoutes,
    validate: validateSecurityOpsShellCatalog,
    expectedRbacGrantCount: 0,
    expectedTestCount: 0,
    disabledBoundaryFlags: Object.freeze(["createsIncidents","activatesDowntime","runsBackups","runsRestores","routesVulnerabilities","rotatesSecrets","callsSiem"])
  }
];

export const shellHarnessModules = Object.freeze(
  moduleDefinitions.map((definition) =>
    Object.freeze({
      moduleId: definition.moduleId,
      label: definition.label,
      expectedScreenCount: 5,
      expectedRouteCount: 5,
      expectedRbacGrantCount: definition.expectedRbacGrantCount,
      expectedTestCount: definition.expectedTestCount,
      disabledBoundaryFlags: definition.disabledBoundaryFlags
    })
  )
);

export function getShellHarnessModule(moduleId) {
  return shellHarnessModules.find((module) => module.moduleId === moduleId);
}

function toModuleReport(definition) {
  const validation = definition.validate();
  const screens = definition.catalog.screens ?? [];
  const routes = definition.runtimeRoutes ?? [];
  const routeContractMismatches = routes
    .filter((runtimeRoute) => {
      const contractRoute = getRoute(runtimeRoute.route);
      return !contractRoute || contractRoute.moduleId !== definition.moduleId || contractRoute.screenId !== runtimeRoute.screenId;
    })
    .map((runtimeRoute) => runtimeRoute.route);
  const screenContractMismatches = screens
    .filter((shell) => {
      const contractScreen = getScreen(shell.screenId);
      return !contractScreen || contractScreen.moduleId !== definition.moduleId || contractScreen.route !== shell.route;
    })
    .map((shell) => shell.screenId);
  const enabledActions = screens
    .filter((shell) => shell.actionSurface?.allActionsDisabled !== true)
    .map((shell) => shell.screenId);
  const enabledRuntimeRoutes = routes
    .filter((runtimeRoute) => runtimeRoute.actionsEnabled !== false || runtimeRoute.productBehaviorImplemented !== false)
    .map((runtimeRoute) => runtimeRoute.route);
  const missingDisabledBoundaryFlags = definition.disabledBoundaryFlags.filter((flag) => definition.catalog.safety?.[flag] !== false);

  return Object.freeze({
    moduleId: definition.moduleId,
    label: definition.label,
    validationOk: validation.ok === true,
    generatedSpecGaps: validation.generatedSpecGaps,
    screenCount: screens.length,
    routeCount: routes.length,
    operationCount: definition.catalog.operations?.length ?? 0,
    eventCount: definition.catalog.events?.length ?? 0,
    databaseObjectCount: definition.catalog.databaseObjects?.length ?? 0,
    rbacGrantCount: definition.catalog.rbacGrants?.length ?? 0,
    expectedRbacGrantCount: definition.expectedRbacGrantCount,
    testCount: definition.catalog.tests?.length ?? 0,
    expectedTestCount: definition.expectedTestCount,
    routes: Object.freeze(routes.map((runtimeRoute) => runtimeRoute.route)),
    routeContractMismatches: Object.freeze(routeContractMismatches),
    screenContractMismatches: Object.freeze(screenContractMismatches),
    enabledActions: Object.freeze(enabledActions),
    enabledRuntimeRoutes: Object.freeze(enabledRuntimeRoutes),
    missingDisabledBoundaryFlags: Object.freeze(missingDisabledBoundaryFlags),
    productBehaviorImplemented: definition.catalog.safety?.productBehaviorImplemented === true
  });
}

export function buildShellHarnessReport() {
  const modules = Object.freeze(moduleDefinitions.map(toModuleReport));

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    expectedModuleCount: shellHarnessModules.length,
    expectedScreenCount: shellHarnessModules.length * 5,
    expectedRouteCount: shellHarnessModules.length * 5,
    modules,
    safety: shellHarnessSafety
  });
}

export function validateShellHarnessCoverage() {
  const report = buildShellHarnessReport();
  const modulesWithValidationFailures = report.modules.filter((module) => !module.validationOk).map((module) => module.moduleId);
  const modulesWithWrongScreenCount = report.modules.filter((module) => module.screenCount !== 5).map((module) => module.moduleId);
  const modulesWithWrongRouteCount = report.modules.filter((module) => module.routeCount !== 5).map((module) => module.moduleId);
  const modulesWithEnabledActions = report.modules.filter((module) => module.enabledActions.length > 0).map((module) => module.moduleId);
  const modulesWithEnabledRuntimeRoutes = report.modules
    .filter((module) => module.enabledRuntimeRoutes.length > 0)
    .map((module) => module.moduleId);
  const modulesWithContractMismatches = report.modules
    .filter((module) => module.routeContractMismatches.length > 0 || module.screenContractMismatches.length > 0)
    .map((module) => module.moduleId);
  const modulesWithMissingDisabledBoundaryFlags = report.modules
    .filter((module) => module.missingDisabledBoundaryFlags.length > 0)
    .map((module) => module.moduleId);
  const modulesWithProductBehavior = report.modules.filter((module) => module.productBehaviorImplemented).map((module) => module.moduleId);

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      shellHarnessSafety.productBehaviorImplemented === false &&
      modulesWithValidationFailures.length === 0 &&
      modulesWithWrongScreenCount.length === 0 &&
      modulesWithWrongRouteCount.length === 0 &&
      modulesWithEnabledActions.length === 0 &&
      modulesWithEnabledRuntimeRoutes.length === 0 &&
      modulesWithContractMismatches.length === 0 &&
      modulesWithMissingDisabledBoundaryFlags.length === 0 &&
      modulesWithProductBehavior.length === 0,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    modulesWithValidationFailures: Object.freeze(modulesWithValidationFailures),
    modulesWithWrongScreenCount: Object.freeze(modulesWithWrongScreenCount),
    modulesWithWrongRouteCount: Object.freeze(modulesWithWrongRouteCount),
    modulesWithEnabledActions: Object.freeze(modulesWithEnabledActions),
    modulesWithEnabledRuntimeRoutes: Object.freeze(modulesWithEnabledRuntimeRoutes),
    modulesWithContractMismatches: Object.freeze(modulesWithContractMismatches),
    modulesWithMissingDisabledBoundaryFlags: Object.freeze(modulesWithMissingDisabledBoundaryFlags),
    modulesWithProductBehavior: Object.freeze(modulesWithProductBehavior)
  });
}

export function buildStaticShellQaEvidenceReport() {
  const report = buildShellHarnessReport();
  const validation = validateShellHarnessCoverage();
  const routeCount = report.modules.reduce((count, moduleReport) => count + moduleReport.routeCount, 0);
  const screenCount = report.modules.reduce((count, moduleReport) => count + moduleReport.screenCount, 0);
  const operationReferenceCount = report.modules.reduce((count, moduleReport) => count + moduleReport.operationCount, 0);
  const eventReferenceCount = report.modules.reduce((count, moduleReport) => count + moduleReport.eventCount, 0);
  const databaseObjectReferenceCount = report.modules.reduce((count, moduleReport) => count + moduleReport.databaseObjectCount, 0);
  const rbacReferenceCount = report.modules.reduce((count, moduleReport) => count + moduleReport.rbacGrantCount, 0);
  const testReferenceCount = report.modules.reduce((count, moduleReport) => count + moduleReport.testCount, 0);

  return Object.freeze({
    sourceHealth: report.sourceHealth,
    specGapRange: Object.freeze(['SPEC_GAP-0241', 'SPEC_GAP-0250']),
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'static_shell_qa_evidence_only',
    moduleCount: report.modules.length,
    screenCount,
    routeCount,
    routeReachabilityMatrix: Object.freeze({
      routeCount,
      expectedRouteCount: report.expectedRouteCount,
      routeContractMismatchCount: validation.modulesWithContractMismatches.length,
      unknownRouteInferenceEnabled: false,
      routeHandlersImplemented: false
    }),
    sourceIdCoverageMatrix: Object.freeze({
      modulesWithWrongScreenCount: validation.modulesWithWrongScreenCount,
      modulesWithWrongRouteCount: validation.modulesWithWrongRouteCount,
      allModulesExposeSourceIds: validation.modulesWithWrongScreenCount.length === 0 && validation.modulesWithWrongRouteCount.length === 0
    }),
    disabledControlCoverage: Object.freeze({
      modulesWithEnabledActions: validation.modulesWithEnabledActions,
      modulesWithEnabledRuntimeRoutes: validation.modulesWithEnabledRuntimeRoutes,
      disabledControlsNonExecutable: validation.modulesWithEnabledActions.length === 0 && validation.modulesWithEnabledRuntimeRoutes.length === 0
    }),
    crosslinkCountReconciliation: Object.freeze({
      operationReferenceCount,
      eventReferenceCount,
      databaseObjectReferenceCount,
      rbacReferenceCount,
      testReferenceCount,
      backlogReferencesAreSourceMetadataOnly: true,
      fhirAndAiAgentReferencesAreSourceOptional: true
    }),
    accessibilityLabelMatrix: Object.freeze({
      deterministicSourceIdLabels: true,
      headingsAndLabelsEvidenceOnly: true,
      playwrightAccessibilityRuntimeImplemented: false
    }),
    keyboardNavigationPolicy: Object.freeze({
      keyboardReachabilityPolicyDefined: true,
      executesInteractiveWorkflow: false
    }),
    responsiveLayoutEvidence: Object.freeze({
      representativeViewportPolicyDefined: true,
      viewportRuntimeTelemetryImplemented: false
    }),
    unknownRouteSafety: Object.freeze({
      infersUnknownScreens: false,
      implementsUnknownRouteProductBehavior: false
    }),
    productBehaviorImplemented: false,
    safety: shellHarnessSafety
  });
}

export function validateStaticShellQaEvidence() {
  const report = buildStaticShellQaEvidenceReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.moduleCount !== 36) errors.push('static QA module count must remain 36');
  if (report.screenCount !== 180) errors.push('static QA screen count must remain 180');
  if (report.routeCount !== 180) errors.push('static QA route count must remain 180');
  if (report.routeReachabilityMatrix.routeContractMismatchCount !== 0) errors.push('static routes must match generated route contracts');
  if (report.routeReachabilityMatrix.routeHandlersImplemented !== false) errors.push('static QA must not implement route handlers');
  if (report.sourceIdCoverageMatrix.allModulesExposeSourceIds !== true) errors.push('all static shell modules must expose source IDs');
  if (report.disabledControlCoverage.disabledControlsNonExecutable !== true) errors.push('static shell controls must remain non-executable');
  if (report.unknownRouteSafety.infersUnknownScreens !== false) errors.push('unknown routes must not infer screens');
  if (report.productBehaviorImplemented !== false) errors.push('static shell QA evidence must not implement product behavior');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}

export function buildPostSpree277StaticShellQaReport() {
  const report = buildShellHarnessReport();
  const validation = validateShellHarnessCoverage();
  const staticQaEvidence = buildStaticShellQaEvidenceReport();
  const routeInventory = report.modules.flatMap((moduleReport) =>
    moduleReport.routes.map((routePath) =>
      Object.freeze({
        moduleId: moduleReport.moduleId,
        routePath,
        ownerLabel: moduleReport.label,
        staticShellOnly: true,
        routeHandlerImplemented: false,
        productBehaviorImplemented: false
      })
    )
  );
  const disabledActionTaxonomy = Object.freeze(
    Object.fromEntries(
      report.modules.map((moduleReport) => [
        moduleReport.moduleId,
        Object.freeze({
          disabledBoundaryFlagCount: moduleReport.missingDisabledBoundaryFlags.length === 0 ? getShellHarnessModule(moduleReport.moduleId)?.disabledBoundaryFlags.length ?? 0 : 0,
          enabledActions: moduleReport.enabledActions,
          enabledRuntimeRoutes: moduleReport.enabledRuntimeRoutes,
          nonExecutable: moduleReport.enabledActions.length === 0 && moduleReport.enabledRuntimeRoutes.length === 0
        })
      ])
    )
  );

  return Object.freeze({
    sourceHealth: report.sourceHealth,
    specGapRange: Object.freeze(['SPEC_GAP-0294', 'SPEC_GAP-0303']),
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'post_spree_277_static_shell_qa_depth_evidence',
    routeUrlInventory: Object.freeze({
      routeCount: routeInventory.length,
      expectedRouteCount: report.expectedRouteCount,
      routes: Object.freeze(routeInventory)
    }),
    routeParamPolicy: Object.freeze({
      dynamicSegment: '[screenSlug]',
      knownSlugSource: 'generated route map and shell catalogs',
      infersUnknownScreens: false,
      routeHandlersImplemented: false
    }),
    notFoundEvidence: Object.freeze({
      unknownRouteProductBehaviorImplemented: false,
      unknownRouteInferenceEnabled: false,
      safeDegradedModeOnly: true
    }),
    sourceReferenceRenderPolicy: Object.freeze({
      exposesModuleIds: true,
      exposesScreenIds: true,
      exposesRoutePaths: true,
      exposesSourceReferencesOnly: true,
      exposesPhiOrProductData: false
    }),
    disabledActionTaxonomy,
    disabledActionTestMatrix: Object.freeze({
      modulesWithEnabledActions: validation.modulesWithEnabledActions,
      modulesWithEnabledRuntimeRoutes: validation.modulesWithEnabledRuntimeRoutes,
      allDisabledActionsNonExecutable: validation.modulesWithEnabledActions.length === 0 && validation.modulesWithEnabledRuntimeRoutes.length === 0
    }),
    crosslinkRenderContract: Object.freeze({
      operationReferenceCount: staticQaEvidence.crosslinkCountReconciliation.operationReferenceCount,
      eventReferenceCount: staticQaEvidence.crosslinkCountReconciliation.eventReferenceCount,
      databaseObjectReferenceCount: staticQaEvidence.crosslinkCountReconciliation.databaseObjectReferenceCount,
      rbacReferenceCount: staticQaEvidence.crosslinkCountReconciliation.rbacReferenceCount,
      testReferenceCount: staticQaEvidence.crosslinkCountReconciliation.testReferenceCount,
      rendersReferencesOnly: true,
      callsHandlers: false
    }),
    accessibilityRegressionPack: Object.freeze({
      headingsAndLabelsEvidenceOnly: true,
      deterministicSourceIdLabels: true,
      modulesWithWrongScreenCount: validation.modulesWithWrongScreenCount,
      modulesWithWrongRouteCount: validation.modulesWithWrongRouteCount
    }),
    visualRegressionReadinessPolicy: Object.freeze({
      policyDefined: true,
      screenshotBaselinesGenerated: false,
      visualDiffRuntimeImplemented: false
    }),
    staticQaCheckpoint: Object.freeze({
      moduleCount: report.modules.length,
      screenCount: report.modules.reduce((count, moduleReport) => count + moduleReport.screenCount, 0),
      routeCount: routeInventory.length,
      validationOk: validation.ok
    }),
    productBehaviorImplemented: false,
    safety: shellHarnessSafety
  });
}

export function validatePostSpree277StaticShellQa() {
  const report = buildPostSpree277StaticShellQaReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.routeUrlInventory.routeCount !== 180) errors.push('route URL inventory must remain 180');
  if (report.routeParamPolicy.infersUnknownScreens !== false) errors.push('route params must not infer unknown screens');
  if (report.notFoundEvidence.unknownRouteInferenceEnabled !== false) errors.push('unknown route inference must remain disabled');
  if (report.sourceReferenceRenderPolicy.exposesPhiOrProductData !== false) errors.push('source references must not expose PHI or product data');
  if (report.disabledActionTestMatrix.allDisabledActionsNonExecutable !== true) errors.push('disabled actions must remain non-executable');
  if (report.crosslinkRenderContract.rendersReferencesOnly !== true) errors.push('crosslinks must render references only');
  if (report.visualRegressionReadinessPolicy.screenshotBaselinesGenerated !== false) errors.push('visual baselines must not be generated in this tranche');
  if (report.staticQaCheckpoint.validationOk !== true) errors.push('static QA checkpoint validation must pass');
  if (report.productBehaviorImplemented !== false) errors.push('post-Spree 277 static shell QA must not implement product behavior');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}

const reviewPackagingBatchManifest = Object.freeze([
  Object.freeze({
    batchId: 'generated-controls',
    label: 'Generated control artifacts',
    reviewRisk: 'medium',
    reviewFocus: 'Confirm generated docs remain operational controls, not product authority.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'spec-gaps',
    label: 'Resolved SPEC_GAP documents',
    reviewRisk: 'medium',
    reviewFocus: 'Confirm Option 1 boundaries and no runtime activation language drift.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'runtime-governance',
    label: 'Runtime-governance metadata',
    reviewRisk: 'high',
    reviewFocus: 'Confirm preview and readiness exports remain non-authoritative and side-effect-free.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'test-harness',
    label: 'Test-harness review evidence',
    reviewRisk: 'medium',
    reviewFocus: 'Confirm harness evidence proves disabled static shells and generated-control consistency only.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'static-shells',
    label: 'Static shell coverage',
    reviewRisk: 'high',
    reviewFocus: 'Confirm all shell routes remain static, source-detail-only, and disabled.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'ci-security',
    label: 'CI and security scaffolding',
    reviewRisk: 'medium',
    reviewFocus: 'Confirm workflows and security checks do not mutate GitHub settings or dependencies.',
    mayBeStagedLater: true,
    stagedNow: false
  }),
  Object.freeze({
    batchId: 'review-packaging',
    label: 'Review packaging metadata',
    reviewRisk: 'low',
    reviewFocus: 'Confirm review handoff material does not stage, commit, push, or open PRs.',
    mayBeStagedLater: true,
    stagedNow: false
  })
]);

const reviewPackagingCommands = Object.freeze([
  'pnpm spec:index --check',
  'pnpm contracts:check',
  'pnpm --filter @aura/runtime-governance lint',
  'pnpm --filter @aura/runtime-governance typecheck',
  'pnpm --filter @aura/runtime-governance test',
  'pnpm --filter @aura/runtime-governance build',
  'pnpm --filter @aura/test-harness lint',
  'pnpm --filter @aura/test-harness typecheck',
  'pnpm --filter @aura/test-harness test',
  'pnpm --filter @aura/test-harness build',
  'pnpm lint',
  'pnpm typecheck',
  'pnpm test',
  'pnpm ci:security',
  'NEXT_TELEMETRY_DISABLED=1 pnpm build',
  'git diff --check'
]);

export function buildPostSpree327ReviewPackagingHarnessReport() {
  const postSpree277QaReport = buildPostSpree277StaticShellQaReport();

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    specGapRange: Object.freeze(['SPEC_GAP-0336', 'SPEC_GAP-0365']),
    status: 'resolved',
    selectedOption: 'option-1',
    implementation: 'metadata_only_review_packaging_harness_evidence',
    dirtyWorktreeSnapshot: Object.freeze({
      observedShortStatusEntriesAtPlanning: 302,
      sourceCommand: 'git status --short | wc -l',
      sourceDate: '2026-05-19',
      acceptedReviewMaterial: true,
      destructiveCleanupPerformed: false,
      trackedSourceReverted: false,
      acceptedArtifactsDeleted: false
    }),
    reviewBatchManifest: reviewPackagingBatchManifest,
    acceptedUntrackedStagingMap: Object.freeze({
      mapsAcceptedUntrackedFilesForLaterStaging: true,
      stagesFilesNow: false,
      commitsFilesNow: false,
      pushesFilesNow: false,
      opensPullRequestsNow: false
    }),
    commandPack: reviewPackagingCommands,
    staticShellReviewPack: Object.freeze({
      moduleCount: postSpree277QaReport.staticQaCheckpoint.moduleCount,
      screenCount: postSpree277QaReport.staticQaCheckpoint.screenCount,
      routeCount: postSpree277QaReport.staticQaCheckpoint.routeCount,
      sourceDetailOnly: true,
      disabledStaticShellsOnly: true,
      productBehaviorImplemented: false
    }),
    generatedControlFreshness: Object.freeze({
      specIndexCheckRequired: true,
      contractsCheckRequired: true,
      generatedDocsAreProductAuthority: false,
      productBehaviorImplemented: false
    }),
    cachePolicy: Object.freeze({
      ignoredBuildCacheQuarantineAllowed: true,
      trackedCleanupAllowed: false,
      acceptedArtifactDeletionAllowed: false,
      destructiveResetAllowed: false
    }),
    guardrails: Object.freeze({
      stagesCommitsOrPushes: false,
      opensPullRequests: false,
      mutatesGitHubSettings: false,
      upgradesDependencies: false,
      splitsBranches: false,
      destructiveResetUsed: false,
      activatesRuntimeBehavior: false,
      productBehaviorImplemented: false
    }),
    productBehaviorImplemented: false,
    safety: shellHarnessSafety
  });
}

export function validatePostSpree327ReviewPackagingHarness() {
  const report = buildPostSpree327ReviewPackagingHarnessReport();
  const errors = [];

  if (report.sourceHealth.generatedSpecGaps !== 0) errors.push('generated spec gaps must remain zero');
  if (report.sourceHealth.productBehaviorImplemented !== false) errors.push('product behavior must remain disabled');
  if (report.reviewBatchManifest.length !== 7) errors.push('review packaging must expose seven review batches');
  if (report.acceptedUntrackedStagingMap.stagesFilesNow !== false) errors.push('review packaging must not stage files');
  if (report.acceptedUntrackedStagingMap.opensPullRequestsNow !== false) errors.push('review packaging must not open PRs');
  if (report.staticShellReviewPack.moduleCount !== 36) errors.push('static shell module count must remain 36');
  if (report.staticShellReviewPack.screenCount !== 180) errors.push('static shell screen count must remain 180');
  if (report.staticShellReviewPack.routeCount !== 180) errors.push('static shell route count must remain 180');
  if (report.generatedControlFreshness.generatedDocsAreProductAuthority !== false) {
    errors.push('generated docs must remain operational controls, not product authority');
  }
  if (report.cachePolicy.trackedCleanupAllowed !== false) errors.push('tracked cleanup must remain out of scope');
  if (report.guardrails.stagesCommitsOrPushes !== false) errors.push('staging, commit, and push must remain out of scope');
  if (report.guardrails.activatesRuntimeBehavior !== false) errors.push('runtime behavior must remain disabled');
  if (report.productBehaviorImplemented !== false) errors.push('review packaging harness must not implement product behavior');

  return Object.freeze({
    ok: errors.length === 0,
    errors: Object.freeze(errors),
    report
  });
}

export const apiContractReadinessSafety = Object.freeze({
  syntheticDataOnly: true,
  productBehaviorImplemented: false,
  containsPhi: false,
  containsSecrets: false,
  implementsEndpointHandlers: false,
  validatesRequests: false,
  serializesRuntimeResponses: false,
  enforcesAuthorization: false,
  enforcesRbac: false,
  persistsAuditLog: false,
  performsDatabaseAccess: false,
  emitsEvents: false,
  performsWorkflowRouting: false,
  callsExternalSystems: false,
  performsWriteback: false,
  performsClinicalDecisioning: false,
  performsBillingCodingOrClaimActions: false
});

export const apiEnvelopeAuthorities = Object.freeze([
  Object.freeze({
    sourceId: 'qa-controlled-technical-spec',
    sourcePath: 'docs/specs/v6_1/AURA_ClinicOS_v6_1_QA_Controlled_Full_Functional_Technical_Codex_Specification.md',
    sourceRank: 3,
    envelopeName: 'Required envelope for API responses',
    successFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']),
    errorFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions'])
  }),
  Object.freeze({
    sourceId: 'openapi-expanded-contract',
    sourcePath: 'docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml',
    sourceRank: 6,
    envelopeName: 'SuccessEnvelope/ErrorEnvelope',
    successFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions']),
    errorFields: Object.freeze(['requestId', 'tenantId', 'data', 'warnings', 'errors', 'auditRef', 'permissions'])
  })
]);

export const apiContractReadinessBlocker = Object.freeze({
  specGapId: 'SPEC_GAP-0038',
  status: 'resolved',
  reason: 'API response envelope fields are aligned between the QA-controlled technical specification and OpenAPI schemas.',
  safeFallback: 'Endpoint handler work may proceed only as a separately selected source-traceable stub task with product behavior disabled.'
});

function countBy(value, selector) {
  const counts = new Map();
  for (const item of value) {
    const key = selector(item);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return Object.freeze(Object.fromEntries([...counts.entries()].sort(([left], [right]) => left.localeCompare(right))));
}

function getEnvelopeFieldConflicts() {
  const [qaSpecEnvelope, openApiEnvelope] = apiEnvelopeAuthorities;
  const qaSuccess = new Set(qaSpecEnvelope.successFields);
  const openApiSuccess = new Set(openApiEnvelope.successFields);
  const qaError = new Set(qaSpecEnvelope.errorFields);
  const openApiError = new Set(openApiEnvelope.errorFields);

  return Object.freeze({
    successOnlyInQaSpec: Object.freeze(qaSpecEnvelope.successFields.filter((field) => !openApiSuccess.has(field))),
    successOnlyInOpenApi: Object.freeze(openApiEnvelope.successFields.filter((field) => !qaSuccess.has(field))),
    errorOnlyInQaSpec: Object.freeze(qaSpecEnvelope.errorFields.filter((field) => !openApiError.has(field))),
    errorOnlyInOpenApi: Object.freeze(openApiEnvelope.errorFields.filter((field) => !qaError.has(field)))
  });
}

export function buildApiContractReadinessReport() {
  const operations = contracts.openapiOperations ?? [];
  const envelopeFieldConflicts = getEnvelopeFieldConflicts();
  const modules = [...new Set(operations.map((operation) => operation.moduleId))].sort();
  const operationsMissingAuthorizedRoles = operations
    .filter((operation) => !operation.authorizedRoles)
    .map((operation) => operation.operationId);

  return Object.freeze({
    sourceHealth: Object.freeze({
      generatedSpecGaps: contracts.sourceHealth.generatedSpecGaps,
      productBehaviorImplemented: contracts.safety.productBehaviorImplemented
    }),
    operationCount: operations.length,
    moduleCount: modules.length,
    modules: Object.freeze(modules),
    methodCounts: countBy(operations, (operation) => operation.method),
    operationsMissingOperationId: Object.freeze(operations.filter((operation) => !operation.operationId).map((operation) => operation.path)),
    operationsMissingPath: Object.freeze(operations.filter((operation) => !operation.path).map((operation) => operation.operationId)),
    operationsMissingModuleId: Object.freeze(operations.filter((operation) => !operation.moduleId).map((operation) => operation.operationId)),
    operationsMissingAuthorizedRoles: Object.freeze(operationsMissingAuthorizedRoles),
    operationsMissingAuthorizedRoleCount: operationsMissingAuthorizedRoles.length,
    envelopeAuthorities: apiEnvelopeAuthorities,
    envelopeFieldConflicts,
    responseEnvelopeConflictOpen: false,
    handlerImplementationBlocked: false,
    blocker: apiContractReadinessBlocker,
    safety: apiContractReadinessSafety
  });
}

export function validateApiContractReadiness() {
  const report = buildApiContractReadinessReport();
  const hasEnvelopeFieldConflict =
    report.envelopeFieldConflicts.successOnlyInQaSpec.length > 0 ||
    report.envelopeFieldConflicts.successOnlyInOpenApi.length > 0 ||
    report.envelopeFieldConflicts.errorOnlyInQaSpec.length > 0 ||
    report.envelopeFieldConflicts.errorOnlyInOpenApi.length > 0;

  return Object.freeze({
    ok:
      report.sourceHealth.generatedSpecGaps === 0 &&
      report.sourceHealth.productBehaviorImplemented === false &&
      report.operationCount === 1278 &&
      report.moduleCount === 36 &&
      report.operationsMissingOperationId.length === 0 &&
      report.operationsMissingPath.length === 0 &&
      report.operationsMissingModuleId.length === 0 &&
      hasEnvelopeFieldConflict === false &&
      report.responseEnvelopeConflictOpen === false &&
      report.handlerImplementationBlocked === false &&
      apiContractReadinessSafety.productBehaviorImplemented === false &&
      apiContractReadinessSafety.implementsEndpointHandlers === false,
    generatedSpecGaps: report.sourceHealth.generatedSpecGaps,
    operationCount: report.operationCount,
    moduleCount: report.moduleCount,
    operationsMissingOperationId: report.operationsMissingOperationId,
    operationsMissingPath: report.operationsMissingPath,
    operationsMissingModuleId: report.operationsMissingModuleId,
    operationsMissingAuthorizedRoleCount: report.operationsMissingAuthorizedRoleCount,
    responseEnvelopeConflictOpen: report.responseEnvelopeConflictOpen,
    handlerImplementationBlocked: report.handlerImplementationBlocked,
    specGapId: report.blocker.specGapId
  });
}

export default Object.freeze({
  apiContractReadinessBlocker,
  apiContractReadinessSafety,
  apiEnvelopeAuthorities,
  buildApiContractReadinessReport,
  buildPostSpree277StaticShellQaReport,
  buildPostSpree327ReviewPackagingHarnessReport,
  buildShellHarnessReport,
  buildStaticShellQaEvidenceReport,
  getShellHarnessModule,
  shellHarnessModules,
  shellHarnessSafety,
  validateApiContractReadiness,
  validatePostSpree277StaticShellQa,
  validatePostSpree327ReviewPackagingHarness,
  validateShellHarnessCoverage,
  validateStaticShellQaEvidence
});
