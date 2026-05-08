"use client";

import * as React from "react";
import {
    Tooltip as TooltipRoot,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
    TooltipProvider,
} from "@shared/ui/shadcn/tooltip";
import { cn } from "@shared/lib";

type TooltipContentProps = React.ComponentPropsWithoutRef<typeof TooltipContent>;
type TooltipSide = NonNullable<TooltipContentProps["side"]>;

/** side = 툴팁 위치. 밑변(border)을 콘텐츠 가장자리에 딱 붙임 (bottom: -5px = 삼각형 중심이 아래로 5px) */
const arrowStyles: Record<TooltipSide, { position: string; border: string }> = {
    top: {
        position: "left-1/2 -bottom-[5px] -translate-x-1/2",
        border: "border-[5px] border-transparent border-t-black border-b-0",
    },
    bottom: {
        position: "left-1/2 -top-[5px] -translate-x-1/2",
        border: "border-[5px] border-transparent border-b-black border-t-0",
    },
    left: {
        position: "top-1/2 -right-[5px] -translate-y-1/2",
        border: "border-[5px] border-transparent border-l-black border-r-0",
    },
    right: {
        position: "top-1/2 -left-[5px] -translate-y-1/2",
        border: "border-[5px] border-transparent border-r-black border-l-0",
    },
};

/** Content와 함께 즉시 나타나는 CSS 삼각형 (border trick, 다이아몬드 X) */
const TooltipCssArrow = ({ side }: { side: TooltipSide }) => {
    const { position, border } = arrowStyles[side];
    return <span className={cn("absolute z-10 size-0", position, border)} aria-hidden />;
};

export type TooltipProps = {
    content: React.ReactNode;
    children: React.ReactNode;
    side?: TooltipContentProps["side"];
    sideOffset?: number;
    delayDuration?: number;
    contentClassName?: string;
    asChild?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    portalled?: TooltipContentProps["portalled"];
    portalContainer?: TooltipContentProps["portalContainer"];
};

/**
 * 쉬운 사용을 위한 Tooltip 래퍼.
 * shadcn tooltip 기반, content + children API 제공.
 */
export const Tooltip = React.forwardRef<HTMLElement, TooltipProps>(
    (
        {
            content,
            children,
            side = "top",
            sideOffset = 8,
            delayDuration = 200,
            contentClassName,
            asChild = true,
            open,
            defaultOpen,
            onOpenChange,
            portalled = true,
            portalContainer,
        },
        ref,
    ) => {
        const hasSingleElementChild =
            React.Children.count(children) === 1 && React.isValidElement(children);
        const useAsChild = asChild && hasSingleElementChild;

        return (
            <TooltipProvider delayDuration={delayDuration}>
                <TooltipRoot open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
                    <TooltipTrigger asChild={useAsChild} ref={ref as React.Ref<HTMLButtonElement>}>
                        {children}
                    </TooltipTrigger>
                    <TooltipContent
                        side={side}
                        sideOffset={sideOffset}
                        portalled={portalled}
                        portalContainer={portalContainer}
                        className={cn(
                            "relative !overflow-visible border-0 bg-ds-text-primary text-ds-white font-normal rounded-[4px]",
                            contentClassName,
                        )}
                    >
                        <TooltipCssArrow side={side} />
                        {content}
                    </TooltipContent>
                </TooltipRoot>
            </TooltipProvider>
        );
    },
);
Tooltip.displayName = "Tooltip";

export {
    TooltipRoot,
    TooltipTrigger,
    TooltipContent,
    TooltipArrow,
    TooltipProvider,
    TooltipCssArrow,
};
