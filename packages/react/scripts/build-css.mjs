// Builds dist/styles.css: layer order + base tokens/reset + generated default Violet theme + every
// component stylesheet. Components stay in source order so later parts can refine earlier ones.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { emitCss } from "violet-tokens";
import { transform } from "lightningcss";

const root = new URL("..", import.meta.url).pathname;
const componentsDir = join(root, "src/components");
const parts = [
  readFileSync(join(root, "src/styles/base.css"), "utf8"),
  emitCss({ primaries: { violet: "#6B49E9", orchid: "#C8A2C8", orange: "#F97316" } }),
  ...readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) =>
      readdirSync(join(componentsDir, entry.name))
        .filter((file) => file.endsWith(".css"))
        .map((file) => `@layer vds.components {\n${readFileSync(join(componentsDir, entry.name, file), "utf8")}\n}`),
    ),
];

const { code } = transform({
  filename: "styles.css",
  code: Buffer.from(parts.join("\n")),
  minify: true,
  // Keep modern syntax (layers, :has, logical properties); the target is evergreen browsers.
  targets: { chrome: 120 << 16, firefox: 121 << 16, safari: (17 << 16) | (2 << 8) },
});
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist/styles.css"), code);
process.stderr.write(`Wrote dist/styles.css (${code.length} bytes)\n`);
