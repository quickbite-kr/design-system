import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import type { DateRange } from "react-day-picker";
import { ScrollableRangeCalendar } from "@shared/ui/scrollable-range-calendar";

const meta: Meta<typeof ScrollableRangeCalendar> = {
    title: "Date & Time/ScrollableRangeCalendar",
    component: ScrollableRangeCalendar,
    tags: ["autodocs"],
    argTypes: {
        monthCount: { control: { type: "number", min: 1, max: 24, step: 1 } },
    },
    args: {
        monthCount: 6,
    },
    decorators: [
        (Story) => (
            <div className="h-[600px] w-full max-w-sm overflow-y-auto rounded-ds-lg border border-ds-border">
                <Story />
            </div>
        ),
    ],
};

export default meta;
type Story = StoryObj<typeof ScrollableRangeCalendar>;

type Args = React.ComponentProps<typeof ScrollableRangeCalendar>;

function Demo(args: Args) {
    const [range, setRange] = React.useState<DateRange | undefined>(undefined);
    return <ScrollableRangeCalendar {...args} selected={range} onSelect={setRange} />;
}

/** 모바일 바텀시트용 12개월 세로 스크롤 범위 캘린더. */
export const Default: Story = {
    render: (args) => <Demo {...args} />,
};

/** 오늘 이전 날짜 비활성. */
export const WithDisabledBefore: Story = {
    args: {
        disabled: { before: new Date() },
    },
    render: (args) => <Demo {...args} />,
};
