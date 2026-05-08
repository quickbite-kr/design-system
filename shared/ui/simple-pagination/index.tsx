"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@shared/lib";
import { Button } from "@shared/ui/button";
import { Typography } from "@shared/ui/typography";

export type SimplePaginationProps = Omit<React.HTMLAttributes<HTMLElement>, "onChange"> & {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    prevAriaLabel?: string;
    nextAriaLabel?: string;
    navAriaLabel?: string;
};

export const SimplePagination = React.forwardRef<HTMLElement, SimplePaginationProps>(
    function SimplePagination(
        {
            currentPage,
            totalPages,
            onPageChange,
            prevAriaLabel = "이전 페이지",
            nextAriaLabel = "다음 페이지",
            navAriaLabel = "페이지네이션",
            className,
            ...rest
        },
        ref,
    ) {
        if (totalPages <= 0) return null;

        const canPrev = currentPage > 1;
        const canNext = currentPage < totalPages;

        return (
            <nav
                {...rest}
                ref={ref}
                aria-label={navAriaLabel}
                className={cn("flex items-center justify-center gap-6", className)}
            >
                <Button
                    type="button"
                    shape="outline"
                    tone="neutral"
                    size="unstyled"
                    aria-label={prevAriaLabel}
                    className="flex h-10 w-20 items-center justify-center rounded-lg"
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={!canPrev}
                >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1} />
                </Button>
                <Typography as="span" variant="body-sm-bold" aria-live="polite" aria-atomic="true">
                    {currentPage} / {totalPages}
                </Typography>
                <Button
                    type="button"
                    shape="outline"
                    tone="neutral"
                    size="unstyled"
                    aria-label={nextAriaLabel}
                    className="flex h-10 w-20 items-center justify-center rounded-lg"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={!canNext}
                >
                    <ChevronRight className="h-5 w-5" strokeWidth={1} />
                </Button>
            </nav>
        );
    },
);
SimplePagination.displayName = "SimplePagination";
