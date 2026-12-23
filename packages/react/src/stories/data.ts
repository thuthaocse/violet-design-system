import type { StatusIntent } from "../components/badge/Badge.js";

/** Story-only sample data. */
export interface Session {
  id: string;
  name: string;
  branch: string;
  agent: string;
  status: StatusIntent;
  statusLabel: string;
  files: number;
  updated: string;
}

export const SESSIONS: Session[] = [
  { id: "1", name: "Recolor buttons from one base color", branch: "feat/recolor-buttons", agent: "Frontend agent", status: "info", statusLabel: "Running", files: 14, updated: "22 Dec, 10:42" },
  { id: "2", name: "Add a contrast solver so gray and teal brands keep 4.5:1 on every gradient stop", branch: "feat/contrast-solver", agent: "Planner", status: "success", statusLabel: "Passed", files: 6, updated: "21 Dec, 18:05" },
  { id: "3", name: "Theme script stops the first-paint flash", branch: "fix/theme-flash", agent: "Frontend agent", status: "danger", statusLabel: "Failed", files: 3, updated: "21 Dec, 14:30" },
  { id: "4", name: "Storybook theme toolbar", branch: "feat/storybook-toolbar", agent: "Frontend agent", status: "warning", statusLabel: "Waiting for review", files: 9, updated: "20 Dec, 09:12" },
  { id: "5", name: "Publish 0.1.0-beta with provenance", branch: "chore/release-beta", agent: "Release agent", status: "secondary", statusLabel: "Queued", files: 2, updated: "19 Dec, 16:48" },
];
