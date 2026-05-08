import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import { QuantityPicker, type QuantityPickerSize } from "./index";
import { Typography } from "@shared/ui/typography";

const meta: Meta<typeof QuantityPicker> = {
    title: "Form Controls/QuantityPicker",
    component: QuantityPicker,
    tags: ["autodocs"],
    argTypes: {
        size: {
            control: "select",
            options: ["sm", "md", "lg"] satisfies QuantityPickerSize[],
        },
        min: { control: "number" },
        max: { control: "number" },
    },
    args: {
        size: "md",
        min: 1,
        max: 10,
    },
};

export default meta;
type Story = StoryObj<typeof QuantityPicker>;

export const Default: Story = {
    render: (args) => {
        const [qty, setQty] = React.useState(2);
        return (
            <div className="bg-background p-4">
                <div className="flex items-center justify-between gap-4">
                    <Typography as="span" variant="body" tone="muted">
                        수량
                    </Typography>
                    <QuantityPicker {...args} quantity={qty} onChange={setQty} />
                </div>
            </div>
        );
    },
};

export const AllSizes: Story = {
    tags: ["!dev"],
    render: () => {
        const [sm, setSm] = React.useState(1);
        const [md, setMd] = React.useState(2);
        const [lg, setLg] = React.useState(3);

        const rows: Array<{
            label: string;
            size: QuantityPickerSize;
            qty: number;
            setQty: (n: number) => void;
        }> = [
            { label: "Small (sm)", size: "sm", qty: sm, setQty: setSm },
            { label: "Medium (md)", size: "md", qty: md, setQty: setMd },
            { label: "Large (lg)", size: "lg", qty: lg, setQty: setLg },
        ];

        return (
            <div className="flex flex-col gap-6 bg-background p-4">
                {rows.map(({ label, size, qty, setQty }) => (
                    <div key={size} className="flex items-center justify-between gap-4">
                        <Typography as="span" variant="body" tone="muted">
                            {label}
                        </Typography>
                        <QuantityPicker
                            size={size}
                            quantity={qty}
                            onChange={setQty}
                            min={0}
                            max={99}
                        />
                    </div>
                ))}
            </div>
        );
    },
};
