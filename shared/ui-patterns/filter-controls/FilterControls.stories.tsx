import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { FilterControls } from "@shared/ui-patterns/filter-controls";
import { Typography } from "@shared/ui/typography";

const CHECKBOX_OPTIONS = [
    { value: "5stars", label: "5성급" },
    { value: "4stars", label: "4성급" },
    { value: "wifi", label: "무료 와이파이" },
    { value: "breakfast", label: "조식 포함" },
    { value: "pool", label: "수영장" },
    { value: "parking", label: "주차" },
];

const RADIO_OPTIONS = [
    { value: "all", label: "전체" },
    { value: "morning", label: "오전 출발" },
    { value: "afternoon", label: "오후 출발" },
    { value: "evening", label: "저녁 출발" },
];

const meta: Meta = {
    title: "Patterns/FilterControls",
    component: FilterControls.Root,
    tags: ["autodocs"],
    parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

/**
 * Checkbox 다중 선택 그리드. 2열 자동 배치.
 */
export const CheckboxGrid: Story = {
    render: () => {
        const [selected, setSelected] = React.useState<string[]>(["5stars", "wifi"]);
        return (
            <FilterControls.Root className="w-[360px]">
                <FilterControls.CheckboxGrid
                    options={CHECKBOX_OPTIONS}
                    selectedValues={selected}
                    onCheckedChange={(value, checked) => {
                        setSelected((prev) =>
                            checked ? [...prev, value] : prev.filter((v) => v !== value),
                        );
                    }}
                />
            </FilterControls.Root>
        );
    },
};

/**
 * Radio 단일 선택 그리드.
 */
export const RadioGrid: Story = {
    render: () => {
        const [value, setValue] = React.useState("all");
        return (
            <FilterControls.Root className="w-[360px]">
                <FilterControls.RadioGrid
                    options={RADIO_OPTIONS}
                    selectedValue={value}
                    onValueChange={setValue}
                />
            </FilterControls.Root>
        );
    },
};

/**
 * Slider 기반 가격 범위 입력. tooltip이 항상 표시된다.
 */
export const Range: Story = {
    render: () => {
        const [value, setValue] = React.useState<[number, number]>([20, 80]);
        return (
            <FilterControls.Root className="w-[360px]">
                <FilterControls.Range
                    title={
                        <Typography as="span" variant="title-md-soft">
                            가격 범위 (만원)
                        </Typography>
                    }
                    min={0}
                    max={100}
                    step={5}
                    value={value}
                    onValueChange={setValue}
                    formatValueTooltip={(v) => `${v}만`}
                />
            </FilterControls.Root>
        );
    },
};
