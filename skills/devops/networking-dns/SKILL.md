---
name: networking-dns
description: Cloud networking and DNS - VPC design, private endpoints, TLS, DNS records and TTLs, load balancing, and connectivity debugging. Use when designing networks, changing DNS, or debugging 'cannot connect' incidents.
---

# Networking and DNS

Networks fail quietly and DNS fails confusingly. Design boring, private by
default, and debug layer by layer instead of guessing.

## VPC / VNet design

- One VPC per environment/account boundary; subnets per tier across at
  least 2-3 AZs: public (load balancers, NAT), private app, isolated data.
  Size CIDRs for growth; overlapping CIDRs make peering painful forever.
- Private by default: workloads in private subnets, egress via NAT or
  egress proxy with allowlists, cloud APIs via **private endpoints**
  (VPC endpoints / Private Link / Private Service Connect) so traffic
  never needs the public internet.
- Security groups / NSGs least-privilege, referencing other groups not
  CIDR ranges where possible; no `0.0.0.0/0` inbound except the public
  load balancer on 443. Flow logs on; they are your network flight
  recorder.
- One ingress pattern per platform: managed load balancer + WAF + TLS
  termination, HTTP->HTTPS redirect, HSTS. Certificates automated
  (ACM / cert-manager / managed certs) with expiry alerting at 30/14/7
  days - an expired cert is a self-inflicted outage with a known date.

## DNS discipline

- DNS as code (Terraform/Route 53, Cloud DNS, Azure DNS, Cloudflare);
  changes by PR, never console clicks nobody can audit.
- **TTL strategy**: lower TTL (60-300s) *before* a planned change, wait
  the old TTL out, change, verify, raise again. Changing records with a
  24h TTL and hoping is how migrations take a day.
- Know your records: A/AAAA, CNAME (never at zone apex - use ALIAS/ANAME
  or flattening), MX/SPF/DKIM/DMARC for mail, TXT verification records
  documented so nobody "cleans them up".
- Health-checked failover records for critical endpoints; test the
  failover, including how clients cache.

## Debugging connectivity (in order)

1. DNS: `dig +short name`, check resolver, TTL, and whether the answer
   differs inside vs outside the VPC (private zones).
2. Reachability: security groups, NACLs, route tables, NAT, peering/TGW
   routes - both directions; return traffic is half of every flow.
3. TLS: `openssl s_client -connect host:443 -servername host` - chain,
   expiry, SNI, protocol versions.
4. HTTP: `curl -v`, status, headers, which layer answered (CDN, LB, app).
State which layer failed before changing anything; random rule-widening
"to test" in prod is how temporary holes become permanent.

## Pitfalls

- Single-AZ NAT or load balancer quietly making the whole design
  single-AZ.
- MTU and asymmetric routing on VPN/Direct Connect paths.
- Forgetting IPv6: AAAA records published before the path works.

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
