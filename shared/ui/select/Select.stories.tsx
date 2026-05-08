import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    type SelectSize,
} from "@shared/ui/select";
import { Label } from "@shared/ui/label";

type SelectStoryArgs = React.ComponentProps<typeof Select> & {
    size?: SelectSize;
};

const meta: Meta<SelectStoryArgs> = {
    title: "Form Controls/Select",
    component: Select,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "select",
            options: ["md", "lg"],
            description: "트리거 높이·타이포 — md(40px) / lg(48px). Input과 동일한 스케일.",
        },
        disabled: {
            control: "boolean",
            description: "전체 Select 비활성화.",
        },
        defaultValue: {
            control: "select",
            options: [undefined, "apple", "banana", "orange"],
            description: "초기 렌더 시 선택된 값 (uncontrolled).",
        },
    },
    args: {
        size: "md",
        disabled: false,
        defaultValue: undefined,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-sm">
                <Label className="mb-2 block">과일</Label>
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<SelectStoryArgs>;

/**
 * 기본 사용 형태. Controls 패널에서 `size`(md/lg), `disabled`, `defaultValue`를
 * 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {
    render: ({ size, ...args }) => (
        <Select {...args}>
            <SelectTrigger size={size}>
                <SelectValue placeholder="선택해주세요" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="apple">사과</SelectItem>
                <SelectItem value="banana">바나나</SelectItem>
                <SelectItem value="orange">오렌지</SelectItem>
            </SelectContent>
        </Select>
    ),
};
