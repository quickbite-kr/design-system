import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "@shared/ui/progress";

const meta: Meta<typeof Progress> = {
    title: "Feedback/Progress",
    component: Progress,
    tags: ["autodocs"],
    argTypes: {
        tone: {
            control: "select",
            options: ["primary", "warning", "success"],
            description: "막대 색상 — primary(기본) / warning(amber) / success(green).",
        },
        value: {
            control: { type: "range", min: 0, max: 100, step: 1 },
            description: "현재 진행 값(0–max).",
        },
        max: {
            control: "number",
            description: "최대 값. 기본 100.",
        },
    },
    args: {
        tone: "primary",
        value: 60,
        max: 100,
    },
    decorators: [
        (Story) => (
            <div className="w-[320px]">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {};
