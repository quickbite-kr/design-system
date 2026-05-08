import type { Meta, StoryObj } from "@storybook/react";
import { Switch } from "@shared/ui/switch";

const meta: Meta<typeof Switch> = {
    title: "Form Controls/Switch",
    component: Switch,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
    argTypes: {
        checked: { control: "boolean", description: "켜짐/꺼짐 상태." },
        disabled: { control: "boolean", description: "비활성화." },
    },
    args: {
        checked: false,
        disabled: false,
    },
};

export default meta;
type Story = StoryObj<typeof Switch>;

/**
 * Controls 패널에서 `checked`와 `disabled`를 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {};
