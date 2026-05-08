"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@shared/lib";
import { Button } from "@shared/ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@shared/ui/carousel";

export type SquareImageCarouselImage = {
    src: string;
    alt: string;
};

const THUMB_SIZE_CLASS = {
    sm: "w-16",
    md: "w-20",
    lg: "w-24",
} as const;

export type SquareImageThumbSize = keyof typeof THUMB_SIZE_CLASS;

const defaultAltFallback = (idx: number) => `이미지 ${idx + 1}`;

function normalizeImages(
    images: readonly (string | SquareImageCarouselImage)[],
    altFallback: (idx: number) => string,
): SquareImageCarouselImage[] {
    return images.map((img, idx) => {
        if (typeof img === "string") {
            return { src: img, alt: altFallback(idx) };
        }
        return img;
    });
}

// ============================================================================
// SquareImageThumbnails — 가로 스크롤 썸네일 행 + 선택 표시 (tablist 패턴)
// ============================================================================

export type SquareImageThumbnailsProps = Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> & {
    images: readonly (string | SquareImageCarouselImage)[];
    selectedIndex?: number;
    defaultSelectedIndex?: number;
    onSelectedIndexChange?: (index: number) => void;
    /** images가 string 배열일 때 alt 기본값 생성 함수. */
    altFallback?: (idx: number) => string;
    thumbSize?: SquareImageThumbSize;
    /** tablist의 aria-label. */
    listAriaLabel?: string;
    /**
     * 각 tab이 제어하는 panel의 id 접두사. `${panelIdPrefix}-${idx}` 형태로
     * 외부 carousel 영역과 연결할 때 aria-controls에 사용.
     */
    panelIdPrefix?: string;
    /** 각 tab의 aria-label을 직접 지정. 미지정 시 image.alt 사용. */
    getThumbAriaLabel?: (idx: number, image: SquareImageCarouselImage) => string;
};

export const SquareImageThumbnails = React.forwardRef<HTMLDivElement, SquareImageThumbnailsProps>(
    function SquareImageThumbnails(
        {
            images,
            selectedIndex,
            defaultSelectedIndex,
            onSelectedIndexChange,
            altFallback = defaultAltFallback,
            thumbSize = "md",
            listAriaLabel = "이미지 선택",
            panelIdPrefix,
            getThumbAriaLabel,
            className,
            ...rest
        },
        ref,
    ) {
        const normalizedImages = React.useMemo(
            () => normalizeImages(images, altFallback),
            [images, altFallback],
        );
        const isControlled = selectedIndex != null;
        const [internalIndex, setInternalIndex] = React.useState(defaultSelectedIndex ?? 0);
        const resolvedIndex = isControlled ? selectedIndex : internalIndex;

        // 첫 렌더에서는 선택 링이 보이지 않게 — 사용자가 인터랙션할 때부터 표시한다.
        const [hasInteracted, setHasInteracted] = React.useState(false);
        const shouldShowSelected = isControlled || hasInteracted;

        const handleClick = (idx: number) => {
            setHasInteracted(true);
            if (!isControlled) setInternalIndex(idx);
            onSelectedIndexChange?.(idx);
        };

        if (normalizedImages.length === 0) return null;

        return (
            <div
                {...rest}
                ref={ref}
                role="tablist"
                aria-label={listAriaLabel}
                aria-orientation="horizontal"
                className={cn(
                    "flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                    className,
                )}
            >
                {normalizedImages.map((img, idx) => {
                    const isSelected = shouldShowSelected && idx === resolvedIndex;
                    // Roving tabindex: 선택된 tab만 tabIndex=0, 선택 없으면 첫 번째.
                    const isFocusable = isSelected || (!shouldShowSelected && idx === 0);

                    return (
                        <Button
                            key={`${img.src}-${idx}`}
                            type="button"
                            shape="plain"
                            size="unstyled"
                            role="tab"
                            aria-selected={isSelected}
                            aria-controls={panelIdPrefix ? `${panelIdPrefix}-${idx}` : undefined}
                            aria-label={getThumbAriaLabel?.(idx, img) ?? img.alt}
                            tabIndex={isFocusable ? 0 : -1}
                            className={cn("shrink-0 p-0", THUMB_SIZE_CLASS[thumbSize])}
                            onClick={() => handleClick(idx)}
                        >
                            <div
                                className={cn(
                                    "relative aspect-square overflow-hidden rounded-ds-lg bg-ds-bg-card",
                                    isSelected && "ring-2 ring-ds-primary/30",
                                )}
                            >
                                {/* tab의 aria-label이 이미지 의미를 전달하므로 inner img는 SR에 숨긴다. */}
                                <img
                                    src={img.src}
                                    alt=""
                                    aria-hidden="true"
                                    className="h-full w-full object-contain"
                                    loading="lazy"
                                />
                            </div>
                        </Button>
                    );
                })}
            </div>
        );
    },
);

// ============================================================================
// SquareImageCarousel — 페이지네이션 가능한 이미지 뷰어
// ============================================================================

export type SquareImageCarouselProps = React.HTMLAttributes<HTMLDivElement> & {
    images: readonly (string | SquareImageCarouselImage)[];
    index?: number;
    initialIndex?: number;
    onIndexChange?: (index: number) => void;
    altFallback?: (idx: number) => string;
    showCounter?: boolean;
    showArrows?: boolean;
};

export const SquareImageCarousel = React.forwardRef<HTMLDivElement, SquareImageCarouselProps>(
    function SquareImageCarousel(
        {
            images,
            index,
            initialIndex = 0,
            onIndexChange,
            altFallback = defaultAltFallback,
            showCounter = true,
            showArrows = true,
            className,
            ...rest
        },
        ref,
    ) {
        const normalizedImages = React.useMemo(
            () => normalizeImages(images, altFallback),
            [images, altFallback],
        );
        const isControlled = index != null;
        const [internalIndex, setInternalIndex] = React.useState(initialIndex);
        const resolvedIndex = isControlled ? index : internalIndex;
        const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(null);

        // 외부 index 변경 → 캐러셀 위치로 동기화.
        React.useEffect(() => {
            if (!carouselApi) return;
            carouselApi.scrollTo(resolvedIndex);
        }, [carouselApi, resolvedIndex]);

        // 캐러셀 swipe/arrow로 위치 변경 → 외부에 알림.
        // state 동일성으로 위 effect와의 무한 루프는 발생하지 않는다.
        React.useEffect(() => {
            if (!carouselApi) return;
            const handleSelect = () => {
                const nextIndex = carouselApi.selectedScrollSnap();
                if (!isControlled) setInternalIndex(nextIndex);
                onIndexChange?.(nextIndex);
            };
            carouselApi.on("select", handleSelect);
            handleSelect();
            return () => {
                carouselApi.off("select", handleSelect);
            };
        }, [carouselApi, isControlled, onIndexChange]);

        const slideCount = normalizedImages.length;
        if (slideCount === 0) return null;

        return (
            <div {...rest} ref={ref} className={cn("relative", className)}>
                <Carousel
                    className="w-full"
                    opts={{ align: "start", loop: false }}
                    setApi={setCarouselApi}
                >
                    <CarouselContent>
                        {normalizedImages.map((img, idx) => (
                            <CarouselItem key={`${img.src}-${idx}`}>
                                <div className="aspect-square w-full overflow-hidden rounded-ds-lg bg-ds-bg-card">
                                    {/* next/image 대신 img — object-contain으로 이미지 잘림 방지 */}
                                    <img
                                        src={img.src}
                                        alt={img.alt}
                                        className="h-full w-full object-contain"
                                        loading="lazy"
                                    />
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>

                    {showArrows && slideCount > 1 ? (
                        <>
                            <CarouselPrevious />
                            <CarouselNext />
                        </>
                    ) : null}

                    {showCounter ? (
                        <div className="pointer-events-none absolute bottom-2 left-0 right-0 flex justify-center">
                            <div className="rounded-full bg-ds-black/70 px-3 py-1 text-[0.6875rem] font-semibold text-ds-white">
                                {resolvedIndex + 1}/{slideCount}
                            </div>
                        </div>
                    ) : null}
                </Carousel>
            </div>
        );
    },
);

// ============================================================================
// SquareImageGallery — Thumbnails ↔ Carousel 토글이 통합된 갤러리.
// ============================================================================
//
// activeIndex가 null이면 썸네일 행을 렌더, 값이 있으면 해당 인덱스로 카메라셀 +
// 닫기(X) 버튼을 렌더. 썸네일 클릭 시 캐로셀로 진입, X 클릭 시 다시 썸네일로 복귀.

export type SquareImageGalleryProps = React.HTMLAttributes<HTMLDivElement> & {
    images: readonly (string | SquareImageCarouselImage)[];
    altFallback?: (idx: number) => string;
    /** 외부에서 활성 인덱스 제어 (controlled). null = 썸네일 모드. */
    activeIndex?: number | null;
    defaultActiveIndex?: number | null;
    onActiveIndexChange?: (index: number | null) => void;
    closeAriaLabel?: string;
    thumbSize?: SquareImageThumbSize;
    showCounter?: boolean;
    showArrows?: boolean;
};

export const SquareImageGallery = React.forwardRef<HTMLDivElement, SquareImageGalleryProps>(
    function SquareImageGallery(
        {
            images,
            altFallback = defaultAltFallback,
            activeIndex,
            defaultActiveIndex = null,
            onActiveIndexChange,
            closeAriaLabel = "닫기",
            thumbSize = "md",
            showCounter = true,
            showArrows = true,
            className,
            ...rest
        },
        ref,
    ) {
        const isControlled = activeIndex !== undefined;
        const [internalActive, setInternalActive] = React.useState<number | null>(
            defaultActiveIndex,
        );
        const resolvedActive = isControlled ? activeIndex : internalActive;

        const setActive = (next: number | null) => {
            if (!isControlled) setInternalActive(next);
            onActiveIndexChange?.(next);
        };

        return (
            <div {...rest} ref={ref} className={className}>
                {resolvedActive == null ? (
                    <SquareImageThumbnails
                        images={images}
                        altFallback={altFallback}
                        thumbSize={thumbSize}
                        onSelectedIndexChange={(idx) => setActive(idx)}
                    />
                ) : (
                    <div className="relative">
                        <SquareImageCarousel
                            images={images}
                            altFallback={altFallback}
                            index={resolvedActive}
                            onIndexChange={(idx) => setActive(idx)}
                            showCounter={showCounter}
                            showArrows={showArrows}
                        />
                        <Button
                            type="button"
                            shape="plain"
                            size="unstyled"
                            aria-label={closeAriaLabel}
                            onClick={() => setActive(null)}
                            className="absolute right-3 top-3 text-ds-text-primary"
                        >
                            <X className="h-5 w-5" strokeWidth={1} />
                        </Button>
                    </div>
                )}
            </div>
        );
    },
);
