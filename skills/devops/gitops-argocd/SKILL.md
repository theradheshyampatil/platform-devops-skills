---
name: gitops-argocd
description: GitOps delivery with Argo CD or Flux - app-of-apps, sync waves, drift, promotion between environments, and rollback by revert. Use when setting up or operating GitOps, or when desired state and cluster state disagree.
---

# GitOps with Argo CD / Flux

Git is the source of truth; a controller reconciles the cluster to it
(OpenGitOps principles: declarative, versioned and immutable, pulled
automatically, continuously reconciled). If it is not in Git, it does not
exist in production - and anything changed by hand gets reconciled back.

## Layout that scales

- **Two repos, or two clear trees**: app code (builds images) and config
  (what runs where). CI writes an image digest bump to config; it never
  deploys directly. Promotion = the same digest moving dev -> staging ->
  prod by pull request, so what was tested is what ships.
- **App-of-apps / ApplicationSets** for fleet patterns: one root app
  generating per-service, per-environment Applications from a generator
  (list, cluster, or Git directory), so adding a service is a small PR.
- **Sync waves and hooks** for ordering (CRDs and namespaces first, then
  operators, then workloads; migrations as PreSync hooks with a timeout and
  a failure policy you have actually tested).
- Pin images by **digest**, charts by version; `latest` in Git is a lie
  about what is running.

## Operating rules

- **Auto-sync with self-heal** in lower environments; in prod choose
  deliberately: auto-sync for speed with strong PR review, or manual sync
  as the approval gate. Either way, drift alerts on: OutOfSync in prod is
  either an incident or an unrecorded change.
- **Rollback is a Git revert**, then watch the sync and the SLO. Never
  "fix forward" by editing the cluster; the controller will undo you.
- Prune carefully: enable prune only where deletion in Git truly means
  delete in cluster; protect namespaces, CRDs and data resources with
  `Prune=false` / deletion policies until the team trusts the pipeline.
- RBAC per project/team: Argo CD Projects (or Flux namespaces) scope which
  repos, clusters and namespaces a team can touch. The GitOps controller is
  a cluster-admin-shaped blast radius; treat its credentials accordingly.
- Secrets never in the config repo in plaintext: External Secrets Operator
  or Sealed Secrets/SOPS, synced from the secrets manager (see
  `secrets-identity`).

## When sync fails

Read the error before retrying: immutable field changes need a replace
strategy, hook failures block the wave, RBAC denials name the missing
permission. `argocd app diff` / `flux diff kustomization` shows intended
change; check health status, not just sync status - Synced + Degraded is
still broken. Verify after: app Healthy, SLO burn normal, version running
is the digest you promoted.

## Pitfalls

- One giant repo with every team committing to main and no CODEOWNERS.
- Templating so deep nobody can predict the rendered YAML; render and diff
  in PRs (`argocd app diff`, `kustomize build`, `helm template` in CI).
- Sync windows and freezes forgotten during an incident - know how to
  override, and who may.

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
