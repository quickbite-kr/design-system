"use client";

import * as React from "react";
import { Button, type ButtonProps } from "@shared/ui/button";
import { Chip, type ChipProps } from "@shared/ui/chip";
import { Separator } from "@shared/ui/shadcn";
import { Typography } from "@shared/ui/typography";
import { cn } from "@shared/lib";

export type SearchStickyHeaderRootProps = React.HTMLAttributes<HTMLElement>;

export const SearchStickyHeaderRoot = React.forwardRef<HTMLElement, SearchStickyHeaderRootProps>(
    ({ className, children, ...props }, ref) => (
        <header
            ref={ref}
            className={cn(
                "sticky top-0 z-40 w-full bg-background shadow-[0_1px_0_0_var(--border)]",
                className,
            )}
            {...props}
        >
            {children}
        </header>
    ),
);
SearchStickyHeaderRoot.displayName = "SearchStickyHeaderRoot";

export type SearchStickyHeaderContainerProps = React.HTMLAttributes<HTMLDivElement>;

export const SearchStickyHeaderContainer = React.forwardRef<
    HTMLDivElement,
    SearchStickyHeaderContainerProps
>(({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col px-4 py-3", className)} {...props}>
        {children}
    </div>
));
SearchStickyHeaderContainer.displayName = "SearchStickyHeaderContainer";

export type SearchStickyHeaderTopRowProps = React.HTMLAttributes<HTMLDivElement>;

export const SearchStickyHeaderTopRow = React.forwardRef<
    HTMLDivElement,
    SearchStickyHeaderTopRowProps
>(({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn("flex items-center gap-2", className)} {...props}>
        {children}
    </div>
));
SearchStickyHeaderTopRow.displayName = "SearchStickyHeaderTopRow";

export type SearchStickyHeaderFilterTriggerProps = Omit<ButtonProps, "size" | "shape" | "tone">;

export const SearchStickyHeaderFilterTrigger = React.forwardRef<
    HTMLButtonElement,
    SearchStickyHeaderFilterTriggerProps
>(({ className, children, ...props }, ref) => (
    <Button
        ref={ref}
        shape="soft"
        tone="neutral"
        size="tab-32"
        className={cn("shrink-0 gap-1", className)}
        {...props}
    >
        {children}
    </Button>
));
SearchStickyHeaderFilterTrigger.displayName = "SearchStickyHeaderFilterTrigger";

export type SearchStickyHeaderDateTriggerProps = Omit<ButtonProps, "size" | "shape">;

export const SearchStickyHeaderDateTrigger = React.forwardRef<
    HTMLButtonElement,
    SearchStickyHeaderDateTriggerProps
>(({ className, children, ...props }, ref) => (
    <Button
        ref={ref}
        shape="soft"
        size="tab-32"
        className={cn("min-w-0 flex-1 justify-center gap-2", className)}
        {...props}
    >
        {children}
    </Button>
));
SearchStickyHeaderDateTrigger.displayName = "SearchStickyHeaderDateTrigger";

export type SearchStickyHeaderBottomRowProps = React.HTMLAttributes<HTMLDivElement>;

export const SearchStickyHeaderBottomRow = React.forwardRef<
    HTMLDivElement,
    SearchStickyHeaderBottomRowProps
>(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("mt-2.5 flex h-8 items-center gap-2 overflow-hidden", className)}
        {...props}
    >
        {children}
    </div>
));
SearchStickyHeaderBottomRow.displayName = "SearchStickyHeaderBottomRow";

export type SearchStickyHeaderDividerProps = React.ComponentProps<typeof Separator>;

export const SearchStickyHeaderDivider = React.forwardRef<
    React.ElementRef<typeof Separator>,
    SearchStickyHeaderDividerProps
>(({ className, ...props }, ref) => (
    <Separator
        ref={ref}
        orientation="vertical"
        className={cn("h-8 bg-border/60", className)}
        {...props}
    />
));
SearchStickyHeaderDivider.displayName = "SearchStickyHeaderDivider";

export type SearchStickyHeaderChipScrollerProps = React.HTMLAttributes<HTMLDivElement>;

export const SearchStickyHeaderChipScroller = React.forwardRef<
    HTMLDivElement,
    SearchStickyHeaderChipScrollerProps
>(({ className, children, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            className,
        )}
        {...props}
    >
        {children}
    </div>
));
SearchStickyHeaderChipScroller.displayName = "SearchStickyHeaderChipScroller";

export type SearchStickyHeaderChipProps = Omit<ChipProps, "size">;

export const SearchStickyHeaderChip = React.forwardRef<
    React.ElementRef<typeof Chip>,
    SearchStickyHeaderChipProps
>(({ className, children, ...props }, ref) => (
    <Chip
        ref={ref}
        type="button"
        size="md"
        className={cn("shrink-0 gap-1 px-2.5", className)}
        {...props}
    >
        <Typography as="span" variant="label-lg-regular" tone="ds-tertiary">
            {children}
        </Typography>
    </Chip>
));
SearchStickyHeaderChip.displayName = "SearchStickyHeaderChip";

/** 검색 결과 상단 sticky header 컴파운드 */
export const SearchStickyHeader = {
    Root: SearchStickyHeaderRoot,
    Container: SearchStickyHeaderContainer,
    TopRow: SearchStickyHeaderTopRow,
    FilterTrigger: SearchStickyHeaderFilterTrigger,
    DateTrigger: SearchStickyHeaderDateTrigger,
    BottomRow: SearchStickyHeaderBottomRow,
    Divider: SearchStickyHeaderDivider,
    ChipScroller: SearchStickyHeaderChipScroller,
    Chip: SearchStickyHeaderChip,
} as const;
