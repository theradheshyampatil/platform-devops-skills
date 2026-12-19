---
name: cloud-cost-finops
description: Cloud cost and FinOps - tagging and allocation, budgets and alerts, rightsizing, unit cost, and commitment discounts. Use when reducing cloud spend or setting cost guardrails.
---

# Cloud Cost and FinOps

Cost is an engineering signal, not a finance surprise. FinOps practice:
inform (visibility), optimise (efficiency), operate (continuous governance),
with engineers owning the cost of what they run.

## Visibility first

- Tagging standard enforced by policy on every resource: owner, service,
  environment, cost centre. Untagged spend is reported to the owning team
  until it is near zero.
- Cost allocation per team/service/product, reviewed on a cadence with the
  teams who can change it. Show unit cost (per order, per active user, per
  request) alongside the total; totals alone punish growth.
- Budgets and anomaly alerts per account/team from day one, routed to
  owners, not a shared mailbox nobody reads.

## Optimise (in this order)

1. **Delete waste**: idle resources, orphaned volumes/snapshots/IPs, old
   images, non-prod running 24x7 (schedule off-hours shutdown), oversized
   log/metric retention.
2. **Right-size** from measured usage (CPU/memory/network percentiles over
   weeks, including peaks), not guesses. Kubernetes requests are cost.
3. **Architect**: caching, storage tiers/lifecycle, data transfer paths
   (cross-AZ/egress quietly dominate bills), managed services vs self-run
   total cost including people.
4. **Commitments last**: Savings Plans / reserved capacity / committed-use
   discounts only on stable, measured baseline usage, with coverage and
   utilisation tracked. Commitments bought to mask waste lock in the waste.
5. Spot/preemptible for fault-tolerant, interruptible work with graceful
   handling.

## Guardrails in the platform

Golden paths include cost tags, sensible default sizes, autoscaling with
maximums, and budget alerts. Policy blocks the expensive mistakes (huge
instance types in dev, public data transfer paths) with a clear message and
exception route. Cost review is part of production readiness, not an annual
event.

## Agent behaviour

- Never delete or downsize production resources on a cost hunch: show usage
  evidence, estimated saving, risk and rollback, and get explicit human
  confirmation naming the resources.
- Quote savings as estimates with the data window used; never invent prices,
  check the provider's current pricing or the account's own billing data.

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
