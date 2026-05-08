import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "@shared/ui/checkbox";
import { Label } from "@shared/ui/label";

const meta: Meta<typeof Checkbox> = {
    title: "Form Controls/Checkbox",
    component: Checkbox,
    tags: ["autodocs"],
    argTypes: {
        size: { control: "select", options: ["sm", "md"] },
        tone: { control: "select", options: ["dark", "primary"] },
        checked: { control: "boolean" },
        disabled: { control: "boolean" },
    },
    args: { size: "md", tone: "dark" },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

/** 기본. Controls 패널에서 size·tone·checked·disabled 토글 가능. */
export const Default: Story = {};

/** Label 컴포넌트와 합쳐서 쓰는 일반 사용 예시. */
export const WithLabel: Story = {
    render: (args) => (
        <div className="flex items-center gap-2">
            <Checkbox id="terms" {...args} />
            <Label htmlFor="terms" className="cursor-pointer font-normal">
                이용약관에 동의합니다
            </Label>
        </div>
    ),
};
