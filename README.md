# Platform DevOps Skills

Agent skills for platform engineering and DevOps, distilled from published
research and real company practice: DORA / Accelerate, the CNCF platform
engineering work, Google SRE, Team Topologies, and individually cited
engineering sources from companies such as Google, Amazon, Netflix, Spotify,
Microsoft, Meta, Flipkart, Razorpay and 40+ more (53 named companies in
research/companies.md).

Drop these into Claude Code, Codex, Copilot, Gemini CLI or any agent that
loads `SKILL.md` files, and the agent works like a platform engineer:
plan first, dry-run before apply, guardrails instead of gates, and explicit
human confirmation before anything destructive touches production.

Cloud-neutral core, AWS-first examples (Azure/GCP differences noted where
they matter).

## Installation

A plugin updates itself. Copying skill folders gives you editable files you
update by hand. Pick one route per agent, or every skill arrives twice.

### Claude Code

```
/plugin marketplace add theradheshyampatil/platform-devops-skills
/plugin install platform-devops-skills@platform-devops-skills
```

### Codex

```
codex plugin marketplace add theradheshyampatil/platform-devops-skills
codex plugin add platform-devops-skills@platform-devops-skills
```

### Any other agent, or editable files

```
npx skills@latest add theradheshyampatil/platform-devops-skills
```

Or clone and copy the skill folders you want into your agent's skills
directory (for example `~/.claude/skills/` or your project's `.agents/skills/`):

```
git clone https://github.com/theradheshyampatil/platform-devops-skills.git
cp -r platform-devops-skills/skills/platform-engineering/* ~/.claude/skills/
cp -r platform-devops-skills/skills/devops/* ~/.claude/skills/
```

### Then run the setup skill once per repo

```
/setup-platform-devops-skills
```

It records your cloud, IaC tool, CI system, environments and approval rules
in your repo so every other skill works to your conventions instead of
guessing.

## Why these skills exist

Agents are fast at writing Terraform, pipelines and manifests, and fast at
breaking production with them: applying without a plan, hardcoding secrets,
opening security groups to the world, deleting state, paging on CPU instead
of user pain. These skills encode how high-performing platform and DevOps
teams actually work, with the safety rules built in:

- **Plan -> dry-run -> approval -> execute -> verify** for every change.
- **Destructive or production actions need explicit human confirmation**,
  named by resource, before they run.
- **No secrets in code**, least-privilege identity, short-lived credentials.
- **Golden paths, not mandates**: opinionated defaults with an escape hatch;
  the thin conformance layer (identity, logging, scanning, ownership, cost
  tags) is the only non-optional part.
- **Measure delivery and stability together** (DORA): a platform that raises
  productivity while lowering throughput and change stability is failing.

## Reference

Skills split on one axis: who can invoke them. **User-invoked** skills run
only when you type them; they orchestrate. **Model-invoked** skills can also
be reached for automatically by the agent when the task fits; they hold the
reusable discipline.

### Platform engineering

**User-invoked**

- **setup-platform-devops-skills**: record cloud, IaC, CI, environments and
  approval rules for a repo. Run once before the other skills.

**Model-invoked**

- **platform-engineer**: the core skill. Platform as a product, thinnest
  viable platform, maturity assessment, what to build first.
- **golden-paths-idp**: design golden paths / paved roads and an internal
  developer platform (catalog, scaffolding, self-service, guardrails).
- **aws-platform**: AWS landing zone, accounts, IAM Identity Center, EKS,
  networking and cost guardrails, AWS-first examples for the other skills.
- **platform-metrics-dora**: DORA metrics, SPACE, golden-path adoption and
  platform value, measured without gaming.

### DevOps

**Model-invoked**

- **ci-cd**: trunk-based development, pipeline design, progressive delivery,
  feature flags, rollback.
- **iac-terraform**: Terraform/OpenTofu modules, state, plan-before-apply,
  drift, policy as code, GitOps.
- **kubernetes**: workload defaults, probes, resources, PDBs, autoscaling,
  network policy, upgrades.
- **observability-sre**: SLIs/SLOs, error budgets, burn-rate alerting,
  OpenTelemetry, toil reduction.
- **incident-response**: declare, mitigate first, communicate, blameless
  postmortem with tracked actions.
- **devsecops-supply-chain**: identity, secrets, SLSA, SBOM, signing,
  scanning, policy guardrails.
- **cloud-cost-finops**: tagging, budgets, rightsizing, unit cost, commitment
  discounts without waste.
- **gitops-argocd**: Argo CD/Flux, app-of-apps, drift, promotion and
  rollback by revert.
- **secrets-identity**: OIDC federation, short-lived credentials, secrets
  managers, rotation, removing long-lived keys.
- **backup-disaster-recovery**: RTO/RPO, tested restores, immutable
  backups, DR tiers and game days.
- **database-reliability**: pooling, expand-contract migrations, replication
  lag, query performance, rehearsed failover.
- **networking-dns**: VPC design, private endpoints, TLS, DNS TTL
  discipline, layer-by-layer connectivity debugging.
- **release-feature-flags**: deploy vs release, percentage rollouts, kill
  switches, flag lifecycle and debt.
- **troubleshooting-debugging**: hypothesis-driven production debugging,
  golden signals, recent-change analysis, mitigate first.
- **resilience-chaos**: chaos experiments with blast-radius control, abort
  switches, game days, resilience patterns.
- **policy-as-code**: OPA/Kyverno/cloud policy guardrails, audit-then-
  enforce rollout, exceptions with expiry.

## Research and honesty about coverage

This repo does **not** claim to have read 200 company papers individually.
It is built from:

1. **Aggregate research** that already covers hundreds to thousands of
   companies: DORA / Accelerate State of DevOps (2025: ~5,000 professionals;
   90% report an internal platform, 76% a dedicated platform team), CNCF
   Platforms White Paper and Platform Engineering Maturity Model, Google SRE
   Book and Workbook.
2. **Individually cited company sources** in
   [research/companies.md](research/companies.md), each with the practice and
   where it does or does not apply.
3. **Standards and frameworks**: AWS Well-Architected, Azure Cloud Adoption
   Framework, Google Cloud Architecture Framework, SLSA/OpenSSF, NIST SSDF,
   CIS Benchmarks, Team Topologies, FinOps Foundation.

Every source is listed with its link in
[research/sources.md](research/sources.md). Corrections and new company
sources are welcome by pull request; cite a primary source.

## Repository layout

```
skills/
  platform-engineering/   platform-engineer, golden-paths-idp, aws-platform,
                          platform-metrics-dora, setup-platform-devops-skills
  devops/                 ci-cd, iac-terraform, kubernetes, observability-sre,
                          incident-response, devsecops-supply-chain,
                          cloud-cost-finops, gitops-argocd, secrets-identity,
                          backup-disaster-recovery, database-reliability,
                          networking-dns, release-feature-flags,
                          troubleshooting-debugging, resilience-chaos,
                          policy-as-code
docs/                     how the skills fit together, safety model
research/                 sources.md, companies.md (cited evidence)
checklists/               new service, production readiness, incident
examples/                 GitHub Actions, Terraform, Kubernetes starters
.claude-plugin/           plugin + marketplace metadata
scripts/                  frontmatter checker
```

Structure inspired by [mattpocock/skills](https://github.com/mattpocock/skills)
(category folders, user- vs model-invoked split, plugin metadata); all
content here is original.

## Licence

MIT. See [LICENSE](LICENSE).
