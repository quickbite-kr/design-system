"use client";

import * as React from "react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@shared/lib";
import { Button } from "@shared/ui/button";

export type SelectionRailItem = {
    value: string;
    label: React.ReactNode;
    ariaLabel?: string;
    disabled?: boolean;
};

export type SelectionRailProps = React.HTMLAttributes<HTMLDivElement> & {
    items: SelectionRailItem[];
    defaultValue?: string;
    value?: string;
    onValueChange?: (value: string) => void;
    prevButtonLabel?: string;
    nextButtonLabel?: string;
    loadingAriaLabel?: string;
    /** radiogroup의 aria-label. 그룹 전체가 어떤 의도인지 SR에 알리는 데 사용. */
    groupAriaLabel?: string;
    itemClassName?: string;
};

function centerActiveItem(container: HTMLElement, behavior: ScrollBehavior) {
    const active = container.querySelector<HTMLElement>(
        '[data-slot="selection-rail-item"][data-state="active"]',
    );
    if (!active) return;

    const containerRect = container.getBoundingClientRect();
    const activeRect = active.getBoundingClientRect();
    const delta =
        activeRect.left + activeRect.width / 2 - (containerRect.left + containerRect.width / 2);

    container.scrollTo({
        left: container.scrollLeft + delta,
        behavior,
    });
}

/** 레이아웃 반영 이후에 스크롤을 실행해 선택 이동 애니메이션이 안정적으로 보이게 한다. */
function runAfterLayout(fn: () => void) {
    requestAnimationFrame(() => {
        requestAnimationFrame(fn);
    });
}

function findAdjacentEnabledIndex(
    items: SelectionRailItem[],
    startIndex: number,
    direction: -1 | 1,
): number {
    let nextIndex = startIndex + direction;

    while (nextIndex >= 0 && nextIndex < items.length) {
        if (!items[nextIndex]?.disabled) return nextIndex;
        nextIndex += direction;
    }

    return -1;
}

export const SelectionRail = React.forwardRef<HTMLDivElement, SelectionRailProps>(
    function SelectionRail(
        {
            items,
            defaultValue,
            value: valueProp,
            onValueChange,
            prevButtonLabel = "이전 항목",
            nextButtonLabel = "다음 항목",
            loadingAriaLabel = "선택 항목 준비 중",
            groupAriaLabel = "선택 항목",
            className,
            itemClassName,
            ...rest
        },
        ref,
    ) {
        const [uncontrolledValue, setUncontrolledValue] = useState(
            () => defaultValue ?? items.find((item) => !item.disabled)?.value ?? "",
        );
        const scrollContainerRef = useRef<HTMLDivElement>(null);
        const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
        const didInitialCenterRef = useRef(false);
        const prevSelectedValueRef = useRef<string>("");

        const isControlled = valueProp !== undefined;
        const selectedValue = isControlled ? (valueProp ?? "") : uncontrolledValue;

        // items 갱신으로 현재 선택 값이 사라지면 fallback으로 보정한다.
        useEffect(() => {
            if (isControlled) return;
            setUncontrolledValue((prev) => {
                if (prev !== "" && items.some((item) => item.value === prev)) return prev;
                return defaultValue ?? items.find((item) => !item.disabled)?.value ?? "";
            });
        }, [defaultValue, items, isControlled]);

        const handleValueChange = useCallback(
            (nextValue: string) => {
                if (!isControlled) {
                    setUncontrolledValue(nextValue);
                }
                onValueChange?.(nextValue);
            },
            [isControlled, onValueChange],
        );

        useLayoutEffect(() => {
            const container = scrollContainerRef.current;
            if (!container || !items.length || !selectedValue) return;

            const center = (behavior: ScrollBehavior) => centerActiveItem(container, behavior);

            // 첫 페인트: 애니메이션 없이 위치만 맞춘다.
            if (!didInitialCenterRef.current) {
                center("auto");
                didInitialCenterRef.current = true;
                prevSelectedValueRef.current = selectedValue;
                return;
            }

            // items만 갱신되고 선택은 그대로 — 위치 보존을 위해 즉시 재정렬.
            if (prevSelectedValueRef.current === selectedValue) {
                center("auto");
                return;
            }

            prevSelectedValueRef.current = selectedValue;
            runAfterLayout(() => {
                center("smooth");
            });
        }, [items, selectedValue]);

        const selectedIndex = items.findIndex((item) => item.value === selectedValue);
        const prevIndex = findAdjacentEnabledIndex(items, selectedIndex, -1);
        const nextIndex = findAdjacentEnabledIndex(items, selectedIndex, 1);
        const canGoPrev = prevIndex >= 0;
        const canGoNext = nextIndex >= 0;

        // ARIA roving tabindex: 선택된 enabled 라디오 1개만 tabIndex=0,
        // 선택이 없으면 첫 enabled 라디오에 fallback.
        const isSelectedEnabled =
            selectedIndex >= 0 && !items[selectedIndex]?.disabled;
        const focusableIndex = isSelectedEnabled
            ? selectedIndex
            : items.findIndex((item) => !item.disabled);

        const handleItemKeyDown = useCallback(
            (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
                if (!items.length) return;

                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                    event.preventDefault();

                    const direction = event.key === "ArrowLeft" ? -1 : 1;
                    const nextItemIndex = findAdjacentEnabledIndex(items, index, direction);
                    if (nextItemIndex < 0) return;

                    const nextItem = items[nextItemIndex];
                    if (!nextItem) return;

                    handleValueChange(nextItem.value);
                    itemRefs.current[nextItemIndex]?.focus();
                    return;
                }

                if (event.key === "Home" || event.key === "End") {
                    event.preventDefault();

                    const searchDirection = event.key === "Home" ? 1 : -1;
                    const startIndex = event.key === "Home" ? -1 : items.length;
                    const edgeIndex = findAdjacentEnabledIndex(items, startIndex, searchDirection);
                    if (edgeIndex < 0) return;

                    const edgeItem = items[edgeIndex];
                    if (!edgeItem) return;

                    handleValueChange(edgeItem.value);
                    itemRefs.current[edgeIndex]?.focus();
                }
            },
            [handleValueChange, items],
        );

        if (items.length === 0) {
            return (
                <div
                    {...rest}
                    ref={ref}
                    className={cn(
                        "relative flex h-12 w-full items-center justify-center rounded-md bg-muted/40",
                        className,
                    )}
                    role="status"
                    aria-busy="true"
                    aria-label={loadingAriaLabel}
                />
            );
        }

        return (
            <div
                {...rest}
                ref={ref}
                className={cn("relative flex items-center rounded-md", className)}
            >
                <Button
                    type="button"
                    shape="outline"
                    tone="neutral"
                    size="unstyled"
                    onClick={() => {
                        if (prevIndex < 0) return;
                        const prevItem = items[prevIndex];
                        if (!prevItem) return;
                        handleValueChange(prevItem.value);
                    }}
                    disabled={!canGoPrev}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    aria-label={prevButtonLabel}
                >
                    <ChevronLeft className="h-4 w-4" />
                </Button>

                <div className="flex min-w-0 flex-1 items-center justify-center">
                    <div
                        ref={scrollContainerRef}
                        role="radiogroup"
                        aria-label={groupAriaLabel}
                        className="flex max-w-full min-w-0 items-stretch overflow-x-auto overflow-y-hidden scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                    >
                        <div aria-hidden className="shrink-0 basis-1/2" />

                        {items.map((item, index) => {
                            const isSelected = item.value === selectedValue;

                            return (
                                <Button
                                    key={item.value}
                                    ref={(node) => {
                                        itemRefs.current[index] = node;
                                    }}
                                    type="button"
                                    shape="plain"
                                    size="unstyled"
                                    role="radio"
                                    aria-checked={isSelected}
                                    aria-disabled={item.disabled}
                                    aria-label={item.ariaLabel}
                                    tabIndex={index === focusableIndex ? 0 : -1}
                                    disabled={item.disabled}
                                    data-slot="selection-rail-item"
                                    data-state={isSelected ? "active" : "inactive"}
                                    onClick={() => handleValueChange(item.value)}
                                    onKeyDown={(event) => handleItemKeyDown(event, index)}
                                    className={cn(
                                        "shrink-0 rounded-full px-8 py-3 text-sm font-semibold leading-tight text-ds-text-tertiary transition-colors data-[state=active]:bg-ds-bg-card data-[state=active]:font-bold data-[state=active]:text-primary hover:text-foreground focus-visible:text-foreground",
                                        itemClassName,
                                    )}
                                >
                                    {item.label}
                                </Button>
                            );
                        })}

                        <div aria-hidden className="shrink-0 basis-1/2" />
                    </div>
                </div>

                <Button
                    type="button"
                    shape="outline"
                    tone="neutral"
                    size="unstyled"
                    onClick={() => {
                        if (nextIndex < 0) return;
                        const nextItem = items[nextIndex];
                        if (!nextItem) return;
                        handleValueChange(nextItem.value);
                    }}
                    disabled={!canGoNext}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    aria-label={nextButtonLabel}
                >
                    <ChevronRight className="h-4 w-4" />
                </Button>
            </div>
        );
    },
);
SelectionRail.displayName = "SelectionRail";
