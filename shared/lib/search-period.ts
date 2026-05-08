import { addDays } from "date-fns";
import type { DateRange } from "react-day-picker";

import { startOfSeoulDay } from "./date-selection";

const WEEKDAYS_KO = ["일", "월", "화", "수", "목", "금", "토"];

export const TIME_OPTIONS = Array.from(
    { length: 24 },
    (_, hour) => `${String(hour).padStart(2, "0")}:00`,
);

export type DateRangeTextParts = {
    from: string;
    to: string | null;
};

function getSeoulCalendarWeekdayIndex(date: Date): number {
    const ymd = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(date);
    return new Date(`${ymd}T12:00:00+09:00`).getUTCDay();
}

function formatSeoulMonthDayWeekday(date: Date): string {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(date);
    const month = (parts.find((part) => part.type === "month")?.value ?? "1").padStart(2, "0");
    const day = (parts.find((part) => part.type === "day")?.value ?? "1").padStart(2, "0");
    const weekday = WEEKDAYS_KO[getSeoulCalendarWeekdayIndex(date)] ?? "";
    return `${month}.${day}(${weekday})`;
}

export function createInitialDateRange(): DateRange {
    const today = startOfSeoulDay();
    return { from: addDays(today, 1), to: addDays(today, 2) };
}

function parseTimeToMinutes(time: string): number {
    const [hh, mm] = time.split(":");
    const hours = Number(hh);
    const minutes = Number(mm);

    if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return 0;
    return hours * 60 + minutes;
}

export function formatDateRangeParts(
    range: DateRange | undefined,
    rentalTime: string,
    returnTime: string,
): DateRangeTextParts {
    if (!range?.from) return { from: "날짜 선택", to: null };

    const fromStr = `${formatSeoulMonthDayWeekday(range.from)} ${rentalTime}`;

    if (!range.to || range.from.getTime() === range.to.getTime()) {
        return { from: fromStr, to: "1일" };
    }

    const toStr = `${formatSeoulMonthDayWeekday(range.to)} ${returnTime}`;

    return { from: fromStr, to: toStr };
}

export function getDurationHours(
    range: DateRange | undefined,
    rentalTime: string,
    returnTime: string,
): number {
    if (!range?.from) return 24;

    const from = startOfSeoulDay(range.from);

    if (!range.to || range.from.getTime() === range.to.getTime()) return 24;

    const to = startOfSeoulDay(range.to);
    const startMinutes = parseTimeToMinutes(rentalTime);
    const endMinutes = parseTimeToMinutes(returnTime);
    const diffMinutes = (to.getTime() - from.getTime()) / (1000 * 60) + (endMinutes - startMinutes);

    return Math.max(1, Math.round(diffMinutes / 60));
}
