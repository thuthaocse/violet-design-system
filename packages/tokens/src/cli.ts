#!/usr/bin/env node
import { writeFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { DEFAULT_PRIMARY, DEFAULT_PRIMARY_NAME, createTheme } from "./emit-css.js";

const USAGE = `Usage: lilac-tokens [--primary <hex>] [--name <name>] [--out <file>]

Writes the Lilac token CSS for one base color.
  --primary  Base color, e.g. "#6B49E9" (default ${DEFAULT_PRIMARY})
  --name     data-primary name for the scoped blocks (default ${DEFAULT_PRIMARY_NAME})
  --out      File to write; prints to stdout when omitted
`;

function main(argv: string[]): number {
  const { values } = parseArgs({
    args: argv,
    options: {
      primary: { type: "string", default: DEFAULT_PRIMARY },
      name: { type: "string", default: DEFAULT_PRIMARY_NAME },
      out: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) {
    process.stdout.write(USAGE);
    return 0;
  }
  const css = createTheme({ primary: values.primary, name: values.name });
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
  process.stderr.write(`lilac-tokens: ${error instanceof Error ? error.message : String(error)}\n${USAGE}`);
  process.exitCode = 1;
}
