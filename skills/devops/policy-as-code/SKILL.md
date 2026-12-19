---
name: policy-as-code
description: Policy as code and guardrails - OPA/Gatekeeper, Kyverno, cloud policy, audit-then-enforce rollout, and exceptions with expiry. Use when adding guardrails to IaC, Kubernetes admission, or cloud accounts.
---

# Policy as code

Guardrails beat gates: automated, immediate feedback in the developer's
workflow instead of a review board days later. Razorpay's published model
is the template - proactive checks in CI, preventive admission control,
detective drift scans - rolled out audit-first so teams can fix before
enforcement breaks their deploys.

## Three layers, use all three

- **Proactive (shift left)**: policy checks in CI on Terraform plans,
  Kubernetes manifests, Dockerfiles (OPA/Conftest, Checkov, tfsec/Trivy,
  Kyverno CLI). Fast, specific messages: what failed, why, how to fix,
  link to the golden path that does it right.
- **Preventive (admission/account)**: Kyverno/Gatekeeper admission
  policies, AWS SCPs / Azure Policy / GCP org policy. Non-compliant
  resources cannot be created, whoever asks.
- **Detective (continuous)**: drift and compliance scanning of what
  actually exists (cloud config rules, Kubescape, Prowler), because
  console clicks and legacy resources bypass the first two layers.

## Rollout that does not start a war

1. **Audit mode first**: report violations, notify owners with the fix,
   give a deadline proportional to risk.
2. Enforce for new resources, then for changes, then everywhere.
3. **Exceptions are explicit**: named owner, reason, compensating
   control, expiry date. Expired exceptions fail closed or page the
   owner; permanent silent exceptions are just holes.
4. Policy code is code: versioned in Git, unit-tested (pass and fail
   cases), reviewed, deployed via GitOps, with its own rollback.

## What to guard first

Public storage/network exposure, unencrypted data, missing owner/cost
tags, privileged containers and host access, images from untrusted
registries or without signatures, IAM wildcards, regions outside the
approved set, missing backups/logging. Map policies to the standard they
implement (CIS, NIST, internal) so audits become a report, not a project.

## Pitfalls

- Hundreds of policies nobody understands; start with the ten that
  prevent incidents and audit findings.
- Error messages that say "denied" without the fix; developers route
  around guardrails they cannot satisfy.
- Policy only in CI, while console and API paths stay open.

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
