# Examples

Starter examples referenced by the skills. Adapt names, accounts and sizes;
keep the safety properties (OIDC identity, pinned actions, plan-before-apply,
probes, resources, PDB, network policy, cost tags).

- `github-actions/ci.yml` - build once, scan, sign, promote by digest.
- `terraform/service/` - thin root stack composing a service module, remote
  state, tagging defaults.
- `kubernetes/service.yaml` - production workload defaults.
