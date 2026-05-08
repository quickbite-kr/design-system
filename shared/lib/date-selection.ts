import { addDays, differenceInCalendarDays } from "date-fns";

export type SeoulDateInput = Date | string;

export type WeekDateSelectionItem = {
    /** Asia/Seoul 달력 기준 YYYY-MM-DD */
    value: string;
    isoDate: string;
    /** 예: "04.08" */
    dateText: string;
    dayText: string;
    /** 예: "04.08 화요일" */
    label: string;
    disabled?: boolean;
};

export type DateSelectionItemsOptions = {
    /** 선택된 날짜. 미지정 시 `minDate`, 그것도 없으면 오늘(서울 기준)을 사용합니다. */
    selectedDate?: SeoulDateInput;
    /** 선택 가능한 최소 날짜. 기본은 제한 없음입니다. */
    minDate?: SeoulDateInput;
    /** 렌더할 날짜 개수. 기본값 7 */
    itemCount?: number;
    /** 선택된 날짜 앞에 두고 싶은 아이템 수. 기본값은 가운데에 가깝게 배치합니다. */
    selectedDateOffset?: number;
    /** `minDate` 이전 날짜도 먼저 보이게 할지 여부. 기본값 true */
    showDisabledBeforeMinDate?: boolean;
};

function formatSeoulIsoDate(asOf: Date): string {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(asOf);
}

function resolveDateInput(input: SeoulDateInput): Date {
    if (input instanceof Date) return input;
    if (/^\d{4}-\d{2}-\d{2}$/.test(input)) {
        return new Date(`${input}T00:00:00+09:00`);
    }
    return new Date(input);
}

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
}

function createWeekDateSelectionItem(date: Date, disabled = false): WeekDateSelectionItem {
    const isoDate = formatSeoulIsoDate(date);
    const [, month, day] = isoDate.split("-");
    const dayText = new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Seoul",
        weekday: "long",
    }).format(date);
    const dateText = `${month}.${day}`;

    return {
        value: isoDate,
        isoDate,
        dateText,
        dayText,
        label: `${dateText} ${dayText}`,
        disabled,
    };
}

/**
 * 인자 시각이 속한 날의 서울 자정(00:00 KST)을 나타내는 Date입니다.
 * SSR과 클라이언트에서 동일한 달력 날짜를 쓰기 위해 Intl(Asia/Seoul)로 날짜를 구한 뒤 ISO 오프셋으로 고정합니다.
 */
export function startOfSeoulDay(asOf: Date = new Date()): Date {
    const ymd = formatSeoulIsoDate(asOf);
    return new Date(`${ymd}T00:00:00+09:00`);
}

/**
 * `YYYY-MM-DD` 문자열(서울 달력) → 해당 일의 00:00 KST `Date`.
 * 잘못된 값이면 오늘(서울) 자정과 동일하게 처리합니다.
 */
export function parseSeoulIsoDateToDate(ymd: string): Date {
    const fallback = startOfSeoulDay(new Date());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return fallback;
    const d = new Date(`${ymd}T00:00:00+09:00`);
    return Number.isNaN(d.getTime()) ? fallback : d;
}

export function getSeoulIsoDate(asOf: SeoulDateInput = new Date()): string {
    return formatSeoulIsoDate(resolveDateInput(asOf));
}

/** 서울 달력 `YYYY-MM-DD`에 `delta`일을 더한 날짜의 `YYYY-MM-DD` */
export function addSeoulIsoCalendarDays(ymd: string, delta: number): string {
    return getSeoulIsoDate(addDays(parseSeoulIsoDateToDate(ymd), delta));
}

/**
 * 선택된 날짜를 기준으로 현재 보고 있는 날짜 창을 만듭니다.
 * `minDate`가 있어도 기본적으로 앞 날짜를 먼저 보여주고, 그 날짜들은 disabled 처리합니다.
 */
export function getDateSelectionItems({
    selectedDate,
    minDate,
    itemCount = 7,
    selectedDateOffset,
    showDisabledBeforeMinDate = true,
}: DateSelectionItemsOptions = {}): WeekDateSelectionItem[] {
    const safeItemCount = Math.max(1, Math.floor(itemCount));
    const selected = startOfSeoulDay(resolveDateInput(selectedDate ?? minDate ?? new Date()));
    const min = minDate ? startOfSeoulDay(resolveDateInput(minDate)) : undefined;
    const leadingDays = clamp(
        selectedDateOffset ?? Math.floor(safeItemCount / 2),
        0,
        safeItemCount - 1,
    );
    const unclampedStart = addDays(selected, -leadingDays);
    const start =
        !showDisabledBeforeMinDate && min && differenceInCalendarDays(unclampedStart, min) < 0
            ? min
            : unclampedStart;

    return Array.from({ length: safeItemCount }, (_, index) => {
        const date = addDays(start, index);
        const disabled = min ? differenceInCalendarDays(date, min) < 0 : false;
        return createWeekDateSelectionItem(date, disabled);
    });
}

/** 검색 결과용 날짜 선택 아이템(7일) — 표시는 모두 Asia/Seoul 기준 */
export function getWeekDateSelectionItems(asOf: Date = new Date()): WeekDateSelectionItem[] {
    return getDateSelectionItems({
        selectedDate: asOf,
        minDate: asOf,
        itemCount: 7,
        selectedDateOffset: 0,
    });
}
