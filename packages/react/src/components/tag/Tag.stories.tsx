import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Tag, TagGroup } from "./Tag.js";

const meta: Meta = { title: "Components/Tag", component: TagGroup };
export default meta;
type Story = StoryObj;

export const Removable: Story = {
  render: function Render() {
    const [tags, setTags] = useState(["react", "tokens", "contrast-solver-mid-luminance-bases"]);
    return (
      <TagGroup label="Topics" onRemove={(keys) => setTags((all) => all.filter((tag) => !keys.has(tag)))}>
        {tags.map((tag) => <Tag key={tag} id={tag}>{tag}</Tag>)}
      </TagGroup>
    );
  },
};

export const ReadOnly: Story = {
  render: () => (
    <TagGroup aria-label="Topics">
      <Tag>react</Tag>
      <Tag>tokens</Tag>
      <Tag>a11y</Tag>
    </TagGroup>
  ),
};
