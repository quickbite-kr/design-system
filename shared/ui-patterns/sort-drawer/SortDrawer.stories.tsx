import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SortDrawer } from "@shared/ui-patterns/sort-drawer";

const OPTIONS = [
    { value: "price", label: "가격순" },
    { value: "popular", label: "인기순" },
    { value: "rating", label: "평점순" },
];

const meta: Meta = {
    title: "Patterns/SortDrawer",
    component: SortDrawer.Root,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj;

/**
 * SearchStickyHeader의 칩 트리거 + 하단 Drawer 라디오 옵션 리스트 패턴.
 */
export const Default: Story = {
    render: () => {
        const [open, setOpen] = React.useState(false);
        const [value, setValue] = React.useState("price");
        const currentLabel = OPTIONS.find((o) => o.value === value)?.label ?? "정렬";
        return (
            <SortDrawer.Root open={open} onOpenChange={setOpen}>
                <SortDrawer.TriggerChip onClick={() => setOpen(true)}>
                    {currentLabel}
                </SortDrawer.TriggerChip>
                <SortDrawer.Content>
                    <SortDrawer.OptionList value={value} onValueChange={setValue}>
                        {OPTIONS.map((opt) => (
                            <SortDrawer.OptionItem
                                key={opt.value}
                                optionId={`sort-${opt.value}`}
                                value={opt.value}
                                label={opt.label}
                            />
                        ))}
                    </SortDrawer.OptionList>
                </SortDrawer.Content>
            </SortDrawer.Root>
        );
    },
};
