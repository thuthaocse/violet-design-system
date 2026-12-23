---
name: release
description: Use when preparing or shipping a release of the published packages.
---

# Release

1. Read `.agents/rules/release.md`.
2. Confirm every public change on `main` has a changeset (`pnpm changeset status`).
3. Merge to `main`. `.github/workflows/release.yml` opens or updates the "Version Packages" PR.
4. Review the version bumps and changelogs in that PR, then merge it.
5. Merging the Version Packages PR publishes from CI with the repository secret `NPM_TOKEN`; without
   the secret the publish step is skipped.
6. Never run `changeset publish` locally and never add an npm token secret.
