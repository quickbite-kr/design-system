"use client";

import type { HTMLAttributes } from "react";

import { cn } from "@shared/lib";
import { Typography } from "@shared/ui/typography";

type PriceDisplayLayout = "row" | "column";

type PriceDisplayProps = HTMLAttributes<HTMLDivElement> & {
    /** 가격 레이아웃: row(가로), column(세로) */
    layout?: PriceDisplayLayout;
};

function PriceDisplayRoot({ layout = "row", className, children, ...props }: PriceDisplayProps) {
    const isRow = layout === "row";
    return (
        <div
            className={cn(
                "flex shrink-0 leading-none",
                isRow ? "flex-row flex-wrap gap-2" : "flex-col gap-0.5 items-end",
                className,
            )}
            {...props}
        >
            {children}
        </div>
    );
}

type PriceDisplayOriginalProps = HTMLAttributes<HTMLSpanElement>;

function PriceDisplayOriginal({ className, children, ...props }: PriceDisplayOriginalProps) {
    return (
        <Typography
            as="span"
            variant="label-md-muted"
            tone="ds-muted"
            className={cn("leading-none line-through", className)}
            {...props}
        >
            {children}
        </Typography>
    );
}

type PriceDisplayDiscountedProps = HTMLAttributes<HTMLSpanElement>;

function PriceDisplayDiscounted({ className, children, ...props }: PriceDisplayDiscountedProps) {
    return (
        <Typography
            as="span"
            variant="title-lg"
            tone="ds-primary"
            className={cn("leading-none", className)}
            {...props}
        >
            {children}
        </Typography>
    );
}

export const PriceDisplay = Object.assign(PriceDisplayRoot, {
    Original: PriceDisplayOriginal,
    Discounted: PriceDisplayDiscounted,
});
