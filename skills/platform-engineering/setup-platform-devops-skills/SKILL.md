---
name: setup-platform-devops-skills
description: Record a repo's cloud, IaC tool, CI system, environments and approval rules so the platform-devops skills work to local conventions. Run once per repo before using the other skills.
disable-model-invocation: true
---

# Setup: Platform DevOps Skills

Ask the user, one question at a time, and write the answers to
`docs/platform-conventions.md` in their repo (or the location they choose).
Do not guess values you can read from the repo; read first, ask only about
what is missing or ambiguous.

## Discover from the repo first

- IaC: Terraform/OpenTofu, Pulumi, CDK, Bicep, CloudFormation? Where is
  state kept, and which workspaces/stacks map to which environments?
- CI/CD: GitHub Actions, GitLab CI, Jenkins, CircleCI, Argo CD/Flux?
- Runtime: Kubernetes (which flavour), ECS, VMs, serverless?
- Cloud and accounts/subscriptions/projects per environment; regions.
- Existing conventions: naming, tagging, branch model, review rules.

## Ask the user

1. Which environments exist (dev/stage/prod) and which are production?
2. Who may approve production and destructive changes, and how (PR review,
   named approver, change window)?
3. What is never to be touched by an agent (data stores, IAM root, billing)?
4. SLOs or uptime commitments, if any. Cost budget or alert threshold.
5. Where runbooks, dashboards and the service catalog live.

## Write the conventions file

Record: cloud + accounts + regions, IaC tool + state location, CI/CD system,
runtime, environment map, approval rules, forbidden actions, tagging
standard, SLOs, budget, links to runbooks/dashboards/catalog. Date it.

Then tell the user which skills now apply to their stack and suggest the
first one to run (usually `platform-engineer` for an assessment, or
`ci-cd` / `iac-terraform` for a concrete fix).

## Safety rules (non-negotiable)

- Plan first and show the plan. Dry-run / `plan` / `--check` output before
  any apply, deploy or mutation.
- Destructive or production actions (delete, destroy, scale to zero, IAM or
  network changes, data migration) need explicit human confirmation naming
  the exact resources, before they run. Never infer approval from silence.
- No secrets in code, Git, logs or chat. Use a secrets manager and
  short-lived, least-privilege identity (OIDC / workload identity), never
  long-lived access keys.
- Validate parameters (account, region, cluster, namespace, environment)
  before executing; state them back. Verify after: health, metrics, and the
  user-visible signal, not just exit code 0.
- Prefer small, reversible changes with a written rollback. If rollback is
  impossible, say so before starting.
