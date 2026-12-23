import type { ReactNode } from "react";

const PRIMARIES = [
  ["violet", "Violet #6B49E9"],
  ["orchid", "Orchid #C8A2C8"],
  ["orange", "Orange #F97316"],
] as const;

/** Renders `children` in every theme × sample primary, each a scoped theme subtree. Story-only. */
export function ThemeMatrix({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 16 }}>
      {(["dark", "light"] as const).flatMap((theme) =>
        PRIMARIES.map(([primary, name]) => (
          <section
            key={`${theme}-${primary}`}
            data-theme={theme}
            data-primary={primary}
            aria-label={`${name}, ${theme}`}
            className="vds-box"
            data-surface=""
            data-p="5"
            style={{ backgroundColor: "var(--vds-bg)", backgroundImage: "var(--vds-gradient-page)" }}
          >
            <p className="vds-text" data-size="sm" data-tone="muted" style={{ marginBlockEnd: 12 }}>
              {name}, {theme}
            </p>
            {children}
          </section>
        )),
      )}
    </div>
  );
}
