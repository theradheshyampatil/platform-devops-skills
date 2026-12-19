---
name: backup-disaster-recovery
description: Backup and disaster recovery - RTO/RPO, tested restores, cross-region strategy, and game days. Use when designing backups, planning DR, or after any data-loss scare.
---

# Backup and disaster recovery

A backup you have never restored is a hope, not a backup. Design from two
numbers the business chooses: **RPO** (how much data loss, in time) and
**RTO** (how long until service is back). Everything else follows.

## Design

- Classify data: irreplaceable (orders, payments, user data) gets the
  strongest tier; rebuildable (caches, indexes, derived data) may need no
  backup at all, just a rebuild path.
- **3-2-1**: three copies, two media/accounts, one offsite or in another
  region - and at least one copy immutable/air-gapped so ransomware or a
  compromised admin cannot delete backups with the data.
- Match mechanism to RPO: daily snapshots = up to 24h loss; continuous
  WAL/binlog shipping or managed PITR = minutes; synchronous multi-AZ =
  near zero for AZ loss, not for region loss or bad writes.
- DR strategy by cost: backup-and-restore (cheapest, slowest), pilot
  light, warm standby, active-active (fastest, most complex). AWS
  Well-Architected and the cloud DR guides name the same ladder; pick per
  workload, not one answer for everything.
- Back up the things around the data too: IaC state, secrets metadata,
  DNS zones, identity config, encryption keys (a backup you cannot
  decrypt is landfill), and the runbook itself - stored outside the blast
  radius.

## Restores are the product

- **Test restores on a schedule** (monthly for critical, quarterly
  otherwise): restore to an isolated account/namespace, run integrity
  checks and smoke tests, record actual RTO/RPO achieved vs target.
- Automate the restore; a runbook of 40 manual steps fails at 3 a.m.
  One command or pipeline, with the human decisions listed explicitly.
- Game days: simulate region/AZ loss and accidental deletion; measure
  time to detect, decide, and restore. Blameless write-up, tracked fixes.
- Deletion protection and retention locks on prod databases and buckets;
  soft-delete/versioning where available; MFA-delete or Object Lock for
  the backup vault.

## During a real recovery

Declare the incident (see `incident-response`), freeze writes if data
integrity is in doubt, restore to the newest *known-good* point (not
necessarily the latest - corruption replicates too), verify with business
checks (row counts, payment totals, sample journeys), then reopen
traffic gradually and watch SLOs.

## Pitfalls

- Backups in the same account/region as prod, deletable by the same
  compromised credentials.
- Retention shorter than the time it takes to notice corruption.
- DR plan that assumes the one engineer who wrote it is available.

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
