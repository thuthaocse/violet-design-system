---
name: release
description: Use when preparing or shipping a release of the published packages.
---

# Release

1. Read `.agents/rules/release.md`.
2. Confirm every public change on `main` has a changeset (`pnpm changeset status`).
3. Merge to `main`. `.github/workflows/release.yml` opens or updates the "Version Packages" PR.
4. Review the version bumps and changelogs in that PR, then merge it.
5. Publishing runs only when the repository variable `NPM_TRUSTED_PUBLISHING` is `true` (set after
   the npm trusted publisher is configured). It publishes with provenance over OIDC; no token.
6. Never run `changeset publish` locally and never add an npm token secret.
