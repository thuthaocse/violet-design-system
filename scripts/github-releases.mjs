#!/usr/bin/env node
// Creates a GitHub Release (and its tag) for each published package version that has none yet,
// with that version's section of the package CHANGELOG as the notes. Run after `changeset publish`.
// Usage: node scripts/github-releases.mjs [--target <commit>]   (defaults to HEAD)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const PACKAGES = ["packages/tokens", "packages/react"];
const { values } = parseArgs({ options: { target: { type: "string" } } });
const target = values.target ?? execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();

for (const dir of PACKAGES) {
  const { name, version } = JSON.parse(readFileSync(`${dir}/package.json`, "utf8"));
  const tag = `${name}@${version}`;
  try {
    execFileSync("gh", ["release", "view", tag], { stdio: "ignore" });
    console.log(`${tag}: release exists`);
    continue;
  } catch {
    // No release yet.
  }
  const changelog = readFileSync(`${dir}/CHANGELOG.md`, "utf8");
  const section = changelog.split(/^## /m).find((part) => part.startsWith(`${version}\n`));
  const notes = section ? section.slice(version.length).trim() : `Published ${tag} to npm.`;
  const body = `${notes}\n\nInstall: \`npm i ${name}@${version}\` · https://www.npmjs.com/package/${name}/v/${version}`;
  execFileSync("gh", ["release", "create", tag, "--target", target, "--title", tag, "--notes", body], { stdio: "inherit" });
}
