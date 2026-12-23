import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion, Collapse } from "./Accordion.js";

const meta: Meta = { title: "Components/Accordion", component: Accordion };
export default meta;
type Story = StoryObj;

const sections = (
  <>
    <Collapse id="why" title="Why did my primary color change?">
      When the button text can't reach 4.5:1 on every gradient stop, the stops that miss move lighter or darker until it does.
    </Collapse>
    <Collapse id="font" title="Can I use my own font?">Yes. Set --lds-font-sans; it defaults to the system font stack.</Collapse>
    <Collapse id="react" title="Does it work without React?">The tokens CSS works anywhere. Components are React only for now.</Collapse>
  </>
);

export const Default: Story = { render: () => <Accordion defaultExpandedKeys={["why"]}>{sections}</Accordion> };
export const OneAtATime: Story = { render: () => <Accordion allowsMultipleExpanded={false} defaultExpandedKeys={["why"]}>{sections}</Accordion> };
export const SingleCollapse: Story = {
  render: () => <Collapse title="Show contrast details">Black text on the button, at least 7.6:1 on every gradient stop.</Collapse>,
};
