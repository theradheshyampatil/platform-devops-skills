# Production readiness checklist

- [ ] SLO and error budget policy agreed with product
- [ ] Load tested to expected peak + headroom; scaling path proven
- [ ] Failure modes reviewed: dependency down, zone loss, bad deploy, bad data
- [ ] Rollback rehearsed; feature flags for risky changes
- [ ] Alerts page only on user symptoms; runbooks linked and current
- [ ] On-call rotation sustainable; escalation path known
- [ ] Backups restore-tested; RTO/RPO met in a drill, not on paper
- [ ] Security: scanning clean or triaged, secrets rotated, IAM reviewed
- [ ] Cost: unit cost known, budget alert set, waste reviewed
- [ ] Change process matched to risk; emergency path audited
- [ ] Postmortem actions from previous incidents closed or scheduled
