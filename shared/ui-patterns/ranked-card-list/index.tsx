"use client";

import * as React from "react";
import Image, { type ImageProps as NextImageProps } from "next/image";

import { cn } from "@shared/lib";
import { SimplePagination } from "@shared/ui/simple-pagination";
import { Typography } from "@shared/ui/typography";

const DEFAULT_IMAGE_SIZES = "(max-width: 1279px) 138px, 20vw";
const ITEM_MIN_WIDTH = "min-w-[138px]";

export type RankedCardListItem = {
    id: string;
    rank: number | string;
    title: React.ReactNode;
    subtitle?: React.ReactNode;
} & (
    | {
          imageSrc: NextImageProps["src"];
          imageAlt: string;
          imageNode?: never;
      }
    | {
          imageNode: React.ReactNode;
          imageSrc?: never;
          imageAlt?: never;
      }
);

export type RankedCardListProps = {
    items: RankedCardListItem[];
    imageSizes?: string;
    currentPage?: number;
    totalPages?: number;
    onPageChange?: (page: number) => void;
    showPagination?: boolean;
    prevAriaLabel?: string;
    nextAriaLabel?: string;
    className?: string;
    listClassName?: string;
};

function formatRankLabel(rank: number | string) {
    return String(rank).replace(/\s*위$/, "");
}

export function RankedCardList({
    items,
    imageSizes = DEFAULT_IMAGE_SIZES,
    currentPage = 1,
    totalPages = 1,
    onPageChange,
    showPagination = false,
    prevAriaLabel,
    nextAriaLabel,
    className,
    listClassName,
}: RankedCardListProps) {
    return (
        <div className={cn("flex flex-col gap-4", className)}>
            <ul
                className={cn(
                    "flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-6 lg:overflow-visible lg:pb-0",
                    listClassName,
                )}
            >
                {items.map((item) => (
                    <li key={item.id} className={cn(ITEM_MIN_WIDTH, "lg:min-w-0")}>
                        <article className="overflow-hidden rounded-ds-lg">
                            <div className="relative aspect-square overflow-hidden rounded-ds-lg bg-ds-bg-card">
                                {"imageNode" in item ? (
                                    item.imageNode
                                ) : (
                                    <Image
                                        src={item.imageSrc}
                                        alt={item.imageAlt}
                                        fill
                                        className="object-contain"
                                        sizes={imageSizes}
                                    />
                                )}
                                <Typography
                                    as="span"
                                    variant="label-lg"
                                    tone="white"
                                    className="absolute left-2 top-0 z-10 inline-flex h-7 min-w-6.5 items-start justify-center bg-ds-primary/80 px-2.5 pt-1.5 leading-none [clip-path:polygon(0_0,100%_0,100%_100%,50%_80%,0_100%)]"
                                >
                                    {formatRankLabel(item.rank)}
                                </Typography>
                            </div>
                            <div className="flex flex-col gap-0.5 py-2">
                                <Typography
                                    as="p"
                                    variant="label-lg-bold"
                                    tone="ds-primary"
                                    className="min-w-0 flex-1 truncate"
                                >
                                    {item.title}
                                </Typography>
                                {item.subtitle ? (
                                    <Typography
                                        as="p"
                                        variant="label-md-muted"
                                        tone="ds-secondary"
                                    >
                                        {item.subtitle}
                                    </Typography>
                                ) : null}
                            </div>
                        </article>
                    </li>
                ))}
            </ul>
            {showPagination ? (
                <SimplePagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={onPageChange}
                    prevAriaLabel={prevAriaLabel}
                    nextAriaLabel={nextAriaLabel}
                />
            ) : null}
        </div>
    );
}
