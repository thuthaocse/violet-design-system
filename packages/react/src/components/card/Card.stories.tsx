import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../badge/Badge.js";
import { Stack } from "../stack/Stack.js";
import { Text } from "../text/Text.js";
import { Card } from "./Card.js";

const meta: Meta<typeof Card> = { title: "Components/Card", component: Card };
export default meta;
type Story = StoryObj<typeof Card>;

const content = (
  <>
    <Text size="lg">Recolor buttons from one base color</Text>
    <Text size="sm" tone="muted" mono>feat/recolor-buttons</Text>
    <Stack direction="row" gap={2}><Badge intent="info">Running</Badge><Badge intent="secondary" dot={false}>14 files</Badge></Stack>
  </>
);

export const Flat: Story = { render: () => <Card style={{ maxInlineSize: 360 }}>{content}</Card> };
export const Raised: Story = { render: () => <Card elevation="raised" style={{ maxInlineSize: 360 }}>{content}</Card> };
export const AsLink: Story = { render: () => <Card href="#session" style={{ maxInlineSize: 360 }}>{content}</Card> };
