import type { Meta, StoryObj } from "@storybook/react-vite";
import { Stack } from "../stack/Stack.js";
import { Text } from "./Text.js";

const meta: Meta<typeof Text> = {
  title: "Components/Text",
  component: Text,
  args: { children: "Every surface, one base color", size: "md", tone: "default" },
  argTypes: {
    size: { control: "inline-radio", options: ["xs", "sm", "md", "lg", "xl", "2xl"] },
    tone: { control: "inline-radio", options: ["default", "muted"] },
    weight: { control: "inline-radio", options: ["regular", "medium", "semibold", "bold"] },
  },
};
export default meta;
type Story = StoryObj<typeof Text>;

export const Default: Story = {};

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
