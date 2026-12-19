---
name: release-feature-flags
description: Progressive release with feature flags - flag lifecycle, percentage rollouts, kill switches, and separating deploy from release. Use when shipping risky changes, running experiments, or adding flags to a codebase.
---

# Release and feature flags

Deploy is a technical event; release is a business decision. Feature
flags (OpenFeature/LaunchDarkly/Flagsmith/Unleash or your platform's own)
separate the two, so code ships dark, ramps by percentage or segment, and
rolls back by flipping a flag instead of redeploying under pressure.

## Flag types, different rules

- **Release flags**: short-lived, ramp 1% -> 10% -> 50% -> 100% with SLO
  and business metrics checked at each step. Delete within weeks of full
  rollout; a flag older than its feature is debt with a switch.
- **Kill switches**: long-lived, default on, exist to shed load or disable
  a dependency fast (payments provider down, expensive report). Tested,
  alarmed when flipped, owned by a named team.
- **Experiment flags**: tied to a hypothesis and a measurement plan;
  Booking.com-style experimentation discipline - decide the metric and
  stopping rule before launch.
- **Permission/segment flags**: plan tiers, regions, beta cohorts;
  evaluated server-side for anything security-relevant, never trusted
  from the client.

## Operating rules

- Every flag: owner, purpose, creation date, expiry/removal ticket,
  default when the flag service is unreachable (fail safe, usually the
  old behaviour), and an audit log of who flipped it.
- Evaluate flags close to the code with local caching; a flag lookup must
  never be a hard dependency that can take the request path down.
- Rollout decisions on data: error rate, latency, conversion/payment
  success for the exposed cohort vs control. Automate halt/rollback on
  burn-rate breach where the platform supports it.
- Database and API compatibility during ramp: both flag states run
  against the same schema; expand-contract (see `database-reliability`)
  makes that safe.
- Flag debt review monthly: stale flags removed, kill switches tested,
  experiments concluded. Count flags per service like you count TODOs.

## Pitfalls

- Nested flags creating untestable combinations; keep interactions
  explicit or sequence the rollouts.
- Flags as a substitute for tests: both states need test coverage, at
  least the default and the ramp target.
- Client-side flags hiding (not securing) admin features.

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
