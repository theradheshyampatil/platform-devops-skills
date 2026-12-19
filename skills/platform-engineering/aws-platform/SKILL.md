---
name: aws-platform
description: AWS platform foundations - landing zone and accounts, IAM Identity Center, networking, EKS/ECS, and cost guardrails. Use for AWS account structure, guardrails, or running workloads on AWS; examples here are the AWS-first reference for the other skills.
---

# AWS Platform

Design to the AWS Well-Architected Framework (operational excellence,
security, reliability, performance efficiency, cost optimisation,
sustainability): operations as code, frequent small reversible changes,
anticipate failure, learn from every operational event.

## Landing zone

- **Multi-account by default** (AWS Organizations + Control Tower or
  equivalent): separate accounts for prod, non-prod, security/log archive,
  and shared services. Account boundaries are the strongest blast-radius and
  billing boundary AWS offers; use them instead of piling everything into one
  account with IAM gymnastics.
- **Guardrails as policy**: Service Control Policies for the non-negotiables
  (no disabling CloudTrail, no public S3, region restrictions), AWS Config
  rules for detective checks, tag policies for cost allocation.
- **Identity**: IAM Identity Center for humans with MFA and permission sets;
  IAM roles for workloads (IRSA on EKS, task roles on ECS, instance roles on
  EC2). No long-lived access keys for people or CI; CI assumes roles via
  OIDC federation.
- **Audit**: organisation CloudTrail to a locked log-archive account,
  GuardDuty and Security Hub on, VPC flow logs where they matter.

## Networking

- VPC per account/environment, private subnets for workloads, NAT only where
  needed (it is a cost and throughput pinch point; prefer VPC endpoints for
  AWS services).
- Security groups least-privilege by reference, never `0.0.0.0/0` inbound
  except a public load balancer's 80/443. Prefer ALB + WAF at the edge.
- One region until you have a proven multi-region requirement; multi-AZ
  inside the region for anything production.

## Compute choices

- **EKS** when you need Kubernetes portability/ecosystem; managed node groups
  or Karpenter, IRSA per service account, Pod Identity where available.
- **ECS Fargate** for simpler container workloads without Kubernetes needs.
- **Lambda** for event-driven, spiky, short work; watch cold starts and
  concurrency limits.
- EC2 only with a reason; patch and replace via AMI pipelines, not SSH.

## Data

RDS/Aurora Multi-AZ for relational, DynamoDB on-demand until access patterns
are proven, S3 with versioning + lifecycle + Block Public Access, ElastiCache
where caching is measured to help. Backups are not done until a restore has
been tested; define RTO/RPO per service.

## Cost guardrails

Budgets with alerts per account from day one, Cost Explorer review cadence,
tagging enforced by policy (owner, service, environment, cost centre),
rightsizing from CloudWatch/Compute Optimizer data, Savings Plans only after
usage is stable and measured. See the `cloud-cost-finops` skill.

## Azure / GCP equivalents (where they differ)

- Accounts ~ Azure subscriptions under management groups / GCP projects
  under folders; same blast-radius logic.
- Identity Center ~ Entra ID + Azure RBAC / Google Cloud IAM + Workload
  Identity Federation. Managed Kubernetes: AKS / GKE (GKE Autopilot is the
  most hands-off). Policy: Azure Policy / GCP Organization Policy.
- The principles transfer unchanged; only service names and defaults differ.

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
