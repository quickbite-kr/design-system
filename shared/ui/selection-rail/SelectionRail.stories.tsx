import type { Meta, StoryObj } from "@storybook/react";
import { SelectionRail } from "@shared/ui/selection-rail";

const demoItems = [
    { value: "2026-04-08", label: "04-08 화요일" },
    { value: "2026-04-09", label: "04-09 수요일" },
    { value: "2026-04-10", label: "04-10 목요일" },
    { value: "2026-04-11", label: "04-11 금요일" },
    { value: "2026-04-12", label: "04-12 토요일" },
    { value: "2026-04-13", label: "04-13 일요일" },
    { value: "2026-04-14", label: "04-14 월요일" },
];

const meta: Meta<typeof SelectionRail> = {
    title: "Form Controls/SelectionRail",
    component: SelectionRail,
    tags: ["autodocs"],
    decorators: [
        (Story) => (
            <div className="w-full max-w-4xl p-4">
                <Story />
            </div>
        ),
    ],
    args: {
        items: demoItems,
    },
};

export default meta;
type Story = StoryObj<typeof SelectionRail>;

export const Default: Story = {};
