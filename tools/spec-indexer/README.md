# Spec Indexer

This utility indexes the AURA v6.1 source-of-truth artifacts so Codex can map implementation work to modules, screens, routes, OpenAPI operation IDs, events, RBAC permissions, database objects, tests, and backlog items.

Run:

```bash
node tools/spec-indexer/src/index.mjs
```

Or through the repo script:

```bash
pnpm spec:index
```

The indexer reads only source-of-truth artifacts under `AGENTS.md`, `docs/specs/`, `docs/source/previsit-operating-system/`, and `docs/decisions/`. It deliberately does not index `docs/generated/` as an input because those files are outputs and would create circular traceability.

Generated outputs:

- `docs/generated/spec-index.md`
- `docs/generated/build-order.md`
- `docs/generated/SPEC_GAPS.md`

Validation:

```bash
pnpm test
```

`pnpm test` runs the indexer in `--check` mode as part of the root scaffold gate. It fails only when required artifacts are missing or unreadable. Machine-detectable inconsistencies are written to `docs/generated/SPEC_GAPS.md` so implementation can stop at the safe fallback instead of inventing behavior.
