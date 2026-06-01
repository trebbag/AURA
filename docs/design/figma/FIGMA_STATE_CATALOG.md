# Figma State Catalog

Status: Active Figma baseline

| State | Design requirement | Safety note |
|---|---|---|
| loading | Skeleton or shimmer for the relevant page structure. | Do not show stale PHI in loading states. |
| empty | Explain why no items exist and provide safe next action. | Avoid implying missing care or billing action without evidence. |
| ready | Show product content, permitted synthetic controls, owner, due window, and source labels. | Runtime actions remain disabled until approved. |
| filtered-empty | Show active filters and clear-filter control. | No hidden errors or speculative counts. |
| error | Show recoverable non-sensitive error label and retry guidance. | Do not echo payloads, identifiers, tokens, or external IDs. |
| stale-source | Show source freshness and prevent high-risk actions. | Stale integration data cannot authorize writeback or finalization. |
| permission-denied | Show non-PHI denial reason category and support/access path. | Do not reveal sensitive records through denial text. |
| human-review-required | Highlight reviewer role, reason, due window, and blocked action. | Required for clinical, billing, compliance, infection-control, privacy, AI, and writeback actions. |
| black-stop | Use text and visual treatment for hard stop/decision-needed. | Must not deny care or override protocol autonomously. |
| offline-degraded | Show cached/synthetic visibility and blocked irreversible controls. | No queued writeback unless later explicitly approved. |
| synthetic-demo | Clearly label local demo state and reset behavior. | No API calls, persistence, events, audit writes, or external systems. |
