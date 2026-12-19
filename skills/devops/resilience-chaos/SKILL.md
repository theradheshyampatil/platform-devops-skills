---
name: resilience-chaos
description: Resilience engineering and chaos experiments - steady-state hypotheses, blast-radius control, game days, and failure injection. Use when preparing for peak events, validating failover, or starting a chaos practice.
---

# Resilience and chaos engineering

You do not know a system is resilient because it was designed that way;
you know because you broke it on purpose, in a controlled way, and watched
it behave (Principles of Chaos Engineering; Netflix and Flipkart run this
as a programme, not a stunt).

## Experiment discipline

1. **Steady state first**: define the measurable normal (SLO, error rate,
   p99, orders/minute) before injecting anything.
2. **Hypothesis**: "Losing one AZ keeps checkout success within SLO;
   traffic shifts in under 2 minutes." Written down, falsifiable.
3. **Smallest blast radius** that tests the hypothesis: one pod, one
   instance, one AZ, staging before prod, off-peak before peak. Automated
   abort on SLO burn or business-signal breach - the abort switch is
   tested before the experiment starts.
4. Observe, compare to hypothesis, fix the gap, re-run. An experiment
   that finds nothing either proves resilience or was too timid; say which.

## Failure menu (grow gradually)

- Pod/instance kill, node drain, AZ evacuation, dependency latency and
  error injection, DNS failure, certificate expiry simulation, clock
  skew, disk fill, connection-pool exhaustion, queue backlog, region
  failover (see `backup-disaster-recovery`), bad deploy rollback drill.
- Tools: LitmusChaos / Chaos Mesh on Kubernetes, AWS Fault Injection
  Service, Gremlin, or simple scripts - the discipline matters more than
  the tool.

## Resilience patterns the experiments should validate

Timeouts on every call, bounded retries with backoff + jitter and retry
budgets, circuit breakers, bulkheads (isolated pools per dependency),
load shedding and graceful degradation (serve stale/simpler rather than
fail), queues as shock absorbers, idempotency keys on writes, and
backpressure instead of unbounded buffering.

## Programme, not events

Game days before peak sales/launches and after major architecture
changes; findings become tracked actions with owners; repeat experiments
in CI/staging continuously for the failures you have already fixed, so
they stay fixed. Leadership knows the schedule and the abort criteria;
chaos is never a surprise to the on-call.

## Pitfalls

- Chaos in prod without SLOs, dashboards, or an abort switch.
- Testing only the happy failover path while backups, DNS and identity
  remain single points of failure.
- Treating a passed experiment as permanent; architecture drifts.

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
