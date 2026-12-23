import type { Meta, StoryObj } from "@storybook/react-vite";
import { Card } from "../card/Card.js";
import { Stack } from "../stack/Stack.js";
import { Loader, Skeleton } from "./Loader.js";

const meta: Meta<typeof Loader> = { title: "Components/Loader and Skeleton", component: Loader };
export default meta;
type Story = StoryObj<typeof Loader>;

export const Spinner: Story = { render: () => <Loader label="Loading sessions…" /> };

export const SkeletonCard: Story = {
  render: () => (
    <Card aria-busy="true" style={{ maxInlineSize: 360 }}>
      <Skeleton width="85%" />
      <Skeleton width="60%" />
      <Stack direction="row" gap={2}><Skeleton shape="pill" width={72} height={24} /><Skeleton shape="pill" width={64} height={24} /></Stack>
    </Card>
  ),
};
