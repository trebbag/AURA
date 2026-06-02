# @aura/workflows

Import-only synthetic workflow runtime foundation for AURA M04 Work.

This package is intentionally process-local, synthetic-only, and side-effect-free beyond in-memory demo state. It does not start workers, register queues, consume or emit events, persist records, call APIs, write audit logs, call external systems, send messages, write back to EHR/PM systems, execute AI, or perform clinical, billing, claims, infection-control, or production behavior.

The package exposes M04 workflow and task state helpers for future review:

- `syntheticWorkflowRuntimePolicy`
- `syntheticWorkflowRuntimeStore`
- `handleSyntheticWorkflowRuntimeRequest(request)`
- `resetSyntheticWorkflowRuntimeStore()`
- `buildSyntheticWorkflowRuntimeReport()`
- `validateSyntheticWorkflowRuntime()`

M04 event catalog names are used only as correlation labels.
