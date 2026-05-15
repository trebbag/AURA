---
name: azure-scaffold
description: Use when scaffolding Azure-first infrastructure, Entra identity, or deployment configuration.
---

# Azure Scaffold Skill

1. Use Azure-first assumptions from AGENTS.md and v6.1 specs.
2. Do not create live cloud resources without explicit approval.
3. Scaffold IaC only with safe defaults and no secrets.
4. Use Entra/OIDC-ready patterns.
5. Preserve tenant isolation, audit logging, and least privilege.
6. Add `.env.example`, never real credentials.
7. Create SPEC_GAP when cloud resource choices are missing.
