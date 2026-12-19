---
name: incident-response
description: Incident response and blameless postmortems - declare early, mitigate first, communicate on a cadence, and turn incidents into tracked system fixes. Use during outages or when writing postmortems and runbooks.
---

# Incident Response

## During the incident

1. **Declare early.** Severity by user impact, one incident channel, one
   incident commander who coordinates and decides (and does not debug).
   Roles as needed: operations lead, communications lead, scribe.
2. **Mitigate first, diagnose second.** Roll back, fail over, disable the
   flag, shed load. Ask "what changed?" - most outages follow a change.
   One change at a time, announced before it is made, timestamped in UTC.
3. **Communicate on a cadence** even when the update is "no change":
   impact, scope, what is being tried, next update time. Status page for
   customers; internal channel for responders. No speculation presented as
   fact.
4. **Confirm recovery holds**: SLO burn back to normal, error rates and
   business signals healthy, backlog draining, before declaring resolved.

Severity guide (adapt): SEV1 core journey down for most users; SEV2 major
degradation or a segment down; SEV3 minor/limited impact; SEV4 cosmetic.
Page humans for SEV1/2; ticket the rest.

## After: blameless postmortem

Within a few working days, for every user-facing incident of consequence:

- Summary, impact (users, duration, error budget consumed), timeline,
  contributing factors (the chain of conditions, not a single "root cause"
  person), what went well / badly / where you got lucky.
- Blameless means: assume people acted reasonably with the information they
  had; fix the system that made the mistake easy or invisible.
- Action items are specific, owned and dated, split into prevent / detect /
  mitigate, and tracked to completion in the normal backlog. A postmortem
  whose actions never land is theatre.
- Share widely; near misses count as free lessons (Amazon: learn from all
  operational failure).

## Preparedness

Runbooks for every page, game days / chaos exercises in staging before peak
events (hypothesis, limited blast radius, abort switch), tested backups and
failover, and an on-call rotation that is sustainable (see
`observability-sre`). Rehearse the comms path, not only the technical one.

## Agent behaviour in an incident

- State facts with timestamps and sources; label hypotheses as hypotheses.
- Suggest mitigation options with blast radius and reversibility; execute
  only with explicit human confirmation, one change at a time.
- Never run destructive recovery steps (delete data, force failover, purge
  queues) without named human approval.
- Keep the timeline as you go; hand it to the postmortem.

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
