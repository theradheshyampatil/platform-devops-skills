# How the skills fit together

1. `setup-platform-devops-skills` records a repo's conventions once.
2. `platform-engineer` assesses maturity and prioritises what to build.
3. `golden-paths-idp` turns the priority into templates and self-service.
4. Delivery skills (`ci-cd`, `iac-terraform`, `kubernetes`) implement it.
5. `observability-sre` and `incident-response` run it reliably.
6. `devsecops-supply-chain` and `cloud-cost-finops` are guardrails woven
   through every stage, not final checks.
7. `aws-platform` supplies AWS-first concrete defaults; the principles are
   cloud-neutral.

## Safety model

Every skill carries the same non-negotiables: plan before apply, dry-run
output reviewed, destructive/production actions confirmed explicitly by a
human naming the resources, no secrets in code, least-privilege short-lived
identity, verify after change with user-visible signals, small reversible
changes with a written rollback. An agent that cannot show its plan and its
rollback is not ready to execute.
