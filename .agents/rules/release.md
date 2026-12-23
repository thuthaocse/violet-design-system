# Rule: release

- Every change to a published package's public API or behavior adds a changeset
  (`pnpm changeset`). Internal-only changes (config packages, docs, CI) do not.
- Semver: breaking role/prop rename = major (minor while `0.x`); new component/role = minor.
- Publishing happens only from CI (`.github/workflows/release.yml`) via Changesets with npm
  provenance over OIDC trusted publishing. Never add an `NPM_TOKEN` secret; never publish locally.
- The publish job stays gated by the repository variable `NPM_TRUSTED_PUBLISHING == 'true'`,
  which the owner sets after configuring the trusted publisher on npmjs.com.
