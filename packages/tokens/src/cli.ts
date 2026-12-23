#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { DEFAULT_PRIMARY, DEFAULT_PRIMARY_NAME, createTheme } from "./emit-css.js";

const CONFIG_FILE = "violet.config.json";

const USAGE = `Usage: violet-tokens [--config <file>] [--primary <hex>] [--name <name>] [--out <file>]

Writes the Violet token CSS for one base color.
  --config   JSON file with { "primary": "#…" } (default ./${CONFIG_FILE} when it exists)
  --primary  Base color, e.g. "#6B49E9"; overrides the config (default ${DEFAULT_PRIMARY})
  --name     data-primary name for the scoped blocks (default ${DEFAULT_PRIMARY_NAME})
  --out      File to write; prints to stdout when omitted
`;

function main(argv: string[]): number {
  const { values } = parseArgs({
    args: argv,
    options: {
      config: { type: "string" },
      primary: { type: "string" },
      name: { type: "string", default: DEFAULT_PRIMARY_NAME },
      out: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) {
    process.stdout.write(USAGE);
    return 0;
  }
  const configPath = values.config ?? (existsSync(CONFIG_FILE) ? CONFIG_FILE : undefined);
  const config: unknown = configPath ? JSON.parse(readFileSync(configPath, "utf8")) : {};
  if (typeof config !== "object" || config === null || Array.isArray(config)) {
    throw new TypeError(`${configPath} must hold a JSON object like { "primary": "#6B49E9" }`);
  }
  const configPrimary = "primary" in config ? config.primary : undefined;
  if (configPrimary !== undefined && typeof configPrimary !== "string") {
    throw new TypeError(`"primary" in ${configPath} must be a hex string like "#6B49E9"`);
  }
  const primary = values.primary ?? configPrimary ?? DEFAULT_PRIMARY;
  const css = createTheme({ primary, name: values.name });
  if (values.out) {
    writeFileSync(values.out, css);
    process.stderr.write(`Wrote ${values.out} (${css.length} bytes)\n`);
  } else {
    process.stdout.write(css);
  }
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  process.stderr.write(`violet-tokens: ${error instanceof Error ? error.message : String(error)}\n${USAGE}`);
  process.exitCode = 1;
}
