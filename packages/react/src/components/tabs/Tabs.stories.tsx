import type { Meta, StoryObj } from "@storybook/react-vite";
import { Tab, TabList, TabPanel, Tabs } from "./Tabs.js";

const meta: Meta = { title: "Components/Tabs", component: Tabs };
export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Tabs>
      <TabList aria-label="Button docs">
        <Tab id="overview">Overview</Tab>
        <Tab id="props">Props</Tab>
        <Tab id="tokens">Tokens</Tab>
        <Tab id="history" isDisabled>History</Tab>
      </TabList>
      <TabPanel id="overview">Intent sets the color; variant sets the weight.</TabPanel>
      <TabPanel id="props">intent, variant, size, loading, startIcon, endIcon.</TabPanel>
      <TabPanel id="tokens">--vds-gradient-primary, --vds-shadow-primary, --vds-on-primary.</TabPanel>
      <TabPanel id="history">No history yet.</TabPanel>
    </Tabs>
  ),
};
