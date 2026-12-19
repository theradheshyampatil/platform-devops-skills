# Sources

Checked 2026-12-19. Tier 1 is aggregate research covering hundreds to
thousands of companies; Tier 2 is individually cited company practice (see
[companies.md](companies.md)); Tier 3 is standards and frameworks. This repo
does not claim 200 company papers were read individually.

## Tier 1 - aggregate research

- DORA / Accelerate State of DevOps Report 2024 (platform chapter: platform
  users +8% individual productivity, +10% team performance, -8% throughput,
  -14% change stability; 89% of respondents used an internal platform).
  https://dora.dev/research/2024/
- DORA State of AI-assisted Software Development 2025 (~5,000 professionals;
  90% of organisations report an internal platform, 76% a dedicated platform
  team; AI benefit depends on platform quality). https://dora.dev/research/2025/
- DORA platform engineering capability guide (J-curve: early gains, dip as
  complexity grows, recovery as the platform matures).
  https://dora.dev/capabilities/platform-engineering/
- CNCF TAG App Delivery, Platforms White Paper.
  https://tag-app-delivery.cncf.io/whitepapers/platforms/
- CNCF TAG App Delivery, Platform Engineering Maturity Model (provisional,
  operational, scalable, optimizing; investment, adoption, interfaces,
  operations, measurement).
  https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/
- Google, Site Reliability Engineering (SRE Book) and The Site Reliability
  Workbook: SLI/SLO, error budgets, burn-rate alerting, toil cap, blameless
  postmortems, progressive rollouts. https://sre.google/books/
- Google SRE, Production Services Best Practices.
  https://sre.google/sre-book/service-best-practices/

## Tier 3 - standards and frameworks

- AWS Well-Architected Framework. https://aws.amazon.com/architecture/well-architected/
- Microsoft Azure Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/
- Google Cloud Architecture Framework. https://cloud.google.com/architecture/framework
- Team Topologies (Skelton & Pais): stream-aligned, platform, enabling and
  complicated-subsystem teams; cognitive load; thinnest viable platform.
  https://teamtopologies.com/
- SLSA (Supply-chain Levels for Software Artifacts), OpenSSF. https://slsa.dev/
- OpenSSF Scorecard. https://scorecard.dev/
- Sigstore / cosign keyless signing. https://www.sigstore.dev/
- NIST Secure Software Development Framework (SSDF).
  https://csrc.nist.gov/Projects/ssdf
- CIS Benchmarks. https://www.cisecurity.org/cis-benchmarks
- FinOps Foundation framework. https://www.finops.org/framework/
- Kubernetes documentation. https://kubernetes.io/docs/home/
- Terraform / OpenTofu documentation. https://developer.hashicorp.com/terraform/docs
- OpenTelemetry. https://opentelemetry.io/docs/
- Backstage (Spotify, CNCF). https://backstage.io/

## Structural reference

- mattpocock/skills - repo layout, category folders, user- vs model-invoked
  split, plugin/marketplace metadata. Structure only; no content copied.
  https://github.com/mattpocock/skills
