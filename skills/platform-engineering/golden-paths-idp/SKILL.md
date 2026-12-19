---
name: golden-paths-idp
description: Design golden paths / paved roads and an internal developer platform - catalog, scaffolding templates, self-service, guardrails and escape hatches. Use when creating service templates, a developer portal, or standardising how teams ship.
---

# Golden Paths and the Internal Developer Platform

A golden path (Spotify's term; Netflix: paved road) is an opinionated,
supported, documented route through a common task: creating a service,
publishing an API, deploying a batch job, connecting a database. It is the
easiest path, not the only path.

## Anatomy of a golden path

A path is a bundle, not a document:

1. **Template/scaffolding** that creates the repo, pipeline, infrastructure
   and runtime config in one action.
2. **Defaults already decided**: base image, health endpoints, structured
   logging, metrics/tracing, alerts, resource limits, network policy,
   secrets wiring, cost tags, ownership metadata.
3. **Tutorial/docs** explaining the decisions made and how to deviate.
4. **A named owner** who keeps the path current; a stale path is worse than
   none, because teams follow it into obsolescence.
5. **An escape hatch**: teams may step off the path, and then own the cost of
   their variant. Say this explicitly; it is the contract that makes the
   path voluntary.

## The thin conformance layer (non-optional)

Whether or not a workload is on a golden path, these always apply:
workload identity and least privilege, audit logging, image/dependency
scanning, ownership in the catalog, cost allocation tags, and policy checks.
Everything else is a default, not a mandate.

## IDP capabilities (CNCF menu, pick by pain)

Portals; APIs/CLIs; golden-path templates; build/test automation; delivery
and verification automation; dev environments; observability; infrastructure
services; data services; messaging; identity and secrets; security services;
artifact storage. Prioritise by repeated pain across teams, not completeness.

## Catalog discipline

Every service, library, pipeline and datastore in one catalog (Backstage is
the common open-source choice) with owner, lifecycle, dependencies, SLO and
links to docs/dashboards/runbooks. The catalog is the backbone; templates
register new services automatically so it does not rot. Unowned entries are
a defect: assign or archive.

## Rollout that works

1. Pick the service type most teams create; make its path excellent first.
2. Pilot with 2-3 friendly teams; measure time-to-first-deploy and
   satisfaction; fix friction before promoting.
3. Promote by making it easier, not by deadline. Track voluntary adoption.
4. Start policy guardrails in audit/count mode, then enforce after teams
   have had a fair window; handle legitimate exceptions as code with expiry.
5. Version templates and provide an upgrade path (automated PRs) so existing
   services receive improvements.

## Anti-patterns

- Mandating the platform for the whole lifecycle on day one (DORA's
  throughput/stability dip).
- Portal-first: a pretty UI over ticket queues.
- Golden path as a copied wiki page nobody maintains.
- No escape hatch, so teams route around the platform invisibly.
- Measuring platform features shipped instead of user outcomes.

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
