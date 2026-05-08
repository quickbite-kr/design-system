"use client";

import * as React from "react";
import { ko } from "react-day-picker/locale/ko";
import type { DayButton } from "react-day-picker";
import { Calendar as ShadcnCalendar, CalendarDayButton } from "@shared/ui/shadcn/calendar";
import { cn } from "@shared/lib";

export type CalendarProps = React.ComponentProps<typeof ShadcnCalendar>;

type PillShape = "full" | "left" | "right" | "middle";

function computePillShape(
    modifiers: React.ComponentProps<typeof DayButton>["modifiers"],
): PillShape | undefined {
    const isSingle =
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle;

    if (isSingle) return "full";
    if (modifiers.range_start && modifiers.range_end) return "full";
    if (modifiers.range_start) return "left";
    if (modifiers.range_end) return "right";
    if (modifiers.range_middle) return "middle";
    return undefined;
}

function DesignedDayButton({
    className,
    day,
    modifiers,
    ...props
}: React.ComponentProps<typeof DayButton>) {
    const ref = React.useRef<HTMLButtonElement>(null);
    React.useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    const pill = computePillShape(modifiers);

    return (
        <button
            ref={ref}
            type="button"
            data-day={day.date.toLocaleDateString()}
            data-pill={pill}
            data-today={modifiers.today ? "true" : undefined}
            className={cn(
                "relative flex aspect-square h-[--cell-size] w-full select-none items-center justify-center text-sm font-medium text-ds-text-tertiary transition-[background-color,border-radius,color]",
                "hover:bg-muted/60 [&:not([data-pill])]:hover:rounded-full",
                "disabled:pointer-events-none disabled:text-ds-text-muted",
                "data-[pill=full]:rounded-full data-[pill=full]:bg-primary data-[pill=full]:text-primary-foreground data-[pill=full]:hover:bg-primary",
                "data-[pill=left]:rounded-l-full data-[pill=left]:bg-primary data-[pill=left]:text-primary-foreground data-[pill=left]:hover:bg-primary",
                "data-[pill=right]:rounded-r-full data-[pill=right]:bg-primary data-[pill=right]:text-primary-foreground data-[pill=right]:hover:bg-primary",
                "data-[pill=middle]:bg-primary/10 data-[pill=middle]:text-ds-text-tertiary data-[pill=middle]:hover:bg-primary/10",
                "data-[today=true]:after:pointer-events-none data-[today=true]:after:absolute data-[today=true]:after:bottom-1 data-[today=true]:after:left-1/2 data-[today=true]:after:h-1 data-[today=true]:after:w-1 data-[today=true]:after:-translate-x-1/2 data-[today=true]:after:rounded-full data-[today=true]:after:bg-primary",
                "data-[pill=full]:after:hidden data-[pill=left]:after:hidden data-[pill=right]:after:hidden",
                className,
            )}
            {...props}
        />
    );
}

/** 한글 로케일 + ScrollableRangeCalendar 디자인을 따르는 wrapper */
function Calendar({
    className,
    locale,
    classNames,
    components,
    modifiers,
    modifiersClassNames,
    showOutsideDays = false,
    ...props
}: CalendarProps) {
    return (
        <ShadcnCalendar
            locale={locale ?? ko}
            showOutsideDays={showOutsideDays}
            className={cn(
                "min-w-[280px] p-2 [--cell-size:2.5rem]",
                "[&_button[data-day]:focus]:ring-0 [&_button[data-day]:focus]:border-0",
                "[&_button[data-day]:focus-visible]:ring-0 [&_button[data-day]:focus-visible]:border-0",
                // 요일 헤더: text-xs + 기본 tertiary, 일요일 error, 토요일 text-primary
                "**:[[role=columnheader]]:py-2",
                "**:[[role=columnheader]]:text-xs",
                "**:[[role=columnheader]]:text-ds-text-tertiary",
                "**:[[role=columnheader]:first-child]:text-ds-error",
                "**:[[role=columnheader]:last-child]:text-ds-text-primary",
                className,
            )}
            classNames={{
                dropdowns: cn("font-semibold", classNames?.dropdowns),
                caption_label: cn("font-semibold text-ds-text-secondary", classNames?.caption_label),
                // shadcn 기본의 첫/마지막 컬럼 자동 라운딩 제거 — 구조 클래스만 유지
                day: cn(
                    "group/day relative aspect-square h-full w-full select-none p-0 text-center",
                    classNames?.day,
                ),
                today: cn("bg-transparent text-foreground rounded-none", classNames?.today),
                range_start: "",
                range_middle: "",
                range_end: "",
                ...classNames,
            }}
            components={{
                DayButton: DesignedDayButton,
                ...components,
            }}
            modifiers={{
                sunday: (d) => d.getDay() === 0,
                saturday: (d) => d.getDay() === 6,
                ...modifiers,
            }}
            modifiersClassNames={{
                sunday: "text-ds-error",
                saturday: "text-ds-text-primary",
                ...modifiersClassNames,
            }}
            {...props}
        />
    );
}

export { Calendar, CalendarDayButton };
