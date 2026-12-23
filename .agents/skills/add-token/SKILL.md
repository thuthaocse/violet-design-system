---
name: add-token
description: Use when adding or changing a role, gradient, or shadow in packages/tokens.
---

# Add a token

1. Read `.agents/rules/tokens.md` and `docs/tokens.md`.
2. Derive the value from the palette steps in `packages/tokens/src/roles.ts` or `gradients.ts`;
   never hard-code a color that should follow `primary`.
3. Emit it for both themes in `emit-css.ts` (`:root,[data-theme=dark]`, `[data-theme=light]`, and
   the `prefers-color-scheme: light` block).
4. Gradients: add the matching solid fallback role and document both.
5. Extend the matrix test (7 bases × 2 themes): gamut, determinism, contrast where text sits on it.
6. Update `docs/tokens.md`; add a changeset (minor for new, major/minor-in-0.x for rename).
