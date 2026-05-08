import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "@shared/ui/tooltip";
import { Button } from "@shared/ui/button";

const meta: Meta<typeof Tooltip> = {
    title: "Feedback/Tooltip",
    component: Tooltip,
    tags: ["autodocs"],
    argTypes: {
        content: { control: "text" },
        side: {
            control: "select",
            options: ["top", "right", "bottom", "left"],
        },
        sideOffset: { control: "number" },
        delayDuration: { control: "number" },
        asChild: { control: "boolean" },
    },
    args: {
        content: "툴팁 내용",
        side: "top",
        sideOffset: 4,
        delayDuration: 200,
    },
    decorators: [
        (Story) => (
            <div className="flex h-32 items-center justify-center">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
    render: (args) => (
        <Tooltip {...args}>
            <span className="cursor-default underline decoration-dotted">
                여기에 마우스를 올려보세요
            </span>
        </Tooltip>
    ),
};
