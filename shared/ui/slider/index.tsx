"use client";

import * as React from "react";
import { Slider as ShadcnSlider } from "@shared/ui/shadcn/slider";
import { Tooltip, type TooltipProps } from "@shared/ui/tooltip";
import { cn } from "@shared/lib";

type ShadcnSliderProps = React.ComponentPropsWithoutRef<typeof ShadcnSlider>;
type TooltipSide = NonNullable<TooltipProps["side"]>;

/** 항상 표시 모드일 때 툴팁이 다른 UI를 덮지 않도록, 슬라이더 본체에 미리 비울 공간. */
const RESERVE_CLASS_BY_SIDE: Record<TooltipSide, string | undefined> = {
    top: "pt-8",
    bottom: "pb-8",
    left: undefined,
    right: undefined,
};

export type SliderProps = Omit<ShadcnSliderProps, "renderThumb"> & {
    withValueTooltip?: boolean;
    valueTooltipMode?: "hover" | "always";
    tooltipSide?: TooltipProps["side"];
    tooltipSideOffset?: number;
    tooltipPortalled?: TooltipProps["portalled"];
    /** 툴팁 컨텐츠에 추가 적용할 className (기본 텍스트/패딩 위에 병합) */
    tooltipClassName?: string;
    formatValueTooltip?: (value: number, index: number) => React.ReactNode;
};

export const Slider = React.forwardRef<React.ElementRef<typeof ShadcnSlider>, SliderProps>(
    (
        {
            className,
            withValueTooltip = true,
            valueTooltipMode = "always",
            tooltipSide = "top",
            tooltipSideOffset = 8,
            tooltipPortalled = true,
            tooltipClassName,
            formatValueTooltip = (value) => String(value),
            ...props
        },
        ref,
    ) => {
        const shouldReserveTooltipSpace = withValueTooltip && valueTooltipMode === "always";
        const tooltipReserveClassName = shouldReserveTooltipSpace
            ? RESERVE_CLASS_BY_SIDE[tooltipSide]
            : undefined;

        return (
            <ShadcnSlider
                ref={ref}
                className={cn(
                    "focus-visible:ring-offset-2 **:[[role=slider]]:border-ds-primary **:[[role=slider]]:bg-ds-primary",
                    tooltipReserveClassName,
                    className,
                )}
                renderThumb={({ thumb, value, index }) =>
                    withValueTooltip ? (
                        <Tooltip
                            // 값은 thumb의 aria-valuenow로 이미 SR에 전달되므로
                            // 툴팁 컨텐츠는 시각 보조 표시로 보고 SR 트리에서 숨긴다.
                            content={
                                <span aria-hidden="true">{formatValueTooltip(value, index)}</span>
                            }
                            open={valueTooltipMode === "always" ? true : undefined}
                            side={tooltipSide}
                            sideOffset={tooltipSideOffset}
                            portalled={tooltipPortalled}
                            delayDuration={0}
                            contentClassName={cn(
                                "pointer-events-none rounded-[4px] px-2 py-1 text-[11px] leading-none",
                                // always 모드일 때 z-index를 강제로 띄운다:
                                //   portalled  → Dialog/Drawer(z-50) 위로 떠야 해서 z-60
                                //   비-portal → 부모 stacking 컨텍스트 안에서만 위로 z-10
                                valueTooltipMode === "always"
                                    ? tooltipPortalled
                                        ? "z-[60]"
                                        : "z-10"
                                    : undefined,
                                tooltipClassName,
                            )}
                        >
                            {thumb}
                        </Tooltip>
                    ) : (
                        thumb
                    )
                }
                {...props}
            />
        );
    },
);

Slider.displayName = "Slider";
