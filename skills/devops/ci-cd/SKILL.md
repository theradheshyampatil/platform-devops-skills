---
name: ci-cd
description: CI/CD and progressive delivery - trunk-based development, pipeline design, artifact promotion, canary/feature-flag releases and rollback. Use when building or fixing pipelines, release processes or deployment automation.
---

# CI/CD and Progressive Delivery

Goal (DORA): deploy on demand, lead time under a day, low change failure
rate, recovery under an hour. Speed and stability rise together when changes
are small and automation is trustworthy; they trade off only when batches
are large.

## Source and branching

- Trunk-based development: short-lived branches (under a day), merge to main
  continuously, feature flags for unfinished work. Long-lived release
  branches are where integration pain and big-bang releases come from.
- Every merge to main is a release candidate. Protect main: required checks,
  required review for risky paths, no force-push.

## Pipeline design

Stages, fast feedback first:

1. Lint/format, unit tests, build. Fail in minutes, not tens of minutes.
2. Dependency and secret scanning, SAST where signal is real.
3. Build the artifact **once**; promote the same immutable artifact (image
   digest, package version) through environments. Never rebuild per env.
4. Integration/contract tests against ephemeral or shared test env.
5. Deploy with progressive delivery (below); automated verification.
6. Generate SBOM and provenance, sign the artifact (see
   `devsecops-supply-chain`).

Rules: pin actions/images by digest or commit SHA; cache dependencies with
lockfiles; pipeline identity is short-lived OIDC, least privilege per job;
secrets from a manager, masked, never echoed; a red pipeline is fixed or
reverted immediately, never left red.

## Progressive delivery

- **Canary / staged rollout**: small traffic slice, watch SLO burn and error
  rates, expand automatically, halt and roll back automatically on breach.
  Google SRE: non-emergency rollouts must proceed in stages.
- **Feature flags** decouple deploy from release; flag debt is real, so
  every flag has an owner and a removal date.
- **Database changes** expand-contract: add new schema, dual-write/backfill,
  switch reads, then remove old. Never a destructive migration in the same
  release as the code that needs it.
- Rollback is one tested action (previous artifact + flag off), rehearsed,
  not improvised. Roll forward only when rollback is genuinely harder.

## Environments

Ephemeral preview environments per PR where feasible; shared stage that
resembles prod in shape, not necessarily size. Configuration differs by
environment; code and artifact do not. No manual changes in any environment
that IaC or GitOps owns; drift is a bug (see `iac-terraform`).

## Change process

Match process to risk: pre-approved standard changes (routine deploys),
peer-reviewed normal changes, fast audited emergency path. A change advisory
board approving every deploy is a throughput and stability anti-pattern in
the DORA research; automate the checks instead.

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
