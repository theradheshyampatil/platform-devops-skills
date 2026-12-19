---
name: devsecops-supply-chain
description: DevSecOps and software supply chain security - identity, secrets, SLSA provenance, SBOM, signing, scanning and policy guardrails. Use when hardening pipelines, IAM, secrets handling, or artifact trust.
---

# DevSecOps and Supply Chain Security

Security is built into the golden path, not inspected at the end. Know what
is in your software, protect the build, prove where artifacts came from.

## Identity and secrets

- Humans: SSO + phishing-resistant MFA, least-privilege permission sets,
  just-in-time elevation for production, no standing admin.
- Workloads and CI: short-lived OIDC/workload identity per service/job,
  scoped to the exact resources and environment. No long-lived access keys.
- Secrets in a manager (AWS Secrets Manager, Vault, GCP/Azure equivalents),
  injected at runtime, rotated automatically, never in Git, images, logs or
  chat. Secret scanning + push protection on every repo; a leaked secret is
  rotated first, investigated second.

## Supply chain (SLSA / OpenSSF)

- **Pin everything**: dependencies via lockfiles with hashes; CI actions and
  base images by digest/commit SHA, not mutable tags.
- **SBOM** (SPDX or CycloneDX) generated in the build, stored with the
  artifact, regenerated every release; feed it to vulnerability monitoring
  so "are we affected?" is a query, not a project.
- **Provenance and signing**: build on hosted, isolated CI; generate signed
  provenance (SLSA levels as the maturity ladder; level 2 is a realistic
  near-term target, level 3 the hardened goal); sign images/artifacts
  keylessly (Sigstore/cosign) and verify at admission/deploy time.
- **Scanning with signal**: dependency, image and IaC scanning in CI;
  break the build on critical, exploitable findings; triage the rest with
  owners and dates. Scanner noise nobody reads is not security.
- Choose dependencies deliberately: maintained, few transitive deps,
  OpenSSF Scorecard as one input. The best dependency is the one you do not
  add.

## Platform guardrails

Policy as code at three layers (the Razorpay pattern): proactive checks on
IaC in CI, preventive admission policies in the cluster, detective scans for
drift with tamper-evident evidence. Audit mode first, then enforce;
exceptions as code with expiry. Network default-deny, encryption in transit
and at rest everywhere, audit logs shipped somewhere the workload cannot
reach.

## Application basics the platform should make automatic

TLS everywhere, secure headers, dependency updates automated (Dependabot/
Renovate with auto-merge for patch releases behind tests), SAST/DAST where
they find real issues, and a vulnerability disclosure + patching SLA by
severity.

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
