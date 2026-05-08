import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { SimplePagination } from "./index";

const meta: Meta<typeof SimplePagination> = {
    title: "Navigation/SimplePagination",
    component: SimplePagination,
    tags: ["autodocs"],
    argTypes: {
        totalPages: {
            control: { type: "number", min: 1, max: 20, step: 1 },
            description: "전체 페이지 수.",
        },
        navAriaLabel: {
            control: "text",
            description: "<nav>에 적용되는 aria-label.",
        },
        currentPage: { table: { disable: true } },
        onPageChange: { table: { disable: true } },
    },
    args: {
        totalPages: 6,
    },
    decorators: [
        (Story) => (
            <div className="w-full max-w-md p-4">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof SimplePagination>;

/**
 * 페이지는 내부 state로 관리되며, Controls 패널에서 `totalPages`,
 * `navAriaLabel`을 바꿔가며 동작을 확인할 수 있다.
 */
export const Default: Story = {
    render: ({ totalPages = 1, ...args }) => {
        const [page, setPage] = React.useState(1);
        return (
            <SimplePagination
                {...args}
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
            />
        );
    },
};
