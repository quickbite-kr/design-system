"use client";

import { useCallback, useMemo, useState } from "react";
import type * as React from "react";
import {
    getDateSelectionItems,
    getSeoulIsoDate,
    type DateSelectionItemsOptions,
} from "@shared/lib";
import { SelectionRail } from "@shared/ui/selection-rail";

type DateSelectionRailProps = Omit<
    React.ComponentProps<typeof SelectionRail>,
    "items" | "defaultValue" | "value" | "onValueChange"
> &
    DateSelectionItemsOptions & {
        defaultValue?: string;
        value?: string;
        onValueChange?: (value: string) => void;
    };

export function DateSelectionRail({
    defaultValue,
    value,
    onValueChange,
    minDate = new Date(),
    itemCount = 7,
    selectedDateOffset,
    ...props
}: DateSelectionRailProps) {
    const defaultSelectedValue = defaultValue ?? getSeoulIsoDate(minDate);
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultSelectedValue);

    const isControlled = value !== undefined;
    const selectedValue = isControlled ? (value ?? defaultSelectedValue) : uncontrolledValue;

    const items = useMemo(
        () =>
            getDateSelectionItems({
                selectedDate: selectedValue,
                minDate,
                itemCount,
                selectedDateOffset,
            }),
        [itemCount, minDate, selectedDateOffset, selectedValue],
    );

    const handleValueChange = useCallback(
        (nextValue: string) => {
            if (!isControlled) {
                setUncontrolledValue(nextValue);
            }
            onValueChange?.(nextValue);
        },
        [isControlled, onValueChange],
    );

    return (
        <SelectionRail
            {...props}
            items={items}
            value={selectedValue}
            onValueChange={handleValueChange}
        />
    );
}
