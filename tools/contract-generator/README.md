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

The generator refuses to pass when `docs/generated/SPEC_GAPS.md` contains unresolved generated SPEC_GAP entries. It does not implement endpoints, workflows, UI, database migrations, AI behavior, or clinical/billing actions.
