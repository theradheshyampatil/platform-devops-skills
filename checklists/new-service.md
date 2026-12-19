# New service checklist (golden-path completeness test)

- [ ] In the catalog with owner, lifecycle, dependencies, on-call contact
- [ ] Repo from template; branch protection and required checks on
- [ ] CI builds once, scans, signs, produces SBOM + provenance
- [ ] Deploys via progressive delivery with automatic rollback
- [ ] Health/readiness endpoints; resource requests/limits; PDB; HPA
- [ ] Structured logs, metrics, traces (OpenTelemetry) wired by default
- [ ] SLI/SLO defined; burn-rate alerts with runbooks
- [ ] Secrets from manager; workload identity least-privilege; no keys
- [ ] Network default-deny; TLS; security headers where applicable
- [ ] IaC for all infrastructure; plan reviewed in PR; drift detection on
- [ ] Cost tags; budget alert; default sizes sane
- [ ] Dashboard linked from catalog; docs and runbook stubs present
- [ ] Backup/restore tested if stateful; RTO/RPO written down
