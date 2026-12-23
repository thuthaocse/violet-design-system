---
name: release
description: Use when preparing or shipping a release of the published packages.
---

# Release

1. Read `.agents/rules/release.md`.
2. Confirm every public change on `main` has a changeset (`pnpm changeset status`).
3. Merge to `main`. `.github/workflows/release.yml` opens or updates the "Version Packages" PR.
4. Review the version bumps and changelogs in that PR, then merge it.
5. Merging the Version Packages PR only bumps versions; nothing is published from `main`.
6. The repository owner publishes by pushing a tag that matches violet-kit's version:
   `git tag v<version> && git push origin v<version>`. CI checks the tag is on `main`, no
   changesets are pending and the version matches, then publishes with `NPM_TOKEN`.
7. Agents never create `v*` tags and never run `changeset publish` locally.
