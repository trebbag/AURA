# AURA ClinicOS SPEC_GAP Resolution Pack v6.1.1

Generated: 2026-05-15T22:49:15.899944

## Scope

This patch resolves the machine-detectable SPEC_GAPs reported after the starter repo spec-indexer audit.

## Resolved gaps

### Event traceability gaps: SPEC_GAP-AUTO-0001 through SPEC_GAP-AUTO-0030

Resolution: added 30 canonical event catalog entries for the event references already declared in the module registry and front-end screen catalog for modules M30 through M35.

The added events are lifecycle/change events for the following modules:

- M30 AURA Primary Care Service Playbook Engine
- M31 AURA Specialty Pack Framework and Enterprise Multispecialty Expansion
- M32 AURA Supervision, Medical Director, Credentialing, and Chart Review Operations
- M33 AURA Value-Based Contract, Risk, Stars, HEDIS, MIPS/MVP, and Payer Performance Studio
- M34 AURA Developer Platform, SDK, Internal Tools, and Codex Build Harness
- M35 AURA Security Operations, Incident Response, Business Continuity, and Downtime Mode

Each event uses a minimum-necessary payload, requires idempotent consumers, preserves human approval for clinical/billing/high-risk actions, and explicitly forbids secret/credential payloads.

### SQL index gaps: SPEC_GAP-AUTO-0031 and SPEC_GAP-AUTO-0032

Resolution:

- Replaced invalid `idx_tenant_tenant ON aura.tenant(tenant_id)` with `idx_tenant_azure_tenant_id ON aura.tenant(azure_tenant_id) WHERE azure_tenant_id IS NOT NULL` because the tenant table primary key is `id`, and Azure/Entra tenant lookup needs an indexed external tenant identifier.
- Replaced invalid `idx_patient_patient ON aura.patient(patient_id)` with `idx_patient_ehr_patient_id ON aura.patient(tenant_id, ehr_patient_id) WHERE ehr_patient_id IS NOT NULL` because the patient table primary key is `id`, and external EHR patient lookup should use the tenant-scoped `ehr_patient_id`.

## Files patched

- `docs/specs/v6_1/AURA_ClinicOS_Event_Catalog_v6_1.json`
- `docs/specs/v6_1/AURA_ClinicOS_Data_Model_v6_1.sql`

## Implementation instruction for Codex

After applying this patch, rerun:

```bash
node tools/spec-indexer/src/index.mjs --check
```

Codex should continue using the same no-liberty rule: if any new inconsistency appears, create a SPEC_GAP rather than inventing behavior.
