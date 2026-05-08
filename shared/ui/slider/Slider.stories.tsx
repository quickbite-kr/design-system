import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "@shared/ui/slider";

const meta: Meta<typeof Slider> = {
    title: "Form Controls/Slider",
    component: Slider,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
    decorators: [
        (Story) => (
            <div className="w-[320px]">
                <Story />
            </div>
        ),
    ],
    argTypes: {
        min: { control: "number", description: "최소값." },
        max: { control: "number", description: "최대값." },
        step: { control: "number", description: "이동 단위." },
        disabled: { control: "boolean", description: "비활성화." },
        withValueTooltip: {
            control: "boolean",
            description: "thumb 위 값 툴팁 표시 여부.",
        },
        valueTooltipMode: {
            control: "select",
            options: ["always", "hover"],
            description: "값 툴팁이 항상 보이거나(always) hover/focus 시만(hover) 표시.",
            if: { arg: "withValueTooltip", eq: true },
        },
        tooltipSide: {
            control: "select",
            options: ["top", "right", "bottom", "left"],
            description: "툴팁 위치. top/bottom일 때 자동으로 reserve 공간 확보.",
            if: { arg: "withValueTooltip", eq: true },
        },
        tooltipSideOffset: {
            control: "number",
            description: "thumb과 툴팁 사이 간격(px).",
            if: { arg: "withValueTooltip", eq: true },
        },
        formatValueTooltip: { table: { disable: true } },
    },
    args: {
        min: 0,
        max: 100,
        step: 1,
        withValueTooltip: true,
        valueTooltipMode: "always",
        tooltipSide: "top",
        tooltipSideOffset: 8,
    },
};

export default meta;
type Story = StoryObj<typeof Slider>;

function ControlledSlider(args: React.ComponentProps<typeof Slider>) {
    const [value, setValue] = React.useState<number[]>(args.defaultValue ?? [50]);
    return <Slider {...args} value={value} onValueChange={setValue} />;
}

/**
 * 단일 값 슬라이더. Controls에서 min/max/step, 툴팁 옵션, disabled를 바꿔가며 동작 확인 가능.
 */
export const Default: Story = {
    render: (args) => <ControlledSlider {...args} />,
    args: {
        defaultValue: [50],
    },
};

/**
 * 두 thumb로 범위를 선택하는 패턴. `defaultValue`를 길이 2 배열로 넘기면 자동으로 range가 된다.
 */
export const Range: Story = {
    render: (args) => <ControlledSlider {...args} />,
    args: {
        defaultValue: [25, 75],
        step: 5,
    },
};
