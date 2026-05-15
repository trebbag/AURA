# AURA ClinicOS Decision Locks

These decisions are locked unless the user explicitly changes them.

## Market and customer
- Initial market: NP-led or NP-heavy primary care groups operating in Medicare Advantage / value-based care.
- Also supported: physician-owned primary-care groups and other primary-care clinic structures.
- Product architecture: enterprise multispecialty, with primary care as the fully specified reference implementation.

## Reference clinic model
- NP-owned and NP-led.
- 4 NPs per site.
- 1 MA per NP.
- Mostly 30-minute visits.
- One autonomous NP owner.
- Three non-autonomous NPs receive supervising/collaborating physician chart review.
- Medical director handles broader governance.
- NPs see all primary-care visit types.

## Commercial and clinical posture
- Medicare Advantage/value-based optimization first.
- Configurable payer logic for FFS/commercial/Medicaid.
- Revenue-maximizing only through appropriate, compliant revenue: denial prevention, complete documentation, and clinically appropriate service capture.
- No upcoding, unnecessary care, duplicate billing, coercive collections, or denial of needed care.

## Automation
- v1: Level 3/4 automation.
- Level 5 autopilot: future-state, disabled by default, governed, audited, and human-approved for high-risk domains.

## Stack
- Azure-first.
- Entra identity.
- Vendor-neutral FHIR/HL7.
- Concrete tracks for Epic and athenahealth/eClinicalWorks.
- SMS/web-first patient engagement.
- Hybrid BLE/UWB RTLS with vendor-neutral adapters.
