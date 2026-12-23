# Rule: release

- Every change to a published package's public API or behavior adds a changeset
  (`pnpm changeset`). Internal-only changes (config packages, docs, CI) do not.
- Semver: breaking role/prop rename = major (minor while `0.x`); new component/role = minor.
- Publishing happens only when the repository owner pushes a `v<violet-kit version>` tag; agents
  never create those tags. It runs only from CI (`.github/workflows/release.yml`) via Changesets, using the
  repository secret `NPM_TOKEN` (granular, publish-only, scoped to `violet-kit` and
  `violet-tokens`). Never publish locally; never put the token anywhere but that secret.
- Provenance is off while the repository is private (npm requires a public repository). Turn it
  on (`NPM_CONFIG_PROVENANCE: "true"`), or move to OIDC trusted publishing, if it goes public.
