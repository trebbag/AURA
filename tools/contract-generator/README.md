# Contract Generator

Generates metadata-only shared contract artifacts for AURA ClinicOS from the authoritative source specs.

Run from the repository root:

```bash
pnpm contracts:generate
```

Validation:

```bash
pnpm contracts:check
```

Smoke test:

```bash
pnpm --filter @aura/contract-generator test
```

The generator refuses to pass when `docs/generated/SPEC_GAPS.md` contains unresolved generated SPEC_GAP entries. It does not implement endpoints, workflows, UI, database migrations, AI behavior, writeback, or clinical/billing actions.

Generated outputs include:

- source-of-truth metadata arrays;
- keyed maps for module, screen, route, operation, event, RBAC, test, backlog, and database-table lookup;
- TypeScript literal unions for common traceability identifiers;
- metadata-only lookup helpers exported by `@aura/contracts`.

The lookup helpers intentionally return `undefined` or an empty array for unknown IDs. They do not create placeholders or infer missing behavior.
