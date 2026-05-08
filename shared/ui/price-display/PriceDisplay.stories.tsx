import type { Meta, StoryObj } from "@storybook/react";

import { PriceDisplay } from "./index";

const meta: Meta<typeof PriceDisplay> = {
    title: "Data Display/PriceDisplay",
    component: PriceDisplay,
    tags: ["autodocs"],
    argTypes: {
        layout: { control: "radio", options: ["row", "column"] },
    },
    args: { layout: "row" },
};

export default meta;
type Story = StoryObj<typeof PriceDisplay>;

/** 기본. Controls 패널에서 layout(row/column) 토글. */
export const Default: Story = {
    render: (args) => (
        <PriceDisplay {...args}>
            <PriceDisplay.Original>20,000원</PriceDisplay.Original>
            <PriceDisplay.Discounted>15,000원</PriceDisplay.Discounted>
        </PriceDisplay>
    ),
};
