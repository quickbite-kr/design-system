import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Chip, type ChipProps } from "./index";

const VARIANTS: NonNullable<ChipProps["variant"]>[] = [
    "black-full",
    "black-line",
    "primary-full",
    "primary-line",
];

const meta: Meta<typeof Chip> = {
    title: "Form Controls/Chip",
    component: Chip,
    tags: ["autodocs"],
    argTypes: {
        variant: { control: "select", options: VARIANTS },
        size: { control: "radio", options: ["sm", "md"] },
        selected: { control: "boolean" },
        disabled: { control: "boolean" },
        children: { control: "text" },
    },
    args: {
        variant: "black-full",
        size: "md",
        selected: false,
        children: "칩",
    },
};

export default meta;
type Story = StoryObj<typeof Chip>;

function ToggleChipDemo(args: ChipProps) {
    const [selected, setSelected] = React.useState(Boolean(args.selected));

    React.useEffect(() => {
        setSelected(Boolean(args.selected));
    }, [args.selected]);

    return (
        <Chip
            {...args}
            selected={selected}
            onClick={(event) => {
                args.onClick?.(event);

                if (!event.defaultPrevented) {
                    setSelected((current) => !current);
                }
            }}
        />
    );
}

/** 기본. 칩을 클릭해서 선택·미선택 디자인을 토글 가능. */
export const Default: Story = {
    render: (args) => <ToggleChipDemo {...args} />,
};

/**
 * 4개 variant × selected on/off 매트릭스 — 시각 비교용.
 * Controls의 size·disabled 등은 모든 chip에 적용되고, variant·selected만 그리드가 결정.
 */
export const Variants: Story = {
    render: (args) => (
        <div className="flex flex-col gap-3">
            {(["unselected", "selected"] as const).map((row) => (
                <div key={row} className="flex flex-wrap items-center gap-3">
                    <span className="w-24 text-sm text-muted-foreground">{row}</span>
                    {VARIANTS.map((v) => (
                        <Chip
                            key={v}
                            variant={v}
                            size={args.size}
                            disabled={args.disabled}
                            className={args.className}
                            selected={row === "selected"}
                        >
                            {v}
                        </Chip>
                    ))}
                </div>
            ))}
        </div>
    ),
};
