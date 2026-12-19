# AGENTS.md

Guidance for agents working in this repository.

- Each skill is a folder under `skills/<category>/<skill-name>/` containing
  one `SKILL.md` with YAML frontmatter: `name` (kebab-case, matches folder)
  and `description` (what it does and when to use it, one or two sentences).
- User-invoked skills also set `disable-model-invocation: true`.
- Keep skills small, composable and cloud-neutral; AWS examples first,
  Azure/GCP differences only where they matter.
- Every factual claim about industry practice needs a source in
  `research/sources.md` or `research/companies.md`. Never invent benchmarks
  or claim coverage that was not done.
- Safety rules are non-negotiable in every skill: plan before apply,
  destructive/production actions need explicit human confirmation, no
  secrets in code, least privilege, verify after change.
- Run `node scripts/check-frontmatter.mjs` before committing.
- Update README's Reference list and CHANGELOG.md when adding a skill.
