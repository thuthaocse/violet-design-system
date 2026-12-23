import type { ReactNode } from "react";

const PRIMARIES = [
  ["lilac", "Lilac #6B49E9"],
  ["orchid", "Orchid #C8A2C8"],
  ["blue", "Blue #0000FF"],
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
            className="lds-box"
            data-surface=""
            data-p="5"
            style={{ backgroundColor: "var(--lds-bg)", backgroundImage: "var(--lds-gradient-page)" }}
          >
            <p className="lds-text" data-size="sm" data-tone="muted" style={{ marginBlockEnd: 12 }}>
              {name}, {theme}
            </p>
            {children}
          </section>
        )),
      )}
    </div>
  );
}
