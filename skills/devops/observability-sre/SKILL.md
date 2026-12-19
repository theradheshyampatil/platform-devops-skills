---
name: observability-sre
description: Observability and SRE - SLIs/SLOs, error budgets, burn-rate alerting, OpenTelemetry, golden signals and toil reduction. Use when defining reliability targets, alerts, dashboards, or reducing operational toil.
---

# Observability and SRE

Reliability is a product feature with a number. Google SRE core: 100% is the
wrong target; pick the reliability users actually need, measure it from the
user's side, and let the error budget arbitrate speed vs stability.

## SLI / SLO / error budget

- **SLI**: ratio of good events to valid events, measured as close to the
  user as possible (load balancer, client, synthetic probe), e.g. requests
  succeeding in under 300 ms / all requests. Use percentiles, not averages.
- **SLO**: target over a window, e.g. 99.5% over 28 days. Different journeys
  (checkout vs reports) get different SLOs.
- **Error budget** = 1 - SLO: the failure you may spend. Write the policy
  down before you need it: budget healthy -> ship normally; burning fast ->
  extra review, reliability work first; exhausted -> freeze non-urgent
  releases until it recovers.
- One incident consuming a large share (e.g. >20%) of the budget mandates a
  postmortem with tracked actions.

## Alerting

- Page on **symptoms users feel** (SLO burn rate), ticket on causes, log the
  rest. Every page is urgent, actionable, and has a runbook: what it means,
  how to check, how to mitigate, who to escalate to.
- Burn-rate alerts, long + short window together (SRE Workbook starting
  points): 14.4x over 1h/5m and 6x over 6h/30m page; 3x over 24h and 1x over
  3d ticket. Tune to your traffic; delete alerts nobody acts on.
- Four golden signals per service: latency, traffic, errors, saturation.
  CPU alone is a cause, not a symptom; it rarely deserves a page.

## Instrumentation

- OpenTelemetry for traces/metrics/logs; structured logs with trace IDs,
  service, version, environment. Sample intelligently; keep errors.
- Dashboards answer questions in order: are users OK (SLO), what changed,
  where is it saturated. One service dashboard, linked from the catalog.
- Business signals alongside technical ones (orders, payment success):
  Flipkart and peers alert on these because they are the user experience.

## Toil and on-call

- Toil is manual, repetitive, automatable work that scales with the service.
  Measure it, cap operational work at roughly half of an SRE's time (Google
  SRE), automate or delete the biggest sources, overflow goes back to the
  product team as an incentive to fix causes.
- Sustainable on-call: enough people in rotation, follow-the-sun or
  compensated load, pages per shift tracked as a health metric, no heroics
  culture. Alert fatigue is a system defect.

## Capacity and resilience

Load test to find limits before users do; headroom for zone loss; timeouts,
bounded retries with backoff+jitter, circuit breakers, load shedding and
graceful degradation on every dependency call. Untested failover is a hope.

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
