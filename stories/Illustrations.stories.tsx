import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import MapStage, { MapDisc } from "@/components/landing/MapStage";

/*
 * The landing page map stage (Figma "Map arch stage"): street-map disc with
 * the shop pin, three fictional nearby places, and the weekly report cards.
 * Resize the canvas to see the desktop, tablet and phone layouts.
 */
const meta = {
  title: "Live site/Map stage",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Stage: Story = {
  render: () => <MapStage />,
};

export const Disc: Story = {
  render: () => (
    <div style={{ position: "relative", height: 900, padding: 10 }}>
      <MapDisc />
    </div>
  ),
};
