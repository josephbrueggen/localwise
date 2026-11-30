import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ReportStack from "@/components/landing/ReportStack";

/*
 * The weekly report cards from the landing page (Figma card 40:286). One card
 * at a time: each stays for `delayMs`, then cross-fades to the next over
 * `durationMs` with `easing`, and loops. Defaults come from the motion tokens
 * (--motion-shuffle-delay 6000ms, --motion-shuffle-duration 1200ms,
 * --ease-standard ease-in-out). The shop and places are made up.
 */
const meta = {
  title: "Live site/ReportCards",
  component: ReportStack,
  parameters: { layout: "centered" },
  args: {
    delayMs: 6000,
    durationMs: 1200,
    easing: "ease-in-out",
  },
  argTypes: {
    delayMs: { name: "delay (ms)", control: { type: "range", min: 1000, max: 12000, step: 250 } },
    durationMs: { name: "fade duration (ms)", control: { type: "range", min: 100, max: 3000, step: 50 } },
    easing: {
      control: { type: "select" },
      options: [
        "ease-in-out",
        "ease",
        "ease-out",
        "linear",
        "cubic-bezier(0.16, 1, 0.3, 1)",
        "cubic-bezier(0.65, 0, 0.35, 1)",
        "cubic-bezier(0.34, 1.56, 0.64, 1)",
      ],
    },
    reducedMotion: { control: "boolean" },
    shop: { table: { disable: true } },
    insights: { table: { disable: true } },
  },
  decorators: [
    (Story) => (
      <div style={{ width: "min(520px, calc(100vw - 40px))", padding: "48px 0" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ReportStack>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The live behaviour, with sliders for delay, fade duration and easing. */
export const CrossFade: Story = {};

/** What viewers with "reduce motion" turned on see: a very short fade (150ms). */
export const ReducedMotion: Story = {
  args: { reducedMotion: true },
};

/** Narrow width. (The phone padding and type sizes switch on below a 768px window.) */
export const Phone: Story = {
  decorators: [
    (Story) => (
      <div style={{ width: 350 }}>
        <Story />
      </div>
    ),
  ],
};
