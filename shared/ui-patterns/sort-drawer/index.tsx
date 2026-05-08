"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { Drawer, DrawerContent, DrawerTitle } from "@shared/ui/drawer";
import { Label } from "@shared/ui/label";
import { RadioGroup, Radio } from "@shared/ui/radio-group";
import { Typography } from "@shared/ui/typography";
import {
    SearchStickyHeader,
    type SearchStickyHeaderChipProps,
} from "@shared/ui-patterns/search-sticky-header";
import { cn } from "@shared/lib";

export type SortDrawerRootProps = React.ComponentProps<typeof Drawer>;
export const SortDrawerRoot = Drawer;

export type SortDrawerTriggerChipProps = Omit<SearchStickyHeaderChipProps, "rightIcon"> & {
    withChevron?: boolean;
    chevronClassName?: string;
};

export function SortDrawerTriggerChip({
    className,
    children,
    withChevron = true,
    chevronClassName,
    ...props
}: SortDrawerTriggerChipProps) {
    return (
        <SearchStickyHeader.Chip
            className={cn("gap-0.5 px-2", className)}
            rightIcon={
                withChevron ? (
                    <ChevronDown
                        className={cn(
                            "h-3.5 w-3.5 shrink-0 text-ds-text-tertiary",
                            chevronClassName,
                        )}
                    />
                ) : undefined
            }
            {...props}
        >
            {children}
        </SearchStickyHeader.Chip>
    );
}

export type SortDrawerContentProps = React.ComponentPropsWithoutRef<typeof DrawerContent> & {
    title?: React.ReactNode;
    titleClassName?: string;
    hideTitle?: boolean;
};

export const SortDrawerContent = React.forwardRef<
    React.ElementRef<typeof DrawerContent>,
    SortDrawerContentProps
>(({ className, children, title = "정렬", titleClassName, hideTitle = false, ...props }, ref) => (
    <DrawerContent ref={ref} className={cn("pb-3", className)} {...props}>
        {hideTitle ? null : (
            <DrawerTitle className={cn("sr-only", titleClassName)}>{title}</DrawerTitle>
        )}
        {children}
    </DrawerContent>
));
SortDrawerContent.displayName = "SortDrawerContent";

export type SortDrawerOptionListProps = React.ComponentPropsWithoutRef<typeof RadioGroup>;

export function SortDrawerOptionList({ className, ...props }: SortDrawerOptionListProps) {
    return <RadioGroup className={cn("mt-3 flex flex-col", className)} {...props} />;
}

export type SortDrawerOptionItemProps = {
    optionId: string;
    value: string;
    label: React.ReactNode;
    ariaLabel?: string;
    className?: string;
    labelClassName?: string;
    radioClassName?: string;
};

export function SortDrawerOptionItem({
    optionId,
    value,
    label,
    ariaLabel,
    className,
    labelClassName,
    radioClassName,
}: SortDrawerOptionItemProps) {
    return (
        <div className={cn("flex items-center gap-3 border-b border-ds-border p-5", className)}>
            <Typography
                as={Label}
                htmlFor={optionId}
                variant="title-md-soft"
                tone="ds-primary"
                className={cn("flex-1 cursor-pointer", labelClassName)}
            >
                {label}
            </Typography>
            <Radio id={optionId} value={value} aria-label={ariaLabel} className={radioClassName} />
        </div>
    );
}

/** 정렬 드로어 컴파운드: Root / TriggerChip / Content / OptionList / OptionItem */
export const SortDrawer = {
    Root: SortDrawerRoot,
    TriggerChip: SortDrawerTriggerChip,
    Content: SortDrawerContent,
    OptionList: SortDrawerOptionList,
    OptionItem: SortDrawerOptionItem,
} as const;
