import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Stack } from "../stack/Stack.js";
import { Pagination } from "./Pagination.js";

const meta: Meta<typeof Pagination> = { title: "Components/Pagination", component: Pagination };
export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  render: function Render() {
    const [page, setPage] = useState(2);
    return <Pagination page={page} pageCount={12} onPageChange={setPage} summary={`Page ${page} of 12, sessions ${page * 20 - 19} to ${Math.min(page * 20, 236)} of 236`} />;
  },
};

export const Positions: Story = {
  render: () => (
    <Stack gap={4}>
      <Pagination page={1} pageCount={12} label="First page" />
      <Pagination page={7} pageCount={12} label="Middle page" />
      <Pagination page={12} pageCount={12} label="Last page" />
      <Pagination page={2} pageCount={3} label="Few pages" />
    </Stack>
  ),
};

export const AsLinks: Story = {
  render: () => <Pagination page={3} pageCount={8} getPageHref={(page) => `?page=${page}`} />,
};
