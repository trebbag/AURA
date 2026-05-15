# AURA ClinicOS v6.1 QA Audit Report

## Summary

- **baseline_words:** 355546
- **v6_1_words:** 348602
- **generic_fr_lines_before:** 612
- **generic_fr_lines_after:** 0
- **build_fhir_refs_before:** 9
- **build_fhir_refs_after:** 0
- **placeholder_phrase_before:** 10
- **placeholder_phrase_after:** 0

## Validation

- **json_artifacts_validated:** True
- **openapi_paths:** 1041
- **openapi_operations:** 1278
- **openapi_missing_operation_ids:** 0
- **openapi_duplicate_operation_ids:** 0
- **openapi_modules_covered:** 36
- **sql_tables:** 262
- **sql_duplicate_tables:** 0
- **sql_unqualified_module_tables:** 0
- **sql_parentheses_balanced:** True
- **pdf_pages:** 725
- **pdf_contact_sheets:** 21

## Findings and fixes

- **QA-001 (high):** Generic functional requirement lines were present. Fix: Replaced with module-specific functional requirements.
- **QA-002 (high):** OpenAPI lacked operation IDs and robust envelopes. Fix: Generated v6.1 contract with operation IDs, request/response envelopes, request bodies, and common schemas.
- **QA-003 (medium):** SQL was marked as addendum/review dialect and mixed schema qualification. Fix: Generated canonical Azure PostgreSQL schema with schema-qualified module tables and consistent metadata.
- **QA-004 (medium):** FHIR links referenced build/current URLs. Fix: Production baseline set to stable FHIR R4/US Core/SMART; CI/current build treated as non-production.
- **QA-005 (medium):** FDA CDS reference needed current 2026 anchor. Fix: Updated controlling language.
- **QA-006 (medium):** Retained baseline text could conflict with v6.1 decisions. Fix: Added strict precedence and Codex no-liberty rule.
