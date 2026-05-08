"use client";

import { X } from "lucide-react";
import type { HTMLAttributes, MouseEventHandler, ReactNode } from "react";

import { cn } from "@shared/lib";
import { Typography, type TypographyDsTone } from "@shared/ui/typography";

export type NudgeTipPointerSide = "top" | "bottom" | "left" | "right";
export type NudgeTipPointerAlign = "start" | "center" | "end";

export type NudgeTipProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: ReactNode;
    /** 말풍선 꼬리가 붙는 면. 미지정 시 꼬리 없이 표시 */
    pointerSide?: NudgeTipPointerSide;
    /** 꼬리 위치(해당 면 기준). 기본값 center */
    pointerAlign?: NudgeTipPointerAlign;
    /** 지정 시 X 닫기 버튼이 노출되고, 클릭 시 호출 */
    onClose?: MouseEventHandler<HTMLButtonElement>;
    /** 닫기 버튼 aria-label */
    closeLabel?: string;
    /** 본체/꼬리 배경 (Tailwind class). 기본 `bg-ds-text-secondary` */
    surfaceClassName?: string;
    /** 본문 텍스트 톤. 기본 `white` */
    textTone?: TypographyDsTone;
};

const DEFAULT_SURFACE_CLASS = "bg-ds-text-secondary";

const POINTER_HORIZONTAL_ALIGN: Record<NudgeTipPointerAlign, string> = {
    start: "left-3",
    center: "left-1/2 -translate-x-1/2",
    end: "right-3",
};

const POINTER_VERTICAL_ALIGN: Record<NudgeTipPointerAlign, string> = {
    start: "top-3",
    center: "top-1/2 -translate-y-1/2",
    end: "bottom-3",
};

const POINTER_SIZE_CLASS = "h-2 w-2.5";

type PointerSideConfig = {
    /** 말풍선 본체 기준 꼬리가 붙는 면 */
    sideClasses: string;
    /** 화살표 모양을 잘라내는 clip-path */
    clipPathClass: string;
    /** 해당 면의 정렬 축 */
    alignClasses: Record<NudgeTipPointerAlign, string>;
};

const POINTER_BY_SIDE: Record<NudgeTipPointerSide, PointerSideConfig> = {
    top: {
        sideClasses: "bottom-full",
        clipPathClass: "[clip-path:polygon(50%_0,0_100%,100%_100%)]",
        alignClasses: POINTER_HORIZONTAL_ALIGN,
    },
    bottom: {
        sideClasses: "top-full",
        clipPathClass: "[clip-path:polygon(0_0,100%_0,50%_100%)]",
        alignClasses: POINTER_HORIZONTAL_ALIGN,
    },
    left: {
        sideClasses: "right-full",
        clipPathClass: "[clip-path:polygon(100%_0,0_50%,100%_100%)]",
        alignClasses: POINTER_VERTICAL_ALIGN,
    },
    right: {
        sideClasses: "left-full",
        clipPathClass: "[clip-path:polygon(0_0,100%_50%,0_100%)]",
        alignClasses: POINTER_VERTICAL_ALIGN,
    },
};

export function NudgeTip({
    children,
    pointerSide,
    pointerAlign = "center",
    onClose,
    closeLabel = "팁 닫기",
    surfaceClassName = DEFAULT_SURFACE_CLASS,
    textTone = "white",
    className,
    role = "status",
    ...props
}: NudgeTipProps) {
    const pointerConfig = pointerSide ? POINTER_BY_SIDE[pointerSide] : null;
    return (
        <div
            role={role}
            className={cn(
                "relative inline-flex w-fit items-center gap-2 rounded-ds-sm px-2 py-1.5",
                surfaceClassName,
                className,
            )}
            {...props}
        >
            <Typography as="span" variant="label-md" tone={textTone}>
                {children}
            </Typography>
            {onClose ? (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label={closeLabel}
                    className="-mr-1 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-current opacity-80 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
                >
                    <X size={14} aria-hidden />
                </button>
            ) : null}
            {pointerConfig ? (
                <span
                    aria-hidden
                    className={cn(
                        "absolute",
                        POINTER_SIZE_CLASS,
                        surfaceClassName,
                        pointerConfig.sideClasses,
                        pointerConfig.clipPathClass,
                        pointerConfig.alignClasses[pointerAlign],
                    )}
                />
            ) : null}
        </div>
    );
}
NudgeTip.displayName = "NudgeTip";
