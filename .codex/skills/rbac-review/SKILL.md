---
name: rbac-review
description: Use when implementing or reviewing role-based and attribute-based access behavior.
---

# RBAC Review Skill

1. Use `AURA_ClinicOS_RBAC_Matrix_v6_1.csv` as the source of truth.
2. Verify UI rendering, API authorization, audit logging, and denied-state UX.
3. Test each role relevant to the workflow.
4. Ensure a user cannot perform an action merely because the UI hid or showed the control incorrectly.
5. Add explicit permission-denied tests.
6. Create SPEC_GAP if a permission is missing or contradicts a workflow.
