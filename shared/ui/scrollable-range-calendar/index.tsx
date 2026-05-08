"use client";

import * as React from "react";
import type { DateRange } from "react-day-picker";
import {
    addMonths,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    getDay,
    isSameDay,
    isBefore,
    isAfter,
    isWithinInterval,
    startOfDay,
    format,
} from "date-fns";
import { cn } from "@shared/lib";
import { Typography } from "../typography";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;

type ScrollableRangeCalendarProps = {
    /** 표시할 개월 수 (기본 12) */
    monthCount?: number;
    /** 선택된 날짜 범위 */
    selected?: DateRange;
    /** 날짜 범위 변경 콜백 */
    onSelect?: (range: DateRange | undefined) => void;
    /** 이 날짜 이전은 비활성 */
    disabled?: { before?: Date };
    className?: string;
};

export function ScrollableRangeCalendar({
    monthCount = 12,
    selected,
    onSelect,
    disabled,
    className,
}: ScrollableRangeCalendarProps) {
    const today = startOfDay(new Date());
    const baseMonth = startOfMonth(today);

    const months = React.useMemo(
        () => Array.from({ length: monthCount }, (_, i) => addMonths(baseMonth, i)),
        [monthCount, baseMonth.getTime()],
    );

    const handleDayClick = (day: Date) => {
        if (!onSelect) return;

        if (!selected?.from || (selected.from && selected.to)) {
            onSelect({ from: day, to: undefined });
        } else {
            if (isBefore(day, selected.from)) {
                onSelect({ from: day, to: selected.from });
            } else {
                onSelect({ from: selected.from, to: day });
            }
        }
    };

    return (
        <div className={cn("flex flex-col", className)}>
            {/* 요일 헤더 — sticky */}
            <div className="sticky top-0 z-11 grid grid-cols-7 border-b border-border bg-background py-2">
                {WEEKDAYS.map((wd, i) => (
                    <span
                        key={wd}
                        className={cn(
                            "select-none text-center text-xs font-medium",
                            i === 0
                                ? "text-ds-error"
                                : i === 6
                                  ? "text-ds-text-primary"
                                  : "text-ds-text-tertiary",
                        )}
                    >
                        {wd}
                    </span>
                ))}
            </div>

            {/* 월별 달력 */}
            {months.map((month) => (
                <MonthGrid
                    key={month.getTime()}
                    month={month}
                    today={today}
                    selected={selected}
                    disabledBefore={disabled?.before}
                    onDayClick={handleDayClick}
                />
            ))}
        </div>
    );
}

/* ────────────────────────────────── MonthGrid ─────────────────────────────── */

const MonthGrid = React.memo(function MonthGrid({
    month,
    today,
    selected,
    disabledBefore,
    onDayClick,
}: {
    month: Date;
    today: Date;
    selected?: DateRange;
    disabledBefore?: Date;
    onDayClick: (day: Date) => void;
}) {
    const days = eachDayOfInterval({ start: month, end: endOfMonth(month) });
    const startDow = getDay(month); // 0=일

    const monthLabel = format(month, "yyyy년 M월");

    return (
        <div className="pt-6 pb-2">
            <Typography as="h3" variant="label" className="mb-3 text-center text-ds-text-secondary">
                {monthLabel}
            </Typography>
            <div className="grid grid-cols-7">
                {/* 시작 요일 전 빈칸 */}
                {Array.from({ length: startDow }).map((_, i) => (
                    <div key={`blank-${i}`} />
                ))}
                {days.map((day) => {
                    const isDayDisabled = disabledBefore
                        ? isBefore(day, startOfDay(disabledBefore))
                        : false;
                    const isToday = isSameDay(day, today);
                    const isStart = selected?.from ? isSameDay(day, selected.from) : false;
                    const isEnd = selected?.to ? isSameDay(day, selected.to) : false;
                    const isMiddle =
                        selected?.from && selected?.to
                            ? isWithinInterval(day, { start: selected.from, end: selected.to }) &&
                              !isStart &&
                              !isEnd
                            : false;
                    const dow = getDay(day);

                    return (
                        <button
                            key={day.getTime()}
                            type="button"
                            disabled={isDayDisabled}
                            onClick={() => onDayClick(day)}
                            className={cn(
                                "relative flex h-10 items-center justify-center text-sm font-medium text-ds-text-tertiary transition-[background-color,border-radius,color]",
                                /* 기본 상태 hover — 선택 안 된 셀만 동그라미 + muted 배경 */
                                !isStart &&
                                    !isEnd &&
                                    !isMiddle &&
                                    "hover:rounded-full hover:bg-muted/60",
                                /* 범위 중간 */
                                isMiddle && "bg-primary/10",
                                /* 시작일 */
                                isStart && "bg-primary text-primary-foreground rounded-l-full",
                                isStart && selected?.to && "rounded-r-none",
                                isStart && !selected?.to && "rounded-full",
                                /* 종료일 */
                                isEnd && "bg-primary text-primary-foreground rounded-r-full",
                                isEnd && "rounded-l-none",
                                /* 시작 = 종료 */
                                isStart && isEnd && "rounded-full",
                                /* 비활성 */
                                isDayDisabled && "pointer-events-none text-ds-text-muted",
                                /* 요일 색상 (선택 안 된 경우만) */
                                !isStart && !isEnd && dow === 0 && "text-ds-error",
                                !isStart && !isEnd && dow === 6 && "text-ds-text-primary",
                            )}
                        >
                            <span className="relative z-10">{day.getDate()}</span>
                            {isToday && !isStart && !isEnd && (
                                <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
});
