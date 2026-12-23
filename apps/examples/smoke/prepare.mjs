// Packs violet-tokens and violet-kit exactly as npm would publish them, installs the tarballs into
// fresh copies of the Vite and Next examples with npm, and builds both. Run after `pnpm build`.
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { SMOKE_DIR } from "./paths.mjs";

const repo = new URL("../../../", import.meta.url).pathname;
const run = (cmd, args, cwd) => execFileSync(cmd, args, { cwd, stdio: "inherit" });

rmSync(SMOKE_DIR, { recursive: true, force: true });
mkdirSync(SMOKE_DIR, { recursive: true });
for (const pkg of ["tokens", "react"]) run("pnpm", ["pack", "--pack-destination", SMOKE_DIR], join(repo, "packages", pkg));
const packed = readdirSync(SMOKE_DIR);
const tarballs = Object.fromEntries(
  [["violet-tokens", "violet-tokens-"], ["violet-kit", "violet-kit-"]].map(([name, prefix]) => [
    name,
    `file:${join(SMOKE_DIR, packed.find((file) => file.startsWith(prefix)))}`,
  ]),
);

for (const app of ["vite", "next"]) {
  const dest = join(SMOKE_DIR, app);
  cpSync(join(repo, "apps/examples", app), dest, {
    recursive: true,
    filter: (src) => !/[/\\](node_modules|dist|\.next|\.turbo)([/\\]|$)|theme\.css$/.test(src),
  });
  const manifest = JSON.parse(readFileSync(join(dest, "package.json"), "utf8"));
  // violet-tokens is listed directly so npm resolves violet-kit's dependency on it to the tarball too.
  Object.assign(manifest.dependencies, tarballs);
  writeFileSync(join(dest, "package.json"), `${JSON.stringify(manifest, null, 2)}\n`);
  run("npm", ["install", "--no-audit", "--no-fund", "--loglevel=error"], dest);
  run("npm", ["run", "build"], dest);
}
