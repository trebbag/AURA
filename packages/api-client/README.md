# Generated API Client

This package is a type-only generated API-client boundary for AURA ClinicOS.

It may generate OpenAPI TypeScript declarations from:

- `docs/specs/v6_1/AURA_ClinicOS_OpenAPI_Expanded_v6_1.yaml`

Current safety boundary:

- generated type declarations only;
- no runtime fetch client;
- no request validation;
- no response serialization;
- no authorization or RBAC enforcement;
- no audit persistence;
- no database access;
- no event emission;
- no workflow routing;
- no EHR/PM, payer, RTLS, SMS, device, AI, or live integration calls;
- no clinical, billing, coding, infection-control, care-denial, or writeback behavior.

Generation command:

```bash
pnpm --filter @aura/api-client generate
```

The generated declaration file is checked in at `src/generated/aura-openapi.d.ts`. Future executable API clients must be implemented as a separately approved controlled task and must preserve the `SPEC_GAP-0039` runtime boundary.

If the source artifacts do not specify behavior, create a `SPEC_GAP` instead of inventing functionality.
