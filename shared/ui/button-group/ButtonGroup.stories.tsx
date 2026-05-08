import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ButtonGroup } from "./index";
import { Button } from "@shared/ui/button";

function DefaultStory(args: React.ComponentProps<typeof ButtonGroup>) {
    const [value, setValue] = React.useState("realtime");
    return (
        <ButtonGroup {...args} value={value} onValueChange={setValue}>
            <Button value="realtime">실시간 베스트</Button>
            <Button value="all-time">역대 베스트</Button>
        </ButtonGroup>
    );
}

const meta: Meta<typeof ButtonGroup> = {
    title: "Actions/ButtonGroup",
    component: ButtonGroup,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "radio",
            options: ["sm", "md"],
            description: "토글 높이.",
        },
    },
    args: {
        size: "md",
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-sm">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ButtonGroup>;

export const Default: Story = {
    render: (args) => <DefaultStory {...args} />,
};
