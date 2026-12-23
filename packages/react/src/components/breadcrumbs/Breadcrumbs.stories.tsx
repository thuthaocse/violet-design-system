import type { Meta, StoryObj } from "@storybook/react-vite";
import { Breadcrumb, Breadcrumbs } from "./Breadcrumbs.js";

const meta: Meta = { title: "Components/Breadcrumbs", component: Breadcrumbs };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Breadcrumbs>
      <Breadcrumb href="#workspace">Workspace</Breadcrumb>
      <Breadcrumb href="#repo">violet-design-system</Breadcrumb>
      <Breadcrumb href="#components">Components</Breadcrumb>
      <Breadcrumb>Button</Breadcrumb>
    </Breadcrumbs>
  ),
};
