import type { Meta, StoryObj } from "@storybook/react";
import { RadioGroup, Radio, RadioLabel, RadioWrapper } from "@shared/ui/radio-group";

const OPTIONS = [
    { value: "option1", label: "옵션 1" },
    { value: "option2", label: "옵션 2" },
    { value: "option3", label: "옵션 3" },
];

const meta: Meta<typeof RadioGroup> = {
    title: "Form Controls/RadioGroup",
    component: RadioGroup,
    tags: ["autodocs"],
    args: {
        defaultValue: "option1",
    },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

const renderOptions = (idPrefix: string) =>
    OPTIONS.map(({ value, label }) => (
        <RadioWrapper key={value}>
            <Radio value={value} id={`${idPrefix}-${value}`} />
            <RadioLabel htmlFor={`${idPrefix}-${value}`} className="cursor-pointer">
                {label}
            </RadioLabel>
        </RadioWrapper>
    ));

/** 기본 세로 그룹. */
export const Vertical: Story = {
    render: (args) => <RadioGroup {...args}>{renderOptions("v")}</RadioGroup>,
};

/** 가로 배치 — RadioGroup className으로 flex-row 지정. */
export const Horizontal: Story = {
    render: (args) => (
        <RadioGroup {...args} className="flex flex-row gap-6">
            {renderOptions("h")}
        </RadioGroup>
    ),
};
