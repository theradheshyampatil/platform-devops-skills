---
name: kubernetes
description: Kubernetes workload and cluster defaults - resources, probes, PodDisruptionBudgets, autoscaling, network policy, security context and upgrades. Use when writing or reviewing manifests, Helm charts, or operating clusters.
---

# Kubernetes

Kubernetes is a means to run workloads reliably, not a goal. Prefer managed
control planes (EKS/AKS/GKE) and boring, declarative workloads reconciled by
GitOps.

## Workload defaults (every production workload)

- **Resources**: requests set from measured usage, limits where they protect
  neighbours; no requests = no scheduling guarantees and noisy-neighbour
  incidents. Vertical/horizontal autoscaling tuned from real metrics.
- **Probes**: readiness (can serve traffic) and liveness (deadlocked, restart
  me) are different questions; startup probe for slow starters. A liveness
  probe that checks dependencies will cascade-restart healthy pods.
- **Availability**: at least 2-3 replicas across zones for user-facing
  services, PodDisruptionBudget, topology spread/anti-affinity, graceful
  shutdown handling SIGTERM with a pre-stop drain.
- **Autoscaling**: HPA on the signal that matters (often a business or
  queue metric, not only CPU; Flipkart scales on orders/sec style signals),
  cluster autoscaler/Karpenter for nodes, load-test the scaling path.
- **Config and secrets**: ConfigMaps for config, secrets from a manager via
  external-secrets/CSI driver, never plain Secret YAML in Git.
- **Images**: pinned by digest, scanned, signed, non-root, read-only root
  filesystem where possible, drop ALL capabilities, seccomp RuntimeDefault.
- **Network**: default-deny NetworkPolicy per namespace, explicit allows;
  ingress through one managed gateway with TLS and WAF where public.
- **Identity**: per-service-account workload identity (IRSA/Pod Identity,
  Workload Identity), least privilege, no cluster-admin for applications.

## Namespaces and tenancy

Namespace per team/service boundary with ResourceQuota and LimitRange;
RBAC least-privilege; admission policy (Kyverno/Gatekeeper) enforcing the
defaults above in audit mode first, then enforce.

## Operations

- GitOps (Argo CD/Flux) is the deploy mechanism; `kubectl apply` by hand in
  prod is an incident procedure, not a workflow, and is reconciled back.
- Upgrades: control plane and nodes on a regular cadence, one minor version
  at a time, staging first, PDBs respected, deprecated APIs checked
  (pluto/kubent) before upgrading.
- Observability: metrics, logs, traces via OpenTelemetry; dashboards and
  burn-rate alerts per service (see `observability-sre`); audit log on.
- Backups for stateful workloads (Velero or provider snapshots) with tested
  restores. Prefer managed data services outside the cluster.
- Chaos/game days in staging before peak events (Flipkart's LitmusChaos
  programme is the published model): hypothesis, blast radius, abort switch.

## Cost

Right-size requests from usage data, bin-pack nodes, spot/preemptible for
fault-tolerant work, scale to zero where the platform supports it, and
attribute cost per namespace/team (see `cloud-cost-finops`).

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
