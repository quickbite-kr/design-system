import React from "react";
import type { Meta, StoryObj } from "@storybook/react";

import { ToggleButton, ToggleButtonGroup } from "@shared/ui/toggle-button";

const meta: Meta<typeof ToggleButtonGroup> = {
    title: "Form Controls/ToggleButton",
    component: ToggleButtonGroup,
    tags: ["autodocs"],
    argTypes: {
        size: { control: "select", options: ["xs", "sm", "md", "lg"] },
        tone: { control: "select", options: ["primary", "dark"] },
        disabled: { control: "boolean" },
    },
    args: {
        size: "md",
        tone: "primary",
        disabled: false,
    },
    decorators: [
        (Story) => (
            <div className="p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ToggleButtonGroup>;

type GroupArgs = React.ComponentProps<typeof ToggleButtonGroup>;

function ControlledExample(args: GroupArgs) {
    const [value, setValue] = React.useState("round");
    return (
        <ToggleButtonGroup {...args} value={value} onValueChange={setValue} aria-label="여정 유형">
            <ToggleButton value="round">왕복</ToggleButton>
            <ToggleButton value="one-way">편도</ToggleButton>
        </ToggleButtonGroup>
    );
}

export const Default: Story = {
    render: (args) => <ControlledExample {...args} />,
};

const SIZES = ["xs", "sm", "md", "lg"] as const;

function SizesExample(args: GroupArgs) {
    const [value, setValue] = React.useState("round");
    return (
        <div className="flex flex-col gap-3">
            {SIZES.map((size) => (
                <div key={size} className="flex items-center gap-2">
                    <span className="w-8 text-xs text-muted-foreground">{size}</span>
                    <ToggleButtonGroup
                        {...args}
                        size={size}
                        value={value}
                        onValueChange={setValue}
                        aria-label={`여정 유형 ${size}`}
                    >
                        <ToggleButton value="round">왕복</ToggleButton>
                        <ToggleButton value="one-way">편도</ToggleButton>
                    </ToggleButtonGroup>
                </div>
            ))}
        </div>
    );
}

export const Sizes: Story = {
    render: (args) => <SizesExample {...args} />,
};
