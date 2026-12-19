---
name: database-reliability
description: Database reliability - managed services, connection pooling, migrations without downtime, replication lag, and query performance. Use when operating Postgres/MySQL or similar, planning schema changes, or debugging database incidents.
---

# Database reliability

Most production incidents are database-shaped. Prefer managed services
(RDS/Aurora, Cloud SQL, Azure Database) unless you have a team paid to be
the database vendor; spend your effort on schema, queries and change
safety instead.

## Foundations

- Multi-AZ / synchronous standby for prod; automated backups + PITR on,
  restore tested (see `backup-disaster-recovery`); deletion protection on.
- **Connection pooling** (PgBouncer / RDS Proxy / app-side pool with sane
  limits): a few hundred app pods each opening 50 connections will kill a
  healthy database. Budget connections like memory.
- Timeouts everywhere: statement timeout, lock timeout, idle-in-transaction
  timeout. One forgotten transaction holding locks is a self-inflicted DoS.
- Monitor the user-shaped signals: query latency percentiles, active
  sessions, replication lag, lock waits, disk/IO saturation, dead tuples /
  vacuum health (Postgres), buffer cache hit ratio. Alert on lag and
  saturation before users feel it.

## Schema change without downtime (expand-contract)

1. **Expand**: add new column/table/index (`CREATE INDEX CONCURRENTLY`),
   backward compatible; old and new code both work.
2. **Backfill** in small batches with pauses, watching lag; dual-write or
   trigger if needed, idempotently.
3. **Contract**: switch reads, then drop the old shape in a later release.
Never rename/drop in the same deploy that stops using it. Migrations run
as a controlled step (job/hook), not racing on every pod start; every
migration has a tested rollback or an explicit "forward-only, here is the
fix-forward plan".

## Performance workflow

Slow query -> `EXPLAIN (ANALYZE, BUFFERS)` on realistic data -> index,
rewrite, or paginate; check for N+1 patterns from ORMs; keyset pagination
over OFFSET for large tables. Load-test the data path at peak x headroom;
cache deliberately (with invalidation and stampede protection), not as a
bandage over a missing index.

## Replication and failover

Read replicas for read scale and reporting, with lag-aware routing: reads
that must see their own writes go to the primary. Failover is rehearsed:
know the promotion time, the connection-string/DNS behaviour, and how the
app retries. Untested failover is a hope.

## Pitfalls

- Long transactions and DDL during peak; `ALTER TABLE` taking an
  exclusive lock on a hot table.
- Unbounded queries, `SELECT *` on wide tables, missing indexes on
  foreign keys.
- Treating the database as a queue/blob store without the indexes and
  retention to match.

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
