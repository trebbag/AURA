<!-- Generated design handoff from current static shell catalogs and source-trace metadata. Do not treat these docs as runtime behavior authority. -->

## M07 Product UI Recovery Sprint Boundary

The M07 PreVisit product UI uses React in-memory synthetic state for visible task review controls during the Product UI Recovery Sprint. Mark-reviewed and reset affordances are local to the current browser session and may reset on refresh. They must not be designed as persisted product behavior.

A dev-only API package listener exists for engineering review of the same synthetic task-state foundation at `/__aura/dev/m07/synthetic-task-state`, but the browser UI must not call it by default. Designers should treat it as implementation evidence, not a user-facing product route.

Allowed dev listener labels are `taskKey`, `action`, `requestId`, `tenantLabel`, `actorRoleLabel`, and `clientStateVersion`. Allowed actions are `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state`. Responses use the canonical envelope fields `requestId`, `tenantId`, `data`, `warnings`, `errors`, `auditRef`, and `permissions`; `auditRef` remains `not_persisted`, and `permissions` remains visible role scaffolding only.

Do not design production persistence, auth/RBAC enforcement, audit persistence, workflow routing, EHR/PM writeback, patient messaging, billing/coding/claim behavior, clinical decisioning, infection-control automation, or AI behavior from this dev listener. Those remain blocked until later explicit SPEC_GAPs.
# AURA ClinicOS Design Handoff Data Contracts

Generated: 2026-05-21

## Design Data Rules

- Use synthetic labels only. Do not use real patient, caregiver, staff, payer, facility, address, phone, email, claim, chart, device, secret, token, coordinate, or external-system identifiers.
- Do not put clinical free text, billing free text, AI-generated recommendations, medication instructions, diagnosis text, or payer determinations into design fixtures.
- Current screens are static shells. Backend endpoints and server actions listed here are source references or future dependencies, not live calls.
- Editable fields are not active in the current shell. If Figma needs an edit state, show it as disabled or future human-reviewed unless explicitly source-authorized later.

## Screen Data Contract Table

| Screen ID | Route | Dynamic Data Fields Displayed | Example Realistic Values | Editable Fields | Validation Requirements | Backend Endpoint / Server Action Used | Sensitive-Field Boundary |
|---|---|---|---|---|---|---|---|
| M00-S01 | `/app/m00/tenant-setup-wizard` | screenContext; sourceTrace; configurationFilters; configurationRows; selectedConfigurationArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M00","screenId":"M00-S01","route":"/app/m00/tenant-setup-wizard","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M00Health; getApiV61M00Dashboard; postApiV61M00Search; postApiV61M00ActionsValidate; postApiV61M00ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M00-S02 | `/app/m00/feature-flag-matrix` | screenContext; sourceTrace; configurationFilters; configurationRows; selectedConfigurationArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M00","screenId":"M00-S02","route":"/app/m00/feature-flag-matrix","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M00Health; getApiV61M00Dashboard; postApiV61M00Search; postApiV61M00ActionsValidate; postApiV61M00ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M00-S03 | `/app/m00/rule-pack-publish-flow` | screenContext; sourceTrace; configurationFilters; configurationRows; selectedConfigurationArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M00","screenId":"M00-S03","route":"/app/m00/rule-pack-publish-flow","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M00Health; getApiV61M00Dashboard; postApiV61M00Search; postApiV61M00ActionsValidate; postApiV61M00ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M00-S04 | `/app/m00/configuration-diff-viewer` | screenContext; sourceTrace; configurationFilters; configurationRows; selectedConfigurationArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M00","screenId":"M00-S04","route":"/app/m00/configuration-diff-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M00Health; getApiV61M00Dashboard; postApiV61M00Search; postApiV61M00ActionsValidate; postApiV61M00ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M00-S05 | `/app/m00/environment-readiness-board` | screenContext; sourceTrace; configurationFilters; configurationRows; selectedConfigurationArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M00","screenId":"M00-S05","route":"/app/m00/environment-readiness-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M00Health; getApiV61M00Dashboard; postApiV61M00Search; postApiV61M00ActionsValidate; postApiV61M00ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M01-S01 | `/app/m01/role-builder` | screenContext; sourceTrace; trustFilters; trustRows; selectedTrustArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M01","screenId":"M01-S01","route":"/app/m01/role-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","accessGovernanceLabel":"Synthetic access governance review","reviewItemCount":12,"actionState":"access_enforcement_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M01Health; getApiV61M01Dashboard; postApiV61M01Search; postApiV61M01ActionsValidate; postApiV61M01ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M01-S02 | `/app/m01/entra-group-mapping` | screenContext; sourceTrace; trustFilters; trustRows; selectedTrustArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M01","screenId":"M01-S02","route":"/app/m01/entra-group-mapping","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","accessGovernanceLabel":"Synthetic access governance review","reviewItemCount":12,"actionState":"access_enforcement_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M01Health; getApiV61M01Dashboard; postApiV61M01Search; postApiV61M01ActionsValidate; postApiV61M01ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M01-S03 | `/app/m01/access-review-queue` | screenContext; sourceTrace; trustFilters; trustRows; selectedTrustArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M01","screenId":"M01-S03","route":"/app/m01/access-review-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","accessGovernanceLabel":"Synthetic access governance review","reviewItemCount":12,"actionState":"access_enforcement_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M01Health; getApiV61M01Dashboard; postApiV61M01Search; postApiV61M01ActionsValidate; postApiV61M01ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M01-S04 | `/app/m01/break-glass-console` | screenContext; sourceTrace; trustFilters; trustRows; selectedTrustArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M01","screenId":"M01-S04","route":"/app/m01/break-glass-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","accessGovernanceLabel":"Synthetic access governance review","reviewItemCount":12,"actionState":"access_enforcement_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M01Health; getApiV61M01Dashboard; postApiV61M01Search; postApiV61M01ActionsValidate; postApiV61M01ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M01-S05 | `/app/m01/consent-roi-viewer` | screenContext; sourceTrace; trustFilters; trustRows; selectedTrustArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M01","screenId":"M01-S05","route":"/app/m01/consent-roi-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","accessGovernanceLabel":"Synthetic access governance review","reviewItemCount":12,"actionState":"access_enforcement_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M01Health; getApiV61M01Dashboard; postApiV61M01Search; postApiV61M01ActionsValidate; postApiV61M01ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M02-S01 | `/app/m02/live-clinic-map` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M02","screenId":"M02-S01","route":"/app/m02/live-clinic-map","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M02Health; getApiV61M02Dashboard; postApiV61M02Search; postApiV61M02ActionsValidate; postApiV61M02ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M02-S02 | `/app/m02/rtls-anchor-health-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M02","screenId":"M02-S02","route":"/app/m02/rtls-anchor-health-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M02Health; getApiV61M02Dashboard; postApiV61M02Search; postApiV61M02ActionsValidate; postApiV61M02ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M02-S03 | `/app/m02/location-confidence-timeline` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M02","screenId":"M02-S03","route":"/app/m02/location-confidence-timeline","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M02Health; getApiV61M02Dashboard; postApiV61M02Search; postApiV61M02ActionsValidate; postApiV61M02ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M02-S04 | `/app/m02/asset-proximity-view` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M02","screenId":"M02-S04","route":"/app/m02/asset-proximity-view","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M02Health; getApiV61M02Dashboard; postApiV61M02Search; postApiV61M02ActionsValidate; postApiV61M02ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M02-S05 | `/app/m02/rtls-simulation-console` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M02","screenId":"M02-S05","route":"/app/m02/rtls-simulation-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M02Health; getApiV61M02Dashboard; postApiV61M02Search; postApiV61M02ActionsValidate; postApiV61M02ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M03-S01 | `/app/m03/visit-readiness-graph-canvas` | screenContext; sourceTrace; readinessFilters; readinessRows; selectedGraphObject; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M03","screenId":"M03-S01","route":"/app/m03/visit-readiness-graph-canvas","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M03Health; getApiV61M03Dashboard; postApiV61M03Search; postApiV61M03ActionsValidate; postApiV61M03ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M03-S02 | `/app/m03/score-dissection-drawer` | screenContext; sourceTrace; readinessFilters; readinessRows; selectedGraphObject; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M03","screenId":"M03-S02","route":"/app/m03/score-dissection-drawer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M03Health; getApiV61M03Dashboard; postApiV61M03Search; postApiV61M03ActionsValidate; postApiV61M03ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M03-S03 | `/app/m03/patient-state-timeline` | screenContext; sourceTrace; readinessFilters; readinessRows; selectedGraphObject; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M03","screenId":"M03-S03","route":"/app/m03/patient-state-timeline","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M03Health; getApiV61M03Dashboard; postApiV61M03Search; postApiV61M03ActionsValidate; postApiV61M03ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M03-S04 | `/app/m03/stop-warning-logic-panel` | screenContext; sourceTrace; readinessFilters; readinessRows; selectedGraphObject; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M03","screenId":"M03-S04","route":"/app/m03/stop-warning-logic-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M03Health; getApiV61M03Dashboard; postApiV61M03Search; postApiV61M03ActionsValidate; postApiV61M03ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M03-S05 | `/app/m03/cross-module-dependency-view` | screenContext; sourceTrace; readinessFilters; readinessRows; selectedGraphObject; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M03","screenId":"M03-S05","route":"/app/m03/cross-module-dependency-view","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M03Health; getApiV61M03Dashboard; postApiV61M03Search; postApiV61M03ActionsValidate; postApiV61M03ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M04-S01 | `/app/m04/work-queue-board` | screenContext; sourceTrace; workFilters; workRows; selectedWorkObject; disabledActionContext; reviewContext; eventRuntimeBoundary; +8 more | {"moduleId":"M04","screenId":"M04-S01","route":"/app/m04/work-queue-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M04Health; getApiV61M04Dashboard; postApiV61M04Search; postApiV61M04ActionsValidate; postApiV61M04ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M04-S02 | `/app/m04/task-sla-heatmap` | screenContext; sourceTrace; workFilters; workRows; selectedWorkObject; disabledActionContext; reviewContext; eventRuntimeBoundary; +8 more | {"moduleId":"M04","screenId":"M04-S02","route":"/app/m04/task-sla-heatmap","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M04Health; getApiV61M04Dashboard; postApiV61M04Search; postApiV61M04ActionsValidate; postApiV61M04ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M04-S03 | `/app/m04/workflow-run-inspector` | screenContext; sourceTrace; workFilters; workRows; selectedWorkObject; disabledActionContext; reviewContext; eventRuntimeBoundary; +8 more | {"moduleId":"M04","screenId":"M04-S03","route":"/app/m04/workflow-run-inspector","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M04Health; getApiV61M04Dashboard; postApiV61M04Search; postApiV61M04ActionsValidate; postApiV61M04ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M04-S04 | `/app/m04/escalation-chain-viewer` | screenContext; sourceTrace; workFilters; workRows; selectedWorkObject; disabledActionContext; reviewContext; eventRuntimeBoundary; +8 more | {"moduleId":"M04","screenId":"M04-S04","route":"/app/m04/escalation-chain-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M04Health; getApiV61M04Dashboard; postApiV61M04Search; postApiV61M04ActionsValidate; postApiV61M04ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M04-S05 | `/app/m04/temporal-execution-trace` | screenContext; sourceTrace; workFilters; workRows; selectedWorkObject; disabledActionContext; reviewContext; eventRuntimeBoundary; +8 more | {"moduleId":"M04","screenId":"M04-S05","route":"/app/m04/temporal-execution-trace","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M04Health; getApiV61M04Dashboard; postApiV61M04Search; postApiV61M04ActionsValidate; postApiV61M04ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M05-S01 | `/app/m05/panel-risk-registry` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M05","screenId":"M05-S01","route":"/app/m05/panel-risk-registry","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M05Health; getApiV61M05Dashboard; postApiV61M05Search; postApiV61M05ActionsValidate; postApiV61M05ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M05-S02 | `/app/m05/outreach-campaign-builder` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M05","screenId":"M05-S02","route":"/app/m05/outreach-campaign-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M05Health; getApiV61M05Dashboard; postApiV61M05Search; postApiV61M05ActionsValidate; postApiV61M05ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M05-S03 | `/app/m05/recall-gap-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M05","screenId":"M05-S03","route":"/app/m05/recall-gap-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M05Health; getApiV61M05Dashboard; postApiV61M05Search; postApiV61M05ActionsValidate; postApiV61M05ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M05-S04 | `/app/m05/no-show-risk-segmenter` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M05","screenId":"M05-S04","route":"/app/m05/no-show-risk-segmenter","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M05Health; getApiV61M05Dashboard; postApiV61M05Search; postApiV61M05ActionsValidate; postApiV61M05ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M05-S05 | `/app/m05/value-based-opportunity-explorer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M05","screenId":"M05-S05","route":"/app/m05/value-based-opportunity-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M05Health; getApiV61M05Dashboard; postApiV61M05Search; postApiV61M05ActionsValidate; postApiV61M05ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M06-S01 | `/app/m06/smart-schedule-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M06","screenId":"M06-S01","route":"/app/m06/smart-schedule-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","boardLabel":"Synthetic schedule board","openSlotCount":12,"visitLengthMinutes":30,"actionState":"booking_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M06Health; getApiV61M06Dashboard; postApiV61M06Search; postApiV61M06ActionsValidate; postApiV61M06ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M06-S02 | `/app/m06/capacity-simulator` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M06","screenId":"M06-S02","route":"/app/m06/capacity-simulator","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","boardLabel":"Synthetic schedule board","openSlotCount":12,"visitLengthMinutes":30,"actionState":"booking_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M06Health; getApiV61M06Dashboard; postApiV61M06Search; postApiV61M06ActionsValidate; postApiV61M06ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M06-S03 | `/app/m06/visit-type-classifier` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M06","screenId":"M06-S03","route":"/app/m06/visit-type-classifier","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","boardLabel":"Synthetic schedule board","openSlotCount":12,"visitLengthMinutes":30,"actionState":"booking_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M06Health; getApiV61M06Dashboard; postApiV61M06Search; postApiV61M06ActionsValidate; postApiV61M06ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M06-S04 | `/app/m06/slot-template-studio` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M06","screenId":"M06-S04","route":"/app/m06/slot-template-studio","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","boardLabel":"Synthetic schedule board","openSlotCount":12,"visitLengthMinutes":30,"actionState":"booking_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M06Health; getApiV61M06Dashboard; postApiV61M06Search; postApiV61M06ActionsValidate; postApiV61M06ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M06-S05 | `/app/m06/provider-ma-continuity-map` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M06","screenId":"M06-S05","route":"/app/m06/provider-ma-continuity-map","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","boardLabel":"Synthetic schedule board","openSlotCount":12,"visitLengthMinutes":30,"actionState":"booking_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M06Health; getApiV61M06Dashboard; postApiV61M06Search; postApiV61M06ActionsValidate; postApiV61M06ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M07-S01 | `/app/m07/pre-visit-command-center` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M07","screenId":"M07-S01","route":"/app/m07/pre-visit-command-center","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M07Health; getApiV61M07Dashboard; postApiV61M07Search; postApiV61M07ActionsValidate; postApiV61M07ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M07-S02 | `/app/m07/day-before-scrub-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M07","screenId":"M07-S02","route":"/app/m07/day-before-scrub-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M07Health; getApiV61M07Dashboard; postApiV61M07Search; postApiV61M07ActionsValidate; postApiV61M07ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M07-S03 | `/app/m07/huddle-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M07","screenId":"M07-S03","route":"/app/m07/huddle-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M07Health; getApiV61M07Dashboard; postApiV61M07Search; postApiV61M07ActionsValidate; postApiV61M07ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M07-S04 | `/app/m07/readiness-lock-console` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M07","screenId":"M07-S04","route":"/app/m07/readiness-lock-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M07Health; getApiV61M07Dashboard; postApiV61M07Search; postApiV61M07ActionsValidate; postApiV61M07ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M07-S05 | `/app/m07/np-handoff-builder` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M07","screenId":"M07-S05","route":"/app/m07/np-handoff-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M07Health; getApiV61M07Dashboard; postApiV61M07Search; postApiV61M07ActionsValidate; postApiV61M07ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M08-S01 | `/app/m08/front-desk-cockpit` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M08","screenId":"M08-S01","route":"/app/m08/front-desk-cockpit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M08Health; getApiV61M08Dashboard; postApiV61M08Search; postApiV61M08ActionsValidate; postApiV61M08ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M08-S02 | `/app/m08/identity-verification-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M08","screenId":"M08-S02","route":"/app/m08/identity-verification-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M08Health; getApiV61M08Dashboard; postApiV61M08Search; postApiV61M08ActionsValidate; postApiV61M08ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M08-S03 | `/app/m08/eligibility-exception-drawer` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M08","screenId":"M08-S03","route":"/app/m08/eligibility-exception-drawer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M08Health; getApiV61M08Dashboard; postApiV61M08Search; postApiV61M08ActionsValidate; postApiV61M08ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M08-S04 | `/app/m08/financial-script-assistant` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M08","screenId":"M08-S04","route":"/app/m08/financial-script-assistant","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M08Health; getApiV61M08Dashboard; postApiV61M08Search; postApiV61M08ActionsValidate; postApiV61M08ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M08-S05 | `/app/m08/check-in-queue` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M08","screenId":"M08-S05","route":"/app/m08/check-in-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M08Health; getApiV61M08Dashboard; postApiV61M08Search; postApiV61M08ActionsValidate; postApiV61M08ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M09-S01 | `/app/m09/records-retrieval-workbench` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M09","screenId":"M09-S01","route":"/app/m09/records-retrieval-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M09Health; getApiV61M09Dashboard; postApiV61M09Search; postApiV61M09ActionsValidate; postApiV61M09ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M09-S02 | `/app/m09/adt-event-feed` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M09","screenId":"M09-S02","route":"/app/m09/adt-event-feed","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M09Health; getApiV61M09Dashboard; postApiV61M09Search; postApiV61M09ActionsValidate; postApiV61M09ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M09-S03 | `/app/m09/outside-document-summarizer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M09","screenId":"M09-S03","route":"/app/m09/outside-document-summarizer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M09Health; getApiV61M09Dashboard; postApiV61M09Search; postApiV61M09ActionsValidate; postApiV61M09ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M09-S04 | `/app/m09/missing-data-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M09","screenId":"M09-S04","route":"/app/m09/missing-data-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M09Health; getApiV61M09Dashboard; postApiV61M09Search; postApiV61M09ActionsValidate; postApiV61M09ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M09-S05 | `/app/m09/source-provenance-viewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M09","screenId":"M09-S05","route":"/app/m09/source-provenance-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M09Health; getApiV61M09Dashboard; postApiV61M09Search; postApiV61M09ActionsValidate; postApiV61M09ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M10-S01 | `/app/m10/medication-review-workbench` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M10","screenId":"M10-S01","route":"/app/m10/medication-review-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","reviewLabel":"Synthetic medication metadata review","itemCount":14,"medicationActionState":"not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M10Health; getApiV61M10Dashboard; postApiV61M10Search; postApiV61M10ActionsValidate; postApiV61M10ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M10-S02 | `/app/m10/fill-history-timeline` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M10","screenId":"M10-S02","route":"/app/m10/fill-history-timeline","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","reviewLabel":"Synthetic medication metadata review","itemCount":14,"medicationActionState":"not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M10Health; getApiV61M10Dashboard; postApiV61M10Search; postApiV61M10ActionsValidate; postApiV61M10ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M10-S03 | `/app/m10/formulary-barrier-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M10","screenId":"M10-S03","route":"/app/m10/formulary-barrier-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","reviewLabel":"Synthetic medication metadata review","itemCount":14,"medicationActionState":"not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M10Health; getApiV61M10Dashboard; postApiV61M10Search; postApiV61M10ActionsValidate; postApiV61M10ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M10-S04 | `/app/m10/pdmp-workflow-tracker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M10","screenId":"M10-S04","route":"/app/m10/pdmp-workflow-tracker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","reviewLabel":"Synthetic medication metadata review","itemCount":14,"medicationActionState":"not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M10Health; getApiV61M10Dashboard; postApiV61M10Search; postApiV61M10ActionsValidate; postApiV61M10ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M10-S05 | `/app/m10/refill-synchronization-panel` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M10","screenId":"M10-S05","route":"/app/m10/refill-synchronization-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","reviewLabel":"Synthetic medication metadata review","itemCount":14,"medicationActionState":"not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M10Health; getApiV61M10Dashboard; postApiV61M10Search; postApiV61M10ActionsValidate; postApiV61M10ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M11-S01 | `/app/m11/revenue-readiness-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M11","screenId":"M11-S01","route":"/app/m11/revenue-readiness-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M11Health; getApiV61M11Dashboard; postApiV61M11Search; postApiV61M11ActionsValidate; postApiV61M11ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M11-S02 | `/app/m11/estimate-gfe-workbench` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M11","screenId":"M11-S02","route":"/app/m11/estimate-gfe-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M11Health; getApiV61M11Dashboard; postApiV61M11Search; postApiV61M11ActionsValidate; postApiV61M11ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M11-S03 | `/app/m11/patient-responsibility-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M11","screenId":"M11-S03","route":"/app/m11/patient-responsibility-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M11Health; getApiV61M11Dashboard; postApiV61M11Search; postApiV61M11ActionsValidate; postApiV61M11ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M11-S04 | `/app/m11/payment-plan-assistant` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M11","screenId":"M11-S04","route":"/app/m11/payment-plan-assistant","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M11Health; getApiV61M11Dashboard; postApiV61M11Search; postApiV61M11ActionsValidate; postApiV61M11ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M11-S05 | `/app/m11/financial-assistance-router` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M11","screenId":"M11-S05","route":"/app/m11/financial-assistance-router","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M11Health; getApiV61M11Dashboard; postApiV61M11Search; postApiV61M11ActionsValidate; postApiV61M11ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M12-S01 | `/app/m12/payer-rules-library` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M12","screenId":"M12-S01","route":"/app/m12/payer-rules-library","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M12Health; getApiV61M12Dashboard; postApiV61M12Search; postApiV61M12ActionsValidate; postApiV61M12ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M12-S02 | `/app/m12/authorization-workbench` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M12","screenId":"M12-S02","route":"/app/m12/authorization-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M12Health; getApiV61M12Dashboard; postApiV61M12Search; postApiV61M12ActionsValidate; postApiV61M12ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M12-S03 | `/app/m12/referral-tracker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M12","screenId":"M12-S03","route":"/app/m12/referral-tracker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M12Health; getApiV61M12Dashboard; postApiV61M12Search; postApiV61M12ActionsValidate; postApiV61M12ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M12-S04 | `/app/m12/medical-necessity-checker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M12","screenId":"M12-S04","route":"/app/m12/medical-necessity-checker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M12Health; getApiV61M12Dashboard; postApiV61M12Search; postApiV61M12ActionsValidate; postApiV61M12ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M12-S05 | `/app/m12/denial-prevention-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M12","screenId":"M12-S05","route":"/app/m12/denial-prevention-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M12Health; getApiV61M12Dashboard; postApiV61M12Search; postApiV61M12ActionsValidate; postApiV61M12ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M13-S01 | `/app/m13/qualityguard-registry` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M13","screenId":"M13-S01","route":"/app/m13/qualityguard-registry","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M13Health; getApiV61M13Dashboard; postApiV61M13Search; postApiV61M13ActionsValidate; postApiV61M13ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M13-S02 | `/app/m13/care-gap-workbench` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M13","screenId":"M13-S02","route":"/app/m13/care-gap-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M13Health; getApiV61M13Dashboard; postApiV61M13Search; postApiV61M13ActionsValidate; postApiV61M13ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M13-S03 | `/app/m13/measure-definition-studio` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M13","screenId":"M13-S03","route":"/app/m13/measure-definition-studio","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M13Health; getApiV61M13Dashboard; postApiV61M13Search; postApiV61M13ActionsValidate; postApiV61M13ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M13-S04 | `/app/m13/structured-exclusion-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M13","screenId":"M13-S04","route":"/app/m13/structured-exclusion-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M13Health; getApiV61M13Dashboard; postApiV61M13Search; postApiV61M13ActionsValidate; postApiV61M13ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M13-S05 | `/app/m13/outcome-trend-explorer` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M13","screenId":"M13-S05","route":"/app/m13/outcome-trend-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M13Health; getApiV61M13Dashboard; postApiV61M13Search; postApiV61M13ActionsValidate; postApiV61M13ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M14-S01 | `/app/m14/infectionshield-room-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M14","screenId":"M14-S01","route":"/app/m14/infectionshield-room-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M14Health; getApiV61M14Dashboard; postApiV61M14Search; postApiV61M14ActionsValidate; postApiV61M14ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M14-S02 | `/app/m14/ppe-readiness-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M14","screenId":"M14-S02","route":"/app/m14/ppe-readiness-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M14Health; getApiV61M14Dashboard; postApiV61M14Search; postApiV61M14ActionsValidate; postApiV61M14ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M14-S03 | `/app/m14/cleaning-task-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M14","screenId":"M14-S03","route":"/app/m14/cleaning-task-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M14Health; getApiV61M14Dashboard; postApiV61M14Search; postApiV61M14ActionsValidate; postApiV61M14ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M14-S04 | `/app/m14/exposure-reconstruction-graph` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M14","screenId":"M14-S04","route":"/app/m14/exposure-reconstruction-graph","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M14Health; getApiV61M14Dashboard; postApiV61M14Search; postApiV61M14ActionsValidate; postApiV61M14ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M14-S05 | `/app/m14/equipment-contamination-queue` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M14","screenId":"M14-S05","route":"/app/m14/equipment-contamination-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M14Health; getApiV61M14Dashboard; postApiV61M14Search; postApiV61M14ActionsValidate; postApiV61M14ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M15-S01 | `/app/m15/careops-eligibility-registry` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M15","screenId":"M15-S01","route":"/app/m15/careops-eligibility-registry","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M15Health; getApiV61M15Dashboard; postApiV61M15Search; postApiV61M15ActionsValidate; postApiV61M15ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M15-S02 | `/app/m15/tcm-command-flow` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M15","screenId":"M15-S02","route":"/app/m15/tcm-command-flow","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M15Health; getApiV61M15Dashboard; postApiV61M15Search; postApiV61M15ActionsValidate; postApiV61M15ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M15-S03 | `/app/m15/ccm-apcm-enrollment-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M15","screenId":"M15-S03","route":"/app/m15/ccm-apcm-enrollment-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M15Health; getApiV61M15Dashboard; postApiV61M15Search; postApiV61M15ActionsValidate; postApiV61M15ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M15-S04 | `/app/m15/rpm-device-board` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M15","screenId":"M15-S04","route":"/app/m15/rpm-device-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M15Health; getApiV61M15Dashboard; postApiV61M15Search; postApiV61M15ActionsValidate; postApiV61M15ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M15-S05 | `/app/m15/care-plan-builder` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M15","screenId":"M15-S05","route":"/app/m15/care-plan-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M15Health; getApiV61M15Dashboard; postApiV61M15Search; postApiV61M15ActionsValidate; postApiV61M15ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M16-S01 | `/app/m16/ma-rooming-cockpit` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M16","screenId":"M16-S01","route":"/app/m16/ma-rooming-cockpit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M16Health; getApiV61M16Dashboard; postApiV61M16Search; postApiV61M16ActionsValidate; postApiV61M16ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M16-S02 | `/app/m16/telehealth-pre-rooming-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M16","screenId":"M16-S02","route":"/app/m16/telehealth-pre-rooming-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M16Health; getApiV61M16Dashboard; postApiV61M16Search; postApiV61M16ActionsValidate; postApiV61M16ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M16-S03 | `/app/m16/vitals-protocol-assistant` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M16","screenId":"M16-S03","route":"/app/m16/vitals-protocol-assistant","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M16Health; getApiV61M16Dashboard; postApiV61M16Search; postApiV61M16ActionsValidate; postApiV61M16ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M16-S04 | `/app/m16/standing-order-panel` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M16","screenId":"M16-S04","route":"/app/m16/standing-order-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M16Health; getApiV61M16Dashboard; postApiV61M16Search; postApiV61M16ActionsValidate; postApiV61M16ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M16-S05 | `/app/m16/final-handoff-screen` | screenContext; filters; summaryMetrics; items; selectedItem; approvalContext; copilotContext; moduleId; +6 more | {"moduleId":"M16","screenId":"M16-S05","route":"/app/m16/final-handoff-screen","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M16Health; getApiV61M16Dashboard; postApiV61M16Search; postApiV61M16ActionsValidate; postApiV61M16ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M17-S01 | `/app/m17/np-decision-cockpit` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M17","screenId":"M17-S01","route":"/app/m17/np-decision-cockpit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M17Health; getApiV61M17Dashboard; postApiV61M17Search; postApiV61M17ActionsValidate; postApiV61M17ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M17-S02 | `/app/m17/clinical-agenda-panel` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M17","screenId":"M17-S02","route":"/app/m17/clinical-agenda-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M17Health; getApiV61M17Dashboard; postApiV61M17Search; postApiV61M17ActionsValidate; postApiV61M17ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M17-S03 | `/app/m17/decision-required-list` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M17","screenId":"M17-S03","route":"/app/m17/decision-required-list","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M17Health; getApiV61M17Dashboard; postApiV61M17Search; postApiV61M17ActionsValidate; postApiV61M17ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M17-S04 | `/app/m17/source-linked-handoff-viewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M17","screenId":"M17-S04","route":"/app/m17/source-linked-handoff-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M17Health; getApiV61M17Dashboard; postApiV61M17Search; postApiV61M17ActionsValidate; postApiV61M17ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M17-S05 | `/app/m17/supervision-review-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M17","screenId":"M17-S05","route":"/app/m17/supervision-review-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M17Health; getApiV61M17Dashboard; postApiV61M17Search; postApiV61M17ActionsValidate; postApiV61M17ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M18-S01 | `/app/m18/patient-concierge-inbox` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M18","screenId":"M18-S01","route":"/app/m18/patient-concierge-inbox","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M18Health; getApiV61M18Dashboard; postApiV61M18Search; postApiV61M18ActionsValidate; postApiV61M18ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M18-S02 | `/app/m18/sms-web-campaign-builder` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M18","screenId":"M18-S02","route":"/app/m18/sms-web-campaign-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M18Health; getApiV61M18Dashboard; postApiV61M18Search; postApiV61M18ActionsValidate; postApiV61M18ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M18-S03 | `/app/m18/digital-forms-portal` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M18","screenId":"M18-S03","route":"/app/m18/digital-forms-portal","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M18Health; getApiV61M18Dashboard; postApiV61M18Search; postApiV61M18ActionsValidate; postApiV61M18ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M18-S04 | `/app/m18/wayfinding-wait-time-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M18","screenId":"M18-S04","route":"/app/m18/wayfinding-wait-time-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M18Health; getApiV61M18Dashboard; postApiV61M18Search; postApiV61M18ActionsValidate; postApiV61M18ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M18-S05 | `/app/m18/patient-financial-message-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M18","screenId":"M18-S05","route":"/app/m18/patient-financial-message-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M18Health; getApiV61M18Dashboard; postApiV61M18Search; postApiV61M18ActionsValidate; postApiV61M18ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M19-S01 | `/app/m19/flow-command-center` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M19","screenId":"M19-S01","route":"/app/m19/flow-command-center","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","flowBoardLabel":"Synthetic clinic flow board","activeZoneCount":8,"staffLoadSignalCount":14,"actionState":"flow_optimization_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M19Health; getApiV61M19Dashboard; postApiV61M19Search; postApiV61M19ActionsValidate; postApiV61M19ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M19-S02 | `/app/m19/dynamic-sequence-optimizer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M19","screenId":"M19-S02","route":"/app/m19/dynamic-sequence-optimizer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","flowBoardLabel":"Synthetic clinic flow board","activeZoneCount":8,"staffLoadSignalCount":14,"actionState":"flow_optimization_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M19Health; getApiV61M19Dashboard; postApiV61M19Search; postApiV61M19ActionsValidate; postApiV61M19ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M19-S03 | `/app/m19/staff-load-map` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M19","screenId":"M19-S03","route":"/app/m19/staff-load-map","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","flowBoardLabel":"Synthetic clinic flow board","activeZoneCount":8,"staffLoadSignalCount":14,"actionState":"flow_optimization_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M19Health; getApiV61M19Dashboard; postApiV61M19Search; postApiV61M19ActionsValidate; postApiV61M19ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M19-S04 | `/app/m19/bottleneck-root-cause-card` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M19","screenId":"M19-S04","route":"/app/m19/bottleneck-root-cause-card","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","flowBoardLabel":"Synthetic clinic flow board","activeZoneCount":8,"staffLoadSignalCount":14,"actionState":"flow_optimization_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M19Health; getApiV61M19Dashboard; postApiV61M19Search; postApiV61M19ActionsValidate; postApiV61M19ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M19-S05 | `/app/m19/autopilot-recommendation-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M19","screenId":"M19-S05","route":"/app/m19/autopilot-recommendation-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","flowBoardLabel":"Synthetic clinic flow board","activeZoneCount":8,"staffLoadSignalCount":14,"actionState":"flow_optimization_disabled"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M19Health; getApiV61M19Dashboard; postApiV61M19Search; postApiV61M19ActionsValidate; postApiV61M19ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M20-S01 | `/app/m20/asset-command-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M20","screenId":"M20-S01","route":"/app/m20/asset-command-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M20Health; getApiV61M20Dashboard; postApiV61M20Search; postApiV61M20ActionsValidate; postApiV61M20ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M20-S02 | `/app/m20/supply-par-level-panel` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M20","screenId":"M20-S02","route":"/app/m20/supply-par-level-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M20Health; getApiV61M20Dashboard; postApiV61M20Search; postApiV61M20ActionsValidate; postApiV61M20ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M20-S03 | `/app/m20/evs-turnover-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M20","screenId":"M20-S03","route":"/app/m20/evs-turnover-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M20Health; getApiV61M20Dashboard; postApiV61M20Search; postApiV61M20ActionsValidate; postApiV61M20ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M20-S04 | `/app/m20/equipment-cleaning-status` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M20","screenId":"M20-S04","route":"/app/m20/equipment-cleaning-status","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M20Health; getApiV61M20Dashboard; postApiV61M20Search; postApiV61M20ActionsValidate; postApiV61M20ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M20-S05 | `/app/m20/inventory-event-timeline` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M20","screenId":"M20-S05","route":"/app/m20/inventory-event-timeline","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M20Health; getApiV61M20Dashboard; postApiV61M20Search; postApiV61M20ActionsValidate; postApiV61M20ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M21-S01 | `/app/m21/claimguard-prebill-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M21","screenId":"M21-S01","route":"/app/m21/claimguard-prebill-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M21Health; getApiV61M21Dashboard; postApiV61M21Search; postApiV61M21ActionsValidate; postApiV61M21ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M21-S02 | `/app/m21/charge-candidate-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M21","screenId":"M21-S02","route":"/app/m21/charge-candidate-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M21Health; getApiV61M21Dashboard; postApiV61M21Search; postApiV61M21ActionsValidate; postApiV61M21ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M21-S03 | `/app/m21/documentation-gap-panel` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M21","screenId":"M21-S03","route":"/app/m21/documentation-gap-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M21Health; getApiV61M21Dashboard; postApiV61M21Search; postApiV61M21ActionsValidate; postApiV61M21ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M21-S04 | `/app/m21/risk-adjustment-evidence-viewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M21","screenId":"M21-S04","route":"/app/m21/risk-adjustment-evidence-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M21Health; getApiV61M21Dashboard; postApiV61M21Search; postApiV61M21ActionsValidate; postApiV61M21ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M21-S05 | `/app/m21/denial-learning-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M21","screenId":"M21-S05","route":"/app/m21/denial-learning-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M21Health; getApiV61M21Dashboard; postApiV61M21Search; postApiV61M21ActionsValidate; postApiV61M21ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M22-S01 | `/app/m22/executive-intelligence-dashboard` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M22","screenId":"M22-S01","route":"/app/m22/executive-intelligence-dashboard","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M22Health; getApiV61M22Dashboard; postApiV61M22Dashboard; postApiV61M22Search; postApiV61M22ActionsValidate; +25 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M22-S02 | `/app/m22/quality-revenue-outcomes-cockpit` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M22","screenId":"M22-S02","route":"/app/m22/quality-revenue-outcomes-cockpit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M22Health; getApiV61M22Dashboard; postApiV61M22Dashboard; postApiV61M22Search; postApiV61M22ActionsValidate; +25 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M22-S03 | `/app/m22/equity-stratification-explorer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M22","screenId":"M22-S03","route":"/app/m22/equity-stratification-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M22Health; getApiV61M22Dashboard; postApiV61M22Dashboard; postApiV61M22Search; postApiV61M22ActionsValidate; +25 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M22-S04 | `/app/m22/forecasting-studio` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M22","screenId":"M22-S04","route":"/app/m22/forecasting-studio","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M22Health; getApiV61M22Dashboard; postApiV61M22Dashboard; postApiV61M22Search; postApiV61M22ActionsValidate; +25 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M22-S05 | `/app/m22/metric-drilldown-workbench` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M22","screenId":"M22-S05","route":"/app/m22/metric-drilldown-workbench","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M22Health; getApiV61M22Dashboard; postApiV61M22Dashboard; postApiV61M22Search; postApiV61M22ActionsValidate; +25 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M23-S01 | `/app/m23/copilot-panel` | screenContext; filters; riskClassification; sourceAttribution; confidenceMetadata; modelRunMetadata; promptVersion; toolPolicy; +9 more | {"moduleId":"M23","screenId":"M23-S01","route":"/app/m23/copilot-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M23Health; getApiV61M23Dashboard; postApiV61M23Search; postApiV61M23ActionsValidate; postApiV61M23ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M23-S02 | `/app/m23/agent-run-inspector` | screenContext; filters; riskClassification; sourceAttribution; confidenceMetadata; modelRunMetadata; promptVersion; toolPolicy; +9 more | {"moduleId":"M23","screenId":"M23-S02","route":"/app/m23/agent-run-inspector","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M23Health; getApiV61M23Dashboard; postApiV61M23Search; postApiV61M23ActionsValidate; postApiV61M23ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M23-S03 | `/app/m23/prompt-registry` | screenContext; filters; riskClassification; sourceAttribution; confidenceMetadata; modelRunMetadata; promptVersion; toolPolicy; +9 more | {"moduleId":"M23","screenId":"M23-S03","route":"/app/m23/prompt-registry","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M23Health; getApiV61M23Dashboard; postApiV61M23Search; postApiV61M23ActionsValidate; postApiV61M23ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M23-S04 | `/app/m23/tool-approval-queue` | screenContext; filters; riskClassification; sourceAttribution; confidenceMetadata; modelRunMetadata; promptVersion; toolPolicy; +9 more | {"moduleId":"M23","screenId":"M23-S04","route":"/app/m23/tool-approval-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M23Health; getApiV61M23Dashboard; postApiV61M23Search; postApiV61M23ActionsValidate; postApiV61M23ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M23-S05 | `/app/m23/rag-source-viewer` | screenContext; filters; riskClassification; sourceAttribution; confidenceMetadata; modelRunMetadata; promptVersion; toolPolicy; +9 more | {"moduleId":"M23","screenId":"M23-S05","route":"/app/m23/rag-source-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M23Health; getApiV61M23Dashboard; postApiV61M23Search; postApiV61M23ActionsValidate; postApiV61M23ActionsApprove; +37 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M24-S01 | `/app/m24/ai-governance-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M24","screenId":"M24-S01","route":"/app/m24/ai-governance-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M24Health; getApiV61M24Dashboard; postApiV61M24Search; postApiV61M24ActionsValidate; postApiV61M24ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M24-S02 | `/app/m24/model-registry` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M24","screenId":"M24-S02","route":"/app/m24/model-registry","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M24Health; getApiV61M24Dashboard; postApiV61M24Search; postApiV61M24ActionsValidate; postApiV61M24ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M24-S03 | `/app/m24/bias-drift-monitor` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M24","screenId":"M24-S03","route":"/app/m24/bias-drift-monitor","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M24Health; getApiV61M24Dashboard; postApiV61M24Search; postApiV61M24ActionsValidate; postApiV61M24ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M24-S04 | `/app/m24/human-override-audit` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M24","screenId":"M24-S04","route":"/app/m24/human-override-audit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M24Health; getApiV61M24Dashboard; postApiV61M24Search; postApiV61M24ActionsValidate; postApiV61M24ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M24-S05 | `/app/m24/regulatory-boundary-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M24","screenId":"M24-S05","route":"/app/m24/regulatory-boundary-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M24Health; getApiV61M24Dashboard; postApiV61M24Search; postApiV61M24ActionsValidate; postApiV61M24ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M25-S01 | `/app/m25/integration-hub` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M25","screenId":"M25-S01","route":"/app/m25/integration-hub","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M25Health; getApiV61M25Dashboard; postApiV61M25Search; postApiV61M25ActionsValidate; postApiV61M25ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M25-S02 | `/app/m25/fhir-mapping-viewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M25","screenId":"M25-S02","route":"/app/m25/fhir-mapping-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M25Health; getApiV61M25Dashboard; postApiV61M25Search; postApiV61M25ActionsValidate; postApiV61M25ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M25-S03 | `/app/m25/hl7-v2-feed-monitor` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M25","screenId":"M25-S03","route":"/app/m25/hl7-v2-feed-monitor","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M25Health; getApiV61M25Dashboard; postApiV61M25Search; postApiV61M25ActionsValidate; postApiV61M25ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M25-S04 | `/app/m25/x12-transaction-dashboard` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M25","screenId":"M25-S04","route":"/app/m25/x12-transaction-dashboard","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M25Health; getApiV61M25Dashboard; postApiV61M25Search; postApiV61M25ActionsValidate; postApiV61M25ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M25-S05 | `/app/m25/rtls-adapter-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M25","screenId":"M25-S05","route":"/app/m25/rtls-adapter-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M25Health; getApiV61M25Dashboard; postApiV61M25Search; postApiV61M25ActionsValidate; postApiV61M25ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M26-S01 | `/app/m26/data-cloud-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M26","screenId":"M26-S01","route":"/app/m26/data-cloud-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M26Health; getApiV61M26Dashboard; postApiV61M26Search; postApiV61M26ActionsValidate; postApiV61M26ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M26-S02 | `/app/m26/knowledge-graph-explorer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M26","screenId":"M26-S02","route":"/app/m26/knowledge-graph-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M26Health; getApiV61M26Dashboard; postApiV61M26Search; postApiV61M26ActionsValidate; postApiV61M26ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M26-S03 | `/app/m26/search-vector-admin` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M26","screenId":"M26-S03","route":"/app/m26/search-vector-admin","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M26Health; getApiV61M26Dashboard; postApiV61M26Search; postApiV61M26ActionsValidate; postApiV61M26ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M26-S04 | `/app/m26/retention-policy-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M26","screenId":"M26-S04","route":"/app/m26/retention-policy-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M26Health; getApiV61M26Dashboard; postApiV61M26Search; postApiV61M26ActionsValidate; postApiV61M26ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M26-S05 | `/app/m26/data-quality-monitor` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M26","screenId":"M26-S05","route":"/app/m26/data-quality-monitor","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M26Health; getApiV61M26Dashboard; postApiV61M26Search; postApiV61M26ActionsValidate; postApiV61M26ActionsApprove; +34 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M27-S01 | `/app/m27/hybrid-care-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M27","screenId":"M27-S01","route":"/app/m27/hybrid-care-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M27Health; getApiV61M27Dashboard; postApiV61M27Search; postApiV61M27ActionsValidate; postApiV61M27ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M27-S02 | `/app/m27/telehealth-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M27","screenId":"M27-S02","route":"/app/m27/telehealth-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M27Health; getApiV61M27Dashboard; postApiV61M27Search; postApiV61M27ActionsValidate; postApiV61M27ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M27-S03 | `/app/m27/rpm-rtm-signal-monitor` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M27","screenId":"M27-S03","route":"/app/m27/rpm-rtm-signal-monitor","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M27Health; getApiV61M27Dashboard; postApiV61M27Search; postApiV61M27ActionsValidate; postApiV61M27ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M27-S04 | `/app/m27/remote-escalation-panel` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M27","screenId":"M27-S04","route":"/app/m27/remote-escalation-panel","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M27Health; getApiV61M27Dashboard; postApiV61M27Search; postApiV61M27ActionsValidate; postApiV61M27ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M27-S05 | `/app/m27/device-onboarding-workflow` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M27","screenId":"M27-S05","route":"/app/m27/device-onboarding-workflow","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M27Health; getApiV61M27Dashboard; postApiV61M27Search; postApiV61M27ActionsValidate; postApiV61M27ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M28-S01 | `/app/m28/rules-studio` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M28","screenId":"M28-S01","route":"/app/m28/rules-studio","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M28Health; getApiV61M28Dashboard; postApiV61M28Search; postApiV61M28ActionsValidate; postApiV61M28ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M28-S02 | `/app/m28/standing-order-builder` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M28","screenId":"M28-S02","route":"/app/m28/standing-order-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M28Health; getApiV61M28Dashboard; postApiV61M28Search; postApiV61M28ActionsValidate; postApiV61M28ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M28-S03 | `/app/m28/payer-rule-editor` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M28","screenId":"M28-S03","route":"/app/m28/payer-rule-editor","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M28Health; getApiV61M28Dashboard; postApiV61M28Search; postApiV61M28ActionsValidate; postApiV61M28ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M28-S04 | `/app/m28/stop-logic-matrix` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M28","screenId":"M28-S04","route":"/app/m28/stop-logic-matrix","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M28Health; getApiV61M28Dashboard; postApiV61M28Search; postApiV61M28ActionsValidate; postApiV61M28ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M28-S05 | `/app/m28/simulation-test-harness` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M28","screenId":"M28-S05","route":"/app/m28/simulation-test-harness","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M28Health; getApiV61M28Dashboard; postApiV61M28Search; postApiV61M28ActionsValidate; postApiV61M28ActionsApprove; +31 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M29-S01 | `/app/m29/excellence-loop-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M29","screenId":"M29-S01","route":"/app/m29/excellence-loop-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M29Health; getApiV61M29Dashboard; postApiV61M29Search; postApiV61M29ActionsValidate; postApiV61M29ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M29-S02 | `/app/m29/defect-log` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M29","screenId":"M29-S02","route":"/app/m29/defect-log","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M29Health; getApiV61M29Dashboard; postApiV61M29Search; postApiV61M29ActionsValidate; postApiV61M29ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M29-S03 | `/app/m29/training-assignment-tracker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M29","screenId":"M29-S03","route":"/app/m29/training-assignment-tracker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M29Health; getApiV61M29Dashboard; postApiV61M29Search; postApiV61M29ActionsValidate; postApiV61M29ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M29-S04 | `/app/m29/root-cause-analysis-canvas` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M29","screenId":"M29-S04","route":"/app/m29/root-cause-analysis-canvas","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M29Health; getApiV61M29Dashboard; postApiV61M29Search; postApiV61M29ActionsValidate; postApiV61M29ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M29-S05 | `/app/m29/improvement-experiment-tracker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M29","screenId":"M29-S05","route":"/app/m29/improvement-experiment-tracker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M29Health; getApiV61M29Dashboard; postApiV61M29Search; postApiV61M29ActionsValidate; postApiV61M29ActionsApprove; +28 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M30-S01 | `/app/m30/primary-care-service-playbook-home` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M30","screenId":"M30-S01","route":"/app/m30/primary-care-service-playbook-home","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M30Health; getApiV61M30Dashboard; postApiV61M30Search; postApiV61M30ActionsValidate; postApiV61M30ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M30-S02 | `/app/m30/awv-ippe-playbook-builder` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M30","screenId":"M30-S02","route":"/app/m30/awv-ippe-playbook-builder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M30Health; getApiV61M30Dashboard; postApiV61M30Search; postApiV61M30ActionsValidate; postApiV61M30ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M30-S03 | `/app/m30/tcm-playbook-command-view` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M30","screenId":"M30-S03","route":"/app/m30/tcm-playbook-command-view","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M30Health; getApiV61M30Dashboard; postApiV61M30Search; postApiV61M30ActionsValidate; postApiV61M30ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M30-S04 | `/app/m30/chronic-disease-follow-up-playbook` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M30","screenId":"M30-S04","route":"/app/m30/chronic-disease-follow-up-playbook","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M30Health; getApiV61M30Dashboard; postApiV61M30Search; postApiV61M30ActionsValidate; postApiV61M30ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M30-S05 | `/app/m30/procedure-vaccine-lab-service-guardrail-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M30","screenId":"M30-S05","route":"/app/m30/procedure-vaccine-lab-service-guardrail-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","aiBoundaryLabel":"Draft-only AI governance placeholder","modelActionState":"no_ai_execution"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M30Health; getApiV61M30Dashboard; postApiV61M30Search; postApiV61M30ActionsValidate; postApiV61M30ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M31-S01 | `/app/m31/specialty-pack-catalog` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M31","screenId":"M31-S01","route":"/app/m31/specialty-pack-catalog","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M31Health; getApiV61M31Dashboard; postApiV61M31Search; postApiV61M31ActionsValidate; postApiV61M31ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M31-S02 | `/app/m31/specialty-workflow-composer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M31","screenId":"M31-S02","route":"/app/m31/specialty-workflow-composer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M31Health; getApiV61M31Dashboard; postApiV61M31Search; postApiV61M31ActionsValidate; postApiV61M31ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M31-S03 | `/app/m31/specialty-ui-pack-previewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M31","screenId":"M31-S03","route":"/app/m31/specialty-ui-pack-previewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M31Health; getApiV61M31Dashboard; postApiV61M31Search; postApiV61M31ActionsValidate; postApiV61M31ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M31-S04 | `/app/m31/specialty-metric-and-rcm-mapper` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M31","screenId":"M31-S04","route":"/app/m31/specialty-metric-and-rcm-mapper","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","safetyBoardLabel":"Synthetic room safety board","roomReadyCount":7,"infectionControlActionState":"display_only"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M31Health; getApiV61M31Dashboard; postApiV61M31Search; postApiV61M31ActionsValidate; postApiV61M31ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M31-S05 | `/app/m31/specialty-deployment-simulator` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M31","screenId":"M31-S05","route":"/app/m31/specialty-deployment-simulator","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M31Health; getApiV61M31Dashboard; postApiV61M31Search; postApiV61M31ActionsValidate; postApiV61M31ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M32-S01 | `/app/m32/supervision-assignment-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M32","screenId":"M32-S01","route":"/app/m32/supervision-assignment-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M32Health; getApiV61M32Dashboard; postApiV61M32Search; postApiV61M32ActionsValidate; postApiV61M32ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M32-S02 | `/app/m32/chart-review-queue` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M32","screenId":"M32-S02","route":"/app/m32/chart-review-queue","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M32Health; getApiV61M32Dashboard; postApiV61M32Search; postApiV61M32ActionsValidate; postApiV61M32ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M32-S03 | `/app/m32/medical-director-oversight-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M32","screenId":"M32-S03","route":"/app/m32/medical-director-oversight-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M32Health; getApiV61M32Dashboard; postApiV61M32Search; postApiV61M32ActionsValidate; postApiV61M32ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M32-S04 | `/app/m32/credentialing-and-payer-enrollment-tracker` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M32","screenId":"M32-S04","route":"/app/m32/credentialing-and-payer-enrollment-tracker","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M32Health; getApiV61M32Dashboard; postApiV61M32Search; postApiV61M32ActionsValidate; postApiV61M32ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M32-S05 | `/app/m32/scope-policy-matrix` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M32","screenId":"M32-S05","route":"/app/m32/scope-policy-matrix","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M32Health; getApiV61M32Dashboard; postApiV61M32Search; postApiV61M32ActionsValidate; postApiV61M32ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M33-S01 | `/app/m33/value-based-contract-cockpit` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M33","screenId":"M33-S01","route":"/app/m33/value-based-contract-cockpit","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M33Health; getApiV61M33Dashboard; postApiV61M33Search; postApiV61M33ActionsValidate; postApiV61M33ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M33-S02 | `/app/m33/stars-and-hedis-performance-studio` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M33","screenId":"M33-S02","route":"/app/m33/stars-and-hedis-performance-studio","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M33Health; getApiV61M33Dashboard; postApiV61M33Search; postApiV61M33ActionsValidate; postApiV61M33ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M33-S03 | `/app/m33/risk-adjustment-review-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M33","screenId":"M33-S03","route":"/app/m33/risk-adjustment-review-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M33Health; getApiV61M33Dashboard; postApiV61M33Search; postApiV61M33ActionsValidate; postApiV61M33ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M33-S04 | `/app/m33/payer-attribution-explorer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M33","screenId":"M33-S04","route":"/app/m33/payer-attribution-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M33Health; getApiV61M33Dashboard; postApiV61M33Search; postApiV61M33ActionsValidate; postApiV61M33ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M33-S05 | `/app/m33/incentive-opportunity-modeler` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M33","screenId":"M33-S05","route":"/app/m33/incentive-opportunity-modeler","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","queueLabel":"Synthetic revenue review queue","candidateCount":9,"billingActionState":"human_review_required_not_executable"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M33Health; getApiV61M33Dashboard; postApiV61M33Search; postApiV61M33ActionsValidate; postApiV61M33ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M34-S01 | `/app/m34/developer-portal-home` | screenContext; sourceTrace; artifactFilters; artifactRows; selectedArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M34","screenId":"M34-S01","route":"/app/m34/developer-portal-home","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M34Health; getApiV61M34Dashboard; postApiV61M34Search; postApiV61M34ActionsValidate; postApiV61M34ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M34-S02 | `/app/m34/sdk-explorer` | screenContext; sourceTrace; artifactFilters; artifactRows; selectedArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M34","screenId":"M34-S02","route":"/app/m34/sdk-explorer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M34Health; getApiV61M34Dashboard; postApiV61M34Search; postApiV61M34ActionsValidate; postApiV61M34ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M34-S03 | `/app/m34/api-key-and-environment-console` | screenContext; sourceTrace; artifactFilters; artifactRows; selectedArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M34","screenId":"M34-S03","route":"/app/m34/api-key-and-environment-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M34Health; getApiV61M34Dashboard; postApiV61M34Search; postApiV61M34ActionsValidate; postApiV61M34ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M34-S04 | `/app/m34/sandbox-data-seeder` | screenContext; sourceTrace; artifactFilters; artifactRows; selectedArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M34","screenId":"M34-S04","route":"/app/m34/sandbox-data-seeder","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","dataLabel":"Synthetic data platform metadata","objectCount":22,"storageActionState":"no_database_access"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M34Health; getApiV61M34Dashboard; postApiV61M34Search; postApiV61M34ActionsValidate; postApiV61M34ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M34-S05 | `/app/m34/codex-build-harness-dashboard` | screenContext; sourceTrace; artifactFilters; artifactRows; selectedArtifact; disabledActionContext; reviewContext; safetyBoundary; +7 more | {"moduleId":"M34","screenId":"M34-S05","route":"/app/m34/codex-build-harness-dashboard","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","worklistLabel":"Synthetic operational worklist","openItemCount":18,"reviewStatus":"human_review_required","actionState":"disabled_static_shell"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M34Health; getApiV61M34Dashboard; postApiV61M34Search; postApiV61M34ActionsValidate; postApiV61M34ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M35-S01 | `/app/m35/security-operations-center` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M35","screenId":"M35-S01","route":"/app/m35/security-operations-center","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","securityLabel":"Synthetic security readiness board","controlCount":16,"securityActionState":"no_incident_or_cloud_action"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M35Health; getApiV61M35Dashboard; postApiV61M35Search; postApiV61M35ActionsValidate; postApiV61M35ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M35-S02 | `/app/m35/incident-response-console` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M35","screenId":"M35-S02","route":"/app/m35/incident-response-console","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","securityLabel":"Synthetic security readiness board","controlCount":16,"securityActionState":"no_incident_or_cloud_action"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M35Health; getApiV61M35Dashboard; postApiV61M35Search; postApiV61M35ActionsValidate; postApiV61M35ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M35-S03 | `/app/m35/downtime-command-board` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M35","screenId":"M35-S03","route":"/app/m35/downtime-command-board","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","securityLabel":"Synthetic security readiness board","controlCount":16,"securityActionState":"no_incident_or_cloud_action"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M35Health; getApiV61M35Dashboard; postApiV61M35Search; postApiV61M35ActionsValidate; postApiV61M35ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M35-S04 | `/app/m35/business-continuity-runbook-viewer` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M35","screenId":"M35-S04","route":"/app/m35/business-continuity-runbook-viewer","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","securityLabel":"Synthetic security readiness board","controlCount":16,"securityActionState":"no_incident_or_cloud_action"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M35Health; getApiV61M35Dashboard; postApiV61M35Search; postApiV61M35ActionsValidate; postApiV61M35ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |
| M35-S05 | `/app/m35/recovery-drill-simulator` | screenContext; sourceTrace; staticNavigationMetadata; disabledActionContext; reviewContext; safetyBoundary; moduleId; screenId; +5 more | {"moduleId":"M35","screenId":"M35-S05","route":"/app/m35/recovery-drill-simulator","tenantLabel":"AURA Reference Clinic","siteLabel":"Reference Site 01","sourceStatus":"source_metadata_only","handlerStatus":"runtime_behavior_disabled","auditRef":"not_persisted","permissions":"metadata_only_not_enforced","securityLabel":"Synthetic security readiness board","controlCount":16,"securityActionState":"no_incident_or_cloud_action"} | None currently editable. Future editable fields must be source-backed and disabled until implemented. | Do not accept raw PHI, clinical free text, billing free text, AI output, secrets, tokens, external IDs, or payload snippets in design fixtures.; Unknown IDs must render safe unknown/degraded state labels without inferring screens or data.; Editable controls remain disabled until a future implementation SPEC_GAP authorizes the behavior. | Current static shell only; future source-backed OpenAPI references include getApiV61M35Health; getApiV61M35Dashboard; postApiV61M35Search; postApiV61M35ActionsValidate; postApiV61M35ActionsApprove; +21 more. Do not call these from Figma or design prototypes. | Do not expose PHI, patient identifiers, external IDs, raw payloads, secrets, tokens, coordinates, clinical text, billing text, AI output, or live integration data. Use labels, counts, IDs, source references, and disabled-state metadata only. |

## Major Screen Mock Data Examples

## First Workflow Synthetic Data Contract

For the M07/M16/M17 workflow routes, Figma should use the shared synthetic contract below. These fields are display-only unless a future SPEC_GAP explicitly authorizes runtime behavior.

```json
{
  "workflowId": "m07-m16-m17-first-end-to-end-synthetic-clinic-workflow",
  "milestones": [
    "stabilized M07/M16/M17 baseline",
    "design/Figma-ready handoff",
    "first end-to-end synthetic clinic workflow"
  ],
  "selectedVisitLabel": "Synthetic Visit A",
  "siteLabel": "Reference Site 01",
  "ownerRoleLabel": "MA Pod 1",
  "npRoleLabel": "NP Owner",
  "readinessLabel": "readiness_yellow",
  "reviewRequirement": "human_review_required",
  "auditRef": "not_persisted",
  "permissions": "metadata_only_not_enforced",
  "localSelectionPersists": false,
  "productBehaviorImplemented": false,
  "disabledRuntimeExpansionLabels": [
    "persistence blocked",
    "live API wiring blocked",
    "RBAC enforcement blocked",
    "audit persistence blocked",
    "workflow routing blocked",
    "writeback blocked",
    "patient messaging blocked",
    "AI output blocked"
  ]
}
```

Editable fields: none. Local selection and local filters may appear interactive in the browser but reset on refresh and do not call a backend. Validation requirements: reject or avoid PHI-like values, real identifiers, external IDs, raw payloads, clinical text, billing text, AI output, secrets, tokens, and patient-like records. Backend endpoint/server action used: none.

### M00 — AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio

Primary example screen: M00-S01 Tenant setup wizard (`/app/m00/tenant-setup-wizard`)

```json
{
  "moduleId": "M00",
  "moduleName": "AURA Admin Studio: Platform Shell, Tenant Administration, and Configuration Studio",
  "example": {
    "moduleId": "M00",
    "screenId": "M00-S01",
    "route": "/app/m00/tenant-setup-wizard",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic Work task queue",
    "openItemCount": 4,
    "reviewStatus": "human_review_required",
    "actionState": "synthetic_product_surface_disabled_runtime",
    "productSurface": "task ownership, due-window, SLA, escalation, and workflow-trace labels only",
    "runtimeBoundary": "no task mutation, workflow execution, events, audit persistence, API calls, database access, writeback, or messages"
  },
  "screenItems": [
    {
      "screenId": "M00-S01",
      "route": "/app/m00/tenant-setup-wizard",
      "exampleItemLabel": "Synthetic M00 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M00-S02",
      "route": "/app/m00/feature-flag-matrix",
      "exampleItemLabel": "Synthetic M00 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M00-S03",
      "route": "/app/m00/rule-pack-publish-flow",
      "exampleItemLabel": "Synthetic M00 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M00-S04",
      "route": "/app/m00/configuration-diff-viewer",
      "exampleItemLabel": "Synthetic M00 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M00-S05",
      "route": "/app/m00/environment-readiness-board",
      "exampleItemLabel": "Synthetic M00 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

## Implemented Synthetic Workflow Data Examples

These examples are safe labels for the current synthetic M07-to-M17 slice. They are not patient records and must not be replaced with PHI-like values in Figma, fixtures, or demos.

| Screen | Dynamic fields displayed | Example realistic safe values | Editable fields | Validation requirements | Backend endpoint/server action |
|---|---|---|---|---|---|
| M07-S01 through M07-S05 | `visitLabel`, `visitTypeLabel`, `ownerLabel`, `npLabel`, `timeWindowLabel`, `readinessLabel`, `lockStatus`, `taskLabel`, `status`, `priorityLabel`, `dueWindowLabel`, `sourceRef`, `disabledAction` | `Synthetic Visit A`; `AWV/IPPE readiness`; `MA Pod 1`; `NP Owner`; `Morning block`; `readiness_yellow`; `human_review_required`; `Confirm source links for readiness packet`; `needs_review`; `high`; `Before huddle`; `M07_ui_core_behavior`; `Writeback disabled` | Local selection/filter/task-review state only; React in-memory state resets on refresh. No persisted edits. | No patient names, MRNs, DOBs, addresses, phone/email, payer IDs, chart IDs, claim IDs, diagnosis text, medication text, billing text, clinical free text, AI output, tokens, secrets, payload snippets, or external IDs. | None. React in-memory synthetic state only. |
| M16-S05 | `bridgeId`, `visitLabel`, `readinessLabel`, `handoffStatus`, `reviewRequirement`, `blockerCount`, `taskCount`, `auditRef`, `sourceScreenId`, `forbiddenRuntimeActions` | `m07-m16-m17-synthetic-handoff-bridge`; `Synthetic Visit B`; `readiness_red`; `draft_only`; `human_review_required`; `2`; `4`; `not_persisted`; `M07-S05`; `finalize handoff disabled` | Local handoff row selection only. | Must not complete rooming, record vitals, perform screening, execute standing orders, finalize handoff, write audit, write back, send message, route workflow, or call API. | None. Read-only synthetic bridge. |
| M17-S04 | `bridgeId`, `visitLabel`, `readinessLabel`, `handoffStatus`, `reviewRequirement`, `staffCompletedPreparation`, `npDecisionsNeeded`, `sourceArtifacts`, `forbiddenRuntimeActions` | `m07-m16-m17-synthetic-handoff-bridge`; `Synthetic Visit D`; `readiness_black`; `draft_only`; `human_review_required`; `Source-link labels reviewed`; `Review safety-boundary label`; `docs/generated/spec-index.md#M17-S04`; `acknowledge handoff disabled` | Local handoff row selection only. | Must not provide NP decision support, acknowledge prompts, complete chart review, decide clinical plan, place orders, determine medical necessity, code, charge, writeback, or persist audit. | None. Read-only synthetic bridge. |

### M01 — AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement

Primary example screen: M01-S01 Role builder (`/app/m01/role-builder`)

```json
{
  "moduleId": "M01",
  "moduleName": "AURA Trust: Identity, Access, RBAC/ABAC, Consent, and Privacy Enforcement",
  "example": {
    "moduleId": "M01",
    "screenId": "M01-S01",
    "route": "/app/m01/role-builder",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "accessGovernanceLabel": "Synthetic access governance review",
    "reviewItemCount": 12,
    "actionState": "access_enforcement_disabled"
  },
  "screenItems": [
    {
      "screenId": "M01-S01",
      "route": "/app/m01/role-builder",
      "exampleItemLabel": "Synthetic M01 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M01-S02",
      "route": "/app/m01/entra-group-mapping",
      "exampleItemLabel": "Synthetic M01 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M01-S03",
      "route": "/app/m01/access-review-queue",
      "exampleItemLabel": "Synthetic M01 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M01-S04",
      "route": "/app/m01/break-glass-console",
      "exampleItemLabel": "Synthetic M01 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M01-S05",
      "route": "/app/m01/consent-roi-viewer",
      "exampleItemLabel": "Synthetic M01 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M02 — AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine

Primary example screen: M02-S01 Live clinic map (`/app/m02/live-clinic-map`)

```json
{
  "moduleId": "M02",
  "moduleName": "AURA Flow RTLS: Clinic Digital Twin and RTLS Fusion Engine",
  "example": {
    "moduleId": "M02",
    "screenId": "M02-S01",
    "route": "/app/m02/live-clinic-map",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M02-S01",
      "route": "/app/m02/live-clinic-map",
      "exampleItemLabel": "Synthetic M02 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M02-S02",
      "route": "/app/m02/rtls-anchor-health-board",
      "exampleItemLabel": "Synthetic M02 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M02-S03",
      "route": "/app/m02/location-confidence-timeline",
      "exampleItemLabel": "Synthetic M02 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M02-S04",
      "route": "/app/m02/asset-proximity-view",
      "exampleItemLabel": "Synthetic M02 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M02-S05",
      "route": "/app/m02/rtls-simulation-console",
      "exampleItemLabel": "Synthetic M02 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M03 — AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State

Primary example screen: M03-S01 Visit Readiness Graph canvas (`/app/m03/visit-readiness-graph-canvas`)

```json
{
  "moduleId": "M03",
  "moduleName": "AURA Readiness Graph: Visit Readiness Graph and Shared Encounter State",
  "example": {
    "moduleId": "M03",
    "screenId": "M03-S01",
    "route": "/app/m03/visit-readiness-graph-canvas",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "dataLabel": "Synthetic data platform metadata",
    "objectCount": 22,
    "storageActionState": "no_database_access"
  },
  "screenItems": [
    {
      "screenId": "M03-S01",
      "route": "/app/m03/visit-readiness-graph-canvas",
      "exampleItemLabel": "Synthetic M03 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M03-S02",
      "route": "/app/m03/score-dissection-drawer",
      "exampleItemLabel": "Synthetic M03 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M03-S03",
      "route": "/app/m03/patient-state-timeline",
      "exampleItemLabel": "Synthetic M03 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M03-S04",
      "route": "/app/m03/stop-warning-logic-panel",
      "exampleItemLabel": "Synthetic M03 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M03-S05",
      "route": "/app/m03/cross-module-dependency-view",
      "exampleItemLabel": "Synthetic M03 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M04 — AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues

Primary example screen: M04-S01 Work queue board (`/app/m04/work-queue-board`)

```json
{
  "moduleId": "M04",
  "moduleName": "AURA Work: Event Fabric, Workflow Engine, Task Orchestration, and Work Queues",
  "example": {
    "moduleId": "M04",
    "screenId": "M04-S01",
    "route": "/app/m04/work-queue-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M04-S01",
      "route": "/app/m04/work-queue-board",
      "exampleItemLabel": "Scrub blocker review",
      "status": "review_needed",
      "actionState": "disabled_runtime_controls"
    },
    {
      "screenId": "M04-S02",
      "route": "/app/m04/task-sla-heatmap",
      "exampleItemLabel": "SLA pressure review",
      "status": "at_risk",
      "actionState": "disabled_runtime_controls"
    },
    {
      "screenId": "M04-S03",
      "route": "/app/m04/workflow-run-inspector",
      "exampleItemLabel": "Workflow trace review",
      "status": "source_metadata_only",
      "actionState": "disabled_runtime_controls"
    },
    {
      "screenId": "M04-S04",
      "route": "/app/m04/escalation-chain-viewer",
      "exampleItemLabel": "Escalation path review",
      "status": "human_review_required",
      "actionState": "disabled_runtime_controls"
    },
    {
      "screenId": "M04-S05",
      "route": "/app/m04/temporal-execution-trace",
      "exampleItemLabel": "Temporal-style trace review",
      "status": "source_metadata_only",
      "actionState": "disabled_runtime_controls"
    }
  ]
}
```

### M05 — AURA Panel: Panel Intelligence and Proactive Outreach Engine

Primary example screen: M05-S01 Panel risk registry (`/app/m05/panel-risk-registry`)

```json
{
  "moduleId": "M05",
  "moduleName": "AURA Panel: Panel Intelligence and Proactive Outreach Engine",
  "example": {
    "moduleId": "M05",
    "screenId": "M05-S01",
    "route": "/app/m05/panel-risk-registry",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M05-S01",
      "route": "/app/m05/panel-risk-registry",
      "exampleItemLabel": "Synthetic M05 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M05-S02",
      "route": "/app/m05/outreach-campaign-builder",
      "exampleItemLabel": "Synthetic M05 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M05-S03",
      "route": "/app/m05/recall-gap-board",
      "exampleItemLabel": "Synthetic M05 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M05-S04",
      "route": "/app/m05/no-show-risk-segmenter",
      "exampleItemLabel": "Synthetic M05 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M05-S05",
      "route": "/app/m05/value-based-opportunity-explorer",
      "exampleItemLabel": "Synthetic M05 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M06 — AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design

Primary example screen: M06-S01 Smart schedule board (`/app/m06/smart-schedule-board`)

```json
{
  "moduleId": "M06",
  "moduleName": "AURA Access: Scheduling, Access, Visit-Type Optimization, and Capacity Design",
  "example": {
    "moduleId": "M06",
    "screenId": "M06-S01",
    "route": "/app/m06/smart-schedule-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "boardLabel": "Synthetic schedule board",
    "openSlotCount": 12,
    "visitLengthMinutes": 30,
    "actionState": "booking_disabled"
  },
  "screenItems": [
    {
      "screenId": "M06-S01",
      "route": "/app/m06/smart-schedule-board",
      "exampleItemLabel": "Synthetic M06 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M06-S02",
      "route": "/app/m06/capacity-simulator",
      "exampleItemLabel": "Synthetic M06 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M06-S03",
      "route": "/app/m06/visit-type-classifier",
      "exampleItemLabel": "Synthetic M06 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M06-S04",
      "route": "/app/m06/slot-template-studio",
      "exampleItemLabel": "Synthetic M06 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M06-S05",
      "route": "/app/m06/provider-ma-continuity-map",
      "exampleItemLabel": "Synthetic M06 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M07 — AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine

Primary example screen: M07-S01 Pre-Visit Command Center (`/app/m07/pre-visit-command-center`)

```json
{
  "moduleId": "M07",
  "moduleName": "AURA PreVisit: Pre-Visit OS, Chart Scrub, Readiness Lock, and Huddle Engine",
  "example": {
    "moduleId": "M07",
    "screenId": "M07-S01",
    "route": "/app/m07/pre-visit-command-center",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M07-S01",
      "route": "/app/m07/pre-visit-command-center",
      "exampleItemLabel": "Synthetic M07 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M07-S02",
      "route": "/app/m07/day-before-scrub-board",
      "exampleItemLabel": "Synthetic M07 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M07-S03",
      "route": "/app/m07/huddle-board",
      "exampleItemLabel": "Synthetic M07 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M07-S04",
      "route": "/app/m07/readiness-lock-console",
      "exampleItemLabel": "Synthetic M07 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M07-S05",
      "route": "/app/m07/np-handoff-builder",
      "exampleItemLabel": "Synthetic M07 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M08 — AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness

Primary example screen: M08-S01 Front Desk Cockpit (`/app/m08/front-desk-cockpit`)

```json
{
  "moduleId": "M08",
  "moduleName": "AURA FrontDesk: Registration, Patient Identity, Consent, and Front Desk Readiness",
  "example": {
    "moduleId": "M08",
    "screenId": "M08-S01",
    "route": "/app/m08/front-desk-cockpit",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M08-S01",
      "route": "/app/m08/front-desk-cockpit",
      "exampleItemLabel": "Synthetic M08 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M08-S02",
      "route": "/app/m08/identity-verification-panel",
      "exampleItemLabel": "Synthetic M08 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M08-S03",
      "route": "/app/m08/eligibility-exception-drawer",
      "exampleItemLabel": "Synthetic M08 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M08-S04",
      "route": "/app/m08/financial-script-assistant",
      "exampleItemLabel": "Synthetic M08 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M08-S05",
      "route": "/app/m08/check-in-queue",
      "exampleItemLabel": "Synthetic M08 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M09 — AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval

Primary example screen: M09-S01 Records retrieval workbench (`/app/m09/records-retrieval-workbench`)

```json
{
  "moduleId": "M09",
  "moduleName": "AURA Records: Records, HIE, ADT, Diagnostics, and External Data Retrieval",
  "example": {
    "moduleId": "M09",
    "screenId": "M09-S01",
    "route": "/app/m09/records-retrieval-workbench",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "dataLabel": "Synthetic data platform metadata",
    "objectCount": 22,
    "storageActionState": "no_database_access"
  },
  "screenItems": [
    {
      "screenId": "M09-S01",
      "route": "/app/m09/records-retrieval-workbench",
      "exampleItemLabel": "Synthetic M09 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M09-S02",
      "route": "/app/m09/adt-event-feed",
      "exampleItemLabel": "Synthetic M09 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M09-S03",
      "route": "/app/m09/outside-document-summarizer",
      "exampleItemLabel": "Synthetic M09 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M09-S04",
      "route": "/app/m09/missing-data-queue",
      "exampleItemLabel": "Synthetic M09 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M09-S05",
      "route": "/app/m09/source-provenance-viewer",
      "exampleItemLabel": "Synthetic M09 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M10 — AURA Medication Sentinel: Medication and Pharmacy Intelligence

Primary example screen: M10-S01 Medication review workbench (`/app/m10/medication-review-workbench`)

```json
{
  "moduleId": "M10",
  "moduleName": "AURA Medication Sentinel: Medication and Pharmacy Intelligence",
  "example": {
    "moduleId": "M10",
    "screenId": "M10-S01",
    "route": "/app/m10/medication-review-workbench",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "reviewLabel": "Synthetic medication metadata review",
    "itemCount": 14,
    "medicationActionState": "not_executable"
  },
  "screenItems": [
    {
      "screenId": "M10-S01",
      "route": "/app/m10/medication-review-workbench",
      "exampleItemLabel": "Synthetic M10 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M10-S02",
      "route": "/app/m10/fill-history-timeline",
      "exampleItemLabel": "Synthetic M10 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M10-S03",
      "route": "/app/m10/formulary-barrier-queue",
      "exampleItemLabel": "Synthetic M10 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M10-S04",
      "route": "/app/m10/pdmp-workflow-tracker",
      "exampleItemLabel": "Synthetic M10 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M10-S05",
      "route": "/app/m10/refill-synchronization-panel",
      "exampleItemLabel": "Synthetic M10 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M11 — AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience

Primary example screen: M11-S01 Revenue readiness board (`/app/m11/revenue-readiness-board`)

```json
{
  "moduleId": "M11",
  "moduleName": "AURA RevCycle: Eligibility, Estimates, Payments, Notices, and Financial Experience",
  "example": {
    "moduleId": "M11",
    "screenId": "M11-S01",
    "route": "/app/m11/revenue-readiness-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M11-S01",
      "route": "/app/m11/revenue-readiness-board",
      "exampleItemLabel": "Synthetic M11 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M11-S02",
      "route": "/app/m11/estimate-gfe-workbench",
      "exampleItemLabel": "Synthetic M11 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M11-S03",
      "route": "/app/m11/patient-responsibility-panel",
      "exampleItemLabel": "Synthetic M11 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M11-S04",
      "route": "/app/m11/payment-plan-assistant",
      "exampleItemLabel": "Synthetic M11 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M11-S05",
      "route": "/app/m11/financial-assistance-router",
      "exampleItemLabel": "Synthetic M11 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M12 — AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention

Primary example screen: M12-S01 Payer rules library (`/app/m12/payer-rules-library`)

```json
{
  "moduleId": "M12",
  "moduleName": "AURA Auth: Payer Rules, Referrals, Prior Authorization, Medical Necessity, and Denial Prevention",
  "example": {
    "moduleId": "M12",
    "screenId": "M12-S01",
    "route": "/app/m12/payer-rules-library",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M12-S01",
      "route": "/app/m12/payer-rules-library",
      "exampleItemLabel": "Synthetic M12 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M12-S02",
      "route": "/app/m12/authorization-workbench",
      "exampleItemLabel": "Synthetic M12 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M12-S03",
      "route": "/app/m12/referral-tracker",
      "exampleItemLabel": "Synthetic M12 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M12-S04",
      "route": "/app/m12/medical-necessity-checker",
      "exampleItemLabel": "Synthetic M12 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M12-S05",
      "route": "/app/m12/denial-prevention-queue",
      "exampleItemLabel": "Synthetic M12 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M13 — AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting

Primary example screen: M13-S01 QualityGuard registry (`/app/m13/qualityguard-registry`)

```json
{
  "moduleId": "M13",
  "moduleName": "AURA QualityGuard: Measure Logic, Care Gaps, Outcomes, and Structured Reporting",
  "example": {
    "moduleId": "M13",
    "screenId": "M13-S01",
    "route": "/app/m13/qualityguard-registry",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M13-S01",
      "route": "/app/m13/qualityguard-registry",
      "exampleItemLabel": "Synthetic M13 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M13-S02",
      "route": "/app/m13/care-gap-workbench",
      "exampleItemLabel": "Synthetic M13 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M13-S03",
      "route": "/app/m13/measure-definition-studio",
      "exampleItemLabel": "Synthetic M13 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M13-S04",
      "route": "/app/m13/structured-exclusion-panel",
      "exampleItemLabel": "Synthetic M13 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M13-S05",
      "route": "/app/m13/outcome-trend-explorer",
      "exampleItemLabel": "Synthetic M13 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M14 — AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools

Primary example screen: M14-S01 InfectionShield room board (`/app/m14/infectionshield-room-board`)

```json
{
  "moduleId": "M14",
  "moduleName": "AURA InfectionShield: Outpatient Infection Control, Room Safety, PPE, Cleaning, and Exposure Tools",
  "example": {
    "moduleId": "M14",
    "screenId": "M14-S01",
    "route": "/app/m14/infectionshield-room-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "safetyBoardLabel": "Synthetic room safety board",
    "roomReadyCount": 7,
    "infectionControlActionState": "display_only"
  },
  "screenItems": [
    {
      "screenId": "M14-S01",
      "route": "/app/m14/infectionshield-room-board",
      "exampleItemLabel": "Synthetic M14 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M14-S02",
      "route": "/app/m14/ppe-readiness-panel",
      "exampleItemLabel": "Synthetic M14 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M14-S03",
      "route": "/app/m14/cleaning-task-board",
      "exampleItemLabel": "Synthetic M14 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M14-S04",
      "route": "/app/m14/exposure-reconstruction-graph",
      "exampleItemLabel": "Synthetic M14 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M14-S05",
      "route": "/app/m14/equipment-contamination-queue",
      "exampleItemLabel": "Synthetic M14 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M15 — AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN

Primary example screen: M15-S01 CareOps eligibility registry (`/app/m15/careops-eligibility-registry`)

```json
{
  "moduleId": "M15",
  "moduleName": "AURA CareOps: Care Management Opportunity Engine for TCM, CCM, APCM, PCM, RPM/RTM, BHI/CoCM, CHI/PIN",
  "example": {
    "moduleId": "M15",
    "screenId": "M15-S01",
    "route": "/app/m15/careops-eligibility-registry",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M15-S01",
      "route": "/app/m15/careops-eligibility-registry",
      "exampleItemLabel": "Synthetic M15 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M15-S02",
      "route": "/app/m15/tcm-command-flow",
      "exampleItemLabel": "Synthetic M15 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M15-S03",
      "route": "/app/m15/ccm-apcm-enrollment-panel",
      "exampleItemLabel": "Synthetic M15 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M15-S04",
      "route": "/app/m15/rpm-device-board",
      "exampleItemLabel": "Synthetic M15 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M15-S05",
      "route": "/app/m15/care-plan-builder",
      "exampleItemLabel": "Synthetic M15 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M16 — AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff

Primary example screen: M16-S01 MA Rooming Cockpit (`/app/m16/ma-rooming-cockpit`)

```json
{
  "moduleId": "M16",
  "moduleName": "AURA Rooming: Rooming, Advanced Intake, Telehealth Pre-Rooming, and Final NP Handoff",
  "example": {
    "moduleId": "M16",
    "screenId": "M16-S01",
    "route": "/app/m16/ma-rooming-cockpit",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "safetyBoardLabel": "Synthetic room safety board",
    "roomReadyCount": 7,
    "infectionControlActionState": "display_only"
  },
  "screenItems": [
    {
      "screenId": "M16-S01",
      "route": "/app/m16/ma-rooming-cockpit",
      "exampleItemLabel": "Synthetic M16 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M16-S02",
      "route": "/app/m16/telehealth-pre-rooming-panel",
      "exampleItemLabel": "Synthetic M16 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M16-S03",
      "route": "/app/m16/vitals-protocol-assistant",
      "exampleItemLabel": "Synthetic M16 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M16-S04",
      "route": "/app/m16/standing-order-panel",
      "exampleItemLabel": "Synthetic M16 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M16-S05",
      "route": "/app/m16/final-handoff-screen",
      "exampleItemLabel": "Synthetic M16 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M17 — AURA NP Cockpit: NP Decision Cockpit and Encounter Support

Primary example screen: M17-S01 NP Decision Cockpit (`/app/m17/np-decision-cockpit`)

```json
{
  "moduleId": "M17",
  "moduleName": "AURA NP Cockpit: NP Decision Cockpit and Encounter Support",
  "example": {
    "moduleId": "M17",
    "screenId": "M17-S01",
    "route": "/app/m17/np-decision-cockpit",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M17-S01",
      "route": "/app/m17/np-decision-cockpit",
      "exampleItemLabel": "Synthetic M17 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M17-S02",
      "route": "/app/m17/clinical-agenda-panel",
      "exampleItemLabel": "Synthetic M17 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M17-S03",
      "route": "/app/m17/decision-required-list",
      "exampleItemLabel": "Synthetic M17 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M17-S04",
      "route": "/app/m17/source-linked-handoff-viewer",
      "exampleItemLabel": "Synthetic M17 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M17-S05",
      "route": "/app/m17/supervision-review-queue",
      "exampleItemLabel": "Synthetic M17 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M18 — AURA Patient Concierge: Patient Engagement Platform

Primary example screen: M18-S01 Patient Concierge inbox (`/app/m18/patient-concierge-inbox`)

```json
{
  "moduleId": "M18",
  "moduleName": "AURA Patient Concierge: Patient Engagement Platform",
  "example": {
    "moduleId": "M18",
    "screenId": "M18-S01",
    "route": "/app/m18/patient-concierge-inbox",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M18-S01",
      "route": "/app/m18/patient-concierge-inbox",
      "exampleItemLabel": "Synthetic M18 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M18-S02",
      "route": "/app/m18/sms-web-campaign-builder",
      "exampleItemLabel": "Synthetic M18 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M18-S03",
      "route": "/app/m18/digital-forms-portal",
      "exampleItemLabel": "Synthetic M18 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M18-S04",
      "route": "/app/m18/wayfinding-wait-time-board",
      "exampleItemLabel": "Synthetic M18 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M18-S05",
      "route": "/app/m18/patient-financial-message-console",
      "exampleItemLabel": "Synthetic M18 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M19 — AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer

Primary example screen: M19-S01 Flow Command Center (`/app/m19/flow-command-center`)

```json
{
  "moduleId": "M19",
  "moduleName": "AURA Command Center: Flow Command Center, Dynamic Rooming, Staffing, and Capacity Optimizer",
  "example": {
    "moduleId": "M19",
    "screenId": "M19-S01",
    "route": "/app/m19/flow-command-center",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "flowBoardLabel": "Synthetic clinic flow board",
    "activeZoneCount": 8,
    "staffLoadSignalCount": 14,
    "actionState": "flow_optimization_disabled"
  },
  "screenItems": [
    {
      "screenId": "M19-S01",
      "route": "/app/m19/flow-command-center",
      "exampleItemLabel": "Synthetic M19 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M19-S02",
      "route": "/app/m19/dynamic-sequence-optimizer",
      "exampleItemLabel": "Synthetic M19 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M19-S03",
      "route": "/app/m19/staff-load-map",
      "exampleItemLabel": "Synthetic M19 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M19-S04",
      "route": "/app/m19/bottleneck-root-cause-card",
      "exampleItemLabel": "Synthetic M19 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M19-S05",
      "route": "/app/m19/autopilot-recommendation-queue",
      "exampleItemLabel": "Synthetic M19 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M20 — AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command

Primary example screen: M20-S01 Asset command board (`/app/m20/asset-command-board`)

```json
{
  "moduleId": "M20",
  "moduleName": "AURA AssetOps: Rooms, Environmental Services, Equipment, Supplies, and Asset Command",
  "example": {
    "moduleId": "M20",
    "screenId": "M20-S01",
    "route": "/app/m20/asset-command-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "safetyBoardLabel": "Synthetic room safety board",
    "roomReadyCount": 7,
    "infectionControlActionState": "display_only"
  },
  "screenItems": [
    {
      "screenId": "M20-S01",
      "route": "/app/m20/asset-command-board",
      "exampleItemLabel": "Synthetic M20 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M20-S02",
      "route": "/app/m20/supply-par-level-panel",
      "exampleItemLabel": "Synthetic M20 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M20-S03",
      "route": "/app/m20/evs-turnover-queue",
      "exampleItemLabel": "Synthetic M20 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M20-S04",
      "route": "/app/m20/equipment-cleaning-status",
      "exampleItemLabel": "Synthetic M20 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M20-S05",
      "route": "/app/m20/inventory-event-timeline",
      "exampleItemLabel": "Synthetic M20 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M21 — AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning

Primary example screen: M21-S01 ClaimGuard prebill board (`/app/m21/claimguard-prebill-board`)

```json
{
  "moduleId": "M21",
  "moduleName": "AURA Charge Integrity: Claim Readiness, Coding Support, Charge Capture, and Denial Learning",
  "example": {
    "moduleId": "M21",
    "screenId": "M21-S01",
    "route": "/app/m21/claimguard-prebill-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M21-S01",
      "route": "/app/m21/claimguard-prebill-board",
      "exampleItemLabel": "Synthetic M21 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M21-S02",
      "route": "/app/m21/charge-candidate-queue",
      "exampleItemLabel": "Synthetic M21 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M21-S03",
      "route": "/app/m21/documentation-gap-panel",
      "exampleItemLabel": "Synthetic M21 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M21-S04",
      "route": "/app/m21/risk-adjustment-evidence-viewer",
      "exampleItemLabel": "Synthetic M21 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M21-S05",
      "route": "/app/m21/denial-learning-console",
      "exampleItemLabel": "Synthetic M21 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M22 — AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence

Primary example screen: M22-S01 Executive intelligence dashboard (`/app/m22/executive-intelligence-dashboard`)

```json
{
  "moduleId": "M22",
  "moduleName": "AURA Intelligence: Analytics, Outcomes, Revenue, Quality, Equity, and Executive Intelligence",
  "example": {
    "moduleId": "M22",
    "screenId": "M22-S01",
    "route": "/app/m22/executive-intelligence-dashboard",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M22-S01",
      "route": "/app/m22/executive-intelligence-dashboard",
      "exampleItemLabel": "Synthetic M22 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M22-S02",
      "route": "/app/m22/quality-revenue-outcomes-cockpit",
      "exampleItemLabel": "Synthetic M22 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M22-S03",
      "route": "/app/m22/equity-stratification-explorer",
      "exampleItemLabel": "Synthetic M22 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M22-S04",
      "route": "/app/m22/forecasting-studio",
      "exampleItemLabel": "Synthetic M22 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M22-S05",
      "route": "/app/m22/metric-drilldown-workbench",
      "exampleItemLabel": "Synthetic M22 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M23 — AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation

Primary example screen: M23-S01 Copilot panel (`/app/m23/copilot-panel`)

```json
{
  "moduleId": "M23",
  "moduleName": "AURA Copilot: AI Agent Runtime, Copilots, RAG, Prompt Registry, and Human-in-the-Loop Automation",
  "example": {
    "moduleId": "M23",
    "screenId": "M23-S01",
    "route": "/app/m23/copilot-panel",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "aiBoundaryLabel": "Draft-only AI governance placeholder",
    "modelActionState": "no_ai_execution"
  },
  "screenItems": [
    {
      "screenId": "M23-S01",
      "route": "/app/m23/copilot-panel",
      "exampleItemLabel": "Synthetic M23 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M23-S02",
      "route": "/app/m23/agent-run-inspector",
      "exampleItemLabel": "Synthetic M23 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M23-S03",
      "route": "/app/m23/prompt-registry",
      "exampleItemLabel": "Synthetic M23 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M23-S04",
      "route": "/app/m23/tool-approval-queue",
      "exampleItemLabel": "Synthetic M23 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M23-S05",
      "route": "/app/m23/rag-source-viewer",
      "exampleItemLabel": "Synthetic M23 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M24 — AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence

Primary example screen: M24-S01 AI governance console (`/app/m24/ai-governance-console`)

```json
{
  "moduleId": "M24",
  "moduleName": "AURA Govern: AI Safety, Model Governance, Regulatory Boundary, and Compliance Evidence",
  "example": {
    "moduleId": "M24",
    "screenId": "M24-S01",
    "route": "/app/m24/ai-governance-console",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "aiBoundaryLabel": "Draft-only AI governance placeholder",
    "modelActionState": "no_ai_execution"
  },
  "screenItems": [
    {
      "screenId": "M24-S01",
      "route": "/app/m24/ai-governance-console",
      "exampleItemLabel": "Synthetic M24 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M24-S02",
      "route": "/app/m24/model-registry",
      "exampleItemLabel": "Synthetic M24 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M24-S03",
      "route": "/app/m24/bias-drift-monitor",
      "exampleItemLabel": "Synthetic M24 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M24-S04",
      "route": "/app/m24/human-override-audit",
      "exampleItemLabel": "Synthetic M24 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M24-S05",
      "route": "/app/m24/regulatory-boundary-board",
      "exampleItemLabel": "Synthetic M24 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M25 — AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries

Primary example screen: M25-S01 Integration hub (`/app/m25/integration-hub`)

```json
{
  "moduleId": "M25",
  "moduleName": "AURA Integrate: FHIR/SMART, HL7 v2, X12, Payer APIs, RTLS, Messaging, Devices, and Registries",
  "example": {
    "moduleId": "M25",
    "screenId": "M25-S01",
    "route": "/app/m25/integration-hub",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M25-S01",
      "route": "/app/m25/integration-hub",
      "exampleItemLabel": "Synthetic M25 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M25-S02",
      "route": "/app/m25/fhir-mapping-viewer",
      "exampleItemLabel": "Synthetic M25 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M25-S03",
      "route": "/app/m25/hl7-v2-feed-monitor",
      "exampleItemLabel": "Synthetic M25 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M25-S04",
      "route": "/app/m25/x12-transaction-dashboard",
      "exampleItemLabel": "Synthetic M25 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M25-S05",
      "route": "/app/m25/rtls-adapter-console",
      "exampleItemLabel": "Synthetic M25 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M26 — AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention

Primary example screen: M26-S01 Data Cloud console (`/app/m26/data-cloud-console`)

```json
{
  "moduleId": "M26",
  "moduleName": "AURA Data: Data Platform, Knowledge Graph, Warehouse, Search, and Retention",
  "example": {
    "moduleId": "M26",
    "screenId": "M26-S01",
    "route": "/app/m26/data-cloud-console",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "dataLabel": "Synthetic data platform metadata",
    "objectCount": 22,
    "storageActionState": "no_database_access"
  },
  "screenItems": [
    {
      "screenId": "M26-S01",
      "route": "/app/m26/data-cloud-console",
      "exampleItemLabel": "Synthetic M26 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M26-S02",
      "route": "/app/m26/knowledge-graph-explorer",
      "exampleItemLabel": "Synthetic M26 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M26-S03",
      "route": "/app/m26/search-vector-admin",
      "exampleItemLabel": "Synthetic M26 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M26-S04",
      "route": "/app/m26/retention-policy-board",
      "exampleItemLabel": "Synthetic M26 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M26-S05",
      "route": "/app/m26/data-quality-monitor",
      "exampleItemLabel": "Synthetic M26 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M27 — AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface

Primary example screen: M27-S01 Hybrid care board (`/app/m27/hybrid-care-board`)

```json
{
  "moduleId": "M27",
  "moduleName": "AURA VirtualCare: Telehealth, Virtual Rooming, Remote Monitoring, and Hybrid Care Interface",
  "example": {
    "moduleId": "M27",
    "screenId": "M27-S01",
    "route": "/app/m27/hybrid-care-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "safetyBoardLabel": "Synthetic room safety board",
    "roomReadyCount": 7,
    "infectionControlActionState": "display_only"
  },
  "screenItems": [
    {
      "screenId": "M27-S01",
      "route": "/app/m27/hybrid-care-board",
      "exampleItemLabel": "Synthetic M27 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M27-S02",
      "route": "/app/m27/telehealth-queue",
      "exampleItemLabel": "Synthetic M27 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M27-S03",
      "route": "/app/m27/rpm-rtm-signal-monitor",
      "exampleItemLabel": "Synthetic M27 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M27-S04",
      "route": "/app/m27/remote-escalation-panel",
      "exampleItemLabel": "Synthetic M27 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M27-S05",
      "route": "/app/m27/device-onboarding-workflow",
      "exampleItemLabel": "Synthetic M27 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M28 — AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration

Primary example screen: M28-S01 Rules Studio (`/app/m28/rules-studio`)

```json
{
  "moduleId": "M28",
  "moduleName": "AURA Rules Studio: Payer, Quality, Standing Orders, Infection, Workflow, SLAs, and UI Configuration",
  "example": {
    "moduleId": "M28",
    "screenId": "M28-S01",
    "route": "/app/m28/rules-studio",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M28-S01",
      "route": "/app/m28/rules-studio",
      "exampleItemLabel": "Synthetic M28 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M28-S02",
      "route": "/app/m28/standing-order-builder",
      "exampleItemLabel": "Synthetic M28 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M28-S03",
      "route": "/app/m28/payer-rule-editor",
      "exampleItemLabel": "Synthetic M28 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M28-S04",
      "route": "/app/m28/stop-logic-matrix",
      "exampleItemLabel": "Synthetic M28 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M28-S05",
      "route": "/app/m28/simulation-test-harness",
      "exampleItemLabel": "Synthetic M28 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M29 — AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop

Primary example screen: M29-S01 Excellence Loop board (`/app/m29/excellence-loop-board`)

```json
{
  "moduleId": "M29",
  "moduleName": "AURA Excellence: Continuous Improvement, Defect Learning, Training, and Institutional Excellence Loop",
  "example": {
    "moduleId": "M29",
    "screenId": "M29-S01",
    "route": "/app/m29/excellence-loop-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "aiBoundaryLabel": "Draft-only AI governance placeholder",
    "modelActionState": "no_ai_execution"
  },
  "screenItems": [
    {
      "screenId": "M29-S01",
      "route": "/app/m29/excellence-loop-board",
      "exampleItemLabel": "Synthetic M29 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M29-S02",
      "route": "/app/m29/defect-log",
      "exampleItemLabel": "Synthetic M29 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M29-S03",
      "route": "/app/m29/training-assignment-tracker",
      "exampleItemLabel": "Synthetic M29 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M29-S04",
      "route": "/app/m29/root-cause-analysis-canvas",
      "exampleItemLabel": "Synthetic M29 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M29-S05",
      "route": "/app/m29/improvement-experiment-tracker",
      "exampleItemLabel": "Synthetic M29 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M30 — AURA Primary Care Service Playbook Engine

Primary example screen: M30-S01 Primary care service playbook home (`/app/m30/primary-care-service-playbook-home`)

```json
{
  "moduleId": "M30",
  "moduleName": "AURA Primary Care Service Playbook Engine",
  "example": {
    "moduleId": "M30",
    "screenId": "M30-S01",
    "route": "/app/m30/primary-care-service-playbook-home",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M30-S01",
      "route": "/app/m30/primary-care-service-playbook-home",
      "exampleItemLabel": "Synthetic M30 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M30-S02",
      "route": "/app/m30/awv-ippe-playbook-builder",
      "exampleItemLabel": "Synthetic M30 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M30-S03",
      "route": "/app/m30/tcm-playbook-command-view",
      "exampleItemLabel": "Synthetic M30 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M30-S04",
      "route": "/app/m30/chronic-disease-follow-up-playbook",
      "exampleItemLabel": "Synthetic M30 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M30-S05",
      "route": "/app/m30/procedure-vaccine-lab-service-guardrail-board",
      "exampleItemLabel": "Synthetic M30 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M31 — AURA Specialty Pack Framework and Enterprise Multispecialty Expansion

Primary example screen: M31-S01 Specialty pack catalog (`/app/m31/specialty-pack-catalog`)

```json
{
  "moduleId": "M31",
  "moduleName": "AURA Specialty Pack Framework and Enterprise Multispecialty Expansion",
  "example": {
    "moduleId": "M31",
    "screenId": "M31-S01",
    "route": "/app/m31/specialty-pack-catalog",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M31-S01",
      "route": "/app/m31/specialty-pack-catalog",
      "exampleItemLabel": "Synthetic M31 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M31-S02",
      "route": "/app/m31/specialty-workflow-composer",
      "exampleItemLabel": "Synthetic M31 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M31-S03",
      "route": "/app/m31/specialty-ui-pack-previewer",
      "exampleItemLabel": "Synthetic M31 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M31-S04",
      "route": "/app/m31/specialty-metric-and-rcm-mapper",
      "exampleItemLabel": "Synthetic M31 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M31-S05",
      "route": "/app/m31/specialty-deployment-simulator",
      "exampleItemLabel": "Synthetic M31 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M32 — AURA Supervision, Medical Director, Credentialing, and Chart Review Operations

Primary example screen: M32-S01 Supervision assignment board (`/app/m32/supervision-assignment-board`)

```json
{
  "moduleId": "M32",
  "moduleName": "AURA Supervision, Medical Director, Credentialing, and Chart Review Operations",
  "example": {
    "moduleId": "M32",
    "screenId": "M32-S01",
    "route": "/app/m32/supervision-assignment-board",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M32-S01",
      "route": "/app/m32/supervision-assignment-board",
      "exampleItemLabel": "Synthetic M32 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M32-S02",
      "route": "/app/m32/chart-review-queue",
      "exampleItemLabel": "Synthetic M32 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M32-S03",
      "route": "/app/m32/medical-director-oversight-console",
      "exampleItemLabel": "Synthetic M32 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M32-S04",
      "route": "/app/m32/credentialing-and-payer-enrollment-tracker",
      "exampleItemLabel": "Synthetic M32 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M32-S05",
      "route": "/app/m32/scope-policy-matrix",
      "exampleItemLabel": "Synthetic M32 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M33 — AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio

Primary example screen: M33-S01 Value-based contract cockpit (`/app/m33/value-based-contract-cockpit`)

```json
{
  "moduleId": "M33",
  "moduleName": "AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio",
  "example": {
    "moduleId": "M33",
    "screenId": "M33-S01",
    "route": "/app/m33/value-based-contract-cockpit",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "queueLabel": "Synthetic revenue review queue",
    "candidateCount": 9,
    "billingActionState": "human_review_required_not_executable"
  },
  "screenItems": [
    {
      "screenId": "M33-S01",
      "route": "/app/m33/value-based-contract-cockpit",
      "exampleItemLabel": "Synthetic M33 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M33-S02",
      "route": "/app/m33/stars-and-hedis-performance-studio",
      "exampleItemLabel": "Synthetic M33 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M33-S03",
      "route": "/app/m33/risk-adjustment-review-board",
      "exampleItemLabel": "Synthetic M33 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M33-S04",
      "route": "/app/m33/payer-attribution-explorer",
      "exampleItemLabel": "Synthetic M33 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M33-S05",
      "route": "/app/m33/incentive-opportunity-modeler",
      "exampleItemLabel": "Synthetic M33 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M34 — AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness

Primary example screen: M34-S01 Developer portal home (`/app/m34/developer-portal-home`)

```json
{
  "moduleId": "M34",
  "moduleName": "AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness",
  "example": {
    "moduleId": "M34",
    "screenId": "M34-S01",
    "route": "/app/m34/developer-portal-home",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "worklistLabel": "Synthetic operational worklist",
    "openItemCount": 18,
    "reviewStatus": "human_review_required",
    "actionState": "disabled_static_shell"
  },
  "screenItems": [
    {
      "screenId": "M34-S01",
      "route": "/app/m34/developer-portal-home",
      "exampleItemLabel": "Synthetic M34 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M34-S02",
      "route": "/app/m34/sdk-explorer",
      "exampleItemLabel": "Synthetic M34 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M34-S03",
      "route": "/app/m34/api-key-and-environment-console",
      "exampleItemLabel": "Synthetic M34 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M34-S04",
      "route": "/app/m34/sandbox-data-seeder",
      "exampleItemLabel": "Synthetic M34 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M34-S05",
      "route": "/app/m34/codex-build-harness-dashboard",
      "exampleItemLabel": "Synthetic M34 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```

### M35 — AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode

Primary example screen: M35-S01 Security operations center (`/app/m35/security-operations-center`)

```json
{
  "moduleId": "M35",
  "moduleName": "AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode",
  "example": {
    "moduleId": "M35",
    "screenId": "M35-S01",
    "route": "/app/m35/security-operations-center",
    "tenantLabel": "AURA Reference Clinic",
    "siteLabel": "Reference Site 01",
    "sourceStatus": "source_metadata_only",
    "handlerStatus": "runtime_behavior_disabled",
    "auditRef": "not_persisted",
    "permissions": "metadata_only_not_enforced",
    "securityLabel": "Synthetic security readiness board",
    "controlCount": 16,
    "securityActionState": "no_incident_or_cloud_action"
  },
  "screenItems": [
    {
      "screenId": "M35-S01",
      "route": "/app/m35/security-operations-center",
      "exampleItemLabel": "Synthetic M35 item A",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M35-S02",
      "route": "/app/m35/incident-response-console",
      "exampleItemLabel": "Synthetic M35 item B",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M35-S03",
      "route": "/app/m35/downtime-command-board",
      "exampleItemLabel": "Synthetic M35 item C",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M35-S04",
      "route": "/app/m35/business-continuity-runbook-viewer",
      "exampleItemLabel": "Synthetic M35 item D",
      "status": "source_metadata_only",
      "actionState": "disabled_static_shell"
    },
    {
      "screenId": "M35-S05",
      "route": "/app/m35/recovery-drill-simulator",
      "exampleItemLabel": "Synthetic M35 item E",
      "status": "human_review_required",
      "actionState": "disabled_static_shell"
    }
  ]
}
```
## Implemented M16/M17 Synthetic Workbench Data Contracts

These fields are currently rendered from local synthetic front-end metadata only. They are safe for Figma and design review, but they are not backend contracts and must not be treated as live clinical, billing, audit, or workflow data.

### M16 Synthetic Rooming Workbench

Routes:
- `/app/m16/ma-rooming-cockpit`
- `/app/m16/telehealth-pre-rooming-panel`
- `/app/m16/vitals-protocol-assistant`
- `/app/m16/standing-order-panel`
- `/app/m16/final-handoff-screen`

Displayed fields:
- `moduleId`: `M16`
- `screenId`: `M16-S01` through `M16-S05`
- `route`: source-backed M16 route path
- `workbenchId`: `m16-synthetic-rooming-workbench`
- `visitLabel`: `Synthetic Visit A`
- `visitTypeLabel`: `Synthetic Visit Type 01`
- `ownerLabel`: `MA Pod 1`
- `readinessLabel`: `readiness_yellow`
- `handoffStatus`: `draft_only`
- `reviewRequirement`: `human_review_required`
- `roomingSection`: `rooming_readiness`, `telehealth_readiness`, `vitals_protocol`, or `standing_order_safety`
- `auditRef`: `not_persisted`
- `actionState`: `disabled`

Editable fields:
- None. Visit selection is local UI state only and resets on refresh.

Validation requirements:
- No PHI-like keys or values.
- Unknown screen IDs return no inferred screen.
- Disabled actions remain disabled.
- All side-effect flags remain false.

Backend endpoint/server action used:
- None.

## M14 InfectionShield Synthetic Product UI

Displayed fields:
- `moduleId`: `M14`
- `screenId`: `M14-S01` through `M14-S05`
- `route`: source-backed M14 route path
- `scenarioId`: `M14_SYNTHETIC_INFECTIONSHIELD_SAFETY_SLICE`
- `patientLabel`: `Synthetic Patient A` through `Synthetic Patient D`
- `visitTypeLabel`: `AWV readiness visit`, `TCM readiness visit`, `RPM review visit`, or `Urgent same-day visit`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `EVS / cleaning staff`, `MA Pod 2`, `MA Pod 3`, `infection-control lead`, or local owner override
- `siteLabel`: `Reference Site 01`
- `zoneLabel`: synthetic room, PPE, equipment, or exposure zone label
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `room_safety_review`, `ppe_review`, `cleaning_review`, `equipment_review`, `ready_for_safety_review`, or `human_decision_needed`
- `roomLabel`, `ppeLabel`, `cleaningLabel`, `exposureLabel`, `equipmentLabel`, `infectionCaveatLabel`, `sourceStatusLabel`, `blockerLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected InfectionShield item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, safety lane override, local room safety note, local PPE note, local cleaning note, local exposure note, and local equipment note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, location coordinates, staff tracking data, clinical free text, infection-control conclusion text, billing free text, secrets, tokens, payload snippets, or live integration data.
- No API calls, live RTLS reads, infection-risk screening, direct-rooming decisions, telehealth conversion, room assignment, room release, cleaning task creation, clean-state verification, contact-time timers, PPE confirmation, PPE inventory mutation, equipment cleaning record creation, exposure reconstruction, exposure-window calculation, exposure finding publication, staff location analytics, patient arrival instruction, infection-control policy override, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M02 Flow RTLS Synthetic Product UI

Displayed fields:
- `moduleId`: `M02`
- `screenId`: `M02-S01` through `M02-S05`
- `route`: source-backed M02 route path
- `patientLabel`: `Synthetic Patient A` through `Synthetic Patient D`
- `visitTypeLabel`: `AWV readiness visit`, `TCM readiness visit`, `RPM review visit`, or `Urgent same-day visit`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Flow Captain`, `MA Lead`, `Operations Manager`, `RTLS Administrator`, or local owner override
- `podLabel`: `NP Pod 1` through `NP Pod 4`
- `zoneLabel`: synthetic zone label only
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `map_review`, `confidence_review`, `anchor_review`, `asset_review`, `ready_for_map_review`, or `human_decision_needed`
- `mapLabel`, `anchorHealthLabel`, `confidenceLabel`, `assetLabel`, `roomStateLabel`, `dwellLabel`, `flowSignalLabel`, `sourceStatusLabel`, `blockerLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected Flow RTLS item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, flow lane override, local map review note, local anchor health note, local confidence note, local asset proximity note, and local simulation note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, location coordinates, staff tracking data, device identifiers, clinical free text, billing free text, secrets, tokens, payload snippets, or live integration data.
- No API calls, RTLS ingestion, vendor RTLS adapter calls, Azure IoT Hub calls, edge gateway reads, event buffering or replay, location ping normalization, semantic-location computation, room-state computation, asset-state computation, dwell-interval computation, flow-signal computation, location event publication, simulation execution, live device reads, patient tracking, individual staff lookup, staff productivity scoring, room assignment, optimizer room assignment, InfectionShield override, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M19 Command Center Synthetic Product UI

Displayed fields:
- `moduleId`: `M19`
- `screenId`: `M19-S01` through `M19-S05`
- `route`: source-backed M19 route path
- `scenarioId`: `M19_SYNTHETIC_COMMAND_CENTER_FULL_PRODUCT_MODULE`
- `visitLabel`: `Synthetic Patient A`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Flow Captain`, `MA Lead`, `Clinic Manager`, or `Operations Executive`
- `podLabel`: `NP Pod 1` through `NP Pod 4`
- `maPodLabel`: `MA Pod 1` through `MA Pod 4`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `flow_watch`, `sequence_review`, `staff_load_review`, `bottleneck_review`, `ready_for_huddle_review`, or `human_decision_needed`
- `schedulePressureLabel`, `roomStateLabel`, `staffLoadLabel`, `bottleneckLabel`, `interventionLabel`, `autopilotLabel`
- `sourceLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected Command Center item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, Command Center lane override, local recovery note, local staff-load note, local bottleneck note, and local autopilot governance note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, staff-location coordinates, room tracking coordinates, clinical free text, billing free text, RTLS payloads, event payloads, secrets, tokens, or live integration data.
- No API calls, live RTLS ingestion, delay prediction, wait-time calculation, optimization recommendation, intervention approval, sequence changes, staff load updates, room assignment, staff rebalance, telehealth conversion, wait-time messaging, event emission, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, autopilot execution, clinical behavior, billing behavior, infection-control room release, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M33 Value Studio Synthetic Product UI

Displayed fields:
- `moduleId`: `M33`
- `screenId`: `M33-S01` through `M33-S05`
- `route`: source-backed M33 route path
- `scenarioId`: `M33_SYNTHETIC_VALUE_STUDIO_FULL_PRODUCT_MODULE`
- `visitLabel`: `Synthetic Patient A`
- `reviewTypeLabel`: `Value-based contract cockpit review`, `Stars HEDIS performance review`, `risk adjustment review`, or `attribution and incentive decision review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Value contract lead`, `Quality performance lead`, `Risk review lead`, `Payer attribution lead`, or local owner override
- `valueOwnerLabel`: `Value contract lead`, `Quality performance lead`, `Risk review lead`, or `Payer attribution lead`
- `npOwnerLabel`: `NP Owner` or `Supervised NP 1`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `contract_review`, `quality_performance_review`, `risk_review`, `attribution_review`, `incentive_review`, `ready_for_staff_review`, or `human_decision_needed`
- `contractLabel`, `starsHedisLabel`, `riskLabel`, `attributionLabel`, `incentiveLabel`, `payerSubmissionLabel`, `sourceLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected Value Studio item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, Value Studio lane override, local contract note, local Stars/HEDIS note, local risk review note, local attribution note, and local incentive note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, diagnosis text, medication text, clinical free text, billing free text, contract payloads, payer submission payloads, quality submission payloads, risk adjustment payloads, secrets, tokens, or live integration data.
- No API calls, contract import, contract performance calculation, Stars/HEDIS publication, quality gap closure, risk adjustment actions, risk adjustment finalization, attribution updates, incentive modeling, incentive determination, payer export, payer submission, analytics computation, payer calls, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, clinical behavior, billing/coding/claim behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M21 Charge Integrity Synthetic Product UI

Displayed fields:
- `moduleId`: `M21`
- `screenId`: `M21-S01` through `M21-S05`
- `route`: source-backed M21 route path
- `scenarioId`: `M21_SYNTHETIC_CHARGE_INTEGRITY_REVIEW_SLICE`
- `visitLabel`: `Synthetic Patient A`
- `reviewTypeLabel`: `ClaimGuard prebill review`, `charge candidate staff review`, `risk evidence review`, or `denial learning human review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Revenue integrity specialist`, `Billing lead`, or local owner override
- `billingOwnerLabel`: `Revenue integrity specialist` or `Billing lead`
- `npOwnerLabel`: `NP Owner` or `Supervised NP 1`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `prebill_review`, `candidate_review`, `documentation_review`, `risk_evidence_review`, `denial_review`, `ready_for_staff_review`, or `human_decision_needed`
- `candidateLabel`, `documentationLabel`, `codingLabel`, `medicalNecessityLabel`, `riskEvidenceLabel`, `denialLearningLabel`, `payerSubmissionLabel`, `sourceLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected Charge Integrity item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, Charge Integrity lane override, local prebill note, local charge candidate note, local documentation note, local risk evidence note, and local denial learning note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, diagnosis text, medication text, clinical free text, billing free text, claim payloads, payer submission payloads, secrets, tokens, or live integration data.
- No API calls, claim readiness scoring, charge candidate creation, charge creation, documentation hold creation, coding review completion, medical-necessity finalization, risk-adjustment finalization, denial root-cause logging, claim submission, payer submission, collections pressure, care denial, payer calls, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, clinical behavior, billing/coding/claim behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M12 Auth Synthetic Product UI

Displayed fields:
- `moduleId`: `M12`
- `screenId`: `M12-S01` through `M12-S05`
- `route`: source-backed M12 route path
- `scenarioId`: `m12-synthetic-auth-full-product-module`
- `visitLabel`: `Synthetic Patient A`
- `visitTypeLabel`: `AWV plus preventive readiness`, `TCM readiness`, `RPM review and chronic follow-up`, or `Urgent same-day review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Auth Review Lead`, `Referral Coordinator`, `Payer Rules Lead`, or `NP Owner`
- `maOwnerLabel`: `MA Pod 1` through `MA Pod 4`
- `npOwnerLabel`: `NP Owner` or supervised NP labels
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `ready_for_review`, `auth_review`, `referral_watch`, or `human_decision_needed`
- `ruleStatusLabel`, `authorizationStatusLabel`, `referralStatusLabel`, `medicalNecessityLabel`, `denialPreventionLabel`
- `evidenceLabel`: `source_metadata_only`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected Auth item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, Auth lane override, local authorization note, local referral note, local medical-necessity boundary note, and local denial-prevention watch note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real payer data, patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, authorization identifiers, referral identifiers, clinical free text, billing free text, secrets, tokens, or payload snippets.
- No API calls, payer calls, payer-rule evaluation, authorization submission, payer decision ingestion, referral routing, medical-necessity checking, medical-necessity determination, denial rule updates, denial decisioning, claim submission, care denial, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, clinical behavior, billing/coding/claim behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M07 Task-State Runtime Foundation

The M07 task-state slice now has two deliberately separate state surfaces:

- Browser-visible state: React in-memory demo state for synthetic task review labels; no persistence.
- API package foundation: import-only process-local synthetic task-state handlers for review and smoke tests.

Dynamic fields displayed:
- `taskKey`: `synthetic-task-a`
- `stateLabel`: `open` or `locally_reviewed`
- `reviewMarkerLabel`: `process_local_review_marker`
- `storeBoundary`: `process_local_in_memory_synthetic_store`
- `auditRef`: `not_persisted`
- `permissions.mode`: `visible_role_scaffolding_only`

Editable fields:
- Browser UI can mark a synthetic task as locally reviewed and reset local task state.
- Import-only handlers can process `read_snapshot`, `mark_reviewed`, and `reset_synthetic_state` for smoke/review tooling only.

Validation requirements:
- Unknown task keys and unsupported actions return PHI-safe errors without raw-value echo.
- No browser API call, public route, listener, database persistence, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical action, billing action, infection-control action, AI behavior, or production behavior is allowed.

Backend endpoint/server action used:
- None. The API foundation is import-only and not exposed as an HTTP endpoint.

## M07 Synthetic Task-State Runtime Slice

M07 Product UI Recovery Sprint now displays in-memory synthetic task-state controls for review demos only. Earlier browser-local persistence artifacts remain historical review evidence, not the active visible product boundary.

- Dynamic fields displayed: synthetic task label, task key, owner role label, due-window label, priority label, source reference label, source status label, local review-state label, and local review marker label.
- Example values: `synthetic-task-a`, `Confirm source links for readiness packet`, `MA Pod 1`, `Before huddle`, `high`, `M07_ui_core_behavior`, `open`, `locally_reviewed`, `local_demo_review_marker`.
- Editable fields: only the local synthetic task review state. The user can mark a recognized synthetic task as reviewed locally or reset the in-memory task state.
- Validation requirements: keep recognized synthetic task keys and PHI-safe state labels in React state only; ignore unknown task keys; never store patient labels, MRN, DOB, address, phone/email, payer ID, chart ID, claim ID, diagnosis text, medication text, billing text, clinical free text, AI output, secrets, tokens, payload snippets, or external IDs.
- Backend endpoint/server action used: none. No browser storage, network call, or server action is used by the visible M07 product UI.
- Runtime boundaries: no API request, database persistence, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical action, billing/coding/claim action, infection-control automation, AI execution, or production behavior.

## Current Remaining Module Product Depth Pass

The remaining-module product surfaces use synthetic product-depth metadata only.

- Dynamic fields displayed: module ID, screen ID, route path, product brief, primary user/persona labels, readiness-domain labels, synthetic workstream labels, owner labels, due-window labels, readiness scores, readiness state labels, priority labels, blocker labels, workflow stage labels, source status labels, disabled action labels, audit reference, and PHI-safe state labels.
- Example values: `M23`, `M23-S01`, `/app/m23/copilot-panel`, `AI safety reviewer`, `Prompt readiness`, `Draft copilot review`, `pre-clinic review`, `92`, `readiness_green`, `steady`, `no blocking synthetic item`, `Review prompt card`, `source_metadata_only`, `not_persisted`.
- Editable fields: none. Workstream selection is local UI state only and resets on refresh.
- Validation requirements: no PHI-like identifiers, no secrets, no live tenant creation, no auth/RBAC enforcement, no RTLS ingestion, no patient messaging, no asset assignment, no analytics computation, no AI execution, no model approval, no integration calls, no database queries, no telehealth sessions, no rule publishing, no training assignment, no service-playbook activation, no specialty-pack deployment, no supervision signoff, no payer report submission, no API-key creation, no incident execution, no APIs, no persistence, no audit persistence, no workflow routing, no writeback, no clinical action, no billing/coding/claim action, no medical-necessity decision, no infection-control automation, and no production behavior.
- Backend endpoint/server action: none.

## Current Remaining Module M07-Depth Product Slices

The remaining module depth pass adds route-specific synthetic product data on top of the prior remaining-module registry.

- Dynamic fields displayed: module ID, screen ID, route path, product depth level, SPEC_GAP ID, operating model label, workflow noun, queue label, evidence label, disabled runtime label, synthetic packet label, owner role, due-window label, readiness score, readiness state, priority label, blocker label, readiness-domain filter, route layout label, workbench title, route-specific row labels, row owner labels, row domain labels, row stage labels, disabled action labels, source operation/event/test labels, and audit reference.
- Example values: `M35`, `M35-S01`, `/app/m35/security-operations-center`, `synthetic_full_module`, `SPEC_GAP-0988`, `Security resilience review loop`, `security readiness packet`, `Incident response`, `readiness_green`, `security_incident_execution_disabled`, `not_persisted`.
- Editable fields: none. Packet selection and readiness-domain filtering are local UI state only and reset on refresh.
- Validation requirements: no PHI-like identifiers, no secrets, no payload snippets, no live identity checks, no RTLS reads, no patient messages, no analytics computation, no AI output, no model/rule/security execution, no integration calls, no database access, no telehealth sessions, no supervision signoff, no payer reporting, no API-key creation, no persistence, no audit persistence, no workflow routing, no writeback, no clinical action, no billing/coding/claim action, no medical-necessity decision, no infection-control automation, and no production behavior.
- Backend endpoint/server action: none.

## Current Remaining Module Synthetic Product Vertical Slices

M00, M01, M02, M18, M20, and M22-M35 use synthetic workstream data only. They do not display PHI-like identifiers or live integration values.

- Dynamic fields displayed: module ID, screen ID, route path, module title, screen title, synthetic workstream label, owner role label, due-window label, state label, source-status label, audit reference, module-specific workbench row labels, disabled action labels, and PHI-safe state labels.
- Example values: `Reference Site 01`, `NP Owner Review`, `Clinic operations lead`, `morning readiness`, `readiness_yellow`, `source_metadata_only`, `human_review_required`, `not_persisted`, `tenant creation disabled`, `model gateway calls disabled`, `API calls=false`.
- Editable fields: none. Workstream selection is local UI state only and resets on refresh.
- Validation requirements: no PHI-like identifiers, no secrets or live credentials, no live APIs, no persistence, no RBAC/ABAC enforcement, no audit persistence, no event emission/consumption, no workflow routing, no database access, no writeback, no patient messaging, no AI execution, no RTLS live reads, no identity/consent evaluation, no analytics computation, no rule publishing, no payer report submission, no clinical decisions, no billing/coding/claim actions, no medical-necessity determinations, no infection-control automation, and no product-readiness claims.
- Backend endpoint/server action: none.

Module-specific examples:

- M00: `tenant creation disabled`, `feature-flag changes disabled`, `configuration-profile publishing disabled`, `environment-readiness mutation disabled`.
- M01: `authentication disabled`, `authorization disabled`, `RBAC evaluation disabled`, `consent evaluation disabled`, `break-glass opening or closing disabled`.
- M02: `RTLS ingestion disabled`, `semantic-location computation disabled`, `live device reads disabled`, `room assignment disabled`.
- M18/M20: `send message disabled`, `complete form disabled`, `update cleaning status disabled`, `persist inventory event disabled`.
- M22-M29: `calculate metric disabled`, `run agent disabled`, `approve model disabled`, `call integration disabled`, `query database disabled`, `start telehealth session disabled`, `publish rule disabled`, `create defect disabled`.
- M30-M35: `publish service playbook disabled`, `activate specialty pack disabled`, `complete chart review disabled`, `submit payer report disabled`, `create API key disabled`, `open incident disabled`.

## Current M08 Synthetic FrontDesk Product Surface

M08 uses synthetic FrontDesk data only.

- Dynamic fields displayed: synthetic visit label, visit type label, arrival window label, owner label, identity status label, consent status label, eligibility status label, estimate status label, readiness label, exception label, source status label, audit reference, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient A`, `08:00 arrival`, `Front Desk Lead`, `identity_review_ready`, `consent_source_present`, `eligibility_review_needed`, `estimate_label_ready`, `readiness_yellow`, `manual_review_required`, `source_metadata_only`, `not_persisted`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no PHI-like identifiers, no identity verification, no consent capture, no eligibility call, no payment, no patient message, no audit persistence, no writeback.
- Backend endpoint/server action: none.

## Current M11/M13/M19 Synthetic Clinic-Day Vertical Slices

M11, M13, and M19 use synthetic clinic-day data only. They reuse the same four synthetic visit labels as the clinic-day workflow and add module-specific review labels.

### M11 RevCycle

- Dynamic fields displayed: synthetic visit label, visit type label, due-window label, owner label, readiness label, priority label, source status label, audit reference, revenue screen role, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient A`, `AWV + vaccine readiness`, `first wave`, `MA Pod 1`, `readiness_yellow`, `first_wave_review`, `source_metadata_only`, `not_persisted`, `estimate and GFE workbench`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no eligibility check, no estimate/GFE generation, no payment collection, no payment-plan creation, no financial-assistance routing, no charge/code/claim finalization, no collections pressure, no denial of care, no audit persistence, no writeback.
- Backend endpoint/server action: none.

### M13 QualityGuard

- Dynamic fields displayed: synthetic visit label, visit type label, due-window label, owner label, readiness label, priority label, source status label, audit reference, quality screen role, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient B`, `TCM + labs readiness`, `mid-morning`, `MA Pod 2`, `readiness_red`, `exception_watch`, `source_metadata_only`, `not_persisted`, `care-gap workbench`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no measure evaluation, no care-gap classification or closure, no quality-task creation, no exclusion or declination recording, no measure publishing, no outcome calculation, no outreach, no audit persistence, no writeback.
- Backend endpoint/server action: none.

### M19 Command Center

- Dynamic fields displayed: synthetic visit label, visit type label, due-window label, owner label, readiness label, priority label, source status label, audit reference, command screen role, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient D`, `Preventive + E/M telehealth urgent/same-day readiness`, `afternoon`, `MA Pod 4`, `readiness_black`, `human_review_required`, `source_metadata_only`, `not_persisted`, `flow command center`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no delay prediction, no optimization, no intervention approval, no sequence change, no staff-load update, no autopilot execution, no workflow routing, no audit persistence, no writeback.
- Backend endpoint/server action: none.

## Current M05/M06/M09/M10/M12 Synthetic PreVisit Support Vertical Slices

These modules use synthetic PreVisit support data only. They reuse four synthetic visit labels from the M07 PreVisit workflow and add module-specific support labels.

- Dynamic fields displayed: synthetic visit label, visit type label, owner label, readiness label, due-window label, source status label, priority label, audit reference, module-specific screen role, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient A`, `AWV + vaccine readiness`, `MA Pod 1`, `readiness_yellow`, `first wave`, `source_metadata_only`, `first_wave_review`, `not_persisted`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no PHI-like identifiers, no live outreach, no appointment booking, no visit-type classification, no external record retrieval, no ADT feed consumption, no document summarization, no medication reconciliation, no PDMP query, no refill synchronization, no payer-rule evaluation, no prior authorization submission, no referral tracking, no medical-necessity determination, no denial prevention, no APIs, no persistence, no audit persistence, no writeback.
- Backend endpoint/server action: none.

Module-specific examples:

- M05: `panel risk registry`, `campaign draft boundary`, `recall gap label`, `no-show labels without prediction`, `opportunity labels without determination`.
- M06: `schedule pressure label`, `capacity labels without simulation`, `visit-type labels without classification`, `template draft boundary`, `continuity labels without assignment`.
- M09: `outside record source label`, `ADT source label`, `document labels without summarization`, `missing-data labels without task creation`, `provenance labels without validation`.
- M10: `medication labels without reconciliation`, `fill-history labels without interpretation`, `formulary labels without payer action`, `PDMP labels without query`, `refill labels without synchronization`.
- M12: `payer-rule labels without evaluation`, `authorization labels without submission`, `referral labels without tracking`, `medical-necessity labels without determination`, `denial-prevention labels without payer action`.

## Current M03 Synthetic Readiness Graph Product Surface

M03 uses synthetic readiness-spine data only.

- Dynamic fields displayed: synthetic visit label, readiness label, readiness score label, owner label, due-window label, primary blocker label, source status label, dependency labels, audit reference, disabled action labels, and PHI-safe state labels.
- Example values: `Synthetic Patient A`, `78`, `readiness_yellow`, `MA Pod 1`, `before 08:00`, `M04 scrub blocker review`, `M07 prep yellow`, `M08 manual review`, `M16 rooming ready`, `M17 NP review ready`, `not_persisted`.
- Editable fields: none. Local selection changes browser state only and resets on refresh.
- Validation requirements: no real readiness scoring, no graph mutation, no stop-rule execution, no readiness lock, no blocker resolution, no source-link validation, no workflow routing, no audit persistence, no writeback.
- Backend endpoint/server action: none.

### M17 Read-Only NP Cockpit Workbench

Routes:
- `/app/m17/np-decision-cockpit`
- `/app/m17/clinical-agenda-panel`
- `/app/m17/decision-required-list`
- `/app/m17/source-linked-handoff-viewer`
- `/app/m17/supervision-review-queue`

Displayed fields:
- `moduleId`: `M17`
- `screenId`: `M17-S01` through `M17-S05`
- `route`: source-backed M17 route path
- `workbenchId`: `m17-readonly-np-cockpit-workbench`
- `visitLabel`: `Synthetic Visit A`
- `visitTypeLabel`: `Synthetic Visit Type 01`
- `npLabel`: `NP Owner`
- `readinessLabel`: `readiness_yellow`
- `handoffStatus`: `draft_only`
- `reviewRequirement`: `human_review_required`
- `cockpitSection`: `np_readiness_context`, `agenda_preview`, `decision_needed`, or `supervision_preview`
- `auditRef`: `not_persisted`
- `actionState`: `disabled`

Editable fields:
- None. Visit selection is local UI state only and resets on refresh.

Validation requirements:
- No patient-like or clinical free-text values.
- Unknown screen IDs return no inferred screen.
- Disabled NP decision, prompt, chart-review, supervision, audit, writeback, and workflow actions remain disabled.
- All clinical, billing, AI, audit, persistence, and side-effect flags remain false.

Backend endpoint/server action used:
- None.

## M07 Synthetic Task-State Persistence Readiness

This section is a design/runtime boundary note for the M07 PreVisit task-state work. It does not change the browser product UI and does not create durable backend persistence.

Displayed fields in developer or review evidence:
- `moduleId`: `M07`
- `sourceSqlObject`: `aura.m07_visit_prep_task`
- `syntheticTaskKeyCount`: `5`
- `repositoryStatus`: `not_implemented_blocked_until_future_spec_gap`
- `databasePersistenceStatus`: `blocked_until_future_spec_gap`
- `auditRef`: `not_persisted`
- `permissionMode`: `visible_role_scaffolding_only`
- `blockerCodes`: `M07_DB_TENANT_IDENTITY_UNRESOLVED`, `M07_DB_AUDIT_PERSISTENCE_UNRESOLVED`, `M07_DB_IDEMPOTENCY_AND_CONCURRENCY_UNRESOLVED`

Editable fields:
- None. The current browser product UI remains React in-memory only for synthetic task review state. The process-local dev listener remains engineering-only when explicitly started. The database persistence readiness package exposes no callable repository methods.

Validation requirements:
- No database client, SQL migration, repository adapter, durable read/write path, browser network call, auth/RBAC enforcement, audit persistence, event emission, workflow routing, EHR/PM writeback, patient messaging, clinical behavior, billing behavior, infection-control behavior, AI behavior, or production behavior.
- Unknown persistence inputs must return PHI-safe labels such as `unknown_source_column` and `unknown_blocker_code` without echoing raw values.
- Do not display or require patient IDs, appointment IDs, visit IDs, owner user IDs, external IDs, clinical text, billing text, payload snippets, secrets, tokens, or live integration data.

Backend endpoint/server action used:
- None for the product UI.
- Review-only import surface: `@aura/api` exports `buildM07SyntheticTaskStatePersistenceReadinessReport()` and `validateM07SyntheticTaskStatePersistenceReadiness()`.

## M07 Synthetic Task-State Database Row Projection Preview

This section is a developer/reviewer boundary note only. It does not change the browser product UI and does not create database persistence.

Displayed fields in review evidence:
- `sourceSqlObject`: `aura.m07_visit_prep_task`
- `candidateRowCount`: `5`
- `taskKey`: `synthetic-task-a`
- `projectionStatus`: `blocked_required_policy_missing`
- `databaseAction`: `none`
- `durableWriteAuthorized`: `false`
- `sqlStatementGenerated`: `false`
- `requiredBlockedColumns`: `tenant_id`, `patient_id`, `appointment_id`, `visit_id`, `owner_user_id`
- `candidateColumnLabels`: `module_code`, `object_type`, `status`, `state`, `priority`, `source_system`, `human_review_status`, `ai_generated`, `writeback_status`, `sensitivity_classification`, `payload_json`, `metadata_json`, `row_version`

Editable fields:
- None. Candidate rows are projection previews only and cannot be saved, submitted, inserted, updated, or queried.

Validation requirements:
- Candidate row previews must not include patient IDs, appointment IDs, visit IDs, owner user IDs, external IDs, clinical text, billing text, payload snippets, secrets, tokens, or live integration data.
- Unknown task keys must return `unknown_task_key` without raw-value echo.
- Every projected row must keep `durableWriteAuthorized: false`, `databaseAction: none`, and `sqlStatementGenerated: false`.

Backend endpoint/server action used:
- None for the product UI.
- Review-only import surface: `@aura/api` exports `buildM07SyntheticTaskStateCandidateRows()`, `buildM07SyntheticTaskStateDbRowProjectionReport()`, and `validateM07SyntheticTaskStateDbRowProjection()`.

## M11 RevCycle Synthetic Product UI

Displayed fields:
- `moduleId`: `M11`
- `screenId`: `M11-S01` through `M11-S05`
- `route`: source-backed M11 route path
- `scenarioId`: `m11-synthetic-revcycle-full-product-module`
- `visitLabel`: `Synthetic Patient A`
- `visitTypeLabel`: `AWV plus preventive readiness`, `TCM readiness`, `RPM review and chronic follow-up`, or `Urgent same-day review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `RevCycle Lead`, `FrontDesk Lead`, `Revenue Analyst`, or `NP Owner`
- `maOwnerLabel`: `MA Pod 1` through `MA Pod 4`
- `npOwnerLabel`: `NP Owner` or `Supervised NP 1`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `ready_for_review`, `estimate_review`, `payer_exception_watch`, or `human_decision_needed`
- `eligibilityLabel`, `benefitLabel`, `estimateLabel`, `gfeLabel`, `responsibilityLabel`, `assistanceLabel`, `noticeLabel`
- `sourceStatusLabel`: `source_metadata_only`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected revenue item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, revenue lane override, local estimate note, and local assistance note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real payer data, patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, payment data, financial account data, clinical free text, billing free text, secrets, tokens, or payload snippets.
- No API calls, payer calls, eligibility checks, estimate/GFE generation, payment collection, payment-plan creation, financial-assistance routing, payer notice decisioning, charge/code/claim finalization, collections pressure, care denial, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M13 QualityGuard Synthetic Product UI

Displayed fields:
- `moduleId`: `M13`
- `screenId`: `M13-S01` through `M13-S05`
- `route`: source-backed M13 route path
- `scenarioId`: `m13-synthetic-qualityguard-full-product-module`
- `visitLabel`: `Synthetic Patient A`
- `visitTypeLabel`: `AWV plus preventive readiness`, `TCM readiness`, `RPM review and chronic follow-up`, or `Urgent same-day review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `Quality Lead`, `Quality Analyst`, `Population Health Lead`, or `NP Owner`
- `maOwnerLabel`: `MA Pod 1` through `MA Pod 4`
- `npOwnerLabel`: `NP Owner` or `Supervised NP 1`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `ready_for_review`, `gap_review`, `source_review`, or `human_decision_needed`
- `measureContextLabel`, `careGapLabel`, `exclusionLabel`, `trendLabel`, `crossModuleLabel`
- `sourceStatusLabel`: `source_metadata_only`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected QualityGuard item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, quality lane override, local care-gap note, local measure-boundary note, local exclusion-review note, and local outcome-trend note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, diagnosis text, medication text, clinical free text, billing free text, quality submission payloads, secrets, tokens, or live integration data.
- No API calls, measure evaluation, care-gap classification, care-gap closure, exclusion recording, declination recording, measure publishing, quality score calculation, registry export, quality report submission, quality outreach, standing-order detection, clinical appropriateness determination, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.

## M15 CareOps Synthetic Product UI

Displayed fields:
- `moduleId`: `M15`
- `screenId`: `M15-S01` through `M15-S05`
- `route`: source-backed M15 route path
- `scenarioId`: `M15_SYNTHETIC_CAREOPS_CONTINUITY_SLICE`
- `visitLabel`: `Synthetic Patient A`
- `serviceMixLabel`: `AWV / APCM / quality-gap support`, `TCM / records / follow-up timing`, `RPM / chronic follow-up support`, or `same-day / care-plan draft review`
- `timeLabel`: synthetic schedule label such as `08:00`
- `ownerLabel`: `RN care manager`, `Care manager`, or local owner override
- `maOwnerLabel`: `MA Pod 1` through `MA Pod 4`
- `npOwnerLabel`: `NP Owner` or `Supervised NP 1`
- `readinessLabel`: `readiness_green`, `readiness_yellow`, `readiness_red`, or `readiness_black`
- `laneLabel`: `program_review`, `transition_review`, `device_review`, `care_plan_review`, `ready_for_review`, or `human_decision_needed`
- `programLabel`, `consentLabel`, `carePlanLabel`, `monthlyLabel`, `duplicateLabel`, `escalationLabel`, `sourceLabel`
- `auditRef`: `not_persisted`

Editable fields:
- Local synthetic UI state only: selected CareOps item, lane filter, owner filter, sort mode, drawer open state, reviewed evidence labels, reviewed section labels, owner label override, CareOps lane override, local opportunity note, local TCM continuity note, local enrollment-boundary note, local RPM device-readiness note, and local care-plan draft note.
- These fields reset with the browser session and are not persisted.

Validation requirements:
- No real patient identifiers, member IDs, payer IDs, claim IDs, chart IDs, external IDs, diagnosis text, medication text, clinical free text, billing free text, care-plan payloads, outreach content, secrets, tokens, or live integration data.
- No API calls, eligibility detection, clinical appropriateness determination, payer coverage determination, program activation, care-management enrollment, consent capture, care-plan creation, care-plan approval, monthly service-period opening, monthly activity tracking, time threshold tracking, billing readiness calculation, duplicate billing clearance, TCM workflow start, RPM device assignment, task routing, patient outreach, audit persistence, workflow routing, EHR/PM writeback, patient messaging, AI behavior, or product runtime behavior.

Backend endpoint/server action used:
- None.
## M20 AssetOps Synthetic Product UI Data Contracts

The M20 product module uses synthetic in-memory fixture fields only. No API, inventory system, RTLS feed, EHR/PM, payer, event bus, database, audit store, or writeback target is called.

Displayed fields by screen:
- `M20-S01` asset command board: synthetic patient label, time label, visit type label, pod label, owner role label, room capability label, equipment availability label, supply readiness label, cleaning label, maintenance label, inventory label, readiness color, readiness score, source status, blocker label, and `auditRef: not_persisted`.
- `M20-S02` supply par-level panel: supply label, vaccine/supply readiness label, low-stock review label, expiration review label, inventory confidence label, owner role label, due window label, and disabled par-update labels.
- `M20-S03` EVS turnover queue: turnover label, cleaning status label, room readiness label, owner role label, blocked-state label, due window label, and disabled EVS-routing/room-release labels.
- `M20-S04` equipment cleaning status: equipment label, cleaning label, maintenance/calibration label, blocked-room label, owner role label, source status label, and disabled cleaning-record/maintenance-task labels.
- `M20-S05` inventory event timeline: inventory label, source event label, maintenance label, charge-evidence display label, owner role label, and disabled event/database/charge-finalization labels.

Example values:
- `Synthetic Patient A`
- `AWV readiness visit`
- `MA Pod 1`
- `Inventory Manager`
- `Room capability review label`
- `ECG cart availability label`
- `par level near threshold label`
- `charge evidence candidate display only`
- `not_persisted`

Editable fields are local synthetic UI state only:
- selected synthetic AssetOps item;
- lane filter;
- owner filter;
- sort mode;
- reviewed evidence labels;
- synthetic owner assignment label;
- synthetic lane label;
- local room, equipment, supply, cleaning, maintenance, and inventory notes.

Validation requirements:
- no PHI-like identifiers, real patient data, device serials, external IDs, coordinates, secrets, tokens, payload snippets, billing free text, clinical free text, or live integration data;
- no asset assignment, room release, EVS route, cleaning verification, maintenance task, inventory mutation, par update, event publication, audit persistence, database write, writeback, AI execution, clinical finalization, billing/coding/claim action, or infection-control room release;
- source traceability must remain available through the developer drawer and must not dominate the first viewport.

## M35 Resilience Synthetic Product UI Data Contracts

The M35 product module uses synthetic in-memory fixture fields only. No API, SIEM, Azure Monitor, Key Vault, identity system, event bus, database, audit store, backup system, restore system, support tool, deployment tool, or writeback target is called.

Displayed fields by screen:
- `M35-S01` security operations center: synthetic review label, time label, owner role label, system health label, incident label, downtime label, backup label, restore label, vulnerability label, secret rotation label, audit evidence label, readiness color, readiness score, source status, blocker label, and `auditRef: not_persisted`.
- `M35-S02` incident response console: incident triage label, owner role label, escalation label, evidence label, vulnerability label, audit label, due window label, and disabled incident/action labels.
- `M35-S03` downtime command board: downtime playbook label, manual-mode label, outage label, reconciliation label, safety-boundary label, owner role label, and disabled downtime/patient-message/writeback labels.
- `M35-S04` business continuity runbook viewer: runbook label, backup label, restore label, audit evidence label, policy boundary label, owner role label, and disabled policy/export/ticket labels.
- `M35-S05` recovery drill simulator: recovery drill label, restore test label, RPO/RTO review label, vulnerability label, failover boundary label, owner role label, and disabled drill/deployment labels.

Example values:
- `Synthetic Patient A`
- `Clinic-day resilience review`
- `Security Lead`
- `Continuity Lead`
- `system health source label`
- `downtime playbook ready label`
- `restore test evidence label`
- `secret rotation review label`
- `auditRef: not_persisted`

Editable fields are local synthetic UI state only:
- selected synthetic resilience item;
- lane filter;
- owner filter;
- sort mode;
- reviewed evidence labels;
- synthetic owner assignment label;
- synthetic lane label;
- local incident, downtime, runbook, recovery, vulnerability, and audit notes.

Validation requirements:
- no PHI-like identifiers, real patient data, secret values, tokens, credentials, payload snippets, external IDs, production tenant values, clinical free text, billing free text, or live integration data;
- no incident creation/update, downtime activation/end, backup, restore, recovery drill, vulnerability routing, secret rotation, audit export, support ticket, security policy mutation, infrastructure deployment, event publication, audit persistence, database write, writeback, AI execution, clinical finalization, billing/coding/claim action, or downtime safety override;
- source traceability must remain available through the developer drawer and must not dominate the first viewport.

## M18 Patient Concierge Synthetic Product UI Data Contracts

The M18 product module uses synthetic in-memory fixture fields only. No API, patient portal, SMS gateway, payment system, payer system, event bus, database, audit store, AI service, workflow engine, or writeback target is called.

Displayed fields by screen:
- `M18-S01` patient concierge inbox: synthetic patient label, time label, visit type label, pod label, owner role label, inbox label, preference label, digital access barrier label, readiness color, readiness score, source status, blocker label, and `auditRef: not_persisted`.
- `M18-S02` SMS/web campaign builder: campaign draft label, channel-fit label, consent-boundary label, owner role label, due window label, and disabled campaign/message labels.
- `M18-S03` digital forms portal: form readiness label, HRA/source label, digital access support label, owner role label, source status label, and disabled form-completion labels.
- `M18-S04` wayfinding/wait-time board: arrival label, wayfinding label, wait-board label, owner role label, source status label, and disabled wait-update labels.
- `M18-S05` patient financial message console: financial-message label, estimate-language review label, counselor handoff label, preference-conflict label, owner role label, and disabled payment/collections/payer labels.

Example values:
- `Synthetic Patient A`
- `AWV readiness outreach review`
- `Front Desk Lead`
- `Concierge Coordinator`
- `HRA form review label`
- `financial message human review required label`
- `digital access barrier review label`
- `auditRef: not_persisted`

Editable fields are local synthetic UI state only:
- selected synthetic Patient Concierge item;
- lane filter;
- owner filter;
- sort mode;
- reviewed evidence labels;
- synthetic owner assignment label;
- synthetic lane label;
- local inbox, campaign, form, wait, financial-message, and digital-barrier notes.

Validation requirements:
- no PHI-like identifiers, real patient data, contact details, member IDs, payer IDs, claim IDs, chart IDs, external IDs, secrets, tokens, payload snippets, patient-message content, clinical free text, billing free text, AI output, or live integration data;
- no message sending, reply processing, campaign launch, form completion, wait update, financial message, patient portal call, payment system call, payer call, event publication, audit persistence, database write, workflow routing, writeback, AI execution, clinical finalization, billing/coding/claim action, collections pressure, or care-program activation;
- source traceability must remain available through the developer drawer and must not dominate the first viewport.

## M27 Hybrid Care Synthetic Product UI Data Contracts

The M27 product module uses synthetic in-memory fixture fields only. No API, video platform, device platform, remote monitoring feed, message system, event bus, database, audit store, AI service, workflow engine, or writeback target is called.

Displayed fields by screen:
- `M27-S01` hybrid care board: synthetic patient label, time label, visit type label, pod label, owner role label, modality label, telehealth label, rooming label, signal label, escalation label, device label, readiness color, readiness score, source status, blocker label, and `auditRef: not_persisted`.
- `M27-S02` telehealth queue: telehealth precheck label, virtual rooming label, owner role label, due window label, and disabled video/patient-instruction labels.
- `M27-S03` RPM/RTM signal monitor: remote signal label, source freshness label, device evidence label, owner role label, and disabled reading-ingestion/threshold labels.
- `M27-S04` remote escalation panel: escalation label, human-review label, owner role label, source status label, and disabled escalation-routing/clinical-decision labels.
- `M27-S05` device onboarding workflow: device onboarding label, support label, evidence label, owner role label, and disabled enrollment/assignment/platform-call labels.

Example values:
- `Synthetic Patient A`
- `Telehealth readiness review`
- `Virtual Care Coordinator`
- `RPM Coordinator`
- `virtual visit readiness label`
- `remote reading source stale label`
- `remote escalation human review required label`
- `auditRef: not_persisted`

Editable fields are local synthetic UI state only:
- selected synthetic VirtualCare item;
- lane filter;
- owner filter;
- sort mode;
- reviewed evidence labels;
- synthetic owner assignment label;
- synthetic lane label;
- local telehealth, virtual-rooming, remote-signal, escalation, device, and instruction notes.

Validation requirements:
- no PHI-like identifiers, real patient data, contact details, device serials, external IDs, coordinates, secrets, tokens, payload snippets, remote reading values, patient-message content, clinical free text, billing free text, AI output, or live integration data;
- no telehealth launch, virtual rooming completion, remote reading ingestion, threshold evaluation, alert creation, device enrollment, device assignment, device platform call, patient instruction, patient messaging, escalation routing, modality change, event publication, audit persistence, database write, workflow routing, writeback, AI execution, clinical finalization, billing/coding/claim action, or care-program activation;
- source traceability must remain available through the developer drawer and must not dominate the first viewport.

## M09 Records Data Contract Addendum

Displayed synthetic fields: `patientLabel`, `timeLabel`, `visitTypeLabel`, `podLabel`, `ownerLabel`, `laneLabel`, `readinessLabel`, `scoreLabel`, `requestLabel`, `adtLabel`, `documentLabel`, `diagnosticLabel`, `missingDataLabel`, `provenanceLabel`, `handoffLabel`, `dueWindowLabel`, and `auditRef`.

Example values: `Synthetic Patient A`, `TCM record readiness review`, `Records Coordinator`, `retrieval_readiness`, `readiness_yellow`, `outside record request draft label`, `ADT source status display label`, `diagnostic result source label`, `source provenance linked label`, `not_persisted`.

Editable fields are local synthetic UI state only: selected item, lane filter, owner filter, sort mode, reviewed evidence labels, owner assignment label, lane override label, and local note labels. Validation requirements: no real PHI, patient identifiers, clinical result values, document payload snippets, diagnostic values, source-system secrets, API payloads, or external identifiers. Backend endpoint/server action used: none.

## M10 Medication Sentinel Data Contract Addendum

Displayed synthetic fields: `patientLabel`, `timeLabel`, `visitTypeLabel`, `podLabel`, `ownerLabel`, `laneLabel`, `readinessLabel`, `scoreLabel`, `medicationSourceLabel`, `fillHistoryLabel`, `adherenceLabel`, `formularyLabel`, `pdmpLabel`, `refillLabel`, `pharmacyTaskLabel`, `dueWindowLabel`, and `auditRef`.

Example values: `Synthetic Patient A`, `TCM medication readiness review`, `Pharmacy Tech`, `medication_review`, `readiness_yellow`, `medication source freshness label`, `fill history review label`, `formulary barrier review label`, `PDMP workflow boundary label`, `refill synchronization review label`, `not_persisted`.

Editable fields are local synthetic UI state only: selected item, lane filter, owner filter, sort mode, reviewed evidence labels, owner assignment label, lane override label, and local note labels. Validation requirements: no real PHI, patient identifiers, medication names, dose values, sig text, pharmacy identifiers, prescription numbers, PDMP payloads, payer payloads, clinical free text, source-system secrets, API payloads, or external identifiers. Backend endpoint/server action used: none.

## M05 Panel Data Contract Addendum

Displayed synthetic fields: `patientLabel`, `timeLabel`, `visitTypeLabel`, `podLabel`, `ownerLabel`, `laneLabel`, `readinessLabel`, `scoreLabel`, `panelRiskLabel`, `outreachLabel`, `recallLabel`, `noShowLabel`, `opportunityLabel`, `schedulingLabel`, `consentLabel`, `dueWindowLabel`, and `auditRef`.

Example values: `Synthetic Patient A`, `AWV panel readiness review`, `Quality Analyst`, `panel_risk_review`, `readiness_yellow`, `panel risk display label`, `outreach candidate review label`, `recall gap review label`, `no-show risk display label`, `value-based opportunity review label`, `scheduling status display label`, `not_persisted`.

Editable fields are local synthetic UI state only: selected item, lane filter, owner filter, sort mode, reviewed evidence labels, owner assignment label, lane override label, and local note labels. Validation requirements: no real PHI, patient identifiers, outreach content, message text, contact details, payer payloads, campaign payloads, scheduling payloads, source-system secrets, API payloads, risk model output, clinical free text, billing free text, or external identifiers. Backend endpoint/server action used: none.

## M06 Access Data Contract Addendum

Displayed synthetic fields: `patientLabel`, `timeLabel`, `visitTypeLabel`, `podLabel`, `ownerLabel`, `laneLabel`, `readinessLabel`, `scoreLabel`, `appointmentRequestLabel`, `scheduleLabel`, `capacityLabel`, `visitTypeDecisionLabel`, `slotTemplateLabel`, `continuityLabel`, `scheduleRiskLabel`, `dueWindowLabel`, and `auditRef`.

Example values: `Synthetic Patient A`, `AWV access readiness review`, `Scheduler`, `schedule_review`, `readiness_yellow`, `appointment request display label`, `schedule board review label`, `capacity pressure display label`, `visit type classification review label`, `slot template draft label`, `provider MA continuity display label`, `not_persisted`.

Editable fields are local synthetic UI state only: selected item, lane filter, owner filter, sort mode, reviewed evidence labels, owner assignment label, lane override label, and local note labels. Validation requirements: no real PHI, patient identifiers, appointment IDs, scheduling payloads, portal payloads, patient-message content, contact details, payer payloads, source-system secrets, API payloads, risk model output, clinical free text, billing free text, or external identifiers. Backend endpoint/server action used: none.
## M22 AURA Intelligence Product UI Addendum

Displayed synthetic fields:
- `cohortLabel`: example `Synthetic Cohort A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Executive dashboard readiness review`; not editable.
- `ownerLabel`: example `Clinic Manager`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `executive_review`, `metric_review`, `equity_review`, `forecasting_review`, `drilldown_review`, `intelligence_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `76`, `43`, `17`; derived display label only, not analytics computation.
- `metricLabel`: example `metric snapshot display label`; not editable except local metric note.
- `qualityLabel`: example `quality trend display label`; not editable except local quality note.
- `revenueLabel`: example `revenue trend display label`; not editable.
- `outcomesLabel`: example `outcomes trend display label`; not editable.
- `equityLabel`: example `equity stratification display label`; not editable except local equity note.
- `forecastLabel`: example `forecast scenario review label`; not editable except local forecast note.
- `drilldownLabel`: example `metric drilldown display label`; not editable except local drilldown note.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M22 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, member IDs, claim IDs, payload snippets, secrets, tokens, live analytics values, raw metric values, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M34 AURA Developer Platform Product UI Addendum

Displayed synthetic fields:
- `packetLabel`: example `Synthetic Developer Packet A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Developer portal home review`; not editable.
- `ownerLabel`: example `Developer Platform Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `developer_portal_review`, `sdk_explorer_review`, `environment_console_review`, `sandbox_review`, `build_harness_review`, `developer_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not runtime, security, contract, or CI readiness calculation.
- `sandboxLabel`: example `developer sandbox creation blocked label`; not editable except local sandbox note.
- `fixtureLabel`: example `fixture seeding disabled label`; not editable except local fixture note.
- `schemaRegistryLabel`: example `schema registry mutation blocked label`; not editable except local schema note.
- `contractArtifactLabel`: example `contract artifact publication blocked label`; not editable except local contract note.
- `sdkBuildLabel`: example `SDK generation blocked label`; not editable except local SDK note.
- `eventReplayLabel`: example `event replay blocked label`; display-only.
- `apiKeyEnvironmentLabel`: example `API key and secret values redacted label`; display-only redaction label, never a secret value.
- `codexHarnessLabel`: example `Codex task execution blocked label`; not editable except local harness note.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M34 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, patient-like records, API keys, secret values, key fragments, tokens, credentials, private keys, connection strings, payload snippets, SDK artifacts, generated code, replay payloads, audit payloads, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M32 AURA Supervision Product UI Addendum

Displayed synthetic fields:
- `packetLabel`: example `Synthetic Supervision Packet A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Supervision assignment board review`; not editable.
- `ownerLabel`: example `Supervision Coordinator`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `assignment_review`, `chart_review_queue`, `medical_director_review`, `credentialing_review`, `scope_policy_review`, `supervision_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not supervision, credentialing, payer, or legal risk calculation.
- `npLabel`: example `Supervised NP 1`; display-only synthetic role label.
- `collaboratorLabel`: example `collaborating physician review label`; not editable except local assignment or oversight note.
- `chartReviewLabel`: example `chart review completion blocked label`; not editable except local chart-review note.
- `credentialingLabel`: example `credentialing mutation blocked label`; not editable except local credentialing note.
- `payerEnrollmentLabel`: example `payer enrollment mutation blocked label`; display-only.
- `scopePolicyLabel`: example `scope policy enforcement blocked label`; not editable except local scope-policy note.
- `collaborationAgreementLabel`: example `collaboration agreement human review label`; display-only.
- `oversightLabel`: example `human legal and medical director review required label`; not editable except local oversight note.
- `supervisionWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M32 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, chart IDs, credential numbers, payer enrollment IDs, collaboration-agreement payloads, legal text, audit payloads, secrets, tokens, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M31 AURA Specialty Pack Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Specialty Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Specialty pack catalog review`; not editable.
- `ownerLabel`: example `Specialty Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `specialty_catalog_review`, `workflow_composer_review`, `ui_pack_review`, `metric_rcm_review`, `deployment_simulation_review`, `specialty_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not specialty readiness calculation.
- `specialtyPackLabel`: example `specialty pack catalog display label`; not editable except local pack note.
- `workflowLabel`: example `specialty workflow creation blocked label`; not editable except local workflow note.
- `uiPackLabel`: example `UI pack preview display label`; not editable except local UI-pack note.
- `metricLabel`: example `specialty metric mapping display label`; not editable except local metric note.
- `rcmMappingLabel`: example `RCM mapping blocked label`; not editable except local RCM note.
- `ruleBundleLabel`: example `rule bundle activation blocked label`; display-only.
- `fixtureLabel`: example `fixture execution blocked label`; display-only.
- `configurationLabel`: example `specialty configuration display label`; display-only.
- `deploymentLabel`: example `deployment simulation blocked label`; not editable except local deployment note.
- `versionLabel`: example `specialty pack version display label`; display-only.
- `smeReviewLabel`: example `SME review required label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M31 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, specialty payloads, billing payloads, clinical free text, diagnosis text, procedure text, order details, claim data, audit payloads, secrets, tokens, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M30 AURA Primary Care Service Playbook Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Playbook Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Primary care service playbook home review`; not editable.
- `ownerLabel`: example `Service Playbook Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `service_playbook_review`, `awv_ippe_review`, `tcm_review`, `chronic_followup_review`, `service_guardrail_review`, `playbook_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not service readiness calculation.
- `serviceLineLabel`: example `primary care service-line label`; not editable except local service-line note.
- `visitTypeLabel`: example `AWV / IPPE / chronic follow-up service mix`; display-only.
- `checklistLabel`: example `checklist completion blocked label`; not editable except local checklist note.
- `serviceStateLabel`: example `service state transition blocked label`; display-only.
- `opportunityLabel`: example `service opportunity creation blocked label`; display-only.
- `guardrailLabel`: example `service guardrail display label`; not editable except local guardrail note.
- `billingReadinessLabel`: example `billing readiness calculation blocked label`; not editable except local billing-readiness note.
- `clinicalReadinessLabel`: example `clinical readiness finalization blocked label`; not editable except local clinical-readiness note.
- `payerRuleLabel`: example `payer rule display-only label`; display-only.
- `versionLabel`: example `draft playbook version label`; not editable except local version note.
- `humanReviewLabel`: example `human review required label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M30 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, payer payloads, billing payloads, clinical free text, diagnosis text, medication text, order details, claim data, audit payloads, secrets, tokens, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M29 AURA Excellence Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Excellence Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Excellence Loop board review`; not editable.
- `ownerLabel`: example `Excellence Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `excellence_loop_review`, `defect_review`, `training_review`, `rca_review`, `experiment_review`, `excellence_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not reliability or defect scoring.
- `defectLabel`: example `defect pattern display label`; not editable except local defect note.
- `rootCauseLabel`: example `root cause assignment blocked label`; not editable except local root-cause note.
- `correctiveActionLabel`: example `improvement action creation blocked label`; not editable except local action note.
- `trainingLabel`: example `training assignment blocked label`; not editable except local training note.
- `playbookLabel`: example `playbook publishing blocked label`; not editable except local playbook note.
- `reliabilityMetricLabel`: example `reliability metric display label`; display-only.
- `reviewMeetingLabel`: example `review meeting display-only label`; display-only.
- `experimentLabel`: example `experiment routing blocked label`; not editable except local experiment note.
- `verificationLabel`: example `verification display label`; display-only.
- `noBlameLabel`: example `no-blame review label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M29 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, staff identifiers, HR details, defect payloads, audit payloads, training-system records, quality-system records, secrets, tokens, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M28 AURA Rules Studio Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Rules Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Rules Studio review`; not editable.
- `ownerLabel`: example `Rules Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `rules_review`, `standing_order_review`, `payer_rule_review`, `stop_logic_review`, `simulation_review`, `rules_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not rule evaluation or simulation.
- `ruleSetLabel`: example `rule set draft display label`; not editable except local rule-set note.
- `conditionLabel`: example `condition grammar review label`; not editable except local condition note.
- `actionLabel`: example `action execution blocked label`; not editable except local action note.
- `standingOrderLabel`: example `standing order activation blocked label`; display-only.
- `payerRuleLabel`: example `payer rule evaluation blocked label`; not editable except local payer-rule note.
- `stopLogicLabel`: example `stop logic enforcement blocked label`; not editable except local stop-logic note.
- `simulationLabel`: example `simulation run blocked label`; not editable except local simulation note.
- `approvalLabel`: example `rule approval blocked label`; display-only.
- `rollbackLabel`: example `rollback execution blocked label`; display-only.
- `decisionTraceLabel`: example `decision trace display-only label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M28 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, rule payloads, condition payloads, action payloads, payer payloads, simulation results, decision traces, approval records, audit payloads, credential values, secrets, tokens, clinical free text, billing free text, AI output, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M26 AURA Data Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Data Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Data Cloud console review`; not editable.
- `ownerLabel`: example `Data Platform Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `data_cloud_review`, `graph_review`, `search_vector_review`, `retention_review`, `quality_review`, `data_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not data-quality or retention calculation.
- `canonicalEntityLabel`: example `canonical entity display label`; not editable except local entity note.
- `graphNodeLabel`: example `graph node display label`; not editable except local graph note.
- `graphEdgeLabel`: example `graph edge mutation blocked label`; display-only.
- `eventEnvelopeLabel`: example `event envelope display-only label`; display-only.
- `lineageLabel`: example `lineage record display label`; not editable except local lineage note.
- `retentionPolicyLabel`: example `retention execution blocked label`; not editable except local retention note.
- `searchIndexLabel`: example `search index update blocked label`; not editable except local search note.
- `vectorLabel`: example `vector indexing blocked label`; display-only.
- `warehouseLabel`: example `warehouse load blocked label`; display-only.
- `qualityIssueLabel`: example `data quality issue review label`; not editable except local quality note.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M26 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, warehouse rows, graph records, vector payloads, source text, embeddings, database records, retention payloads, lineage payloads, credential values, secrets, tokens, payload snippets, coordinates, external IDs, clinical free text, billing free text, or AI output.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M25 AURA Integrate Product UI Addendum

Displayed synthetic fields:
- `packageLabel`: example `Synthetic Integration Package A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Integration hub review`; not editable.
- `ownerLabel`: example `Integration Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `integration_review`, `fhir_mapping_review`, `hl7_feed_review`, `x12_review`, `rtls_adapter_review`, `integrate_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `74`, `42`, `16`; derived display label only, not integration runtime calculation.
- `connectionLabel`: example `connection metadata display label`; not editable except local connection note.
- `adapterLabel`: example `adapter readiness display label`; display-only.
- `mappingProfileLabel`: example `mapping profile review label`; not editable except local mapping note.
- `fhirLabel`: example `FHIR API calls blocked label`; not editable except local FHIR note.
- `hl7Label`: example `HL7 message processing blocked label`; not editable except local HL7 note.
- `x12Label`: example `X12 transaction processing blocked label`; not editable except local X12 note.
- `rtlsLabel`: example `RTLS adapter calls blocked label`; not editable except local RTLS note.
- `webhookLabel`: example `webhook subscription display label`; display-only.
- `syncJobLabel`: example `sync job display-only label`; display-only.
- `deadLetterLabel`: example `dead-letter replay blocked label`; display-only.
- `errorLabel`: example `integration error review label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M25 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, credential values, secrets, tokens, payload snippets, FHIR resources, HL7 payloads, X12 payloads, RTLS coordinates, device identifiers, payer identifiers, EHR identifiers, clinical free text, billing free text, AI output, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.
## M23 AURA Copilot Product UI Addendum

Displayed synthetic fields:
- `caseLabel`: example `Synthetic Copilot Case A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Draft-only copilot panel review`; not editable.
- `ownerLabel`: example `Medical Director`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `draft_review`, `run_trace_review`, `source_review`, `tool_review`, `rag_source_review`, `prompt_review`, `copilot_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `88`, `72`, `41`, `15`; derived display label only, not confidence calculation.
- `promptLabel`: example `prompt template display label`; not editable except local prompt note.
- `sourceLabel`: example `source evidence placeholder label`; not editable except local source note.
- `modelLabel`: example `model unavailable display label`; not editable.
- `toolLabel`: example `tool execution blocked label`; not editable except local tool note.
- `reviewLabel`: example `human review required label`; not editable except local review note.
- `safetyLabel`: example `safety gate display label`; not editable except local safety note.
- `outputLabel`: example `draft placeholder only label`; display placeholder only, never generated output.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M23 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, raw prompts, prompt payloads, source text, retrieved chunks, model outputs, generated answers, secrets, tokens, tool payloads, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.
## M24 AURA Govern Product UI Addendum

Displayed synthetic fields:
- `modelLabel`: example `Synthetic Model A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `AI governance console review`; not editable.
- `ownerLabel`: example `AI Governance Reviewer`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `governance_review`, `registry_review`, `bias_drift_review`, `override_audit_review`, `boundary_review`, `evidence_review`, `govern_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `89`, `74`, `42`, `16`; derived display label only, not risk or model evaluation.
- `modelCardLabel`: example `model card display label`; not editable except local model-card note.
- `riskAssessmentLabel`: example `risk assessment placeholder label`; not editable except local risk note.
- `biasDriftLabel`: example `bias drift review placeholder label`; not editable except local bias/drift note.
- `evidencePackLabel`: example `evidence pack blocked label`; not editable except local evidence note.
- `regulatoryBoundaryLabel`: example `regulatory boundary display label`; not editable except local boundary note.
- `incidentLabel`: example `incident logging disabled label`; not editable except local incident note.
- `reviewLabel`: example `human governance review label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M24 product UI uses local in-memory synthetic state only. Do not expose PHI, patient identifiers, raw model outputs, evaluation datasets, incident payloads, audit payloads, compliance-system records, secrets, tokens, tool payloads, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M00 AURA Admin Studio Product UI Addendum

Displayed synthetic fields:
- `artifactLabel`: example `Synthetic Admin Artifact A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Tenant setup wizard review`; not editable.
- `ownerLabel`: example `Implementation Lead`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `tenant_setup_review`, `feature_flag_review`, `rule_pack_review`, `config_diff_review`, `environment_readiness_review`, `admin_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `91`, `73`, `44`, `18`; derived display label only, not runtime readiness calculation.
- `tenantLabel`: example `reference tenant label`; not editable except local tenant note.
- `siteLabel`: example `Reference Site 01`; display-only.
- `serviceLineLabel`: example `primary care service-line draft`; display-only.
- `carePodLabel`: example `four NP pods display label`; display-only.
- `featureFlagLabel`: example `feature flag mutation blocked label`; not editable except local feature-flag note.
- `configurationLabel`: example `configuration profile draft label`; not editable except local configuration note.
- `policyLabel`: example `policy version approval blocked label`; not editable except local policy note.
- `roleBundleLabel`: example `role bundle review label`; not editable except local role-bundle note.
- `environmentLabel`: example `environment readiness not mutated`; not editable except local environment note.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M00 product UI uses local in-memory synthetic state only. Do not expose real tenant identifiers, site identifiers, policy payloads, feature flag payloads, identity-provider records, credentials, secrets, tokens, audit payloads, cloud environment identifiers, clinical free text, billing free text, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.

## M01 AURA Trust Product UI Addendum

Displayed synthetic fields:
- `contextLabel`: example `Synthetic Trust Context A`; not editable.
- `timeLabel`: example `08:00`; not editable.
- `reviewTypeLabel`: example `Role builder review`; not editable.
- `ownerLabel`: example `Security Reviewer`; editable only as local synthetic owner assignment.
- `laneLabel`: examples `role_review`, `entra_mapping_review`, `access_review`, `break_glass_review`, `consent_roi_review`, `trust_ready`, `human_review_needed`; editable only as local synthetic lane movement.
- `readinessLabel`: examples `readiness_green`, `readiness_yellow`, `readiness_red`, `readiness_black`; derived from local synthetic lane label.
- `scoreLabel`: examples `90`, `72`, `43`, `17`; derived display label only, not access risk calculation.
- `roleLabel`: example `role draft display label`; not editable except local role note.
- `permissionLabel`: example `permission set display label`; display-only.
- `entraMappingLabel`: example `Entra mapping display-only label`; not editable except local Entra note.
- `attributePolicyLabel`: example `attribute policy review label`; display-only.
- `accessReviewLabel`: example `access review queue label`; not editable except local access review note.
- `consentLabel`: example `consent artifact presence label`; not editable except local consent note.
- `caregiverAccessLabel`: example `caregiver access grant blocked label`; display-only.
- `breakGlassLabel`: example `break-glass disabled label`; not editable except local break-glass note.
- `auditLabel`: example `audit event display-only label`; display-only.
- `dueWindowLabel`: examples `first wave`, `mid-morning`, `midday`, `afternoon`; not editable.
- `auditRef`: always `not_persisted`.

Backend endpoint/server action used: none. The M01 product UI uses local in-memory synthetic state only. Do not expose identity payload values, consent payload values, audit payload values, policy payload values, secrets, credentials, PHI, clinical text, financial text, authorization numbers, patient communications, AI output, coordinates, or external IDs.

Validation requirements: local owner and lane labels must come from the synthetic option set; evidence review is idempotent; local notes are display labels only and must not be sent to a server.
