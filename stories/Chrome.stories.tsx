import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteFooter, SiteHeader } from "@/components/landing/Chrome";

/* The shared light header (logo only) and footer of the landing and Privacy and contact pages. */
const meta = {
  title: "Live site/Chrome",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Header: Story = {
  render: () => <SiteHeader />,
};

export const Footer: Story = {
  render: () => <SiteFooter />,
};
