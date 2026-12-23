import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../badge/Badge.js";
import { Button, IconButton } from "../button/Button.js";
import { Card } from "../card/Card.js";
import { Loader, Skeleton } from "../loader/Loader.js";
import { Progress } from "../progress/Progress.js";
import { Stack } from "../stack/Stack.js";
import { Tag, TagGroup } from "../tag/Tag.js";
import { Text } from "../text/Text.js";
import { Toaster, toast } from "../toast/Toast.js";
import { Tooltip } from "../tooltip/Tooltip.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Alert } from "./Alert.js";

const meta: Meta = { title: "Display and feedback/Overview" };
export default meta;
type Story = StoryObj;

const copy = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>;

export const Cards: Story = {
  render: () => (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
      <Card>
        <Text size="lg">Recolor buttons from one base color</Text>
        <Text size="sm" tone="muted" mono>feat/recolor-buttons</Text>
        <Stack direction="row" gap={2}><Badge intent="info">Running</Badge><Badge intent="secondary" dot={false}>14 files</Badge></Stack>
      </Card>
      <Card elevation="raised">
        <Text size="lg">Add a contrast solver so gray and teal brands keep 4.5:1 on every gradient stop</Text>
        <Stack direction="row" gap={2}><Badge intent="success">Passed</Badge><Badge intent="secondary" dot={false}>6 files</Badge></Stack>
      </Card>
      <Card href="#theme-flash">
        <Text size="lg">Theme script stops the first-paint flash</Text>
        <Stack direction="row" gap={2}><Badge intent="danger">Failed</Badge></Stack>
      </Card>
    </div>
  ),
};

export const BadgesAndTags: Story = {
  render: () => (
    <Stack gap={6}>
      <Stack direction="row" gap={3} wrap align="center">
        <Badge variant="solid" aria-label="12 unread">12</Badge>
        <Badge variant="solid" intent="danger">3 failed</Badge>
        <Badge>Beta</Badge>
        <Badge intent="info">Running</Badge>
        <Badge intent="success">Passed</Badge>
        <Badge intent="warning">Waiting for review</Badge>
        <Badge intent="danger">Failed</Badge>
        <Badge intent="secondary">Queued</Badge>
      </Stack>
      <TagGroup label="Topics" onRemove={() => {}}>
        <Tag>react</Tag>
        <Tag>tokens</Tag>
        <Tag>contrast-solver-mid-luminance-bases</Tag>
      </TagGroup>
    </Stack>
  ),
};

export const Alerts: Story = {
  render: () => (
    <Stack gap={4}>
      <Alert intent="info" title="The theme follows your system" actions={<Button size="sm" intent="info" variant="outlined">Choose theme</Button>}>
        Choose Light or Dark to keep one theme after reload.
      </Alert>
      <Alert intent="success" title="@lilac/ui 0.1.0-beta.1 is on npm" onDismiss={() => {}}>Published from CI with provenance.</Alert>
      <Alert intent="warning" title="Part of your button gradient moved lighter">
        With primary #808080 the darker end was too dark for black text, so it moved lighter to keep 4.5:1.
      </Alert>
      <Alert intent="danger" title="Couldn't generate theme.css" actions={<Button size="sm" intent="danger">Open config</Button>}>
        "#6B49E" in lilac.config.json is not a hex color. Use 6 digits, like #6B49E9.
      </Alert>
    </Stack>
  ),
};

export const ProgressAndLoading: Story = {
  render: () => (
    <Stack gap={6} style={{ maxInlineSize: 420 }}>
      <Progress label="Uploading theme.css" value={64} description="1.2 MB of 1.9 MB" />
      <Progress label="Checks" value={12} maxValue={12} intent="success" valueLabel="12 of 12" description="All checks passed" />
      <Progress label="Storybook build" value={40} intent="danger" description="Stopped: 2 stories failed to render" />
      <Progress label="Packing tarballs" isIndeterminate />
      <Loader label="Loading sessions…" />
      <Card aria-busy="true">
        <Skeleton width="85%" />
        <Skeleton width="60%" />
        <Stack direction="row" gap={2}><Skeleton shape="pill" width={72} height={24} /><Skeleton shape="pill" width={64} height={24} /></Stack>
      </Card>
    </Stack>
  ),
};

export const TooltipAndToast: Story = {
  render: () => (
    <Stack direction="row" gap={4} align="center">
      <Tooltip content="Copy hex">
        <IconButton aria-label="Copy hex">{copy}</IconButton>
      </Tooltip>
      <Button onPress={() => toast({ title: "Theme saved", description: "Light theme stays after reload.", intent: "success", action: { label: "Undo", onAction: () => {} } })}>
        Save theme
      </Button>
      <Button intent="danger" variant="outlined" onPress={() => toast({ title: "Couldn't publish 0.1.0-beta.2", description: "Check the release workflow log, then try again.", intent: "danger" })}>
        Show error toast
      </Button>
      <Toaster />
    </Stack>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Stack gap={3}>
        <Stack direction="row" gap={2} wrap><Badge intent="info">Running</Badge><Badge intent="success">Passed</Badge><Badge variant="solid">12</Badge></Stack>
        <Alert intent="danger" title="Couldn't generate theme.css">Use 6 hex digits.</Alert>
        <Progress label="Upload" value={64} />
      </Stack>
    </ThemeMatrix>
  ),
};
