# Named-company practices

Individually cited company sources behind the skills. Each entry: practice,
source, and where it applies. Aggregate evidence (DORA, CNCF, SRE) is in
[sources.md](sources.md) and covers hundreds to thousands of companies; this
file is the named-company layer, grown by pull request with primary sources.

| Company | Practice used in these skills | Source |
|---|---|---|
| Google | SRE: SLOs, error budgets, burn-rate alerts, toil cap, blameless postmortems, staged rollouts | https://sre.google/books/ |
| Amazon / AWS | You build it, you run it; two-pizza service teams; operations as code; small reversible changes; learn from all operational failure; Well-Architected pillars | https://aws.amazon.com/architecture/well-architected/ |
| Spotify | Golden paths against "rumour-driven development"; Backstage catalog + scaffolding; paths for backend, web, data, ML and more | https://engineering.atspotify.com/ |
| Netflix | Paved road: sensibly configured but customisable platform; full-cycle developers; off-road teams own the consequences | https://netflixtechblog.com/ |
| Microsoft | Azure landing zones, Cloud Adoption Framework, policy guardrails at scale | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ |
| Meta | Large-scale release engineering, configuration safety, capacity and efficiency engineering | https://engineering.fb.com/ |
| GitHub | Actions OIDC to cloud, dependency graph/Dependabot, secret scanning and push protection | https://github.blog/engineering/ |
| GitLab | All-remote DevOps handbook, merge-request based change, built-in security scanning | https://handbook.gitlab.com/ |
| Cloudflare | Global edge platform, gradual rollouts, postmortems published openly | https://blog.cloudflare.com/ |
| Shopify | One deploy plane across Kubernetes, VMs and serverless; developer platform as product | https://shopify.engineering/ |
| Airbnb | Service platform, deployment and observability standardisation | https://medium.com/airbnb-engineering |
| Uber | Platform teams for compute/storage, reliability at city scale | https://www.uber.com/blog/engineering/ |
| LinkedIn | SRE, capacity, and deployment tooling at scale | https://engineering.linkedin.com/blog |
| Stripe | API reliability, idempotency, careful change management in payments | https://stripe.com/blog/engineering |
| Datadog | Observability practice, SLO monitoring, incident learnings | https://www.datadoghq.com/blog/engineering/ |
| HashiCorp | Terraform workflows, policy as code (Sentinel), secrets (Vault) | https://www.hashicorp.com/blog |
| Red Hat | OpenShift platform, GitOps (Argo CD) practice | https://www.redhat.com/en/blog |
| Atlassian | Incident management handbook, blameless postmortems, SLO practice | https://www.atlassian.com/incident-management |
| Flipkart | Kubernetes at sale-event scale, multi-tenant chaos platform on LitmusChaos, business-signal autoscaling and alerting, GitOps | https://tech.flipkart.com/ |
| Razorpay | Policy as code for RBI compliance: proactive Terraform checks in CI, preventive Kyverno admission, detective drift scans, audit-then-enforce rollout | https://engineering.razorpay.com/ |
| Swiggy | Platform and reliability engineering for food-delivery peaks | https://bytes.swiggy.com/ |
| Zomato | Infrastructure and reliability at consumer scale | https://www.zomato.com/blog/category/technology |
| PhonePe | Payments platform reliability and scale | https://tech.phonepe.com/ |
| Zerodha | Small-team, boring-technology operations at large user scale | https://zerodha.tech/ |
| Freshworks | SaaS platform operations and SRE practice | https://medium.com/freshworks-engineering-blog |
| Booking.com | Experimentation platform, gradual rollouts, data-informed releases | https://blog.booking.com/ |
| Monzo | Backstage catalog at 2,000+ microservices, platform team product practice | https://monzo.com/blog |
| Nubank | Platform engineering in regulated fintech at scale | https://building.nubank.com.br/ |
| Grab | Platform and reliability for super-app scale in Southeast Asia | https://engineering.grab.com/ |
| Target | Internal platform and open-source based delivery (Unimatrix) | https://tech.target.com/ |
| Walmart Global Tech | Platform engineering for retail peak events | https://medium.com/walmartglobaltech |

Coverage honesty: 31 named companies above plus Tier 1 aggregate research
(DORA 2025 alone surveyed ~5,000 professionals across thousands of
organisations). That is the evidence base; no claim is made that 200
individual company papers were read.
