import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../badge/Badge.js";
import { Text } from "../text/Text.js";
import { Box, Stack } from "./Stack.js";

const meta: Meta<typeof Stack> = {
  title: "Components/Box and Stack",
  component: Stack,
  args: { gap: 3, direction: "column" },
  argTypes: {
    gap: { control: "select", options: [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16] },
    direction: { control: "inline-radio", options: ["column", "row"] },
  },
};
export default meta;
type Story = StoryObj<typeof Stack>;

export const Default: Story = {
  render: (args) => (
    <Stack {...args}>
      <Box surface padding={3}>Primary color</Box>
      <Box surface padding={3}>Theme</Box>
      <Box surface padding={3}>Save theme</Box>
    </Stack>
  ),
};

export const RowThatWraps: Story = {
  render: () => (
    <Stack direction="row" gap={2} wrap>
      {["react", "tokens", "a11y", "gradients", "contrast", "storybook"].map((t) => <Badge key={t} intent="secondary" dot={false}>{t}</Badge>)}
    </Stack>
  ),
};

export const SurfaceBox: Story = {
  render: () => (
    <Box surface padding={6} style={{ maxInlineSize: 420 }}>
      <Stack gap={2}>
        <Text size="lg">A gradient panel</Text>
        <Text size="sm" tone="muted">Box with surface paints the surface gradient over its solid fallback.</Text>
      </Stack>
    </Box>
  ),
};
