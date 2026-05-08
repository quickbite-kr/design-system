import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "@shared/ui/spinner";

const meta: Meta<typeof Spinner> = {
    title: "Feedback/Spinner",
    component: Spinner,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
    argTypes: {
        size: {
            control: "select",
            options: ["sm", "md", "lg"],
            description: "스피너 크기 — sm(16px) / md(24px) / lg(32px).",
        },
        tone: {
            control: "select",
            options: ["neutral", "gray", "primary"],
            description:
                "색상 — neutral(text-tertiary) / gray(text-muted) / primary(ds-primary).",
        },
    },
    args: {
        size: "md",
        tone: "neutral",
    },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

/**
 * Controls 패널에서 `size`와 `tone`을 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {};
