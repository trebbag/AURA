---
name: implement-event
description: Use when implementing AURA ClinicOS event producers, consumers, retries, and event payload tests.
---

# Implement Event Skill

1. Find the event in `AURA_ClinicOS_Event_Catalog_v6_1.json`.
2. Confirm producer, consumer, payload, version, idempotency key, retry behavior, and audit needs.
3. Implement typed event contracts.
4. Add payload validation tests.
5. Ensure PHI-sensitive payloads are minimized and not logged unnecessarily.
6. Create SPEC_GAP for missing producer/consumer/retry/idempotency details.
