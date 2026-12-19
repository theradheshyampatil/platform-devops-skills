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

| Groww | Lean DevOps team on managed Google Cloud/GKE with autoscaling and preemptible VMs to handle market-hour spikes at low cost | https://cloud.google.com/customers/groww |
| Meesho | Config-driven real-time DAG executor, versioned feature-group schemas with safe partial rollouts, HA Redis interaction store for real-time ML platform | https://www.meesho.io/blog/building-meeshos-ml-platform-from-chaos-to-cutting-edge-part-1 |
| Dream11 | Predictive scaling: in-house Scaler using XGBoost concurrency prediction to pre-provision for match traffic spikes instead of reactive autoscaling | https://tech.dream11.in/blog/2021-04-02_To-Scale-In-Or-Scale-Out--Here-s-How-We-Scale-at-Dream11-f88ef5e71cbc |
| Zepto | Monolith decomposed into EKS microservices with purpose-built data stores; DynamoDB for eventually consistent high-scale workloads | https://aws.amazon.com/blogs/database/how-zepto-scales-to-millions-of-orders-per-day-using-amazon-dynamodb/ |
| BrowserStack | Secrets/key management on HashiCorp Vault with DynamoDB backend, short-lived auth tokens, SOC 2-driven 90-day key rotation | https://www.browserstack.com/blog/key-management-vault-browserstack/ |
| Postman | Platform as product: Terraform base layer, standard Helm chart, Argo CD GitOps, Crossplane for cloud resources, abstraction for progressive delivery | https://blog.postman.com/engineering/scaling-with-confidence-postmans-journey-to-infrastructure-as-code-with-kubernetes-and-argocd/ |
| Paytm | Open-source monitoring at scale: Prometheus, Thanos global querying with long-term S3 storage, Grafana, Alertmanager, cardinality limits | https://paytm.com/blog/engineering/building-an-open-source-monitoring-system-with-prometheus/ |
| Nykaa | Unified lakehouse over 400 TB on AWS with EMR autoscaling, Lake Formation governance, Redshift/Athena; report generation from weeks to hours | https://aws.amazon.com/solutions/case-studies/nykaa |
| Zoho | Owns and operates private infrastructure instead of hyperscalers; regional primary/secondary data-centre pairs, failover, tenant isolation | https://help.zoho.com/portal/en/kb/crm/crm-reference/product-architecture-and-reliability/articles/zoho-crm-saas-architecture-and-deployment-options |
| Myntra | Unified data/ML platform on Databricks lakehouse, Delta Lake medallion architecture, tens of PB and billions of daily events | https://www.databricks.com/customers/myntra |
| Pinterest | PinCompute Kubernetes-backed internal PaaS: immutable infrastructure, multi-tenant scheduling, oversubscription and bin-packing | https://medium.com/pinterest-engineering/pincompute-a-kubernetes-backed-general-purpose-compute-platform-for-pinterest-8ad408df2d6f |
| DoorDash | Service mesh for 1,000+ microservices with platform-level load shedding and L7 metrics-aware circuit breakers | https://careersatdoordash.com/blog/inside-doordashs-service-mesh-journey-part-1-migration-at-scale/ |
| eBay | Central platform team operationalising open source: Kubernetes operators, Helm charts, Jenkins pipelines with automated certification and quality gates | https://innovation.ebayinc.com/stories/how-ebay-leverages-kubernetes-helm-charts-and-jenkins-pipelines-to-deliver-high-quality-software/ |
| Capital One | Singular software delivery pipeline built with InnerSource, compliance validation built into the pipeline | https://www.capitalone.com/tech/open-source/innersource-singular-software-delivery-pipeline/ |
| Salesforce | Hyperforce immutable infrastructure via Terraform and Spinnaker; no manual changes after deployment, whole units replaced | https://engineering.salesforce.com/how-salesforce-uses-immutable-infrastructure-in-hyperforce/ |
| Snap | Monolith to multi-cloud microservices on Kubernetes across AWS/GCP, Envoy service mesh, single service-configuration control panel | https://eng.snap.com/monolith-to-multicloud-microservices-snap-service-mesh |
| DigitalOcean | Managed Kubernetes guidance: separate staging cluster, GitOps, manual approval for production, app backup/DR separate from control plane | https://www.digitalocean.com/blog/how-isvs-startups-scale-digitalocean-kubernetes-best-practices |
| Confluent | 30,000+ Kafka clusters: proactive monitoring, multi-zone replication, self-healing, auto-rebalancing, failure-injection testing, multi-region DR | https://www.confluent.io/blog/why-confluent-largest-kafka-service-in-the-world/ |
| Adobe | Ethos central platform running over 90% of Adobe container compute on Kubernetes, standardised for scale, security and operations | https://www.cncf.io/blog/2022/11/17/better-together-a-kubernetes-and-wasm-case-study/ |
| MongoDB | Atlas isolation: dedicated clusters in own VPC to reduce blast radius, strong auth, RBAC and least privilege as ship gates | https://www.mongodb.com/company/blog/engineering/carrying-complexity-delivering-agility |
| Fastly | Edge resilience: distributed decision-making, autonomous nodes, infrastructure diversity, own TLS/DNS/config to avoid single points of failure | https://www.fastly.com/blog/fastlys-edge-network-building-for-availability |
| GOV.UK / GDS | SREs embedded in Platform Engineering: scalability/resilience, observability, graceful degradation via static mirrors, Terraform modules, CI/CD automation | https://docs.publishing.service.gov.uk/manual/raising-issues-with-reliability-engineering.html |

Coverage honesty: 53 named companies above plus Tier 1 aggregate research
(DORA 2025 alone surveyed ~5,000 professionals across thousands of
organisations). That is the evidence base; no claim is made that 200
individual company papers were read.
