# Contributing

## Setup

```sh
corepack enable
pnpm install
pnpm turbo run lint typecheck test build
```

Node ≥ 20, pnpm 9 (pinned via `packageManager`).

## Workflow

1. Branch from `main`.
2. Read `AGENTS.md` and the `.agents/rules/` files for the area you touch; follow the matching
   skill in `.agents/skills/`.
3. Make the change with tests; run `pnpm turbo run lint typecheck test`.
4. Public change → `pnpm changeset`.
5. Open a pull request; CI runs install, lint, typecheck, test, build.

## Commit messages

Conventional Commits: `type(scope): summary`, e.g. `feat(tokens): add contrast solver`.

## Releases

Changesets opens a "Version Packages" PR on `main`. Publishing runs only from CI with npm
provenance, once trusted publishing is configured. See `.agents/rules/release.md`.
