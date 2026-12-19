---
name: platform-metrics-dora
description: Measuring platform and delivery performance - DORA metrics, SPACE, platform adoption and golden-path coverage, and avoiding metric gaming. Use when setting up engineering metrics, reporting platform value, or assessing team performance.
---

# Platform metrics and DORA

Measure to improve the system, never to rank individuals. DORA's research
across thousands of organisations ties four delivery metrics to both
delivery and organisational performance; platform teams add adoption and
experience metrics so the platform itself is accountable.

## The four DORA metrics (plus reliability)

- **Deployment frequency** and **lead time for changes** (throughput);
  **change fail rate** and **failed deployment recovery time** (stability);
  modern DORA adds **reliability** (SLO attainment) as the fifth.
- Measure from systems, not surveys, where possible: CI/CD events, deploy
  markers, incident records. Define each metric in writing; a number
  nobody can reproduce is an opinion.
- Report throughput and stability **together**. DORA 2024's platform
  finding is the warning label: platforms raised individual productivity
  (+8%) while throughput (-8%) and change stability (-14%) fell where
  platforms were built big-bang. One-sided metrics hide that trade.

## Platform-specific measures

- **Adoption**: % services on golden paths, % deploys via paved road,
  time-to-first-deploy for a new service/engineer.
- **Experience**: developer satisfaction survey (SPACE dimensions:
  satisfaction, performance, activity, communication, efficiency - never
  activity alone), support ticket volume and time-to-answer, toil hours.
- **Guardrail health**: policy violations caught pre-prod vs incidents
  caused by missing guardrails, cost per service/team, SLO attainment.
- **Maturity**: CNCF Platform Engineering Maturity Model (provisional ->
  operational -> scalable -> optimizing) assessed honestly per dimension,
  with the next investment chosen from the weakest user-facing one.

## Using metrics well

- Baselines before changes; targets as ranges with a review date; every
  metric has an owner and a decision it informs, or it is deleted.
- Segment by service criticality; a payments API and an internal tool do
  not share targets.
- Watch for gaming: deployment frequency inflated by empty deploys, lead
  time gamed by splitting tickets, fail rate hidden by not declaring
  incidents. Pair each metric with a counter-metric and audit definitions.
- Present to leadership as outcomes (lead time down, recovery faster,
  cost per transaction) with the platform work that caused them - and the
  honest misses.

## Pitfalls

- Lines of code, commits, or tickets closed as productivity measures.
- Comparing teams with different risk profiles on one league table.
- Dashboards nobody opens; metrics live in the weekly review or they die.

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
