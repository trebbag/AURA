# SPEC_GAP-0072 - Azure Deployment Identity Boundary Policy

## Status
Resolved - option 1 adopted on 2026-05-18

## Area / module
M00, M01, M25, M26, M35 Azure and identity boundary.

## Source artifacts reviewed
- `AGENTS.md`
- `docs/generated/build-ledger.md`
- `packages/azure-scaffold/src/index.mjs`

## Missing or conflicting detail
Azure-first and Entra/OIDC-ready posture is source-backed, but deployment environments, identity registration, secret management, and provisioning are not approved.

## Why Codex cannot decide
Provisioning cloud resources or identity apps requires environment, credentials, security, tenant, and secret decisions.

## Safe implementation fallback
Define metadata-only Azure/identity boundary policy.

## Decision options
1. Metadata-only Azure identity/deployment boundary.
2. Validation-only scaffold skeleton.
3. Provision Azure resources.

## Recommended option
Option 1.

## Resolution
Adopt option 1. `azureDeploymentIdentityBoundaryPolicy` records Azure-first and Entra/OIDC-ready boundaries but creates no resources, apps, secrets, or calls.
