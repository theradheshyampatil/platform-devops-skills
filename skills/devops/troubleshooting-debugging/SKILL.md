---
name: troubleshooting-debugging
description: Systematic production troubleshooting - hypothesis-driven debugging, golden signals, recent-change analysis, and safe mitigation. Use when something is broken, slow, or behaving strangely and the cause is not obvious.
---

# Troubleshooting and debugging

Debugging under pressure fails when it becomes random change-making. Work
the loop: **observe, hypothesise, test cheaply, mitigate, then fix**.
Mitigation (rollback, flag flip, traffic shift, scale) beats root cause
while users are hurting.

## First 15 minutes

1. **Scope**: who is affected, since when, how badly? Check the SLO
   dashboard and business signal, not just error logs.
2. **What changed?** Deploys, config, flags, infra, certificates,
   dependency releases, traffic pattern, data volume. Most incidents
   start at a change; `git log`, deploy history and flag audit first.
3. **Golden signals** per service: latency, traffic, errors, saturation.
   Compare against the same time yesterday/last week before concluding.
4. Mitigate if a safe lever exists: rollback the suspect change, flip the
   kill switch, shift traffic, shed load. Note the time and effect.

## Hypothesis discipline

- Write the hypothesis down: "p99 rose at 14:03 when deploy X landed;
  rolling back should restore it within 5 minutes." One variable at a
  time; if the test does not move the signal, the hypothesis is wrong,
  however beautiful.
- Follow the request: trace ID through logs/metrics/traces
  (OpenTelemetry), find the first span that is slow or erroring; the
  loudest error is often a downstream symptom.
- Check saturation before code: CPU throttling, memory/OOM kills,
  connection pools, thread pools, disk, IOPS, file descriptors, DNS,
  NAT port exhaustion. `kubectl describe`, events, and node metrics tell
  stories logs do not.
- Reproduce small: staging, one pod, one tenant, synthetic request.
  A bug you can trigger is a bug you can fix and regression-test.

## Tools by layer

- App: structured logs by trace ID, pprof/heap dumps, feature-flag state.
- Kubernetes: `kubectl get events --sort-by=.lastTimestamp`, describe,
  logs --previous, resource usage vs requests/limits.
- Network/DNS/TLS: see `networking-dns` layer checklist.
- Database: active sessions, lock waits, slow queries, replication lag
  (see `database-reliability`).

## Close the loop

Timeline while it is fresh, blameless postmortem for anything user-visible
(see `incident-response`), actions with owners and dates, and a regression
test or alert that would have caught it earlier. If the same incident
happens twice, the fix is systemic, not another runbook step.

## Pitfalls

- Restarting everything first: it destroys evidence and often just moves
  the failure.
- Debugging in prod with unreviewed changes; use read-only access and
  dry-runs, escalate deliberately.
- Declaring fixed on one green graph; verify the user-visible signal for
  a full traffic cycle.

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
