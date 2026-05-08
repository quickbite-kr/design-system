"use client";

import * as React from "react";
import { Search } from "lucide-react";
import {
    Dialog,
    DialogContentFullscreen,
    DialogFullscreenHeader,
    DialogScrollBody,
} from "@shared/ui/dialog";
import { Input } from "@shared/ui/input";
import { Typography } from "@shared/ui/typography";
import { cn } from "@shared/lib";

export type FilterDialogRootProps = React.ComponentProps<typeof Dialog>;

export function FilterDialogRoot({ children, ...props }: FilterDialogRootProps) {
    return <Dialog {...props}>{children}</Dialog>;
}

export type FilterDialogContentProps = React.ComponentPropsWithoutRef<
    typeof DialogContentFullscreen
>;

export const FilterDialogContent = React.forwardRef<
    React.ElementRef<typeof DialogContentFullscreen>,
    FilterDialogContentProps
>(({ className, ...props }, ref) => (
    <DialogContentFullscreen
        ref={ref}
        className={cn("flex flex-col overflow-hidden p-0 md:max-w-[640px]", className)}
        {...props}
    />
));
FilterDialogContent.displayName = "FilterDialogContent";

export type FilterDialogHeaderProps = React.ComponentPropsWithoutRef<typeof DialogFullscreenHeader>;

export const FilterDialogHeader = React.forwardRef<HTMLElement, FilterDialogHeaderProps>(
    ({ className, ...props }, ref) => (
        <DialogFullscreenHeader ref={ref} className={className} {...props} />
    ),
);
FilterDialogHeader.displayName = "FilterDialogHeader";

export type FilterDialogBodyProps = React.ComponentPropsWithoutRef<typeof DialogScrollBody>;

export const FilterDialogBody = React.forwardRef<HTMLDivElement, FilterDialogBodyProps>(
    ({ className, ...props }, ref) => (
        <DialogScrollBody
            ref={ref}
            className={cn("min-h-0 flex-1 overflow-y-auto bg-background", className)}
            {...props}
        />
    ),
);
FilterDialogBody.displayName = "FilterDialogBody";

export type FilterDialogPanelProps = React.HTMLAttributes<HTMLElement>;

export const FilterDialogPanel = React.forwardRef<HTMLElement, FilterDialogPanelProps>(
    ({ className, ...props }, ref) => (
        <aside
            ref={ref}
            className={cn(
                "isolate flex h-[90vh] max-h-[90vh] w-[380px] lg:w-[440px] flex-col overflow-hidden rounded-l-none rounded-r-xl border border-border bg-background shadow-lg [transform:translateZ(0)]",
                className,
            )}
            {...props}
        />
    ),
);
FilterDialogPanel.displayName = "FilterDialogPanel";

export type FilterDialogFooterProps = React.HTMLAttributes<HTMLDivElement>;

export const FilterDialogFooter = React.forwardRef<HTMLDivElement, FilterDialogFooterProps>(
    ({ className, ...props }, ref) => (
        <div
            ref={ref}
            className={cn(
                "relative z-20 shrink-0 border-t border-border bg-background px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+12px)]",
                className,
            )}
            {...props}
        />
    ),
);
FilterDialogFooter.displayName = "FilterDialogFooter";

export type FilterDialogSearchBarProps = {
    value: string;
    onValueChange: (value: string) => void;
    placeholder?: string;
    label?: React.ReactNode;
    className?: string;
    inputClassName?: string;
    labelClassName?: string;
    icon?: React.ReactNode;
};

export function FilterDialogSearchBar({
    value,
    onValueChange,
    placeholder,
    label = "검색",
    className,
    inputClassName,
    labelClassName,
    icon,
}: FilterDialogSearchBarProps) {
    return (
        <section
            className={cn(
                "flex w-full items-center gap-3 border-b border-border px-4 py-1.5",
                className,
            )}
        >
            {label ? (
                <Typography variant="body-sm-regular" tone="ds-secondary" className={labelClassName}>
                    {label}
                </Typography>
            ) : null}
            <div className="relative flex-1">
                {icon ?? (
                    <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                        strokeWidth={1}
                        aria-hidden
                    />
                )}
                <Input
                    value={value}
                    size="sm"
                    onChange={(event) => onValueChange(event.target.value)}
                    clearable
                    className={cn("flex-1 pl-10", inputClassName)}
                    placeholder={placeholder}
                />
            </div>
        </section>
    );
}

/** 필터 다이얼로그 컴파운드: Root / Content / Header / Body / Panel / Footer / SearchBar */
export const FilterDialog = {
    Root: FilterDialogRoot,
    Content: FilterDialogContent,
    Header: FilterDialogHeader,
    Body: FilterDialogBody,
    Panel: FilterDialogPanel,
    Footer: FilterDialogFooter,
    SearchBar: FilterDialogSearchBar,
} as const;
