import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import RotatingWord from "@/components/landing/RotatingWord";

/*
 * The cycling word in the landing headline (accent blue). In the headline it
 * sits on its own centred line, sized to the current word, so there's no gap
 * after "local" and the lines above never re-wrap. It cycles every 2.6 seconds
 * and stays on "shop" when the viewer prefers reduced motion.
 */
const meta = {
  title: "Live site/RotatingWord",
  component: RotatingWord,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof RotatingWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InHeadline: Story = {
  render: () => (
    <div className="lp-hero" style={{ padding: "var(--space-12)", textAlign: "center" }}>
      <h1 className="lp-title" style={{ margin: 0 }}>
        Effective, actionable insights for your local <RotatingWord />
      </h1>
    </div>
  ),
};
