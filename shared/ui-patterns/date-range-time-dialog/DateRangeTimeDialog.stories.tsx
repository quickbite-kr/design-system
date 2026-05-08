import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import type { DateRange } from "react-day-picker";
import { Button } from "@shared/ui/button";
import { DateRangeTimeDialog } from "@shared/ui-patterns/date-range-time-dialog";

const meta: Meta<typeof DateRangeTimeDialog> = {
    title: "Patterns/DateRangeTimeDialog",
    component: DateRangeTimeDialog,
    tags: ["autodocs"],
    parameters: { layout: "centered" },
};

export default meta;
type Story = StoryObj<typeof DateRangeTimeDialog>;

/**
 * 12개월 캘린더 + 인수/반납 시간 Select 합성. 차량·아이템 등 도메인별 검색 폼에서 활용.
 */
export const Default: Story = {
    render: () => {
        const [open, setOpen] = React.useState(false);
        const [dateRange, setDateRange] = React.useState<DateRange | undefined>();
        const [rentalTime, setRentalTime] = React.useState("10:00");
        const [returnTime, setReturnTime] = React.useState("18:00");
        return (
            <DateRangeTimeDialog
                open={open}
                onOpenChange={setOpen}
                trigger={<Button type="button">대여 기간/시간 선택</Button>}
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
                rentalTime={rentalTime}
                onRentalTimeChange={setRentalTime}
                returnTime={returnTime}
                onReturnTimeChange={setReturnTime}
            />
        );
    },
};
