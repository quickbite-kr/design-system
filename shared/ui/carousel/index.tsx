"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { EmblaOptionsType, EmblaPluginType, EmblaCarouselType } from "embla-carousel";
import {
    Carousel as ShadcnCarousel,
    CarouselContent,
    CarouselItem,
    useCarousel,
} from "@shared/ui/shadcn/carousel";
import { Button } from "@shared/ui/button";
import { cn } from "@shared/lib";

export type { CarouselApi } from "@shared/ui/shadcn/carousel";
export { CarouselContent, CarouselItem, useCarousel };

/**
 * 선언 파일에서 embla-carousel 내부 deep path 참조를 피하기 위해
 * 패키지 루트가 export하는 타입으로 명시 정의.
 */
export type CarouselProps = React.HTMLAttributes<HTMLDivElement> & {
    opts?: EmblaOptionsType;
    plugins?: EmblaPluginType[];
    orientation?: "horizontal" | "vertical";
    setApi?: (api: EmblaCarouselType) => void;
};

/**
 * group/carousel 컨텍스트를 추가해 자식 Prev/Next 버튼이 hover 시 노출되도록 함.
 * 기본 `loop: true` — 끝 ↔ 처음을 무한 순환. 끄려면 `opts={{ loop: false }}`.
 */
export const Carousel: React.ForwardRefExoticComponent<
    CarouselProps & React.RefAttributes<HTMLDivElement>
> = React.forwardRef<HTMLDivElement, CarouselProps>(
    ({ className, opts, ...props }, ref) => (
        <ShadcnCarousel
            ref={ref}
            opts={{ loop: true, ...opts }}
            className={cn("group/carousel", className)}
            {...(props as React.ComponentProps<typeof ShadcnCarousel>)}
        />
    ),
);
Carousel.displayName = "Carousel";

const EDGE_BUTTON_BASE = cn(
    "absolute top-1/2 z-10 -translate-y-1/2",
    "flex h-9 w-9 items-center justify-center rounded-full p-0",
    "border-0 bg-ds-white/90 shadow-md hover:bg-ds-white",
    "opacity-0 transition-[opacity,background-color] duration-200",
    "group-hover/carousel:opacity-100 focus-visible:opacity-100",
    "disabled:opacity-0",
);

export type CarouselEdgeButtonProps = Omit<
    React.ComponentProps<typeof Button>,
    "shape" | "tone" | "size" | "asChild" | "leftIcon" | "rightIcon"
>;

/** 좌측 가장자리에 걸친 이전 버튼 — Carousel hover 시 노출 */
export const CarouselPrevious = React.forwardRef<HTMLButtonElement, CarouselEdgeButtonProps>(
    ({ className, "aria-label": ariaLabel, onClick, ...props }, ref) => {
        const { scrollPrev, canScrollPrev } = useCarousel();
        return (
            <Button
                ref={ref}
                type="button"
                shape="plain"
                size="unstyled"
                aria-label={ariaLabel ?? "이전"}
                disabled={!canScrollPrev}
                onClick={(e) => {
                    scrollPrev();
                    onClick?.(e);
                }}
                className={cn(EDGE_BUTTON_BASE, "left-0 -translate-x-1/2", className)}
                {...props}
            >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden />
            </Button>
        );
    },
);
CarouselPrevious.displayName = "CarouselPrevious";

/** 우측 가장자리에 걸친 다음 버튼 — Carousel hover 시 노출 */
export const CarouselNext = React.forwardRef<HTMLButtonElement, CarouselEdgeButtonProps>(
    ({ className, "aria-label": ariaLabel, onClick, ...props }, ref) => {
        const { scrollNext, canScrollNext } = useCarousel();
        return (
            <Button
                ref={ref}
                type="button"
                shape="plain"
                size="unstyled"
                aria-label={ariaLabel ?? "다음"}
                disabled={!canScrollNext}
                onClick={(e) => {
                    scrollNext();
                    onClick?.(e);
                }}
                className={cn(EDGE_BUTTON_BASE, "right-0 translate-x-1/2", className)}
                {...props}
            >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden />
            </Button>
        );
    },
);
CarouselNext.displayName = "CarouselNext";

type CarouselDotsTone = "light" | "dark";

type CarouselDotsProps = {
    /** 슬라이드 개수 */
    slideCount: number;
    /** 위치·레이아웃용 (예: absolute bottom-3 left-0 right-0) */
    className?: string;
    /** tablist aria-label */
    ariaLabel?: string;
    /**
     * 배경에 따른 톤
     * - `light`: 어두운 배경/이미지 위 — 비활성 점이 흰색 반투명
     * - `dark`: 밝은 배경 위 — 비활성 점이 muted gray
     */
    tone?: CarouselDotsTone;
};

const DOT_CLASSES_BY_TONE: Record<CarouselDotsTone, { active: string; inactive: string }> = {
    light: { active: "bg-ds-primary", inactive: "bg-ds-white/80" },
    dark: { active: "bg-ds-primary", inactive: "bg-ds-text-muted/40" },
};

/** 캐러셀과 함께 사용하는 도트 인디케이터. Carousel 내부에 두고 slideCount만 넘기면 현재 슬라이드와 연동됨 */
export function CarouselDots({
    slideCount,
    className,
    ariaLabel = "캐러셀",
    tone = "light",
}: CarouselDotsProps) {
    const { api } = useCarousel();
    const [current, setCurrent] = React.useState(0);

    React.useEffect(() => {
        if (!api) return;
        setCurrent(api.selectedScrollSnap());
        const onSelect = () => setCurrent(api.selectedScrollSnap());
        api.on("select", onSelect);
        return () => {
            api.off("select", onSelect);
        };
    }, [api]);

    if (slideCount <= 1) return null;

    const { active, inactive } = DOT_CLASSES_BY_TONE[tone];

    return (
        <div
            className={cn("flex justify-center gap-1.5", className)}
            role="tablist"
            aria-label={ariaLabel}
        >
            {Array.from({ length: slideCount }, (_, i) => (
                <button
                    key={i}
                    type="button"
                    onClick={() => api?.scrollTo(i)}
                    aria-selected={current === i}
                    aria-label={`${i + 1}번째`}
                    className={cn(
                        "h-1.5 w-1.5 shrink-0 rounded-full transition-colors",
                        current === i ? active : inactive,
                    )}
                />
            ))}
        </div>
    );
}
CarouselDots.displayName = "CarouselDots";
