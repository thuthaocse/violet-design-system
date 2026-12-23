import type { Meta, StoryObj } from "@storybook/react-vite";
import { Icon } from "../icon/Icon.js";
import { Box, Stack } from "../stack/Stack.js";
import { ThemeMatrix } from "../../stories/ThemeMatrix.js";
import { Text } from "./Text.js";

const meta: Meta<typeof Text> = {
  title: "Foundations/Typography and layout",
  component: Text,
  args: { children: "Every surface, one base color", size: "md" },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Playground: Story = {};

export const Scale: Story = {
  render: () => (
    <Stack gap={3}>
      <Text as="h1" size="2xl">Every surface, one base color</Text>
      <Text as="h2" size="xl">Actions and inputs</Text>
      <Text as="h3" size="lg">Button</Text>
      <Text>Buttons use the primary gradient. Their text stays solid and keeps at least 4.5:1 on every stop.</Text>
      <Text size="sm" tone="muted">Helper text sits under its field.</Text>
      <Text size="xs" tone="muted">Updated 22 Dec 2026</Text>
      <Text size="sm" mono>--lds-gradient-primary</Text>
    </Stack>
  ),
};

export const Layout: Story = {
  render: () => (
    <Box surface padding={5}>
      <Stack direction="row" gap={2} wrap align="center">
        <Icon size="sm"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /></svg></Icon>
        <Icon><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /></svg></Icon>
        <Icon size="lg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /></svg></Icon>
        <Text size="sm" tone="muted">Box with surface, Stack row, gap 2</Text>
      </Stack>
    </Box>
  ),
};

export const Matrix: Story = {
  render: () => (
    <ThemeMatrix>
      <Text size="lg">Recolor from one base color</Text>
      <Text size="sm" tone="muted">Muted text on the page gradient.</Text>
    </ThemeMatrix>
  ),
};
