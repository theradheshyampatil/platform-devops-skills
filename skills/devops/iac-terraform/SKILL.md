---
name: iac-terraform
description: Infrastructure as code with Terraform/OpenTofu and GitOps - modules, remote state, plan-before-apply, drift detection and policy as code. Use when writing, reviewing or applying infrastructure code.
---

# IaC: Terraform / OpenTofu and GitOps

Infrastructure is code: reviewed, versioned, tested, and changed only through
the pipeline. Console clicks in managed environments are defects.

## Structure

- **Modules for repeated patterns** (service, database, network) with a small
  typed interface, sensible defaults, examples and a README. Version modules;
  consumers pin versions and upgrade deliberately.
- **Thin root stacks per environment/account**, composing modules. One giant
  stack for everything makes plans slow and blast radius huge.
- Naming and tagging standards enforced by module defaults + policy:
  owner, service, environment, cost centre on every taggable resource.

## State

- Remote state with locking and versioning (S3 + DynamoDB/native lock, GCS,
  Azure Blob), encrypted, access least-privilege and audited. State contains
  secrets in plain text; treat it that way.
- Never edit state by hand. `terraform state mv/rm` and imports are planned,
  reviewed operations with a backup of state first.
- One state per stack/environment; workspaces only for truly identical,
  low-risk stacks, never as the prod/non-prod boundary (use accounts).

## Change workflow (plan before apply, always)

1. `fmt`, `validate`, lint (tflint), security scan (tfsec/Checkov) in CI.
2. `plan` on every PR; the plan output is attached to the PR and reviewed
   like code. Reviewers check destroys/replacements explicitly.
3. Apply only from CI on merge, with the saved plan, using short-lived OIDC
   identity. No applies from laptops to production.
4. Any `destroy`, replacement of a stateful resource, or IAM/network widening
   in the plan is called out by name and needs explicit human confirmation.
5. Post-apply verification: outputs, health checks, drift check clean.

## Policy as code

Guardrails in CI and/or admission (OPA/Conftest, Sentinel, Kyverno for
Kubernetes): no public storage, encryption on, tags present, no
`0.0.0.0/0` ingress, approved regions/instance types. Start in audit mode,
then enforce; exceptions are code with an owner and expiry date. Razorpay's
published rollout for RBI compliance is the model: proactive checks on
Terraform in CI, preventive admission policies, detective drift scans.

## Drift and GitOps

- Scheduled `plan` (drift detection) on every stack; drift is investigated,
  not silently absorbed.
- For Kubernetes workloads prefer GitOps (Argo CD/Flux): Git is the source of
  truth, the controller reconciles, manual `kubectl` edits are reverted.
- Import existing resources into code incrementally; do not big-bang rewrite
  a working estate.

## Testing

Module unit tests / `terraform test` for logic, plan-time policy checks, and
one real apply in a sandbox account for high-risk modules. Test the upgrade
path, not just greenfield.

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
