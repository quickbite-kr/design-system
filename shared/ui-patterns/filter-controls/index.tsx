"use client";

import * as React from "react";
import { Checkbox } from "@shared/ui/checkbox";
import { Label } from "@shared/ui/label";
import { RadioGroup, Radio } from "@shared/ui/radio-group";
import { Slider } from "@shared/ui/slider";
import { Typography } from "@shared/ui/typography";
import { cn } from "@shared/lib";

export type FilterControlOption = {
    value: string;
    label: React.ReactNode;
    ariaLabel?: string;
    leading?: React.ReactNode;
    disabled?: boolean;
    id?: string;
};

export type FilterControlsRootProps = React.HTMLAttributes<HTMLDivElement>;

export function FilterControlsRoot({ className, children, ...props }: FilterControlsRootProps) {
    return (
        <div className={cn("space-y-3", className)} {...props}>
            {children}
        </div>
    );
}

export type FilterControlsCheckboxGridProps = {
    options: FilterControlOption[];
    selectedValues: string[];
    onCheckedChange: (value: string, checked: boolean) => void;
    idPrefix?: string;
    className?: string;
    optionClassName?: string;
    checkboxClassName?: string;
    labelClassName?: string;
    emptyFallback?: React.ReactNode;
};

export function FilterControlsCheckboxGrid({
    options,
    selectedValues,
    onCheckedChange,
    idPrefix = "filter-checkbox",
    className,
    optionClassName,
    checkboxClassName,
    labelClassName,
    emptyFallback = null,
}: FilterControlsCheckboxGridProps) {
    if (options.length === 0) return <>{emptyFallback}</>;

    return (
        <div className={cn("grid grid-cols-2 gap-x-6 gap-y-1", className)}>
            {options.map((option) => {
                const optionId = option.id ?? `${idPrefix}-${option.value}`;
                const checked = selectedValues.includes(option.value);

                return (
                    <Label
                        key={option.value}
                        htmlFor={optionId}
                        className={cn(
                            "flex min-h-6 cursor-pointer items-center gap-2 text-sm font-normal leading-6 text-foreground",
                            option.disabled && "cursor-not-allowed opacity-60",
                            optionClassName,
                        )}
                    >
                        <Checkbox
                            id={optionId}
                            checked={checked}
                            size="sm"
                            tone="dark"
                            disabled={option.disabled}
                            aria-label={option.ariaLabel}
                            className={cn("mt-[2px] border-neutral-400", checkboxClassName)}
                            onCheckedChange={(nextChecked) =>
                                onCheckedChange(option.value, nextChecked === true)
                            }
                        />
                        <span
                            className={cn(
                                "inline-flex items-start gap-1.5 whitespace-pre-line leading-normal",
                                labelClassName,
                            )}
                        >
                            {option.leading}
                            <span>{option.label}</span>
                        </span>
                    </Label>
                );
            })}
        </div>
    );
}

export type FilterControlsRadioGridProps = {
    options: FilterControlOption[];
    selectedValue?: string;
    onValueChange: (value: string) => void;
    idPrefix?: string;
    className?: string;
    optionClassName?: string;
    radioClassName?: string;
    labelClassName?: string;
    ariaLabel?: string;
    emptyFallback?: React.ReactNode;
};

export function FilterControlsRadioGrid({
    options,
    selectedValue = "",
    onValueChange,
    idPrefix = "filter-radio",
    className,
    optionClassName,
    radioClassName,
    labelClassName,
    ariaLabel,
    emptyFallback = null,
}: FilterControlsRadioGridProps) {
    if (options.length === 0) return <>{emptyFallback}</>;

    return (
        <RadioGroup
            value={selectedValue}
            onValueChange={onValueChange}
            className={cn("grid grid-cols-2 gap-x-6 gap-y-1", className)}
            aria-label={ariaLabel}
        >
            {options.map((option) => {
                const optionId = option.id ?? `${idPrefix}-${option.value}`;

                return (
                    <Label
                        key={option.value}
                        htmlFor={optionId}
                        className={cn(
                            "flex min-h-6 cursor-pointer items-start gap-2 text-sm font-normal leading-6 text-foreground",
                            option.disabled && "cursor-not-allowed opacity-60",
                            optionClassName,
                        )}
                    >
                        <Radio
                            id={optionId}
                            value={option.value}
                            disabled={option.disabled}
                            aria-label={option.ariaLabel}
                            className={cn("mt-[2px] border-neutral-400", radioClassName)}
                        />
                        <span className={cn("whitespace-pre-line", labelClassName)}>
                            {option.label}
                        </span>
                    </Label>
                );
            })}
        </RadioGroup>
    );
}

export type FilterControlsRangeProps = {
    title?: React.ReactNode;
    showTitle?: boolean;
    className?: string;
    min: number;
    max: number;
    step?: number;
    value: [number, number];
    onValueChange: (value: [number, number]) => void;
    ariaLabel?: string;
    formatValueTooltip?: (value: number) => string;
    minLabel?: React.ReactNode;
    maxLabel?: React.ReactNode;
    minStepsBetweenThumbs?: number;
};

export function FilterControlsRange({
    title,
    showTitle = true,
    className,
    min,
    max,
    step = 1,
    value,
    onValueChange,
    ariaLabel,
    formatValueTooltip,
    minLabel,
    maxLabel,
    minStepsBetweenThumbs,
}: FilterControlsRangeProps) {
    const safeStep = step > 0 ? step : 1;
    const resolvedMinStepsBetweenThumbs =
        minStepsBetweenThumbs ?? Math.max(1, Math.ceil(Math.max(1, safeStep) / safeStep));

    return (
        <div className={cn("space-y-3", className)}>
            {showTitle ? (
                <div className="flex items-center justify-between">
                    <Typography as="h4" variant="strong">
                        {title}
                    </Typography>
                </div>
            ) : null}

            <div className="px-1 py-1">
                <Slider
                    value={value}
                    min={min}
                    max={max}
                    step={safeStep}
                    withValueTooltip
                    valueTooltipMode="always"
                    tooltipSide="top"
                    tooltipPortalled={false}
                    formatValueTooltip={formatValueTooltip}
                    tooltipSideOffset={8}
                    minStepsBetweenThumbs={resolvedMinStepsBetweenThumbs}
                    onValueChange={(nextValues) => {
                        if (nextValues.length !== 2) return;
                        const [nextMin, nextMax] = nextValues;
                        onValueChange([nextMin, nextMax]);
                    }}
                    aria-label={ariaLabel}
                />
            </div>

            <div className="flex items-center justify-between text-xs text-foreground">
                <span>{minLabel ?? min}</span>
                <span>{maxLabel ?? max}</span>
            </div>
        </div>
    );
}

/** 필터 UI 컴파운드: CheckboxGrid / RadioGrid / Range */
export const FilterControls = {
    Root: FilterControlsRoot,
    CheckboxGrid: FilterControlsCheckboxGrid,
    RadioGrid: FilterControlsRadioGrid,
    Range: FilterControlsRange,
} as const;
