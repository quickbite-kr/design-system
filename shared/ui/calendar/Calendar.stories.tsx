import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@shared/ui/calendar";

const meta: Meta<typeof Calendar> = {
    title: "Date & Time/Calendar",
    component: Calendar,
    tags: ["autodocs"],
    argTypes: {
        mode: { control: "select", options: ["single", "range", "multiple"] },
        showOutsideDays: { control: "boolean" },
    },
    args: {
        showOutsideDays: false,
    },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

type CalendarArgs = React.ComponentProps<typeof Calendar>;

function SingleSelectDemo(args: CalendarArgs) {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return <Calendar {...args} mode="single" selected={date} onSelect={setDate} />;
}

function RangeSelectDemo(args: CalendarArgs) {
    const [range, setRange] = React.useState<DateRange | undefined>(undefined);
    return <Calendar {...args} mode="range" selected={range} onSelect={setRange} />;
}

/** 단일 날짜 선택. Controls 패널에서 mode·showOutsideDays 변경 가능. */
export const Default: Story = {
    render: (args) => <SingleSelectDemo {...args} />,
};

/** 범위 선택 — 시작·끝 캡 + 가운데 옅은 채움 시각화 확인용. */
export const RangeSelect: Story = {
    args: { mode: "range" },
    render: (args) => <RangeSelectDemo {...args} />,
};
