---
name: secrets-identity
description: Secrets and workload identity - OIDC federation, short-lived credentials, secrets managers, rotation, and removing long-lived keys. Use when wiring CI or workloads to cloud, handling credentials, or auditing who can access what.
---

# Secrets and identity

The rule that prevents most cloud breaches: no long-lived credentials
anywhere, and every workload proves who it is with a short-lived token
scoped to exactly what it needs.

## Identity first, secrets last

- **CI to cloud via OIDC federation** (GitHub Actions / GitLab -> AWS IAM
  role, Azure federated credential, GCP workload identity federation).
  Scope the trust policy to repo + branch/environment; a role assumable by
  any branch of any repo is a public credential.
- **Workloads via platform identity**: IRSA / EKS Pod Identity, GKE/AKS
  Workload Identity, SPIFFE/SPIRE where you run your own. One identity per
  service, least-privilege policy, no shared node-wide role for apps.
- Humans: SSO + MFA, short sessions, just-in-time elevation for prod
  (request, approve, expire), no standing admin. Break-glass accounts
  exist, are alarmed on use, and are tested.

## Secrets that remain

- One secrets manager (AWS Secrets Manager / Azure Key Vault / GCP Secret
  Manager / Vault) as the store; apps fetch at runtime or via External
  Secrets Operator / CSI driver. Never in Git, images, env files in repos,
  CI logs, or chat. Secret scanning + push protection on every repo.
- **Rotation is automatic or it does not happen**: database credentials,
  API keys and certificates rotate on schedule, and rotation is tested -
  an untested rotation is an outage scheduled for later.
- Dynamic/short-TTL secrets (Vault database engine, IAM database auth)
  beat static passwords wherever the platform supports them.
- Every secret has an owner, a purpose, and a last-used signal; unused
  secrets and keys are deleted, not kept "just in case".

## Audit and cleanup workflow

1. Inventory: cloud IAM users/keys, CI secrets, repo secrets, service
   accounts. Flag anything older than 90 days or unused in 30.
2. Replace with federation/identity, verify the workload still works,
   then delete the old credential - in that order, same change.
3. Alert on credential creation, policy widening, and break-glass use.
4. Access reviews quarterly for prod roles; remove first, re-grant on
   request beats keeping stale access.

## Pitfalls

- Wildcard policies (`Action: *`, `Resource: *`) "temporarily" - they
  become permanent. Start from access-advisor/last-used data and narrow.
- Secrets in Terraform state, Helm values, or Kubernetes Secret YAML in
  Git: base64 is not encryption. Encrypt state, restrict state access.
- Sharing one credential across environments; a dev leak must never be a
  prod breach.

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
