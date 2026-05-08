import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@shared/ui/badge";

const meta: Meta<typeof Badge> = {
    title: "Data Display/Badge",
    component: Badge,
    tags: ["autodocs"],
    argTypes: {
        variant: {
            control: "select",
            options: ["fill", "line"],
            description: "fill: 채워짐(기본) / line: 외곽선만.",
        },
        size: {
            control: "select",
            options: ["sm", "md"],
        },
    },
    args: {
        variant: "fill",
        size: "md",
        children: "Badge",
    },
};

export default meta;
type Story = StoryObj<typeof Badge>;

/**
 * 기본 사용 형태. Controls 패널에서 variant·size를 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {};
