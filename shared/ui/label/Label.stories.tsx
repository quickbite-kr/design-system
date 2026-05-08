import type { Meta, StoryObj } from "@storybook/react";
import { Label } from "@shared/ui/label";
import { Input } from "@shared/ui/input";

const meta: Meta<typeof Label> = {
    title: "Form Controls/Label",
    component: Label,
    tags: ["autodocs"],
    args: {
        children: "레이블 텍스트",
    },
};

export default meta;
type Story = StoryObj<typeof Label>;

/** 기본. */
export const Default: Story = {};

/** `htmlFor`로 Input과 연동 — 라벨 클릭 시 input에 자동 focus. */
export const WithInput: Story = {
    args: { children: "이메일", htmlFor: "email" },
    render: (args) => (
        <div className="grid w-full max-w-sm gap-2">
            <Label {...args} />
            <Input id="email" type="email" placeholder="이메일을 입력하세요" />
        </div>
    ),
};
