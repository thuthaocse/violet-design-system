import { tmpdir } from "node:os";
import { join } from "node:path";

/** Outside the repo, so the copied apps cannot resolve anything from the workspace's node_modules. */
export const SMOKE_DIR = join(tmpdir(), "violet-examples-smoke");
