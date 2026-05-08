"use client";

import * as React from "react";
import type { DateRange } from "react-day-picker";
import { format, startOfDay } from "date-fns";

import { TIME_OPTIONS } from "@shared/lib";
import { Button } from "@shared/ui/button";
import { ScrollableRangeCalendar } from "@shared/ui/scrollable-range-calendar";
import {
    Dialog,
    DialogContentFullscreen,
    DialogFullscreenHeader,
    DialogScrollBody,
    DialogTrigger,
} from "@shared/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@shared/ui/select";
import { Typography } from "@shared/ui/typography";

type TriggerElementProps = {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    type?: "button" | "submit" | "reset";
    "aria-haspopup"?: React.AriaAttributes["aria-haspopup"];
    "aria-expanded"?: React.AriaAttributes["aria-expanded"];
};

export type DateRangeTimeDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    trigger: React.ReactElement;
    dateRange: DateRange | undefined;
    onDateRangeChange: (range: DateRange | undefined) => void;
    rentalTime: string;
    onRentalTimeChange: (value: string) => void;
    returnTime: string;
    onReturnTimeChange: (value: string) => void;

    title?: string;
    rentalTimeLabel?: string;
    returnTimeLabel?: string;
    rentalSummaryLabel?: string;
    returnSummaryLabel?: string;
    submitLabel?: string;
    monthCount?: number;
    timeOptions?: readonly string[];

    /**
     * Radix Dialog `aria-controls` 가 SSR/CSR 의 useId 차이로 hydration mismatch 를 일으키는 환경에서 true.
     * 예: 동일 트리에 여러 Dialog 가 있는 검색 폼.
     */
    mountOnInteraction?: boolean;
};

function formatTime12(time: string): string {
    const hour = Number.parseInt(time.split(":")[0], 10);
    if (Number.isNaN(hour)) return time;
    if (hour < 12) return `오전 ${hour}시`;
    if (hour === 12) return `오후 12시`;
    return `오후 ${hour - 12}시`;
}

export function DateRangeTimeDialog({
    open,
    onOpenChange,
    trigger,
    dateRange,
    onDateRangeChange,
    rentalTime,
    onRentalTimeChange,
    returnTime,
    onReturnTimeChange,
    title = "대여 기간 선택",
    rentalTimeLabel = "인수 시간 선택",
    returnTimeLabel = "반납 시간 선택",
    rentalSummaryLabel = "인수 일시",
    returnSummaryLabel = "반납 일시",
    submitLabel = "조회 하기",
    monthCount = 12,
    timeOptions = TIME_OPTIONS,
    mountOnInteraction = false,
}: DateRangeTimeDialogProps) {
    const [mounted, setMounted] = React.useState(!mountOnInteraction);

    React.useEffect(() => {
        if (!mountOnInteraction) return;
        queueMicrotask(() => setMounted(true));
    }, [mountOnInteraction]);

    const fromDate = dateRange?.from;
    const toDate = dateRange?.to ?? dateRange?.from;

    const rentalDateText = fromDate
        ? `${format(fromDate, "yyyy년 MM월 dd일")} ${formatTime12(rentalTime)}`
        : "날짜 선택";
    const returnDateText = toDate
        ? `${format(toDate, "yyyy년 MM월 dd일")} ${formatTime12(returnTime)}`
        : "날짜 선택";

    if (!mounted) {
        const triggerProps = trigger.props as TriggerElementProps;
        return React.cloneElement(trigger as React.ReactElement<TriggerElementProps>, {
            type: "button",
            "aria-haspopup": "dialog",
            "aria-expanded": open,
            onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
                triggerProps.onClick?.(e);
                onOpenChange(!open);
            },
        });
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogTrigger asChild>{trigger}</DialogTrigger>
            <DialogContentFullscreen
                hideCloseButton
                className="flex flex-col overflow-hidden p-0 md:max-w-[640px]"
            >
                <DialogFullscreenHeader title={title} />
                <DialogScrollBody className="min-h-0 px-4 pb-6 pt-3 flex flex-col gap-4">
                    <div className="flex-1 overflow-y-auto rounded-lg border border-border">
                        <ScrollableRangeCalendar
                            selected={dateRange}
                            onSelect={onDateRangeChange}
                            disabled={{ before: startOfDay(new Date()) }}
                            monthCount={monthCount}
                        />
                    </div>

                    <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-3">
                        <div className="flex flex-col gap-2">
                            <Typography as="span" variant="body" tone="muted">
                                {rentalTimeLabel}
                            </Typography>
                            <Select value={rentalTime} onValueChange={onRentalTimeChange}>
                                <SelectTrigger>
                                    <SelectValue placeholder="시간 선택" />
                                </SelectTrigger>
                                <SelectContent>
                                    {timeOptions.map((t) => (
                                        <SelectItem key={t} value={t}>
                                            {t}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="h-10 w-px bg-border" />

                        <div className="flex flex-col gap-2">
                            <Typography as="span" variant="body" tone="muted">
                                {returnTimeLabel}
                            </Typography>
                            <Select value={returnTime} onValueChange={onReturnTimeChange}>
                                <SelectTrigger>
                                    <SelectValue placeholder="시간 선택" />
                                </SelectTrigger>
                                <SelectContent>
                                    {timeOptions.map((t) => (
                                        <SelectItem key={t} value={t}>
                                            {t}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </DialogScrollBody>

                <div className="shrink-0 border-t border-border bg-background flex flex-col gap-6 p-4 pb-[calc(env(safe-area-inset-bottom)+16px)]">
                    <div className="flex flex-col">
                        <div className="flex items-center justify-between">
                            <Typography as="span" variant="body" tone="muted">
                                {rentalSummaryLabel}
                            </Typography>
                            <Typography as="span" variant="body" tone="muted">
                                {rentalDateText}
                            </Typography>
                        </div>
                        <div className="flex items-center justify-between">
                            <Typography as="span" variant="body" tone="muted">
                                {returnSummaryLabel}
                            </Typography>
                            <Typography as="span" variant="body" tone="muted">
                                {returnDateText}
                            </Typography>
                        </div>
                    </div>
                    <Button
                        type="button"
                        size="cta-48"
                        className="w-full"
                        onClick={() => onOpenChange(false)}
                    >
                        {submitLabel}
                    </Button>
                </div>
            </DialogContentFullscreen>
        </Dialog>
    );
}
